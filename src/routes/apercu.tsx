import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/AppShell";

export const Route = createFileRoute("/apercu")({
  head: () => ({
    meta: [
      { title: "Aperçu du courriel · Prospection" },
      { name: "description", content: "Aperçu d’un courriel de prospection avec objet, corps et signature HTML." },
      { property: "og:title", content: "Aperçu du courriel · Prospection" },
      { property: "og:description", content: "Aperçu d’un courriel de prospection avec objet, corps et signature HTML." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Preview,
});

function Preview() {
  return (
    <>
      <PageTitle title="Aperçu d’un courriel" subtitle="Exemple pour Maison Lumen — rendu simulé." />
      <article className="mx-auto max-w-2xl overflow-hidden rounded-xl border bg-card shadow-sm">
        <dl className="space-y-1 border-b bg-muted/50 px-5 py-4 text-sm">
          <div className="flex gap-2"><dt className="w-14 text-muted-foreground">À</dt><dd className="text-foreground">bonjour@maisonlumen.example</dd></div>
          <div className="flex gap-2"><dt className="w-14 text-muted-foreground">Objet</dt><dd className="font-semibold text-foreground">Une idée pour Maison Lumen</dd></div>
        </dl>
        <div className="space-y-4 px-5 py-6 text-[15px] leading-relaxed text-foreground">
          <p>Bonjour,</p>
          <p>Je découvre avec intérêt le travail de Maison Lumen et je me permets de vous écrire, car nous aidons des entreprises comme la vôtre à gagner du temps sur leur communication.</p>
          <p>Concrètement, nous proposons :</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>un audit gratuit de vos supports actuels ;</li>
            <li>des modèles prêts à l’emploi, adaptés à votre image ;</li>
            <li>un accompagnement de 30 jours, sans engagement.</li>
          </ul>
          <p>Seriez-vous disponible pour un court échange de 15 minutes la semaine prochaine ?</p>
          <p>Bien cordialement,</p>
          <table className="mt-6 border-t pt-4" role="presentation">
            <tbody><tr>
              <td className="pr-4 pt-4 align-top"><div className="grid size-12 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground">CL</div></td>
              <td className="pt-4 text-sm">
                <p className="font-semibold">Camille Laurent</p>
                <p className="text-muted-foreground">Responsable partenariats · Studio Exemple</p>
                <p className="text-muted-foreground">+33 1 23 45 67 89 · <a href="#" className="text-primary underline">studio-exemple.example</a></p>
              </td>
            </tr></tbody>
          </table>
          <p className="pt-2 text-xs text-muted-foreground">Vous ne souhaitez plus recevoir nos messages ? Répondez simplement « désinscription ».</p>
        </div>
      </article>
    </>
  );
}
