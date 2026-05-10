import { W as jsxRuntimeExports } from "./server-Bf8tjXI6.js";
import { L as Link } from "./router-CaeQTnri.js";
import { C as Calendar, a as formatDateRange, f as formatCurrency } from "./format-Dtexs0hL.js";
import { m as motion } from "./proxy-DLhBA3fg.js";
import { c as createLucideIcon } from "./createLucideIcon-CbpoqdOe.js";
import { W as Wallet } from "./wallet-DF9YJScv.js";
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const statusStyle = {
  UPCOMING: "bg-primary/20 text-primary",
  ONGOING: "bg-accent/20 text-accent",
  COMPLETED: "bg-muted text-muted-foreground"
};
function TripCard({ trip, index = 0 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05 },
      whileHover: { y: -4 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/trips/$tripId",
          params: { tripId: trip.id },
          className: "group block overflow-hidden rounded-2xl glass hover:shadow-glow transition",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-40 overflow-hidden bg-gradient-primary", children: [
              trip.cover_image ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: trip.cover_image,
                  alt: trip.destination,
                  className: "size-full object-cover transition group-hover:scale-105"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-full place-items-center text-primary-foreground/70 text-sm", children: trip.destination }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${statusStyle[trip.status]}`, children: trip.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: trip.destination }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0.5 text-base font-semibold truncate", children: trip.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex items-center gap-3 text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "size-3" }),
                formatDateRange(trip.start_date, trip.end_date)
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center justify-between text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-3" }),
                  trip.traveler_count ?? 1
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "size-3" }),
                  formatCurrency(Number(trip.estimated_budget ?? 0))
                ] })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
export {
  TripCard as T
};
