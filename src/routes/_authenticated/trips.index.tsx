import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { TripCard, Trip } from "@/components/TripCard";

export const Route = createFileRoute("/_authenticated/trips/")({ component: TripsList });

const TABS: Array<Trip["status"] | "ALL"> = ["ALL", "UPCOMING", "ONGOING", "COMPLETED"];

function TripsList() {
  const [tab, setTab] = useState<typeof TABS[number]>("ALL");
  const [q, setQ] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["trips", tab],
    queryFn: async () => {
      let qb = supabase.from("trips").select("*").order("created_at", { ascending: false });
      if (tab !== "ALL") qb = qb.eq("status", tab);
      const { data, error } = await qb;
      if (error) throw error;
      return data as Trip[];
    },
  });

  const filtered = (data ?? []).filter((t) =>
    !q || t.title.toLowerCase().includes(q.toLowerCase()) || t.destination.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Your trips</h1>
          <p className="text-muted-foreground mt-1">All your past, present and future adventures.</p>
        </div>
        <Link to="/trips/new" className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-glow">
          <Plus className="size-4" /> New trip
        </Link>
      </div>

      <div className="flex flex-wrap gap-3 items-center mb-6">
        <div className="flex glass rounded-lg p-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${tab === t ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {t === "ALL" ? "All" : t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search trips..."
            className="w-full rounded-lg bg-input/60 pl-9 pr-3 py-2 text-sm outline-none border border-border focus:border-primary" />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map((i) => <div key={i} className="h-72 rounded-2xl glass animate-pulse" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t, i) => <TripCard key={t.id} trip={t} index={i} />)}
        </div>
      ) : (
        <div className="glass rounded-2xl p-10 text-center">
          <h3 className="text-lg font-semibold">No trips here yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Try a different filter, or create your first trip.</p>
          <Link to="/trips/new" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
            <Plus className="size-4" /> New trip
          </Link>
        </div>
      )}
    </div>
  );
}
