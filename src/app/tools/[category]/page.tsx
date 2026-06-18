import { notFound } from "next/navigation";
import { AppShell } from "@/components/home/AppShell";
import { isToolCategory, TOOL_CATEGORIES } from "@/lib/repositories/data";
import type { ToolCategory } from "@/lib/models";

export function generateStaticParams() {
  return TOOL_CATEGORIES.map((cat) => ({ category: cat.key }));
}

export default async function ToolsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!isToolCategory(category)) {
    notFound();
  }

  return (
    <AppShell initialView={{ type: "tools", category: category as ToolCategory }} />
  );
}
