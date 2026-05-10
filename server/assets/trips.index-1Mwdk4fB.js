import { r as reactExports, W as jsxRuntimeExports } from "./server-Bf8tjXI6.js";
import { L as Link, s as supabase } from "./router-CaeQTnri.js";
import { u as useQuery, P as Plus } from "./plus-z4_HGklk.js";
import { T as TripCard } from "./TripCard-BmKj-z4K.js";
import { c as createLucideIcon } from "./createLucideIcon-CbpoqdOe.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./format-Dtexs0hL.js";
import "./proxy-DLhBA3fg.js";
import "./wallet-DF9YJScv.js";
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
const TABS = ["ALL", "UPCOMING", "ONGOING", "COMPLETED"];
function TripsList() {
  const [tab, setTab] = reactExports.useState("ALL");
  const [q, setQ] = reactExports.useState("");
  const {
    data,
    isLoading
  } = useQuery({
    queryKey: ["trips", tab],
    queryFn: async () => {
      let qb = supabase.from("trips").select("*").order("created_at", {
        ascending: false
      });
      if (tab !== "ALL") qb = qb.eq("status", tab);
      const {
        data: data2,
        error
      } = await qb;
      if (error) throw error;
      return data2;
    }
  });
  const filtered = (data ?? []).filter((t) => !q || t.title.toLowerCase().includes(q.toLowerCase()) || t.destination.toLowerCase().includes(q.toLowerCase()));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 lg:p-10 max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold tracking-tight", children: "Your trips" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "All your past, present and future adventures." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/trips/new", className: "inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-glow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " New trip"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex glass rounded-lg p-1", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `rounded-md px-3 py-1.5 text-xs font-medium transition ${tab === t ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`, children: t === "ALL" ? "All" : t.charAt(0) + t.slice(1).toLowerCase() }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px] max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search trips...", className: "w-full rounded-lg bg-input/60 pl-9 pr-3 py-2 text-sm outline-none border border-border focus:border-primary" })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72 rounded-2xl glass animate-pulse" }, i)) }) : filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TripCard, { trip: t, index: i }, t.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold", children: "No trips here yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Try a different filter, or create your first trip." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/trips/new", className: "mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
        " New trip"
      ] })
    ] })
  ] });
}
export {
  TripsList as component
};
