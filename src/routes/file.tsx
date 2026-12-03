import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/AppShell";
import { StatusBadge } from "@/components/StatusBadge";
import { QUEUE, COUNTRIES, STATUS_LABEL, type Status } from "@/lib/mock-data";

export const Route = createFileRoute("/file")({
  validateSearch: (search: Record<string, unknown>): { pays?: string; statut?: string } => ({
    ...(typeof search["pays"] === "string" ? { pays: search["pays"] } : {}),
    ...(typeof search["statut"] === "string" ? { statut: search["statut"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "File d’attente · Prospection" },
      { name: "description", content: "Liste des courriels de prospection à envoyer, filtrable par pays et statut." },
      { property: "og:title", content: "File d’attente · Prospection" },
      { property: "og:description", content: "Liste des courriels de prospection à envoyer, filtrable par pays et statut." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Queue,
});

const selectCls = "rounded-md border bg-card px-3 py-2 text-sm text-foreground";

function Queue() {
  const { pays, statut } = Route.useSearch();
  const navigate = Route.useNavigate();
  const rows = QUEUE.filter((q) => (!pays || q.pays === pays) && (!statut || q.statut === statut));
  const set = (k: "pays" | "statut", v: string) =>
    navigate({ to: ".", search: (prev) => { const n = { ...prev }; if (v) n[k] = v; else delete n[k]; return n; } });
  return (
    <>
      <PageTitle title="File d’attente" subtitle={`${rows.length} courriel(s) affiché(s) sur ${QUEUE.length}`} />
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">Pays
          <select aria-label="Pays" className={selectCls} value={pays ?? ""} onChange={(e) => set("pays", e.target.value)}>
            <option value="">Tous les pays</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">Statut
          <select aria-label="Statut" className={selectCls} value={statut ?? ""} onChange={(e) => set("statut", e.target.value)}>
            <option value="">Tous les statuts</option>
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
        </label>
      </div>
      <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left text-muted-foreground">
            <tr>{["Organisation", "Pays", "Courriel", "Objet", "Statut"].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((q) => (
              <tr key={q.id}>
                <td className="px-4 py-3 font-medium text-foreground">{q.organisation}</td>
                <td className="px-4 py-3 text-muted-foreground">{q.pays}</td>
                <td className="px-4 py-3 text-muted-foreground">{q.courriel}</td>
                <td className="px-4 py-3 text-foreground">{q.objet}</td>
                <td className="px-4 py-3"><StatusBadge status={q.statut} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="space-y-3 md:hidden">
        {rows.map((q) => (
          <li key={q.id} className="rounded-xl border bg-card p-4">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
              <p className="truncate font-medium text-foreground">{q.organisation}</p>
              <StatusBadge status={q.statut} />
            </div>
            <p className="truncate text-sm text-muted-foreground">{q.pays} · {q.courriel}</p>
            <p className="mt-1 text-sm text-foreground">{q.objet}</p>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="py-10 text-center text-muted-foreground">Aucun courriel ne correspond à ces filtres.</p>}
    </>
  );
}
