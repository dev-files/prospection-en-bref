import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/AppShell";
import { LOG, type LogEntry } from "@/lib/mock-data";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal des envois · Prospection" },
      { name: "description", content: "Historique simulé des envois de courriels de prospection." },
      { property: "og:title", content: "Journal des envois · Prospection" },
      { property: "og:description", content: "Historique simulé des envois de courriels de prospection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Journal,
});

const tone: Record<LogEntry["resultat"], string> = {
  "Envoyé": "bg-success/15 text-success",
  "Rebond": "bg-destructive/15 text-destructive",
  "Réponse reçue": "bg-info/15 text-info",
  "Exclu": "bg-muted text-muted-foreground",
};

function Journal() {
  return (
    <>
      <PageTitle title="Journal des envois" subtitle="Historique fictif des 2 derniers jours." />
      <ul className="divide-y overflow-hidden rounded-xl border bg-card">
        {LOG.map((l) => (
          <li key={l.date + l.organisation} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:grid-cols-[10rem_minmax(0,1fr)_auto]">
            <span className="hidden text-sm tabular-nums text-muted-foreground sm:block">{l.date}</span>
            <span className="min-w-0">
              <span className="block truncate font-medium text-foreground">{l.organisation}</span>
              <span className="text-xs text-muted-foreground sm:hidden">{l.date}</span>
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tone[l.resultat]}`}>{l.resultat}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
