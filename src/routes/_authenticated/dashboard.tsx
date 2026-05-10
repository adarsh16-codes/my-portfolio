import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Plus, MapPin, Sparkles, Wallet } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { greeting, formatCurrency } from "@/lib/format";
import { TripCard, Trip } from "@/components/TripCard";

export const Route = createFileRoute("/_authenticated/dashboard")({ component: Dashboard });

const TRENDING = [
  { name: "Tokyo", country: "Japan", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=70" },
  { name: "Lisbon", country: "Portugal", img: "https://images.unsplash.com/photo-1558102822-da570eb113ec?w=600&q=70" },
  { name: "Bali", country: "Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=70" },
  { name: "Marrakesh", country: "Morocco", img: "https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=600&q=70" },
  { name: "Reykjavík", country: "Iceland", img: "https://images.unsplash.com/photo-1504233529578-6d46baba6d34?w=600&q=70" },
];

function Dashboard() {
  const { user } = useAuth();
  const name = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "traveler";

  const { data: trips } = useQuery({
    queryKey: ["recent-trips"],
    queryFn: async () => {
      const { data, error } = await supabase.from("trips").select("*").order("created_at", { ascending: false }).limit(3);
      if (error) throw error;
      return data as Trip[];
    },
  });

  const { data: budgetSummary } = useQuery({
    queryKey: ["budget-summary"],
    queryFn: async () => {
      const [{ data: t }, { data: e }] = await Promise.all([
        supabase.from("trips").select("estimated_budget"),
        supabase.from("expenses").select("amount"),
      ]);
      const budget = (t ?? []).reduce((s, x: any) => s + Number(x.estimated_budget || 0), 0);
      const spent = (e ?? []).reduce((s, x: any) => s + Number(x.amount || 0), 0);
      return { budget, spent };
    },
  });

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-10">
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm text-muted-foreground">{greeting()},</p>
        <h1 className="mt-1 text-3xl md:text-4xl font-semibold tracking-tight capitalize">{name} 👋</h1>
        <p className="mt-2 text-muted-foreground">Where to next?</p>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-3">
        <Link to="/trips/new" className="glass rounded-2xl p-5 hover:shadow-glow transition group">
          <div className="grid size-10 place-items-center rounded-xl bg-gradient-primary"><Plus className="size-5 text-white" /></div>
          <p className="mt-4 font-semibold">Plan a new trip</p>
          <p className="text-sm text-muted-foreground mt-1">Start from scratch with a guided builder.</p>
        </Link>
        <Link to="/trips" className="glass rounded-2xl p-5 hover:shadow-glow transition">
          <div className="grid size-10 place-items-center rounded-xl bg-gradient-amber"><MapPin className="size-5 text-accent-foreground" /></div>
          <p className="mt-4 font-semibold">View all trips</p>
          <p className="text-sm text-muted-foreground mt-1">Browse, edit and manage your itineraries.</p>
        </Link>
        <div className="glass rounded-2xl p-5">
          <div className="grid size-10 place-items-center rounded-xl bg-secondary"><Wallet className="size-5" /></div>
          <p className="mt-4 font-semibold">Budget overview</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatCurrency(budgetSummary?.spent ?? 0)} spent of {formatCurrency(budgetSummary?.budget ?? 0)}
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-gradient-primary"
              style={{ width: `${Math.min(100, ((budgetSummary?.spent ?? 0) / Math.max(1, budgetSummary?.budget ?? 1)) * 100)}%` }} />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent trips</h2>
          <Link to="/trips" className="text-sm text-primary hover:underline">View all</Link>
        </div>
        {trips && trips.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((t, i) => <TripCard key={t.id} trip={t} index={i} />)}
          </div>
        ) : (
          <EmptyTrips />
        )}
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="size-4 text-accent" />
          <h2 className="text-lg font-semibold">Trending destinations</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1">
          {TRENDING.map((d) => (
            <div key={d.name} className="min-w-[220px] glass rounded-2xl overflow-hidden hover:shadow-glow transition">
              <div className="h-32 bg-gradient-primary overflow-hidden">
                <img src={d.img} alt={d.name} className="size-full object-cover" loading="lazy" />
              </div>
              <div className="p-4">
                <p className="font-semibold">{d.name}</p>
                <p className="text-xs text-muted-foreground">{d.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function EmptyTrips() {
  return (
    <div className="glass rounded-2xl p-10 text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
        <MapPin className="size-6 text-white" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">Your first trip awaits</h3>
      <p className="mt-1 text-sm text-muted-foreground">Create a trip to start building your itinerary.</p>
      <Link to="/trips/new" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow">
        <Plus className="size-4" /> Plan a new trip
      </Link>
    </div>
  );
}
