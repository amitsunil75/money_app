"use client";

import { useMemo, useState } from "react";
import type { ClientType, FlowTier, MoneyFlowSector } from "@/lib/models";
import { CLIENT_TYPE_META } from "@/lib/models";
import { MermaidDiagram } from "@/components/MermaidDiagram";

interface Props {
  sectors: MoneyFlowSector[];
}

export function MoneyFlowSection({ sectors }: Props) {
  const [currentSector, setCurrentSector] = useState<string | null>(null);
  const [tierFilter, setTierFilter] = useState<FlowTier | "all">("all");
  const [clientTypeFilter, setClientTypeFilter] = useState<ClientType | "all">("all");
  const [flowSearchQuery, setFlowSearchQuery] = useState("");
  const [expandedPathId, setExpandedPathId] = useState<number | null>(null);

  const sector = sectors.find((s) => s.key === currentSector);

  const paths = useMemo(() => {
    if (!sector) return [];
    let list = sector.paths;
    if (tierFilter !== "all") list = list.filter((p) => p.tier === tierFilter);
    if (clientTypeFilter !== "all") list = list.filter((p) => p.clientType === clientTypeFilter);
    if (flowSearchQuery) {
      const q = flowSearchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.steps.some((s) => s.toLowerCase().includes(q)) ||
          p.investment.toLowerCase().includes(q) ||
          p.clientTypeLabel.toLowerCase().includes(q)
      );
    }
    return list;
  }, [sector, tierFilter, clientTypeFilter, flowSearchQuery]);

  const byType = useMemo(() => {
    if (!sector) return { clients: 0, "no-clients": 0, "self-promotion": 0 };
    return {
      clients: sector.paths.filter((p) => p.clientType === "clients").length,
      "no-clients": sector.paths.filter((p) => p.clientType === "no-clients").length,
      "self-promotion": sector.paths.filter((p) => p.clientType === "self-promotion").length,
    };
  }, [sector]);

  function groupByClientType(list: typeof paths) {
    const order: ClientType[] = ["clients", "no-clients", "self-promotion"];
    const g: Partial<Record<ClientType, typeof paths>> = {};
    order.forEach((k) => {
      const items = list.filter((p) => p.clientType === k);
      if (items.length) g[k] = items;
    });
    return g;
  }

  const grouped =
    clientTypeFilter === "all" ? groupByClientType(paths) : ({ all: paths } as Record<string, typeof paths>);

  function selectSector(key: string) {
    setCurrentSector(key);
    setExpandedPathId(null);
    setTimeout(() => {
      document.getElementById("flowStep2")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  function renderExpanded(path: (typeof paths)[0]) {
    return (
      <div className="flow-expanded-panel">
        <div className="modal-stats-grid compact-stats">
          <div className="modal-stat">
            <span className="modal-stat-label">Investment</span>
            <strong>{path.investment}</strong>
          </div>
          <div className="modal-stat">
            <span className="modal-stat-label">Build time</span>
            <strong>{path.time}</strong>
          </div>
          <div className="modal-stat">
            <span className="modal-stat-label">First income</span>
            <strong>{path.firstIncome}</strong>
          </div>
          <div className="modal-stat">
            <span className="modal-stat-label">Income</span>
            <strong className="stat-green">{path.income}</strong>
          </div>
          <div className="modal-stat">
            <span className="modal-stat-label">ROI</span>
            <strong className="stat-gold">{path.roi}</strong>
          </div>
        </div>
        <div className="modal-grid-2">
          <div className="modal-section">
            <h4>📊 Money flow diagram</h4>
            <MermaidDiagram chart={path.mermaid} className="mermaid-container inline-diagram" />
          </div>
          <div className="modal-section">
            <h4>📅 Build timeline</h4>
            <div className="build-timeline compact-timeline">
              {path.timeline.map((phase) => (
                <div className="timeline-phase" key={phase.period}>
                  <div className="timeline-marker" />
                  <div className="timeline-content">
                    <strong>{phase.period}</strong>
                    <ul>
                      {phase.tasks.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {phase.milestone && (
                      <span className="timeline-milestone">🎯 {phase.milestone}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="modal-grid-2">
          <div className="modal-section">
            <h4>💵 Investment breakdown</h4>
            <ul className="invest-list">
              {path.investBreakdown.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="modal-section">
            <h4>🛠 AI tools</h4>
            <div className="flow-tools">
              {path.tools.map((t) => (
                <span className="flow-tool-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="btn-minimize"
          onClick={() => setExpandedPathId(null)}
        >
          ▲ Minimize — show other flows
        </button>
      </div>
    );
  }

  return (
    <section id="money-flow" className="section flow-section">
      <div className="flow-hero">
        <h2>Money Flow — Business Income Builder</h2>
        <p className="section-note">
          <strong>Step 1:</strong> Select category → <strong>Step 2:</strong> All flows listed by type →{" "}
          <strong>Click</strong> Show flow diagram → <strong>Minimize</strong> to browse others
        </p>
      </div>

      <div id="flowStep1" className={`flow-step-box${currentSector ? " step-done" : ""}`}>
        <span className="step-badge">Step 1</span>
        <h3>Choose your business category</h3>
        <div className="flow-controls">
          <select
            id="sectorSelect"
            className="sector-select"
            aria-label="Select business sector"
            value={currentSector ?? ""}
            onChange={(e) => e.target.value && selectSector(e.target.value)}
          >
            <option value="">— Step 1: Select category —</option>
            {sectors.map((s) => (
              <option key={s.key} value={s.key}>
                {s.icon} {s.label}
              </option>
            ))}
          </select>
        </div>
        <div id="sectorChips" className="sector-chips">
          {sectors.map((s) => (
            <button
              key={s.key}
              type="button"
              className={`sector-chip${currentSector === s.key ? " active" : ""}`}
              onClick={() => selectSector(s.key)}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>

      {sector && (
        <div id="flowStep2" className="flow-step-box">
          <span className="step-badge">Step 2</span>
          <div className="flow-overview">
            <h3 id="sectorTitle">
              {sector.icon} {sector.label}
            </h3>
            <p id="sectorDesc" className="sector-desc">
              {sector.description}
            </p>
          </div>

          <div className="flow-diagrams-row">
            <div className="flow-diagram-box">
              <h4 className="diagram-label">Category master money flow</h4>
              <MermaidDiagram chart={sector.masterMermaid} />
            </div>
            <div className="flow-diagram-box chart-box">
              <div id="revenueChart">
                <h3 className="chart-title">Revenue split — {sector.label}</h3>
                <div className="bar-chart">
                  {sector.revenue.map((r) => (
                    <div className="bar-row" key={r.label}>
                      <span className="bar-label">{r.label}</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${r.pct}%`, background: r.color }} />
                      </div>
                      <span className="bar-pct">{r.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="tier-filters">
            <span className="filter-label">Investment:</span>
            {(["all", "free", "low", "medium", "high"] as const).map((t) => (
              <button
                key={t}
                type="button"
                className={`tier-filter-btn${tierFilter === t ? " active" : ""}${t === "high" ? " tier-high" : ""}`}
                onClick={() => {
                  setTierFilter(t);
                  setExpandedPathId(null);
                }}
              >
                {t === "all" ? "All" : t === "free" ? "₹0 Free" : t === "high" ? "🚀 High capital" : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div className="tier-filters client-filters">
            <span className="filter-label">Flow type:</span>
            {(["all", "clients", "no-clients", "self-promotion"] as const).map((c) => (
              <button
                key={c}
                type="button"
                className={`client-filter-btn${clientTypeFilter === c ? " active" : ""}`}
                onClick={() => {
                  setClientTypeFilter(c);
                  setExpandedPathId(null);
                }}
              >
                {c === "all"
                  ? "All types"
                  : c === "clients"
                    ? "👥 With clients"
                    : c === "no-clients"
                      ? "🏠 Without clients"
                      : "📣 Self promotion"}
              </button>
            ))}
          </div>

          <div className="paths-header">
            <h3>All income flows — click Show flow diagram</h3>
            <input
              type="search"
              id="flowSearch"
              className="flow-search-inline"
              placeholder="Search flows…"
              aria-label="Search flows"
              value={flowSearchQuery}
              onChange={(e) => {
                setFlowSearchQuery(e.target.value);
                setExpandedPathId(null);
              }}
            />
            <span id="pathCount" className="path-count">
              {paths.length} flows · 👥{byType.clients} 🏠{byType["no-clients"]} 📣{byType["self-promotion"]}
            </span>
          </div>

          <div id="incomePathsGrid" className="flow-accordion-list">
            {paths.length === 0 ? (
              <p className="no-results">No flows match filters.</p>
            ) : (
              Object.entries(grouped).map(([groupKey, groupPaths]) => {
                const meta = groupKey !== "all" ? CLIENT_TYPE_META[groupKey as ClientType] : null;
                const cards = groupPaths!.map((p) => {
                  const isOpen = expandedPathId === p.id;
                  return (
                    <article
                      key={p.id}
                      className={`flow-accordion${isOpen ? " expanded" : ""}`}
                      data-path-id={p.id}
                    >
                      <div className="flow-accordion-header">
                        <span className="flow-path-num">#{p.id}</span>
                        <div className="flow-accordion-title-wrap">
                          <h4 className="flow-path-title">{p.title}</h4>
                          <div className="flow-badges-row">
                            <span
                              className="flow-tier-badge"
                              style={{ background: `${p.tierColor}22`, color: p.tierColor }}
                            >
                              {p.tierLabel}
                            </span>
                            <span
                              className="flow-tier-badge"
                              style={{ background: `${p.clientTypeColor}22`, color: p.clientTypeColor }}
                            >
                              {p.clientTypeLabel}
                            </span>
                          </div>
                        </div>
                        <div className="flow-quick-stats horizontal">
                          <span>💵 {p.investment}</span>
                          <span>⏱ {p.time}</span>
                          <span>💰 {p.income}</span>
                        </div>
                        <button
                          type="button"
                          className={`btn-show-flow${isOpen ? " active" : ""}`}
                          onClick={() => setExpandedPathId(isOpen ? null : p.id)}
                        >
                          {isOpen ? "▼ Flow open" : "▶ Show flow diagram"}
                        </button>
                      </div>
                      {isOpen && renderExpanded(p)}
                    </article>
                  );
                });

                if (groupKey === "all") return <div key="all">{cards}</div>;
                return (
                  <div className="flow-group" key={groupKey}>
                    {meta && (
                      <div className="flow-group-header" style={{ borderColor: meta.color }}>
                        <span>
                          {groupKey === "clients" && "👥 "}
                          {groupKey === "no-clients" && "🏠 "}
                          {groupKey === "self-promotion" && "📣 "}
                          {meta.label}
                        </span>
                        <span className="flow-group-desc">{meta.description}</span>
                      </div>
                    )}
                    {cards}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </section>
  );
}
