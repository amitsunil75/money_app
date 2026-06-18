/** Pricing tier for an AI tool */
export type ToolPricing = "free" | "paid" | "freemium";

/** Single AI tool entry — maps from legacy { n, p, d, u, $ } */
export interface Tool {
  id: string;
  name: string;
  pricing: ToolPricing;
  description: string;
  moneyUse: string;
  priceHint: string;
  category: ToolCategory;
}

export type ToolCategory =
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

export interface ToolCategoryMeta {
  key: ToolCategory;
  label: string;
  icon: string;
  description?: string;
}

/** Legacy raw shape from tools-data.js */
export interface LegacyToolRow {
  n: string;
  p: ToolPricing;
  d: string;
  u: string;
  $: string;
}

export function legacyToolToModel(
  row: LegacyToolRow,
  category: ToolCategory,
  index: number
): Tool {
  const slug = row.n
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return {
    id: `${category}-${index}-${slug}`,
    name: row.n,
    pricing: row.p,
    description: row.d,
    moneyUse: row.u,
    priceHint: row.$,
    category,
  };
}
