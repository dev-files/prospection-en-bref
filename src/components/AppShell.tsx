import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { LayoutDashboard, ListOrdered, Mail, ScrollText, Settings, Send } from "lucide-react";
import { useCampaign } from "@/lib/campaign";

const nav = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/file", label: "File d’attente", icon: ListOrdered },
  { to: "/apercu", label: "Aperçu", icon: Mail },
  { to: "/journal", label: "Journal", icon: ScrollText },
  { to: "/reglages", label: "Réglages", icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { paused } = useCampaign();
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <header className="sticky top-0 z-10 border-b bg-card/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Send className="size-4" /></span>
            <span className="hidden sm:inline">Prospection</span>
          </div>
          <nav className="hidden gap-1 md:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                activeProps={{ className: "bg-accent text-foreground font-medium" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <span className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${paused ? "bg-warning/20 text-warning-foreground" : "bg-success/15 text-success"}`}>
            {paused ? "● En pause" : "● Actif"} · simulation
          </span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t bg-card md:hidden">
        {nav.map((n) => (
          <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
            className="flex flex-col items-center gap-0.5 py-2 text-[11px] text-muted-foreground"
            activeProps={{ className: "text-primary font-medium" }}>
            <n.icon className="size-5" />
            {n.label.split(" ")[0]}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
