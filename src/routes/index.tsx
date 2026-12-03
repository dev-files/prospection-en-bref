import { createFileRoute, Link } from "@tanstack/react-router";
import { Send, Clock, AlertTriangle, MessageSquareReply } from "lucide-react";
import { PageTitle } from "@/components/AppShell";
import { PauseButton } from "@/components/PauseButton";
import { useCampaign } from "@/lib/campaign";
import { QUEUE, LOG } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tableau de bord · Prospection" },
      { name: "description", content: "Envois du jour, file d’attente, rebonds et réponses (simulation)." },
      { property: "og:title", content: "Tableau de bord · Prospection" },
      { property: "og:description", content: "Envois du jour, file d’attente, rebonds et réponses (simulation)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { paused, settings } = useCampaign();
  const today = LOG.filter((l) => l.date.startsWith("03/12"));
  const stats = [
    { label: "Envois du jour", value: `${today.filter((l) => l.resultat !== "Exclu").length} / ${settings.maxParJour}`, icon: Send, tone: "text-primary" },
    { label: "En file d’attente", value: QUEUE.filter((q) => q.statut === "pret" || q.statut === "en_cours").length, icon: Clock, tone: "text-info" },
    { label: "Rebonds", value: QUEUE.filter((q) => q.statut === "rebond").length, icon: AlertTriangle, tone: "text-destructive" },
    { label: "Réponses", value: LOG.filter((l) => l.resultat === "Réponse reçue").length, icon: MessageSquareReply, tone: "text-success" },
  ];
  return (
    <>
      <PageTitle title="Tableau de bord" subtitle="Données fictives — aucun courriel n’est réellement envoyé." />
      <section className={`mb-6 flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between ${paused ? "border-warning bg-warning/10" : "bg-card"}`}>
        <div>
          <p className="text-sm text-muted-foreground">État de la campagne</p>
          <p className="text-xl font-semibold text-foreground">{paused ? "Envois en pause" : "Envois en cours"}</p>
          <p className="text-sm text-muted-foreground">Fenêtre {settings.heureDebut}–{settings.heureFin} · un envoi toutes les {settings.delaiSecondes} s</p>
        </div>
        <PauseButton large />
      </section>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-card p-4">
            <s.icon className={`size-5 ${s.tone}`} />
            <p className="mt-3 text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <section className="mt-6 rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="font-semibold text-foreground">Derniers envois</h2>
          <Link to="/journal" className="text-sm text-primary hover:underline">Voir le journal</Link>
        </div>
        <ul className="divide-y">
          {LOG.slice(0, 5).map((l) => (
            <li key={l.date + l.organisation} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 px-4 py-3 text-sm">
              <span className="truncate text-foreground">{l.organisation}<span className="ml-2 text-muted-foreground">{l.date.slice(11)}</span></span>
              <span className="text-muted-foreground">{l.resultat}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
