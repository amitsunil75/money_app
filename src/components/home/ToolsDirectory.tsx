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

  const goToCategory = (cat: ToolCategory) => {
    router.push(`/tools/${cat}`);
    setView({ type: "tools", category: cat });
  };

  return (
    <nav className="sticky-nav" aria-label="Main navigation">
      <div className="container nav-shell">
        <div className="nav-primary-row">
          <div className="nav-primary-tabs">
            <button
              type="button"
              className={`nav-link-btn nav-tab${view.type === "flow" ? " nav-active" : ""}`}
              onClick={() => {
                router.push("/");
                setView({ type: "flow" });
              }}
            >
              💰 Money Flow
            </button>
            <button
              type="button"
              className={`nav-link-btn nav-tab${view.type === "guide" ? " nav-active" : ""}`}
              onClick={() => {
                router.push("/");
                setView({ type: "guide" });
              }}
            >
              Money Guide
            </button>
          </div>

          <label className="nav-mobile-category">
            <span className="sr-only">AI Tools category</span>
            <select
              className="nav-category-select"
              aria-label="AI Tools category"
              value={view.type === "tools" ? view.category : ""}
              onChange={(e) => goToCategory(e.target.value as ToolCategory)}
            >
              <option value="" disabled>
                AI Tools category…
              </option>
              {TOOL_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.icon} {CATEGORY_LABELS[cat.key] || cat.label}
                </option>
              ))}
            </select>
          </label>

          <input
            type="search"
            id="globalSearch"
            className="nav-search"
            placeholder="Search tools…"
            aria-label="Search tools"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="nav-category-scroll" role="tablist" aria-label="AI Tools categories">
          {TOOL_CATEGORIES.map((cat) => {
            const active = view.type === "tools" && view.category === cat.key;
            const label = CATEGORY_LABELS[cat.key] || cat.label;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`nav-link-btn nav-cat-btn${active ? " nav-active" : ""}`}
                onClick={() => goToCategory(cat.key)}
              >
                {cat.icon} {label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
