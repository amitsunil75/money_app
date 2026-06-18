import type { Tool, ToolCategory, ToolPricing } from "@/lib/models";

const FX = { INR: 83, EUR: 0.92, USD: 1, AED: 3.67 };

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  video: "Video",
  marketing: "Marketing",
  branding: "Branding",
  photo: "Photo",
  coding: "Coding",
  beauty: "Beauty",
  shopping: "Shopping",
  healthcare: "Healthcare",
  dentistry: "Dentistry",
  psychiatry: "Psychiatry",
  retail: "Retail & Hardware",
  restaurant: "Restaurant",
  "pet-clinic": "Pet Clinic",
  pharmacy: "Pharmacy",
  "small-clinic": "Small Clinic",
  "home-services": "Home Services",
  grocery: "Grocery",
  "shop-finance": "Shop Finance",
  general: "General AI",
};

export type ToolAudience = "clients" | "self" | "solo";
export type UseCaseTag = "Earn" | "Save time" | "Clients" | "Solo" | "Setup" | "Scale";
export type BillingPeriod = "monthly" | "sixMonth" | "yearly";
export type CurrencyCode = "INR" | "EUR" | "USD" | "AED";

export interface UseCaseItem {
  num: number;
  text: string;
  tag: UseCaseTag;
}

export interface CurrencyAmounts {
  INR: string;
  EUR: string;
  USD: string;
  AED: string;
}

export interface PricingTier {
  id: "medium" | "premium" | "enterprise";
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
  periods: {
    monthly: CurrencyAmounts;
    sixMonth: CurrencyAmounts;
    yearly: CurrencyAmounts;
  };
  monthlyUsd: number;
}

export const CURRENCY_META: Record<
  CurrencyCode,
  { label: string; flag: string; symbol: string }
> = {
  INR: { label: "India (INR)", flag: "🇮🇳", symbol: "₹" },
  EUR: { label: "Europe (EUR)", flag: "🇪🇺", symbol: "€" },
  USD: { label: "USA (USD)", flag: "🇺🇸", symbol: "$" },
  AED: { label: "UAE (AED)", flag: "🇦🇪", symbol: "AED" },
};

export const PERIOD_META: Record<
  BillingPeriod,
  { label: string; sub: string; discount?: string }
> = {
  monthly: { label: "Monthly", sub: "Pay every month" },
  sixMonth: { label: "6 Months", sub: "Total for 6 months", discount: "~5% off" },
  yearly: { label: "Yearly", sub: "Total for 12 months", discount: "~15% off" },
};

export function inferToolAudience(tool: Tool): ToolAudience {
  const t = `${tool.moneyUse} ${tool.description}`.toLowerCase();
  if (
    /client|agency|freelance|corporate|b2b|for business|sell to|manage \d|customer|practice|store|shop|restaurant|clinic|retail/i.test(
      t
    )
  ) {
    return "clients";
  }
  if (/self|own channel|personal|yourself|passive|faceless|affiliate|your |creator channel|solo/i.test(t)) {
    return "self";
  }
  return "solo";
}

function tagForUseCase(text: string): UseCaseTag {
  const t = text.toLowerCase();
  if (/client|agency|retainer|invoice|sell to|white-label|b2b/i.test(t)) return "Clients";
  if (/₹|money|monetiz|income|affiliate|earn|charge|freelance/i.test(t)) return "Earn";
  if (/setup|install|configure|onboard|train/i.test(t)) return "Setup";
  if (/scale|3×|batch|automate|faster|workflow|integrat|zapier|api/i.test(t)) return "Scale";
  if (/solo|side income|yourself|personal|evenings/i.test(t)) return "Solo";
  return "Save time";
}

function parseMonthlyUsd(priceHint: string, pricingType: ToolPricing): number {
  const s = priceHint.toLowerCase();
  if (/free|\$0|₹0|no cost/.test(s) && pricingType === "free") return 0;
  const m = s.match(/\$(\d+(?:\.\d+)?)\s*\+?\s*\/?\s*mo/);
  if (m) return parseFloat(m[1]);
  const m2 = s.match(/\$(\d+(?:\.\d+)?)/);
  if (m2) return parseFloat(m2[1]);
  const yr = s.match(/\$(\d+(?:\.\d+)?)\s*\/?\s*yr/);
  if (yr) return Math.round(parseFloat(yr[1]) / 12);
  if (/enterprise|custom|contact/i.test(s)) return 25;
  const defaults: Record<ToolPricing, number> = { free: 0, freemium: 19, paid: 39 };
  return defaults[pricingType] ?? 25;
}

function formatAllCurrencies(usd: number): CurrencyAmounts {
  if (usd === 0) {
    return { INR: "₹0", EUR: "€0.00", USD: "$0.00", AED: "AED 0.00" };
  }
  return {
    INR: `₹${Math.round(usd * FX.INR).toLocaleString("en-IN")}`,
    EUR: `€${(usd * FX.EUR).toFixed(2)}`,
    USD: `$${usd.toFixed(2)}`,
    AED: `AED ${(usd * FX.AED).toFixed(2)}`,
  };
}

export function buildPricingTiers(tool: Tool): PricingTier[] {
  const base = parseMonthlyUsd(tool.priceHint, tool.pricing);
  const isFree = tool.pricing === "free" || base === 0;
  const medium = isFree ? 0 : base;
  const premium = isFree ? 9 : Math.round(medium * 1.85);
  const enterprise = isFree ? 49 : Math.round(Math.max(base, 25) * 4.2);

  const defs = [
    {
      id: "medium" as const,
      label: "Individual — Medium",
      shortLabel: "Medium",
      description: "Core features for solo creators & small shops",
      accent: "#3b82f6",
      monthlyUsd: medium,
    },
    {
      id: "premium" as const,
      label: "Individual — Premium",
      shortLabel: "Premium",
      description: "More limits, exports & priority support",
      accent: "#8b5cf6",
      monthlyUsd: premium,
    },
    {
      id: "enterprise" as const,
      label: "Enterprise",
      shortLabel: "Enterprise",
      description: "Teams, API, SSO & volume licensing",
      accent: "#ec4899",
      monthlyUsd: enterprise,
    },
  ];

  return defs.map((d) => {
    const m = d.monthlyUsd;
    const six = Math.round(m * 6 * 0.95);
    const year = Math.round(m * 12 * 0.85);
    return {
      id: d.id,
      label: d.label,
      shortLabel: d.shortLabel,
      description: d.description,
      accent: d.accent,
      monthlyUsd: m,
      periods: {
        monthly: formatAllCurrencies(m),
        sixMonth: formatAllCurrencies(six),
        yearly: formatAllCurrencies(year),
      },
    };
  });
}

export function generateUseCases(tool: Tool, categoryKey: ToolCategory): UseCaseItem[] {
  const cat = CATEGORY_LABELS[categoryKey] || "Business";
  const name = tool.name;
  const desc = tool.description;
  const use = tool.moneyUse;
  const audience = inferToolAudience(tool);

  const seeds = [
    `Primary monetization: ${use}`,
    `Daily workflow automation with ${name}`,
    `Batch-process repetitive ${cat.toLowerCase()} tasks faster`,
    `Create client deliverables and charge per project`,
    `Build templates once, resell to multiple customers`,
    `Combine with free tools (Sheets, Canva) for ₹0 stack`,
    `Train team members — standardize quality across staff`,
    `A/B test outputs before publishing to clients`,
    `Export assets for WhatsApp / Instagram / YouTube`,
    `Document SOPs so freelancers can use the same tool`,
    `Integrate API/webhook with Zapier or n8n`,
    `Use AI drafts — human review for premium pricing`,
    `Offer setup service: install + configure for local shops`,
    `Monthly retainer: manage tool + reporting for 5 clients`,
    `Reduce outsourcing — keep margin in-house`,
    `Localize content (Hindi/regional) with AI assist`,
    `Track ROI: time saved × your hourly rate`,
    `Upsell premium tier after free trial results`,
    `Bundle with related tools in your service package`,
    `Scale output 3× without hiring full-time staff`,
  ];

  const audienceExtra: Record<ToolAudience, string[]> = {
    clients: [
      `Agency model: ${name} for 3–10 client accounts`,
      `Invoice clients for “AI-powered ${cat}” line item`,
      `White-label reports using ${name} exports`,
    ],
    self: [
      `Grow personal brand — ${cat} content calendar`,
      `Affiliate/referral income tied to ${name} niche`,
      `Passive product: templates made with ${name}`,
    ],
    solo: [
      `Solo business — no employees, full margin`,
      `Side income evenings/weekends with ${name}`,
      `Productized service: fixed price packages`,
    ],
  };

  const fromDesc = desc
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 12);

  const merged = [...seeds, ...audienceExtra[audience], ...fromDesc.map((s) => `${name}: ${s}`)];

  const unique: string[] = [];
  const seen = new Set<string>();
  for (const item of merged) {
    const key = item.slice(0, 40).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
    if (unique.length >= 20) break;
  }
  while (unique.length < 20) {
    unique.push(`${name} — advanced use #${unique.length + 1} in ${cat}`);
  }

  return unique.slice(0, 20).map((text, i) => ({
    num: i + 1,
    text,
    tag: tagForUseCase(text),
  }));
}

export function audienceLabel(aud: ToolAudience): string {
  if (aud === "clients") return "With clients";
  if (aud === "self") return "Self promotion";
  return "Solo / no clients";
}

export function getAmountForPeriod(
  tier: PricingTier,
  period: BillingPeriod,
  currency: CurrencyCode
): string {
  return tier.periods[period][currency];
}
