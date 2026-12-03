import { createContext, useContext, useState, type ReactNode } from "react";

export type Settings = {
  maxParJour: number;
  delaiSecondes: number;
  heureDebut: string;
  heureFin: string;
  paysExclus: string[];
};

type Ctx = {
  paused: boolean;
  togglePause: () => void;
  settings: Settings;
  setSettings: (s: Settings) => void;
};

const CampaignContext = createContext<Ctx | null>(null);

export function CampaignProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    maxParJour: 50,
    delaiSecondes: 90,
    heureDebut: "09:00",
    heureFin: "17:00",
    paysExclus: ["Liban", "Sénégal"],
  });
  return (
    <CampaignContext.Provider value={{ paused, togglePause: () => setPaused((p) => !p), settings, setSettings }}>
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaign() {
  const c = useContext(CampaignContext);
  if (!c) throw new Error("useCampaign hors du CampaignProvider");
  return c;
}
