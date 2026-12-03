import { STATUS_LABEL, type Status } from "@/lib/mock-data";

const styles: Record<Status, string> = {
  pret: "bg-secondary text-secondary-foreground",
  en_cours: "bg-info/15 text-info",
  envoye: "bg-success/15 text-success",
  rebond: "bg-destructive/15 text-destructive",
  exclu: "bg-muted text-muted-foreground line-through",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
