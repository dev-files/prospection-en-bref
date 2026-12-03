import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/AppShell";
import { useCampaign } from "@/lib/campaign";
import { COUNTRIES } from "@/lib/mock-data";

export const Route = createFileRoute("/reglages")({
  head: () => ({
    meta: [
      { title: "Réglages · Prospection" },
      { name: "description", content: "Limites d’envoi, délai, fenêtre horaire et pays exclus (simulation)." },
      { property: "og:title", content: "Réglages · Prospection" },
      { property: "og:description", content: "Limites d’envoi, délai, fenêtre horaire et pays exclus (simulation)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

const input = "w-full rounded-md border bg-card px-3 py-2 text-foreground";

function SettingsPage() {
  const { settings, setSettings } = useCampaign();
  const [form, setForm] = useState(settings);
  const toggle = (c: string) =>
    setForm((f) => ({ ...f, paysExclus: f.paysExclus.includes(c) ? f.paysExclus.filter((x) => x !== c) : [...f.paysExclus, c] }));
  return (
    <>
      <PageTitle title="Réglages" subtitle="Ces paramètres ne sont utilisés que dans la simulation." />
      <form
        className="max-w-2xl space-y-6 rounded-xl border bg-card p-5"
        onSubmit={(e) => { e.preventDefault(); setSettings(form); toast.success("Réglages enregistrés (simulation)"); }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-sm font-medium text-foreground">Max envois par jour
            <input type="number" min={1} className={input} value={form.maxParJour} onChange={(e) => setForm({ ...form, maxParJour: Number(e.target.value) })} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground">Délai entre envois (secondes)
            <input type="number" min={0} className={input} value={form.delaiSecondes} onChange={(e) => setForm({ ...form, delaiSecondes: Number(e.target.value) })} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground">Début de la fenêtre
            <input type="time" className={input} value={form.heureDebut} onChange={(e) => setForm({ ...form, heureDebut: e.target.value })} />
          </label>
          <label className="space-y-1 text-sm font-medium text-foreground">Fin de la fenêtre
            <input type="time" className={input} value={form.heureFin} onChange={(e) => setForm({ ...form, heureFin: e.target.value })} />
          </label>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-foreground">Pays exclus</legend>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => {
              const on = form.paysExclus.includes(c);
              return (
                <button type="button" key={c} aria-pressed={on} onClick={() => toggle(c)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${on ? "border-destructive bg-destructive/10 text-destructive" : "text-muted-foreground hover:bg-accent"}`}>
                  {on ? "✕ " : ""}{c}
                </button>
              );
            })}
          </div>
        </fieldset>
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Enregistrer</button>
      </form>
    </>
  );
}
