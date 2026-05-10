import { W as jsxRuntimeExports } from "./server-Bf8tjXI6.js";
import { a as useAuth, L as Link, s as supabase } from "./router-CaeQTnri.js";
import { u as useQuery, P as Plus } from "./plus-z4_HGklk.js";
import { g as greeting, f as formatCurrency } from "./format-Dtexs0hL.js";
import { T as TripCard } from "./TripCard-BmKj-z4K.js";
import { m as motion } from "./proxy-DLhBA3fg.js";
import { M as MapPin } from "./map-pin-CSIQY71Q.js";
import { W as Wallet } from "./wallet-DF9YJScv.js";
import { S as Sparkles } from "./sparkles-DjYkRibS.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./createLucideIcon-CbpoqdOe.js";
const TRENDING = [{
  name: "Tokyo",
  country: "Japan",
  img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=70"
}, {
  name: "Lisbon",
  country: "Portugal",
  img: "https://images.unsplash.com/photo-1558102822-da570eb113ec?w=600&q=70"
}, {
  name: "Bali",
  country: "Indonesia",
  img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=70"
}, {
  name: "Marrakesh",
  country: "Morocco",
  img: "https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=600&q=70"
}, {
  name: "Reykjavík",
  country: "Iceland",
  img: "https://images.unsplash.com/photo-1504233529578-6d46baba6d34?w=600&q=70"
}];
function Dashboard() {
  const {
    user
  } = useAuth();
  const name = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "traveler";
  const {
    data: trips
  } = useQuery({
    queryKey: ["recent-trips"],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("trips").select("*").order("created_at", {
        ascending: false
      }).limit(3);
      if (error) throw error;
      return data;
    }
  });
  const {
    data: budgetSummary
  } = useQuery({
    queryKey: ["budget-summary"],
    queryFn: async () => {
      const [{
        data: t
      }, {
        data: e
      }] = await Promise.all([supabase.from("trips").select("estimated_budget"), supabase.from("expenses").select("amount")]);
      const budget = (t ?? []).reduce((s, x) => s + Number(x.estimated_budget || 0), 0);
      const spent = (e ?? []).reduce((s, x) => s + Number(x.amount || 0), 0);
      return {
        budget,
        spent
      };
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 lg:p-10 max-w-7xl mx-auto space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.section, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        greeting(),
        ","
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-1 text-3xl md:text-4xl font-semibold tracking-tight capitalize", children: [
        name,
        " 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: "Where to next?" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 md:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/trips/new", className: "glass rounded-2xl p-5 hover:shadow-glow transition group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-gradient-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-5 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-semibold", children: "Plan a new trip" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Start from scratch with a guided builder." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/trips", className: "glass rounded-2xl p-5 hover:shadow-glow transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-gradient-amber", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "size-5 text-accent-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-semibold", children: "View all trips" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Browse, edit and manage your itineraries." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-10 place-items-center rounded-xl bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-semibold", children: "Budget overview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: [
          formatCurrency(budgetSummary?.spent ?? 0),
          " spent of ",
          formatCurrency(budgetSummary?.budget ?? 0)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-1.5 rounded-full bg-secondary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-gradient-primary", style: {
          width: `${Math.min(100, (budgetSummary?.spent ?? 0) / Math.max(1, budgetSummary?.budget ?? 1) * 100)}%`
        } }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "Recent trips" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/trips", className: "text-sm text-primary hover:underline", children: "View all" })
      ] }),
      trips && trips.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: trips.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TripCard, { trip: t, index: i }, t.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyTrips, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-4 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "Trending destinations" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 overflow-x-auto pb-2 -mx-1 px-1", children: TRENDING.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[220px] glass rounded-2xl overflow-hidden hover:shadow-glow transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 bg-gradient-primary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: d.img, alt: d.name, className: "size-full object-cover", loading: "lazy" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: d.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: d.country })
        ] })
      ] }, d.name)) })
    ] })
  ] });
}
function EmptyTrips() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-10 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "size-6 text-white" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-lg font-semibold", children: "Your first trip awaits" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Create a trip to start building your itinerary." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/trips/new", className: "mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
      " Plan a new trip"
    ] })
  ] });
}
export {
  Dashboard as component
};
