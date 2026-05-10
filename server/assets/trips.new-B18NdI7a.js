import { W as jsxRuntimeExports } from "./server-Bf8tjXI6.js";
import { u as useNavigate, a as useAuth, L as Link, s as supabase, t as toast } from "./router-CaeQTnri.js";
import { u as useForm, a, o as objectType, c as coerce, s as stringType, l as literalType } from "./types-DKarR85g.js";
import { A as ArrowLeft } from "./arrow-left-CVIA30FT.js";
import { L as LoaderCircle } from "./loader-circle-iRybltWG.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./createLucideIcon-CbpoqdOe.js";
const schema = objectType({
  title: stringType().min(2, "Title is required").max(120),
  destination: stringType().min(2, "Destination is required").max(120),
  start_date: stringType().optional(),
  end_date: stringType().optional(),
  description: stringType().max(1e3).optional(),
  cover_image: stringType().url().optional().or(literalType("")),
  estimated_budget: coerce.number().min(0).optional(),
  traveler_count: coerce.number().min(1).max(50).optional()
});
const inputCls = "w-full rounded-lg bg-input/60 px-3.5 py-2.5 text-sm outline-none border border-border focus:border-primary";
function NewTrip() {
  const navigate = useNavigate();
  const {
    user
  } = useAuth();
  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    resolver: a(schema),
    defaultValues: {
      traveler_count: 1,
      estimated_budget: 0
    }
  });
  const submit = async (v) => {
    if (!user) return;
    const {
      data,
      error
    } = await supabase.from("trips").insert({
      user_id: user.id,
      title: v.title,
      destination: v.destination,
      start_date: v.start_date || null,
      end_date: v.end_date || null,
      description: v.description || null,
      cover_image: v.cover_image || null,
      estimated_budget: v.estimated_budget || 0,
      traveler_count: v.traveler_count || 1
    }).select().single();
    if (error) return toast.error(error.message);
    toast.success("Trip created!");
    navigate({
      to: "/trips/$tripId",
      params: {
        tripId: data.id
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 lg:p-10 max-w-3xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/trips", className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4" }),
      " Back to trips"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold tracking-tight", children: "Plan a new trip" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Start with the basics — you can always edit later." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(submit), className: "mt-8 glass-strong rounded-2xl p-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Trip title", error: errors.title?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, placeholder: "Spring in Japan", ...register("title") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Destination", error: errors.destination?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, placeholder: "Tokyo, Japan", ...register("destination") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Start date", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: inputCls, ...register("start_date") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "End date", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: inputCls, ...register("end_date") }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, className: inputCls, placeholder: "What's the vibe of this trip?", ...register("description") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Cover image URL (optional)", error: errors.cover_image?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, placeholder: "https://...", ...register("cover_image") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Estimated budget (INR)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, className: inputCls, ...register("estimated_budget") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Travelers", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, className: inputCls, ...register("traveler_count") }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: isSubmitting, className: "w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-primary py-3 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-60", children: [
        isSubmitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }),
        " Create trip"
      ] })
    ] })
  ] });
}
function Field({
  label,
  error,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5", children }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: error })
  ] });
}
export {
  NewTrip as component
};
