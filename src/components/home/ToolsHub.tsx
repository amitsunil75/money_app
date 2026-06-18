"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ToolDetailPanel } from "@/components/home/ToolDetailPanel";
import type { Tool, ToolCategory, ToolPricing } from "@/lib/models";
import { TOOL_CATEGORIES } from "@/lib/repositories/data";
import {
  CODING_STACKS,
  fitLabel,
  getTopPicksForStack,
  inferCodingStackFit,
  matchesCodingStack,
  sortByStackFit,
  STACK_GUIDANCE,
  stackFilterSummary,
  type CodingStack,
} from "@/lib/services/coding-stack";
import { CATEGORY_LABELS, inferToolAudience } from "@/lib/services/tool-details";

type PriceFilter = ToolPricing | "all";
type AudienceFilter = "all" | "with-clients" | "no-clients" | "self-promotion";

function badgeClass(p: ToolPricing) {
  if (p === "free") return "badge-free";
  if (p === "paid") return "badge-paid";
  return "badge-freemium";
}

function badgeLabel(p: ToolPricing) {
  if (p === "free") return "Free";
  if (p === "paid") return "Paid";
  return "Freemium";
}

function matchesAudience(tool: Tool, filter: AudienceFilter): boolean {
  if (filter === "all") return true;
  const aud = inferToolAudience(tool);
  if (filter === "with-clients") return aud === "clients";
  if (filter === "no-clients") return aud === "solo";
  if (filter === "self-promotion") return aud === "self";
  return true;
}

interface Props {
  category: ToolCategory;
  tools: Tool[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: ToolCategory) => void;
  onBack: () => void;
}

export function ToolsHub({
  category,
  tools,
  searchQuery,
  onSearchChange,
  onCategoryChange,
  onBack,
}: Props) {
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("all");
  const [codingStack, setCodingStack] = useState<CodingStack>("all");
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [panelMinimized, setPanelMinimized] = useState(false);

  const isCoding = category === "coding";

  useEffect(() => {
    setSelectedTool(null);
    setPanelMinimized(false);
    setCodingStack("all");
  }, [category]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = tools.filter((tool) => {
      if (priceFilter !== "all" && tool.pricing !== priceFilter) return false;
      if (!matchesAudience(tool, audienceFilter)) return false;
      if (isCoding && !matchesCodingStack(tool, codingStack)) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.moneyUse.toLowerCase().includes(q) ||
        tool.priceHint.toLowerCase().includes(q)
      );
    });
    if (isCoding) list = sortByStackFit(list, codingStack);
    return list;
  }, [tools, searchQuery, priceFilter, audienceFilter, codingStack, isCoding]);

  const topPicks = useMemo(() => {
    if (!isCoding || codingStack === "all") return [];
    return getTopPicksForStack(tools, codingStack, 5);
  }, [isCoding, codingStack, tools]);

  const stackSummary = useMemo(() => {
    if (!isCoding || codingStack === "all") return "";
    return stackFilterSummary(codingStack, tools);
  }, [isCoding, codingStack, tools]);

  const closePanel = useCallback(() => {
    setSelectedTool(null);
    setPanelMinimized(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closePanel]);

  useEffect(() => {
    document.body.classList.toggle("td-panel-open", !!selectedTool && !panelMinimized);
    return () => document.body.classList.remove("td-panel-open");
  }, [selectedTool, panelMinimized]);

  const sectionMeta = TOOL_CATEGORIES.find((c) => c.key === category);
  const title = CATEGORY_LABELS[category] || sectionMeta?.label || category;

  return (
    <>
      <section id="tools-hub" className="section tools-hub-section">
        <div className="tools-hub-header">
          <div>
            <h2>AI Tools ({title})</h2>
            <p className="section-note">
              Click any tool to see <strong>20 useful ideas</strong> and <strong>estimated costs</strong> in ₹, €, $, AED.
            </p>
          </div>
          <button type="button" className="btn-back-flow" onClick={onBack}>
            ← Back to Money Flow
          </button>
        </div>

        <div className="tools-search-hero">
          <input
            type="search"
            className="hub-search-input"
            placeholder="Search tools by name, description, use case, or price…"
            aria-label="Search tools in category"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="tools-hub-controls">
          <label className="hub-control-label">
            Category
            <select
              className="hub-category-select"
              aria-label="Tool category"
              value={category}
              onChange={(e) => onCategoryChange(e.target.value as ToolCategory)}
            >
              {TOOL_CATEGORIES.map((c) => (
                <option key={c.key} value={c.key}>
                  {CATEGORY_LABELS[c.key]}
                </option>
              ))}
            </select>
          </label>

          <div className="hub-filter-group">
            <span className="filter-label">Price</span>
            {(["all", "free", "paid", "freemium"] as const).map((f) => (
              <button
                key={f}
                type="button"
                className={`hub-filter-btn${priceFilter === f ? " active" : ""}`}
                onClick={() => setPriceFilter(f)}
              >
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="hub-filter-group">
            <span className="filter-label">Use for</span>
            {(
              [
                ["all", "All"],
                ["with-clients", "👥 With clients"],
                ["no-clients", "🏠 Without clients"],
                ["self-promotion", "📣 Self promotion"],
              ] as const
            ).map(([f, label]) => (
              <button
                key={f}
                type="button"
                className={`hub-filter-btn${audienceFilter === f ? " active" : ""}`}
                onClick={() => setAudienceFilter(f)}
              >
                {label}
              </button>
            ))}
          </div>

          <span className="tools-hub-count">
            {filtered.length} of {tools.length} tools
          </span>
        </div>

        {isCoding && (
          <div className="coding-stack-panel">
            <div className="coding-stack-head">
              <span className="coding-stack-title">Filter by language / framework</span>
              <span className="coding-stack-sub">Sorted by best fit — universal IDEs work for all stacks</span>
            </div>
            <div className="coding-stack-filters">
              {CODING_STACKS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className={`coding-stack-btn${codingStack === s.key ? " active" : ""}`}
                  onClick={() => setCodingStack(s.key)}
                  title={s.tip}
                >
                  <span className="coding-stack-icon">{s.icon}</span>
                  {s.short}
                </button>
              ))}
            </div>
            {codingStack !== "all" && (
              <>
                <p className="coding-stack-summary">{stackSummary}</p>
                <p className="coding-stack-guidance">
                  <strong>Which tools are better?</strong> {STACK_GUIDANCE[codingStack]}
                </p>
                {topPicks.length > 0 && (
                  <div className="coding-top-picks">
                    <span className="coding-top-label">⭐ Top picks</span>
                    <ul className="coding-top-list">
                      {topPicks.map((t, i) => {
                        const fit = inferCodingStackFit(t);
                        const score = fit.scores[codingStack];
                        return (
                          <li key={t.id}>
                            <button
                              type="button"
                              className="coding-top-item"
                              onClick={() => {
                                setSelectedTool(t);
                                setPanelMinimized(false);
                              }}
                            >
                              <span className="coding-top-rank">{i + 1}</span>
                              <span className="coding-top-name">{t.name}</span>
                              <span className={`coding-fit-badge coding-fit--${score >= 9 ? "ex" : score >= 8 ? "gr" : "gd"}`}>
                                {fitLabel(score)} · {score}/10
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        <div className="tools-grid">
          {filtered.length === 0 ? (
            <p className="no-results">No tools match your search or filters.</p>
          ) : (
            filtered.map((tool) => {
              const aud = inferToolAudience(tool);
              const audTag =
                aud === "clients" ? "👥 Clients" : aud === "self" ? "📣 Self" : "🏠 Solo";
              const isSelected = selectedTool?.id === tool.id;
              const codingFit =
                isCoding && codingStack !== "all" ? inferCodingStackFit(tool) : null;
              const stackScore =
                codingFit && codingStack !== "all" ? codingFit.scores[codingStack] : null;
              return (
                <article
                  key={tool.id}
                  className={`tool-card tool-card-clickable${isSelected ? " tool-card--selected" : ""}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setSelectedTool(tool);
                    setPanelMinimized(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedTool(tool);
                      setPanelMinimized(false);
                    }
                  }}
                >
                  <div className="tool-header">
                    <span className="tool-name">{tool.name}</span>
                    <span className={`tool-badge ${badgeClass(tool.pricing)}`}>
                      {badgeLabel(tool.pricing)}
                    </span>
                  </div>
                  <p className="tool-desc">{tool.description}</p>
                  <p className="tool-use">💰 {tool.moneyUse}</p>
                  <p className="tool-price">{tool.priceHint}</p>
                  <span className="tool-audience-tag">{audTag}</span>
                  {isCoding && codingFit && (
                    <div className="tool-stack-row">
                      {codingStack !== "all" && stackScore != null && (
                        <span
                          className={`coding-fit-pill coding-fit--${stackScore >= 9 ? "ex" : stackScore >= 8 ? "gr" : "gd"}`}
                        >
                          {CODING_STACKS.find((s) => s.key === codingStack)?.icon}{" "}
                          {fitLabel(stackScore)} {stackScore}/10
                        </span>
                      )}
                      {codingFit.stacks.slice(0, 3).map((sk) => (
                        <span key={sk} className="tool-stack-chip">
                          {CODING_STACKS.find((s) => s.key === sk)?.icon}{" "}
                          {CODING_STACKS.find((s) => s.key === sk)?.short}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="tool-card-cta">View 20 uses &amp; pricing →</span>
                </article>
              );
            })
          )}
        </div>
      </section>

      {selectedTool && !panelMinimized && (
        <div
          className="tool-detail-backdrop"
          role="presentation"
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

      {selectedTool && (
        <ToolDetailPanel
          tool={selectedTool}
          category={category}
          minimized={panelMinimized}
          onClose={closePanel}
          onMinimize={() => setPanelMinimized(true)}
          onRestore={() => setPanelMinimized(false)}
        />
      )}
    </>
  );
}
