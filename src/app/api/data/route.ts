import { NextResponse } from "next/server";
import { getAllSectors, getSector, getToolsByCategory, TOOL_CATEGORIES } from "@/lib/repositories/data";
import type { SectorKey, ToolCategory } from "@/lib/models";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sector = searchParams.get("sector") as SectorKey | null;
  const tools = searchParams.get("tools") as ToolCategory | null;

  if (tools) {
    return NextResponse.json({
      category: tools,
      tools: getToolsByCategory(tools),
    });
  }

  if (sector) {
    const data = getSector(sector);
    if (!data) return NextResponse.json({ error: "Sector not found" }, { status: 404 });
    return NextResponse.json(data);
  }

  return NextResponse.json({
    sectors: getAllSectors().map((s) => ({
      key: s.key,
      label: s.label,
      icon: s.icon,
      pathCount: s.paths.length,
    })),
    toolCategories: TOOL_CATEGORIES,
  });
}
