import type {
  ClientType,
  FlowTier,
  IncomePath,
  MoneyFlowSector,
  RawIncomePath,
  RawMoneyFlowSector,
  SectorKey,
  TimelinePhase,
} from "@/lib/models";
import { CLIENT_TYPE_META, TIER_META } from "@/lib/models";

function inferTier(path: RawIncomePath): FlowTier {
  if (path.tier) return path.tier;
  const t = (path.title + path.income + (path.investment || "")).toLowerCase();
  if (/₹0|free|₹0-5k/i.test(t) && !/₹1l|₹5l|₹10l|high capital/i.test(t)) {
    if (/₹0[^-]|free/i.test(path.investment || "₹0")) return "free";
    return "low";
  }
  if (/₹1l|₹5l|₹10l|₹20l|agency|enterprise|mcn|studio|saas platform/i.test(t))
    return "high";
  if (/₹50k|₹1,00,000|medium|₹5k-1l/i.test(t)) return "medium";
  const diff = (path.diff || path.difficulty || "").toLowerCase();
  if (diff === "hard") return "medium";
  return "low";
}

export function inferClientType(path: RawIncomePath): ClientType {
  if (path.clientType) return path.clientType;
  const t = (path.title + path.steps.join(" ")).toLowerCase();
  if (
    /affiliate|passive|adsense|gumroad|etsy|podcast sponsor|rank and rent|template shop|ebook|extension|aggregator|portfolio site/i.test(
      t
    )
  )
    return "no-clients";
  if (
    /personal brand|fiverr|upwork|linkedin post|twitter|workshop speaker|networking|guest podcast|certification|referral partner|audit post|inbound|calendly|portfolio website/i.test(
      t
    )
  )
    return "self-promotion";
  if (
    /client|agency|retainer|consultant|setup|ghostwrit|manage for|brand|restaurant|b2b|clinic/i.test(
      t
    )
  )
    return "clients";
  return "clients";
}

function buildTimeline(path: RawIncomePath): TimelinePhase[] {
  const n = path.steps.length;
  const chunk = Math.max(1, Math.ceil(n / 3));
  return [
    {
      period: "Week 1–2",
      tasks: path.steps.slice(0, chunk),
      milestone: "Foundation ready",
    },
    {
      period: "Week 3–6",
      tasks: path.steps.slice(chunk, chunk * 2),
      milestone: "First outreach or launch",
    },
    {
      period: "Month 2+",
      tasks: path.steps.slice(chunk * 2),
      milestone: `Target income: ${path.income}`,
    },
  ];
}

function buildPathMermaid(path: RawIncomePath): string {
  const steps = path.steps
    .map((s, i) => {
      const label = s.replace(/"/g, "'").slice(0, 40);
      return `    S${i}["${i + 1}. ${label}"]`;
    })
    .join("\n");
  const chain = path.steps.map((_, i) => `S${i}`).join(" --> ");
  return `flowchart LR\n${steps}\n    ${chain}\n    S${path.steps.length - 1} --> M["💰 ${path.income.replace(/"/g, "'")}"]`;
}

function normalizeTools(tools: string[] | string | undefined): string[] {
  if (!tools) return [];
  if (Array.isArray(tools)) return tools;
  return tools.split(",").map((t) => t.trim()).filter(Boolean);
}

export function enrichPath(
  raw: RawIncomePath,
  sectorKey: SectorKey,
  id: number
): IncomePath {
  const tier = inferTier(raw);
  const tierMeta = TIER_META[tier];
  const clientType = inferClientType(raw);
  const ctMeta = CLIENT_TYPE_META[clientType];
  const diff = (raw.diff || raw.difficulty || "Medium") as IncomePath["difficulty"];

  return {
    id,
    title: raw.title,
    steps: raw.steps,
    tools: normalizeTools(raw.tools),
    income: raw.income,
    time: raw.time,
    difficulty: diff,
    tier,
    tierLabel: tierMeta.label,
    tierColor: tierMeta.color,
    clientType,
    clientTypeLabel: ctMeta.label,
    clientTypeColor: ctMeta.color,
    investment: raw.investment || tierMeta.investment,
    investBreakdown: raw.investBreakdown || [
      "Tool subscriptions",
      "Marketing optional",
      "Time investment",
    ],
    roi: raw.roi || tierMeta.roi,
    timeline: raw.timeline || buildTimeline(raw),
    mermaid: raw.mermaid || buildPathMermaid(raw),
    firstIncome: raw.time,
    sector: sectorKey,
  };
}

export function enrichSector(
  key: SectorKey,
  raw: RawMoneyFlowSector,
  paths: RawIncomePath[]
): MoneyFlowSector {
  return {
    key,
    label: raw.label,
    icon: raw.icon,
    description: raw.desc || raw.description || "",
    masterMermaid: raw.masterMermaid,
    revenue: raw.revenue,
    paths: paths.map((p, i) => enrichPath(p, key, p.id ?? i + 1)),
  };
}
