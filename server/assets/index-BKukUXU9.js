import { W as jsxRuntimeExports } from "./server-Bf8tjXI6.js";
import { L as Link } from "./router-CaeQTnri.js";
import { C as Compass } from "./compass-EVlQTLRP.js";
import { m as motion } from "./proxy-DLhBA3fg.js";
import { S as Sparkles } from "./sparkles-DjYkRibS.js";
import { c as createLucideIcon } from "./createLucideIcon-CbpoqdOe.js";
import { M as Map } from "./map-DokCUeoY.js";
import { W as Wallet } from "./wallet-DF9YJScv.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-9 place-items-center rounded-xl bg-gradient-primary shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "size-5 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-semibold tracking-tight", children: "Traveloop" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", className: "rounded-lg glass px-4 py-2 text-sm font-medium hover:bg-white/5 transition", children: "Sign in" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-7xl px-6 pb-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-12 pt-16 lg:grid-cols-2 lg:items-center lg:pt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 24
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.6
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3.5 text-accent" }),
            " AI-assisted planning"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl", children: [
            "Plan trips you'll ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "actually love" }),
            "."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-lg text-lg text-muted-foreground", children: "Dream, design and organize every journey — itineraries, budgets, packing, and a built-in AI travel concierge. All in one beautiful workspace." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", className: "inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 font-medium text-primary-foreground shadow-glow hover:opacity-95 transition", children: [
              "Start planning ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#features", className: "inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium hover:bg-white/5 transition", children: "See features" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          scale: 0.96
        }, animate: {
          opacity: 1,
          scale: 1
        }, transition: {
          duration: 0.7,
          delay: 0.1
        }, className: "glass-strong relative rounded-3xl p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-primary p-5 text-primary-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider opacity-80", children: "Tokyo + Kyoto" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-2xl font-semibold", children: "7-day Spring Escape" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm opacity-80", children: "Mar 12 → Mar 19 · 2 travelers" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid grid-cols-3 gap-3", children: [{
            label: "Hotels",
            val: "$1,240"
          }, {
            label: "Activities",
            val: "$680"
          }, {
            label: "Meals",
            val: "$420"
          }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl glass p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase text-muted-foreground", children: s.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-lg font-semibold", children: s.val })
          ] }, s.label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-2", children: ["Day 1 · teamLab Planets · 18:00", "Day 2 · Tsukiji breakfast tour · 07:30", "Day 4 · Shinkansen → Kyoto · 09:15"].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            x: -8
          }, animate: {
            opacity: 1,
            x: 0
          }, transition: {
            delay: 0.4 + i * 0.1
          }, className: "flex items-center gap-3 rounded-lg glass px-3 py-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-1.5 rounded-full bg-accent" }),
            " ",
            t
          ] }, t)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "mt-32 grid gap-6 md:grid-cols-3", children: [{
        icon: Map,
        title: "Visual itinerary builder",
        desc: "Drag and reorder stops, add hotels, transport, activities and meals per city."
      }, {
        icon: Wallet,
        title: "Live budget tracking",
        desc: "Per-category breakdown with charts. Know where your money is going, instantly."
      }, {
        icon: Sparkles,
        title: "AI travel concierge",
        desc: "Streaming chat that knows your trip context. Plan, pack, and discover faster."
      }].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-11 place-items-center rounded-xl bg-gradient-amber text-accent-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "size-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-lg font-semibold", children: f.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: f.desc })
      ] }, f.title)) })
    ] })
  ] });
}
export {
  Landing as component
};
