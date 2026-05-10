import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Trash2, Calendar, Wallet, MapPin, Hotel, Plane, Camera, UtensilsCrossed, GripVertical, X } from "lucide-react";
import { toast } from "sonner";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { formatCurrency, formatDateRange } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/trips/$tripId")({ component: TripDetail });

type Section = { id: string; trip_id: string; city_name: string; start_date: string | null; end_date: string | null; budget: number; sort_order: number };
type Item = { id: string; section_id: string; type: "HOTEL" | "TRANSPORT" | "ACTIVITY" | "MEAL"; title: string; description: string | null; cost: number; duration: string | null };
type Expense = { id: string; trip_id: string; category: string; amount: number; description: string | null; date: string };

const ITEM_ICONS = { HOTEL: Hotel, TRANSPORT: Plane, ACTIVITY: Camera, MEAL: UtensilsCrossed };
const ITEM_COLORS: Record<string, string> = { HOTEL: "text-primary", TRANSPORT: "text-chart-3", ACTIVITY: "text-accent", MEAL: "text-chart-5" };
const CAT_COLORS = ["oklch(0.65 0.22 285)", "oklch(0.78 0.16 75)", "oklch(0.70 0.18 200)", "oklch(0.62 0.20 340)", "oklch(0.75 0.16 145)"];

function TripDetail() {
  const { tripId } = Route.useParams();
  const [tab, setTab] = useState<"itinerary" | "budget">("itinerary");
  const qc = useQueryClient();

  const { data: trip } = useQuery({
    queryKey: ["trip", tripId],
    queryFn: async () => {
      const { data, error } = await supabase.from("trips").select("*").eq("id", tripId).single();
      if (error) throw error;
      return data;
    },
  });

  const { data: sections } = useQuery({
    queryKey: ["sections", tripId],
    queryFn: async () => {
      const { data, error } = await supabase.from("trip_sections").select("*").eq("trip_id", tripId).order("sort_order");
      if (error) throw error;
      return data as Section[];
    },
  });

  const deleteTrip = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("trips").delete().eq("id", tripId);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Trip deleted");
      window.location.href = "/trips";
    },
    onError: (e: any) => toast.error(e.message),
  });

  if (!trip) return <div className="p-10 text-center text-muted-foreground">Loading…</div>;

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto">
      <Link to="/trips" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="size-4" /> Back
      </Link>

      <div className="glass-strong rounded-2xl overflow-hidden">
        <div className="relative h-48 bg-gradient-primary">
          {trip.cover_image && <img src={trip.cover_image} alt={trip.destination} className="size-full object-cover opacity-90" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <p className="text-xs uppercase tracking-wider opacity-80 flex items-center gap-1"><MapPin className="size-3" />{trip.destination}</p>
            <h1 className="text-3xl font-semibold mt-1">{trip.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm opacity-90">
              <span className="flex items-center gap-1"><Calendar className="size-3.5" />{formatDateRange(trip.start_date, trip.end_date)}</span>
              <span className="flex items-center gap-1"><Wallet className="size-3.5" />{formatCurrency(Number(trip.estimated_budget))}</span>
            </div>
          </div>
          <button onClick={() => { if (confirm("Delete this trip? This cannot be undone.")) deleteTrip.mutate(); }}
            className="absolute top-4 right-4 grid size-9 place-items-center rounded-lg glass hover:bg-destructive/20" aria-label="Delete trip">
            <Trash2 className="size-4 text-white" />
          </button>
        </div>

        <div className="border-b border-border px-2">
          <div className="flex gap-1">
            {(["itinerary", "budget"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`relative px-4 py-3 text-sm font-medium capitalize transition ${tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {t}
                {tab === t && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-primary rounded-full" />}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {tab === "itinerary" ? <Itinerary tripId={tripId} sections={sections ?? []} qc={qc} /> : <Budget tripId={tripId} estimated={Number(trip.estimated_budget)} />}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- ITINERARY ---------------------------- */

function Itinerary({ tripId, sections, qc }: { tripId: string; sections: Section[]; qc: ReturnType<typeof useQueryClient> }) {
  const [adding, setAdding] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const addSection = useMutation({
    mutationFn: async (city: string) => {
      const order = sections.length;
      const { error } = await supabase.from("trip_sections").insert({ trip_id: tripId, city_name: city, sort_order: order });
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["sections", tripId] }); setAdding(false); toast.success("Stop added"); },
    onError: (e: any) => toast.error(e.message),
  });

  const reorder = useMutation({
    mutationFn: async (newOrder: Section[]) => {
      await Promise.all(newOrder.map((s, i) =>
        supabase.from("trip_sections").update({ sort_order: i }).eq("id", s.id)
      ));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections", tripId] }),
  });

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIdx = sections.findIndex((s) => s.id === active.id);
    const newIdx = sections.findIndex((s) => s.id === over.id);
    reorder.mutate(arrayMove(sections, oldIdx, newIdx));
  };

  return (
    <div>
      {sections.length === 0 && !adding && (
        <div className="text-center py-12">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
            <MapPin className="size-6 text-white" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">Build your itinerary</h3>
          <p className="text-sm text-muted-foreground mt-1">Add your first stop — a city or destination.</p>
        </div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {sections.map((s) => <SectionCard key={s.id} section={s} qc={qc} />)}
          </div>
        </SortableContext>
      </DndContext>

      <AnimatePresence>
        {adding && <AddSectionForm onAdd={(c) => addSection.mutate(c)} onCancel={() => setAdding(false)} />}
      </AnimatePresence>

      {!adding && (
        <button onClick={() => setAdding(true)}
          className="mt-4 w-full rounded-xl glass border-dashed py-4 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition flex items-center justify-center gap-2">
          <Plus className="size-4" /> Add stop
        </button>
      )}
    </div>
  );
}

function AddSectionForm({ onAdd, onCancel }: { onAdd: (c: string) => void; onCancel: () => void }) {
  const [city, setCity] = useState("");
  return (
    <motion.form initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      onSubmit={(e) => { e.preventDefault(); if (city.trim()) onAdd(city.trim()); }}
      className="mt-4 glass rounded-xl p-4 flex gap-2">
      <input value={city} onChange={(e) => setCity(e.target.value)} autoFocus
        placeholder="City name (e.g. Kyoto)"
        className="flex-1 rounded-lg bg-input/60 px-3 py-2 text-sm outline-none border border-border focus:border-primary" />
      <button type="submit" className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">Add</button>
      <button type="button" onClick={onCancel} className="rounded-lg glass px-3 py-2 text-sm">Cancel</button>
    </motion.form>
  );
}

function SectionCard({ section, qc }: { section: Section; qc: ReturnType<typeof useQueryClient> }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  const { data: items } = useQuery({
    queryKey: ["items", section.id],
    queryFn: async () => {
      const { data, error } = await supabase.from("itinerary_items").select("*").eq("section_id", section.id).order("created_at");
      if (error) throw error;
      return data as Item[];
    },
  });

  const [showAdd, setShowAdd] = useState(false);

  const delSection = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("trip_sections").delete().eq("id", section.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections", section.trip_id] }),
  });

  const totalCost = (items ?? []).reduce((s, i) => s + Number(i.cost || 0), 0);

  return (
    <div ref={setNodeRef} style={style} className="glass rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-muted-foreground touch-none">
          <GripVertical className="size-4" />
        </button>
        <div className="flex-1">
          <p className="font-semibold">{section.city_name}</p>
          <p className="text-xs text-muted-foreground">{(items?.length ?? 0)} items · {formatCurrency(totalCost)}</p>
        </div>
        <button onClick={() => delSection.mutate()} className="text-muted-foreground hover:text-destructive">
          <X className="size-4" />
        </button>
      </div>
      <div className="p-3 space-y-2">
        {(items ?? []).map((it) => <ItemRow key={it.id} item={it} sectionId={section.id} qc={qc} />)}
        {showAdd ? (
          <AddItemForm sectionId={section.id} onDone={() => { setShowAdd(false); qc.invalidateQueries({ queryKey: ["items", section.id] }); }} />
        ) : (
          <button onClick={() => setShowAdd(true)} className="w-full rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition flex items-center justify-center gap-1">
            <Plus className="size-3" /> Add hotel · transport · activity · meal
          </button>
        )}
      </div>
    </div>
  );
}

function ItemRow({ item, sectionId, qc }: { item: Item; sectionId: string; qc: ReturnType<typeof useQueryClient> }) {
  const Icon = ITEM_ICONS[item.type];
  const del = useMutation({
    mutationFn: async () => { await supabase.from("itinerary_items").delete().eq("id", item.id); },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["items", sectionId] }),
  });
  return (
    <div className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/5 transition group">
      <Icon className={`size-4 ${ITEM_COLORS[item.type]}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{item.title}</p>
        {item.description && <p className="text-xs text-muted-foreground truncate">{item.description}</p>}
      </div>
      <span className="text-xs text-muted-foreground">{formatCurrency(Number(item.cost))}</span>
      <button onClick={() => del.mutate()} className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition">
        <X className="size-3.5" />
      </button>
    </div>
  );
}

function AddItemForm({ sectionId, onDone }: { sectionId: string; onDone: () => void }) {
  const [type, setType] = useState<Item["type"]>("ACTIVITY");
  const [title, setTitle] = useState("");
  const [cost, setCost] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const { error } = await supabase.from("itinerary_items").insert({
      section_id: sectionId, type, title: title.trim(), cost: Number(cost) || 0,
    });
    if (error) return toast.error(error.message);
    onDone();
  };

  return (
    <form onSubmit={submit} className="rounded-lg glass p-3 space-y-2">
      <div className="flex gap-1">
        {(["HOTEL", "TRANSPORT", "ACTIVITY", "MEAL"] as const).map((t) => {
          const Icon = ITEM_ICONS[t];
          return (
            <button key={t} type="button" onClick={() => setType(t)}
              className={`flex-1 flex items-center justify-center gap-1 rounded px-2 py-1.5 text-xs transition ${type === t ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:bg-white/5"}`}>
              <Icon className="size-3" /> {t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title"
          className="flex-1 rounded bg-input/60 px-2.5 py-1.5 text-xs outline-none border border-border focus:border-primary" />
        <input value={cost} onChange={(e) => setCost(e.target.value)} placeholder="Cost" type="number" min={0}
          className="w-24 rounded bg-input/60 px-2.5 py-1.5 text-xs outline-none border border-border focus:border-primary" />
        <button type="submit" className="rounded bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">Add</button>
        <button type="button" onClick={onDone} className="rounded glass px-2 py-1.5 text-xs">Cancel</button>
      </div>
    </form>
  );
}

/* ---------------------------- BUDGET ---------------------------- */

function Budget({ tripId, estimated }: { tripId: string; estimated: number }) {
  const qc = useQueryClient();
  const { data: expenses } = useQuery({
    queryKey: ["expenses", tripId],
    queryFn: async () => {
      const { data, error } = await supabase.from("expenses").select("*").eq("trip_id", tripId).order("date", { ascending: false });
      if (error) throw error;
      return data as Expense[];
    },
  });

  const list = expenses ?? [];
  const total = list.reduce((s, e) => s + Number(e.amount), 0);
  const overBudget = estimated > 0 && total > estimated;

  const byCat = list.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + Number(e.amount);
    return acc;
  }, {});
  const pieData = Object.entries(byCat).map(([name, value]) => ({ name, value }));

  const byDay = list.reduce<Record<string, number>>((acc, e) => {
    acc[e.date] = (acc[e.date] ?? 0) + Number(e.amount);
    return acc;
  }, {});
  const barData = Object.entries(byDay).sort(([a], [b]) => a.localeCompare(b)).map(([date, amount]) => ({ date: date.slice(5), amount }));

  return (
    <div className="space-y-6">
      {overBudget && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          You've exceeded your estimated budget by {formatCurrency(total - estimated)}.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Estimated</p>
          <p className="mt-1 text-2xl font-semibold">{formatCurrency(estimated)}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Spent</p>
          <p className="mt-1 text-2xl font-semibold">{formatCurrency(total)}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Remaining</p>
          <p className={`mt-1 text-2xl font-semibold ${estimated - total < 0 ? "text-destructive" : "text-accent"}`}>
            {formatCurrency(estimated - total)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-xl p-4">
          <p className="text-sm font-semibold mb-3">By category</p>
          {pieData.length === 0 ? (
            <p className="text-sm text-muted-foreground py-12 text-center">No expenses yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {pieData.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "oklch(0.18 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-sm font-semibold mb-3">Daily spend</p>
          {barData.length === 0 ? (
            <p className="text-sm text-muted-foreground py-12 text-center">No expenses yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData}>
                <XAxis dataKey="date" stroke="oklch(0.72 0.03 280)" fontSize={11} />
                <YAxis stroke="oklch(0.72 0.03 280)" fontSize={11} />
                <Tooltip contentStyle={{ background: "oklch(0.18 0.04 280)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8 }} />
                <Bar dataKey="amount" fill="oklch(0.65 0.22 285)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <AddExpense tripId={tripId} qc={qc} />

      <div className="glass rounded-xl divide-y divide-border">
        {list.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Log your first expense above.</p>
        ) : list.map((e) => (
          <div key={e.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="text-sm font-medium">{e.description || e.category}</p>
              <p className="text-xs text-muted-foreground">{e.category} · {e.date}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">{formatCurrency(Number(e.amount))}</span>
              <button onClick={async () => { await supabase.from("expenses").delete().eq("id", e.id); qc.invalidateQueries({ queryKey: ["expenses", tripId] }); }}
                className="text-muted-foreground hover:text-destructive">
                <X className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddExpense({ tripId, qc }: { tripId: string; qc: ReturnType<typeof useQueryClient> }) {
  const [category, setCategory] = useState("ACTIVITY");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return toast.error("Enter an amount");
    const { error } = await supabase.from("expenses").insert({ trip_id: tripId, category: category as any, amount: amt, description, date });
    if (error) return toast.error(error.message);
    setAmount(""); setDescription("");
    qc.invalidateQueries({ queryKey: ["expenses", tripId] });
    toast.success("Expense logged");
  };

  return (
    <form onSubmit={submit} className="glass rounded-xl p-4 grid gap-3 sm:grid-cols-[1fr_120px_140px_120px_auto]">
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"
        className="rounded-lg bg-input/60 px-3 py-2 text-sm outline-none border border-border focus:border-primary" />
      <select value={category} onChange={(e) => setCategory(e.target.value)}
        className="rounded-lg bg-input/60 px-3 py-2 text-sm outline-none border border-border focus:border-primary">
        {["TRANSPORT", "HOTEL", "ACTIVITY", "MEAL", "OTHER"].map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <input type="number" min={0} step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount"
        className="rounded-lg bg-input/60 px-3 py-2 text-sm outline-none border border-border focus:border-primary" />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
        className="rounded-lg bg-input/60 px-3 py-2 text-sm outline-none border border-border focus:border-primary" />
      <button type="submit" className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">Log</button>
    </form>
  );
}
