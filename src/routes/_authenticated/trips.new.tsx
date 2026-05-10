import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated/trips/new")({ component: NewTrip });

const schema = z.object({
  title: z.string().min(2, "Title is required").max(120),
  destination: z.string().min(2, "Destination is required").max(120),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  description: z.string().max(1000).optional(),
  cover_image: z.string().url().optional().or(z.literal("")),
  estimated_budget: z.coerce.number().min(0).optional(),
  traveler_count: z.coerce.number().min(1).max(50).optional(),
});

const inputCls = "w-full rounded-lg bg-input/60 px-3.5 py-2.5 text-sm outline-none border border-border focus:border-primary";

function NewTrip() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { traveler_count: 1, estimated_budget: 0 } });

  const submit = async (v: any) => {
    if (!user) return;
    const { data, error } = await supabase.from("trips").insert({
      user_id: user.id,
      title: v.title,
      destination: v.destination,
      start_date: v.start_date || null,
      end_date: v.end_date || null,
      description: v.description || null,
      cover_image: v.cover_image || null,
      estimated_budget: v.estimated_budget || 0,
      traveler_count: v.traveler_count || 1,
    }).select().single();
    if (error) return toast.error(error.message);
    toast.success("Trip created!");
    navigate({ to: "/trips/$tripId", params: { tripId: data.id } });
  };

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto">
      <Link to="/trips" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-4" /> Back to trips
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight">Plan a new trip</h1>
      <p className="text-muted-foreground mt-1">Start with the basics — you can always edit later.</p>

      <form onSubmit={handleSubmit(submit)} className="mt-8 glass-strong rounded-2xl p-6 space-y-5">
        <Field label="Trip title" error={errors.title?.message as string}>
          <input className={inputCls} placeholder="Spring in Japan" {...register("title")} />
        </Field>
        <Field label="Destination" error={errors.destination?.message as string}>
          <input className={inputCls} placeholder="Tokyo, Japan" {...register("destination")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Start date">
            <input type="date" className={inputCls} {...register("start_date")} />
          </Field>
          <Field label="End date">
            <input type="date" className={inputCls} {...register("end_date")} />
          </Field>
        </div>
        <Field label="Description">
          <textarea rows={3} className={inputCls} placeholder="What's the vibe of this trip?" {...register("description")} />
        </Field>
        <Field label="Cover image URL (optional)" error={errors.cover_image?.message as string}>
          <input className={inputCls} placeholder="https://..." {...register("cover_image")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Estimated budget (INR)">
            <input type="number" min={0} className={inputCls} {...register("estimated_budget")} />
          </Field>
          <Field label="Travelers">
            <input type="number" min={1} className={inputCls} {...register("traveler_count")} />
          </Field>
        </div>
        <button type="submit" disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-primary py-3 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-60">
          {isSubmitting && <Loader2 className="size-4 animate-spin" />} Create trip
        </button>
      </form>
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
