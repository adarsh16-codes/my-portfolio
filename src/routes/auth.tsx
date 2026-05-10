import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Compass, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/auth")({ component: AuthPage });

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
});
const registerSchema = loginSchema.extend({
  fullName: z.string().min(2, "Name is required").max(80),
});

function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const navigate = useNavigate();
  const { session } = useAuth();

  useEffect(() => {
    if (session) navigate({ to: "/dashboard" });
  }, [session, navigate]);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden lg:block relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-90" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-primary-foreground">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-xl bg-white/15 backdrop-blur">
              <Compass className="size-5" />
            </div>
            <span className="text-lg font-semibold">Traveloop</span>
          </Link>
          <div>
            <p className="text-3xl font-semibold leading-tight">"It finally feels like planning a trip is part of the trip."</p>
            <p className="mt-3 opacity-80">— Maya, Traveloop early access</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="glass-strong w-full max-w-md rounded-3xl p-8">
          <h1 className="text-2xl font-semibold">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "login" ? "Sign in to continue planning." : "Start planning in under a minute."}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-lg glass p-1">
            <button onClick={() => setMode("login")}
              className={`rounded-md py-2 text-sm font-medium transition ${mode === "login" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground"}`}>
              Sign in
            </button>
            <button onClick={() => setMode("register")}
              className={`rounded-md py-2 text-sm font-medium transition ${mode === "register" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground"}`}>
              Register
            </button>
          </div>

          {mode === "login" ? <LoginForm /> : <RegisterForm onDone={() => setMode("login")} />}
        </motion.div>
      </div>
    </div>
  );
}

function Field({ label, error, children }: any) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

const inputCls = "w-full rounded-lg bg-input/60 backdrop-blur px-3.5 py-2.5 text-sm outline-none ring-0 focus:bg-input transition placeholder:text-muted-foreground/60 border border-border focus:border-primary";

function LoginForm() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema) });
  const submit = async (v: any) => {
    const { error } = await supabase.auth.signInWithPassword({ email: v.email, password: v.password });
    if (error) return toast.error(error.message);
    toast.success("Welcome back!");
    navigate({ to: "/dashboard" });
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="mt-6 space-y-4">
      <Field label="Email" error={errors.email?.message as string}>
        <input type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} {...register("email")} />
      </Field>
      <Field label="Password" error={errors.password?.message as string}>
        <input type="password" autoComplete="current-password" placeholder="••••••••" className={inputCls} {...register("password")} />
      </Field>
      <button type="submit" disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-60">
        {isSubmitting && <Loader2 className="size-4 animate-spin" />} Sign in
      </button>
    </form>
  );
}

function RegisterForm({ onDone }: { onDone: () => void }) {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(registerSchema) });
  const submit = async (v: any) => {
    const redirectUrl = `${window.location.origin}/dashboard`;
    const { error, data } = await supabase.auth.signUp({
      email: v.email, password: v.password,
      options: { emailRedirectTo: redirectUrl, data: { full_name: v.fullName } },
    });
    if (error) return toast.error(error.message);
    if (data.session) {
      toast.success("Account created!");
      navigate({ to: "/dashboard" });
    } else {
      toast.success("Check your email to confirm your account.");
      onDone();
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="mt-6 space-y-4">
      <Field label="Full name" error={errors.fullName?.message as string}>
        <input className={inputCls} placeholder="Jane Traveler" {...register("fullName")} />
      </Field>
      <Field label="Email" error={errors.email?.message as string}>
        <input type="email" className={inputCls} placeholder="you@example.com" {...register("email")} />
      </Field>
      <Field label="Password" error={errors.password?.message as string}>
        <input type="password" className={inputCls} placeholder="At least 6 characters" {...register("password")} />
      </Field>
      <button type="submit" disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-60">
        {isSubmitting && <Loader2 className="size-4 animate-spin" />} Create account
      </button>
    </form>
  );
}
