import { r as reactExports, W as jsxRuntimeExports } from "./server-Bf8tjXI6.js";
import { u as useNavigate, a as useAuth, L as Link, s as supabase, t as toast } from "./router-CaeQTnri.js";
import { u as useForm, a, o as objectType, s as stringType } from "./types-DKarR85g.js";
import { C as Compass } from "./compass-EVlQTLRP.js";
import { m as motion } from "./proxy-DLhBA3fg.js";
import { L as LoaderCircle } from "./loader-circle-iRybltWG.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./createLucideIcon-CbpoqdOe.js";
const loginSchema = objectType({
  email: stringType().email("Enter a valid email"),
  password: stringType().min(6, "At least 6 characters")
});
const registerSchema = loginSchema.extend({
  fullName: stringType().min(2, "Name is required").max(80)
});
function AuthPage() {
  const [mode, setMode] = reactExports.useState("login");
  const navigate = useNavigate();
  const {
    session
  } = useAuth();
  reactExports.useEffect(() => {
    if (session) navigate({
      to: "/dashboard"
    });
  }, [session, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid min-h-screen lg:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:block relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-primary opacity-90" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex h-full flex-col justify-between p-12 text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid size-9 place-items-center rounded-xl bg-white/15 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "size-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-semibold", children: "Traveloop" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-semibold leading-tight", children: '"It finally feels like planning a trip is part of the trip."' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 opacity-80", children: "— Maya, Traveloop early access" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 0.5
    }, className: "glass-strong w-full max-w-md rounded-3xl p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-semibold", children: mode === "login" ? "Welcome back" : "Create your account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: mode === "login" ? "Sign in to continue planning." : "Start planning in under a minute." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-2 gap-1 rounded-lg glass p-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("login"), className: `rounded-md py-2 text-sm font-medium transition ${mode === "login" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground"}`, children: "Sign in" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("register"), className: `rounded-md py-2 text-sm font-medium transition ${mode === "register" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground"}`, children: "Register" })
      ] }),
      mode === "login" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoginForm, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(RegisterForm, { onDone: () => setMode("login") })
    ] }) })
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
const inputCls = "w-full rounded-lg bg-input/60 backdrop-blur px-3.5 py-2.5 text-sm outline-none ring-0 focus:bg-input transition placeholder:text-muted-foreground/60 border border-border focus:border-primary";
function LoginForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    resolver: a(loginSchema)
  });
  const submit = async (v) => {
    const {
      error
    } = await supabase.auth.signInWithPassword({
      email: v.email,
      password: v.password
    });
    if (error) return toast.error(error.message);
    toast.success("Welcome back!");
    navigate({
      to: "/dashboard"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(submit), className: "mt-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", error: errors.email?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", autoComplete: "email", placeholder: "you@example.com", className: inputCls, ...register("email") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Password", error: errors.password?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "current-password", placeholder: "••••••••", className: inputCls, ...register("password") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: isSubmitting, className: "flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-60", children: [
      isSubmitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }),
      " Sign in"
    ] })
  ] });
}
function RegisterForm({
  onDone
}) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    resolver: a(registerSchema)
  });
  const submit = async (v) => {
    const redirectUrl = `${window.location.origin}/dashboard`;
    const {
      error,
      data
    } = await supabase.auth.signUp({
      email: v.email,
      password: v.password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: v.fullName
        }
      }
    });
    if (error) return toast.error(error.message);
    if (data.session) {
      toast.success("Account created!");
      navigate({
        to: "/dashboard"
      });
    } else {
      toast.success("Check your email to confirm your account.");
      onDone();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(submit), className: "mt-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full name", error: errors.fullName?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inputCls, placeholder: "Jane Traveler", ...register("fullName") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", error: errors.email?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", className: inputCls, placeholder: "you@example.com", ...register("email") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Password", error: errors.password?.message, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", className: inputCls, placeholder: "At least 6 characters", ...register("password") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: isSubmitting, className: "flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-60", children: [
      isSubmitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }),
      " Create account"
    ] })
  ] });
}
export {
  AuthPage as component
};
