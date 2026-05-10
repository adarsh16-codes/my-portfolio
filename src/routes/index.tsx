import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Compass, Map, Wallet, Sparkles, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  beforeLoad: async () => {
    if (typeof window === "undefined") return;
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
            <Compass className="size-5 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Traveloop</span>
        </Link>
        <Link to="/auth" className="rounded-lg glass px-4 py-2 text-sm font-medium hover:bg-white/5 transition">
          Sign in
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-24">
        <section className="grid gap-12 pt-16 lg:grid-cols-2 lg:items-center lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="size-3.5 text-accent" /> AI-assisted planning
            </span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Plan trips you'll <span className="text-gradient">actually love</span>.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Dream, design and organize every journey — itineraries, budgets, packing,
              and a built-in AI travel concierge. All in one beautiful workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
                Start planning <ArrowRight className="size-4" />
              </Link>
              <a href="#features" className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium hover:bg-white/5 transition">
                See features
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-strong relative rounded-3xl p-6">
            <div className="rounded-2xl bg-gradient-primary p-5 text-primary-foreground">
              <p className="text-xs uppercase tracking-wider opacity-80">Tokyo + Kyoto</p>
              <p className="mt-1 text-2xl font-semibold">7-day Spring Escape</p>
              <p className="mt-1 text-sm opacity-80">Mar 12 → Mar 19 · 2 travelers</p>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: "Hotels", val: "$1,240" },
                { label: "Activities", val: "$680" },
                { label: "Meals", val: "$420" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl glass p-3">
                  <p className="text-[11px] uppercase text-muted-foreground">{s.label}</p>
                  <p className="mt-1 text-lg font-semibold">{s.val}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {[
                "Day 1 · teamLab Planets · 18:00",
                "Day 2 · Tsukiji breakfast tour · 07:30",
                "Day 4 · Shinkansen → Kyoto · 09:15",
              ].map((t, i) => (
                <motion.div key={t} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 rounded-lg glass px-3 py-2 text-sm">
                  <span className="size-1.5 rounded-full bg-accent" /> {t}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="features" className="mt-32 grid gap-6 md:grid-cols-3">
          {[
            { icon: Map, title: "Visual itinerary builder", desc: "Drag and reorder stops, add hotels, transport, activities and meals per city." },
            { icon: Wallet, title: "Live budget tracking", desc: "Per-category breakdown with charts. Know where your money is going, instantly." },
            { icon: Sparkles, title: "AI travel concierge", desc: "Streaming chat that knows your trip context. Plan, pack, and discover faster." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6">
              <div className="grid size-11 place-items-center rounded-xl bg-gradient-amber text-accent-foreground">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
