import { Pause, Play } from "lucide-react";
import { useCampaign } from "@/lib/campaign";

export function PauseButton({ large = false }: { large?: boolean }) {
  const { paused, togglePause } = useCampaign();
  return (
    <button
      onClick={togglePause}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold shadow-sm transition-colors ${
        paused ? "bg-success text-success-foreground hover:bg-success/90" : "bg-warning text-warning-foreground hover:bg-warning/90"
      } ${large ? "px-6 py-4 text-lg" : "px-3 py-2 text-sm"}`}
    >
      {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
      {paused ? "Reprendre les envois" : "Mettre en pause"}
    </button>
  );
}
