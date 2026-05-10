import { createFileRoute, Outlet, Link, useRouter, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { Compass, LayoutDashboard, Map, Plus, LogOut, Loader2 } from "lucide-react";
import { ChatWidget } from "@/components/ChatWidget";

export const Route = createFileRoute("/_authenticated")({ component: AuthedLayout });

function AuthedLayout() {
  const { session, loading, signOut } = useAuth();
  const router = useRouter();
  const loc = useLocation();

  useEffect(() => {
    if (!loading && !session) router.navigate({ to: "/auth" });
  }, [loading, session, router]);

  if (loading || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const nav = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/trips", label: "Trips", icon: Map },
    { to: "/trips/new", label: "New trip", icon: Plus },
  ];

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:flex flex-col glass-strong border-r border-border p-5">
        <Link to="/dashboard" className="flex items-center gap-2 mb-8">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
            <Compass className="size-5 text-white" />
          </div>
          <span className="text-lg font-semibold">Traveloop</span>
        </Link>
        <nav className="flex-1 space-y-1">
          {nav.map((n) => {
            const active = loc.pathname === n.to || (n.to === "/trips" && loc.pathname.startsWith("/trips") && loc.pathname !== "/trips/new");
            return (
              <Link key={n.to} to={n.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${active ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"}`}>
                <n.icon className="size-4" />{n.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border pt-4">
          <p className="mb-2 px-2 text-xs text-muted-foreground truncate">{session.user.email}</p>
          <button onClick={() => signOut().then(() => router.navigate({ to: "/" }))}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground transition">
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between glass-strong border-b border-border px-4 py-3">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-gradient-primary"><Compass className="size-4 text-white" /></div>
          <span className="font-semibold">Traveloop</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/trips" className="rounded-lg glass px-3 py-1.5 text-xs">Trips</Link>
          <Link to="/trips/new" className="rounded-lg bg-gradient-primary px-3 py-1.5 text-xs text-primary-foreground">+ New</Link>
        </div>
      </div>

      <main className="min-h-screen">
        <Outlet />
      </main>
      <ChatWidget />
    </div>
  );
}
