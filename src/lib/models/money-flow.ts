/** Investment tier for an income path */
export type FlowTier = "free" | "low" | "medium" | "high";

/** How you earn — with clients, passive, or self-promotion */
export type ClientType = "clients" | "no-clients" | "self-promotion";

export interface RevenueSlice {
  label: string;
  pct: number;
  color: string;
}

export interface TimelinePhase {
  period: string;
  tasks: string[];
  milestone?: string;
}

export interface InvestBreakdown {
  items: string[];
}

/** One income path inside a sector */
export interface IncomePath {
  id: number;
  title: string;
  steps: string[];
  tools: string[];
  income: string;
  time: string;
  difficulty: "Easy" | "Medium" | "Hard";
  tier: FlowTier;
  tierLabel: string;
  tierColor: string;
  clientType: ClientType;
  clientTypeLabel: string;
  clientTypeColor: string;
  investment: string;
  investBreakdown: string[];
  roi: string;
  timeline: TimelinePhase[];
  mermaid: string;
  firstIncome: string;
  sector: SectorKey;
}

export type SectorKey =
  | "video"
  | "marketing"
  | "branding"
  | "photo"
  | "coding"
  | "beauty"
  | "shopping"
  | "healthcare"
  | "dentistry"
  | "psychiatry"
  | "general"
  | "retail"
  | "restaurant"
  | "pet-clinic"
  | "pharmacy"
  | "small-clinic"
  | "home-services"
  | "grocery"
  | "shop-finance";

export interface MoneyFlowSector {
  key: SectorKey;
  label: string;
  icon: string;
  description: string;
  masterMermaid: string;
  revenue: RevenueSlice[];
  paths: IncomePath[];
}

export interface ClientTypeMeta {
  key: ClientType;
  label: string;
  description: string;
  color: string;
}

export const CLIENT_TYPE_META: Record<ClientType, ClientTypeMeta> = {
  clients: {
    key: "clients",
    label: "With clients",
    description: "Serve paying businesses — retainers and projects",
    color: "#3b82f6",
  },
  "no-clients": {
    key: "no-clients",
    label: "Without clients",
    description: "Passive or product income — no client meetings",
    color: "#22c55e",
  },
  "self-promotion": {
    key: "self-promotion",
    label: "Self promotion",
    description: "Promote yourself to get inbound leads",
    color: "#f59e0b",
  },
};

export const TIER_META: Record<
  FlowTier,
  { label: string; color: string; investment: string; roi: string }
> = {
  free: {
    label: "₹0 Free",
    color: "#22c55e",
    investment: "₹0",
    roi: "∞ (no cash risk)",
  },
  low: {
    label: "Low ₹0-5k",
    color: "#3b82f6",
    investment: "₹500 – ₹5,000",
    roi: "200-500% in 3-6 mo",
  },
  medium: {
    label: "Medium ₹5k-1L",
    color: "#f59e0b",
    investment: "₹5,000 – ₹1,00,000",
    roi: "150-400% in 6-12 mo",
  },
  high: {
    label: "High Capital",
    color: "#ec4899",
    investment: "₹1L – ₹25L+",
    roi: "300-1000%+ in 12-24 mo",
  },
};

/** Raw path before enrichment (from JSON export) */
export interface RawIncomePath {
  id?: number;
  title: string;
  steps: string[];
  tools: string[] | string;
  income: string;
  time: string;
  diff?: string;
  difficulty?: string;
  tier?: FlowTier;
  clientType?: ClientType;
  investment?: string;
  investBreakdown?: string[];
  roi?: string;
  timeline?: TimelinePhase[];
  mermaid?: string;
}

export interface RawMoneyFlowSector {
  label: string;
  icon: string;
  desc?: string;
  description?: string;
  masterMermaid: string;
  revenue: RevenueSlice[];
  paths?: RawIncomePath[];
}
