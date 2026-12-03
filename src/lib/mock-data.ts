export type Status = "pret" | "en_cours" | "envoye" | "rebond" | "exclu";

export const STATUS_LABEL: Record<Status, string> = {
  pret: "Prêt",
  en_cours: "En cours",
  envoye: "Envoyé",
  rebond: "Rebond",
  exclu: "Exclu",
};

export type QueueItem = {
  id: number;
  organisation: string;
  pays: string;
  courriel: string;
  objet: string;
  statut: Status;
};

const orgs: [string, string, string][] = [
  ["Atelier Boréal", "Canada", "contact@atelierboreal.example"],
  ["Maison Lumen", "France", "bonjour@maisonlumen.example"],
  ["Studio Kolibri", "Belgique", "hello@kolibri.example"],
  ["Coop Les Érables", "Canada", "info@leserables.example"],
  ["Helvetia Design", "Suisse", "team@helvetia-design.example"],
  ["Brasserie du Port", "France", "direction@brasserieduport.example"],
  ["Agence Méridien", "Maroc", "contact@meridien.example"],
  ["Librairie Papyrus", "Belgique", "papyrus@librairie.example"],
  ["Nordic Bois", "Suisse", "vente@nordicbois.example"],
  ["Café Solstice", "Canada", "allo@cafesolstice.example"],
  ["Ateliers Rivage", "France", "equipe@rivage.example"],
  ["Dakar Digital", "Sénégal", "hello@dakardigital.example"],
  ["Ferme Belle-Rive", "Canada", "ferme@bellerive.example"],
  ["Optique Vision+", "France", "service@visionplus.example"],
  ["Imprimerie Cèdre", "Liban", "contact@cedre.example"],
  ["Lausanne Labs", "Suisse", "info@lausannelabs.example"],
];
const statuses: Status[] = ["envoye", "envoye", "pret", "en_cours", "pret", "rebond", "exclu", "pret", "envoye", "pret", "envoye", "exclu", "pret", "rebond", "pret", "envoye"];

export const QUEUE: QueueItem[] = orgs.map(([organisation, pays, courriel], i) => ({
  id: i + 1,
  organisation,
  pays,
  courriel,
  objet: `Une idée pour ${organisation}`,
  statut: statuses[i] ?? "pret",
}));

export const COUNTRIES = Array.from(new Set(QUEUE.map((q) => q.pays))).sort();

export type LogEntry = { date: string; organisation: string; resultat: "Envoyé" | "Rebond" | "Réponse reçue" | "Exclu" };

export const LOG: LogEntry[] = [
  { date: "03/12/2026 09:42", organisation: "Lausanne Labs", resultat: "Envoyé" },
  { date: "03/12/2026 09:38", organisation: "Optique Vision+", resultat: "Rebond" },
  { date: "03/12/2026 09:31", organisation: "Ateliers Rivage", resultat: "Envoyé" },
  { date: "03/12/2026 09:24", organisation: "Nordic Bois", resultat: "Envoyé" },
  { date: "03/12/2026 09:17", organisation: "Brasserie du Port", resultat: "Réponse reçue" },
  { date: "03/12/2026 09:10", organisation: "Maison Lumen", resultat: "Envoyé" },
  { date: "03/12/2026 09:03", organisation: "Imprimerie Cèdre", resultat: "Exclu" },
  { date: "02/12/2026 16:55", organisation: "Atelier Boréal", resultat: "Envoyé" },
  { date: "02/12/2026 16:48", organisation: "Helvetia Design", resultat: "Rebond" },
  { date: "02/12/2026 16:40", organisation: "Café Solstice", resultat: "Réponse reçue" },
];
