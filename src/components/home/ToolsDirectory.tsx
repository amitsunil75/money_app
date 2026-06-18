"use client";

import { useRouter } from "next/navigation";
import type { ToolCategory } from "@/lib/models";
import { TOOL_CATEGORIES } from "@/lib/repositories/data";
import { CATEGORY_LABELS } from "@/lib/services/tool-details";

export type AppView =
  | { type: "flow" }
  | { type: "guide" }
  | { type: "tools"; category: ToolCategory };

export function StickyNav({
  view,
  setView,
  searchQuery,
  onSearchChange,
}: {
  view: AppView;
  setView: (v: AppView) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}) {
  const router = useRouter();

  const handleSearch = (q: string) => {
    onSearchChange(q);
    if (q.trim() && view.type !== "tools") {
      router.push("/tools/general");
      setView({ type: "tools", category: "general" });
    }
  };

  return (
    <nav className="sticky-nav">
      <div className="container nav-inner">
        <button
          type="button"
          className={`nav-link-btn${view.type === "flow" ? " nav-active" : ""}`}
          onClick={() => {
            router.push("/");
            setView({ type: "flow" });
          }}
        >
          💰 Money Flow
        </button>
        <button
          type="button"
          className={`nav-link-btn${view.type === "guide" ? " nav-active" : ""}`}
          onClick={() => {
            router.push("/");
            setView({ type: "guide" });
          }}
        >
          Money Guide
        </button>
        {TOOL_CATEGORIES.map((cat) => {
          const active = view.type === "tools" && view.category === cat.key;
          const label = CATEGORY_LABELS[cat.key] || cat.label;
          return (
            <button
              key={cat.key}
              type="button"
              className={`nav-link-btn${active ? " nav-active" : ""}`}
              onClick={() => {
                router.push(`/tools/${cat.key}`);
                setView({ type: "tools", category: cat.key });
              }}
            >
              AI Tools ({label})
            </button>
          );
        })}
        <input
          type="search"
          id="globalSearch"
          placeholder="Search tools…"
          aria-label="Search tools"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>
    </nav>
  );
}
