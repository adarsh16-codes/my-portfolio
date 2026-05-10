import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Users, Wallet } from "lucide-react";
import { formatCurrency, formatDateRange } from "@/lib/format";

export type Trip = {
  id: string;
  title: string;
  destination: string;
  start_date: string | null;
  end_date: string | null;
  cover_image: string | null;
  estimated_budget: number | null;
  traveler_count: number | null;
  status: "UPCOMING" | "ONGOING" | "COMPLETED";
};

const statusStyle: Record<Trip["status"], string> = {
  UPCOMING: "bg-primary/20 text-primary",
  ONGOING: "bg-accent/20 text-accent",
  COMPLETED: "bg-muted text-muted-foreground",
};

export function TripCard({ trip, index = 0 }: { trip: Trip; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      <Link to="/trips/$tripId" params={{ tripId: trip.id }}
        className="group block overflow-hidden rounded-2xl glass hover:shadow-glow transition">
        <div className="relative h-40 overflow-hidden bg-gradient-primary">
          {trip.cover_image ? (
            <img src={trip.cover_image} alt={trip.destination}
              className="size-full object-cover transition group-hover:scale-105" />
          ) : (
            <div className="grid size-full place-items-center text-primary-foreground/70 text-sm">
              {trip.destination}
            </div>
          )}
          <span className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${statusStyle[trip.status]}`}>
            {trip.status}
          </span>
        </div>
        <div className="p-4">
          <p className="text-xs text-muted-foreground">{trip.destination}</p>
          <h3 className="mt-0.5 text-base font-semibold truncate">{trip.title}</h3>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="size-3" />{formatDateRange(trip.start_date, trip.end_date)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="size-3" />{trip.traveler_count ?? 1}</span>
            <span className="flex items-center gap-1"><Wallet className="size-3" />{formatCurrency(Number(trip.estimated_budget ?? 0))}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
