import type {
  IncomePath,
  MoneyFlowSector,
  SectorKey,
  Tool,
  ToolCategory,
  ToolCategoryMeta,
} from "@/lib/models";
import { enrichPath, enrichSector } from "@/lib/services/enrich-flows";
import type { RawIncomePath, RawMoneyFlowSector } from "@/lib/models";
import { legacyToolToModel, type LegacyToolRow } from "@/lib/models/tool";

import sectorsJson from "@/data/sectors.json";
import marketingPathsJson from "@/data/marketing-paths.json";
import toolsVideo from "@/data/tools/video.json";
import toolsMarketing from "@/data/tools/marketing.json";
import toolsBranding from "@/data/tools/branding.json";
import toolsPhoto from "@/data/tools/photo.json";
import toolsCoding from "@/data/tools/coding.json";
import toolsBeauty from "@/data/tools/beauty.json";
import toolsShopping from "@/data/tools/shopping.json";
import toolsHealthcare from "@/data/tools/healthcare.json";
import toolsDentistry from "@/data/tools/dentistry.json";
import toolsPsychiatry from "@/data/tools/psychiatry.json";
import toolsGeneral from "@/data/tools/general.json";
import toolsRetail from "@/data/tools/retail.json";
import toolsRestaurant from "@/data/tools/restaurant.json";
import toolsPetClinic from "@/data/tools/pet-clinic.json";
import toolsPharmacy from "@/data/tools/pharmacy.json";
import toolsSmallClinic from "@/data/tools/small-clinic.json";
import toolsHomeServices from "@/data/tools/home-services.json";
import toolsGrocery from "@/data/tools/grocery.json";
import toolsShopFinance from "@/data/tools/shop-finance.json";

const TOOL_FILES: Record<ToolCategory, LegacyToolRow[]> = {
  video: toolsVideo as LegacyToolRow[],
  marketing: toolsMarketing as LegacyToolRow[],
  branding: toolsBranding as LegacyToolRow[],
  photo: toolsPhoto as LegacyToolRow[],
  coding: toolsCoding as LegacyToolRow[],
  beauty: toolsBeauty as LegacyToolRow[],
  shopping: toolsShopping as LegacyToolRow[],
  healthcare: toolsHealthcare as LegacyToolRow[],
  dentistry: toolsDentistry as LegacyToolRow[],
  psychiatry: toolsPsychiatry as LegacyToolRow[],
  general: toolsGeneral as LegacyToolRow[],
  retail: toolsRetail as LegacyToolRow[],
  restaurant: toolsRestaurant as LegacyToolRow[],
  "pet-clinic": toolsPetClinic as LegacyToolRow[],
  pharmacy: toolsPharmacy as LegacyToolRow[],
  "small-clinic": toolsSmallClinic as LegacyToolRow[],
  "home-services": toolsHomeServices as LegacyToolRow[],
  grocery: toolsGrocery as LegacyToolRow[],
  "shop-finance": toolsShopFinance as LegacyToolRow[],
};

export function isToolCategory(key: string): key is ToolCategory {
  return key in TOOL_FILES;
}

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  { key: "video", label: "Video AI", icon: "🎬" },
  { key: "marketing", label: "Marketing AI", icon: "📣" },
  { key: "branding", label: "Branding AI", icon: "🎨" },
  { key: "photo", label: "Photo AI", icon: "📷" },
  { key: "coding", label: "Coding AI", icon: "💻" },
  { key: "beauty", label: "Beauty AI", icon: "💄" },
  { key: "shopping", label: "Shopping AI", icon: "🛒" },
  { key: "healthcare", label: "Healthcare AI", icon: "🏥" },
  { key: "dentistry", label: "Dentistry AI", icon: "🦷" },
  { key: "psychiatry", label: "Psychiatry AI", icon: "🧠" },
  { key: "general", label: "General AI", icon: "⚡" },
  { key: "retail", label: "Retail & Shop", icon: "🏪" },
  { key: "restaurant", label: "Restaurant", icon: "🍽️" },
  { key: "pet-clinic", label: "Pet Clinic", icon: "🐾" },
  { key: "pharmacy", label: "Pharmacy", icon: "💊" },
  { key: "small-clinic", label: "Small Clinic", icon: "🩺" },
  { key: "home-services", label: "Home Services", icon: "🔧" },
  { key: "grocery", label: "Grocery & Kirana", icon: "🛒" },
  { key: "shop-finance", label: "Shop Finance", icon: "💳" },
];

const sectorMeta = sectorsJson as Record<string, RawMoneyFlowSector>;

function buildSectors(): Record<SectorKey, MoneyFlowSector> {
  const keys = Object.keys(sectorMeta) as SectorKey[];
  const result = {} as Record<SectorKey, MoneyFlowSector>;

  for (const key of keys) {
    const meta = sectorMeta[key];
    let paths: RawIncomePath[] = meta.paths || [];

    if (key === "marketing") {
      paths = marketingPathsJson as RawIncomePath[];
    }

    result[key] = enrichSector(key, meta, paths);
  }

  return result;
}

let _sectors: Record<SectorKey, MoneyFlowSector> | null = null;

export function getAllSectors(): MoneyFlowSector[] {
  if (!_sectors) _sectors = buildSectors();
  return Object.values(_sectors);
}

export function getSector(key: SectorKey): MoneyFlowSector | undefined {
  if (!_sectors) _sectors = buildSectors();
  return _sectors[key];
}

export function getSectorPaths(
  key: SectorKey,
  filters?: { tier?: string; clientType?: string; search?: string }
): IncomePath[] {
  const sector = getSector(key);
  if (!sector) return [];

  let paths = sector.paths;
  if (filters?.tier && filters.tier !== "all") {
    paths = paths.filter((p) => p.tier === filters.tier);
  }
  if (filters?.clientType && filters.clientType !== "all") {
    paths = paths.filter((p) => p.clientType === filters.clientType);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    paths = paths.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.steps.some((s) => s.toLowerCase().includes(q))
    );
  }
  return paths;
}

export function getPath(sectorKey: SectorKey, pathId: number): IncomePath | undefined {
  return getSector(sectorKey)?.paths.find((p) => p.id === pathId);
}

function buildTools(): Tool[] {
  const all: Tool[] = [];
  for (const [cat, rows] of Object.entries(TOOL_FILES) as [ToolCategory, LegacyToolRow[]][]) {
    rows.forEach((row, i) => all.push(legacyToolToModel(row, cat, i)));
  }
  return all;
}

let _tools: Tool[] | null = null;

export function getAllTools(): Tool[] {
  if (!_tools) _tools = buildTools();
  return _tools;
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return getAllTools().filter((t) => t.category === category);
}

export function searchTools(query: string, category?: ToolCategory): Tool[] {
  const q = query.toLowerCase();
  return getAllTools().filter((t) => {
    if (category && t.category !== category) return false;
    return (
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.moneyUse.toLowerCase().includes(q)
    );
  });
}

/** Create a new path object — use when adding flows via admin or scripts */
export function createIncomePath(
  input: Omit<RawIncomePath, "id"> & { id?: number },
  sectorKey: SectorKey,
  id: number
): IncomePath {
  return enrichPath({ ...input, id }, sectorKey, id);
}

/** Create a new tool — typed helper for future CMS/admin */
export function createTool(
  input: Omit<Tool, "id" | "category">,
  category: ToolCategory,
  index: number
): Tool {
  const slug = input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...input, id: `${category}-${index}-${slug}`, category };
}
