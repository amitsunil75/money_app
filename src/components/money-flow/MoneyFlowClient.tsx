"use client";

import { useMemo, useState } from "react";
import type { ClientType, FlowTier, MoneyFlowSector } from "@/lib/models";
import { CLIENT_TYPE_META } from "@/lib/models";
import { MermaidDiagram } from "@/components/MermaidDiagram";

interface Props {
  sectors: MoneyFlowSector[];
}

export function MoneyFlowClient({ sectors }: Props) {
  const [sectorKey, setSectorKey] = useState(sectors[0]?.key ?? "marketing");
  const [tier, setTier] = useState<FlowTier | "all">("all");
  const [clientType, setClientType] = useState<ClientType | "all">("all");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const sector = sectors.find((s) => s.key === sectorKey)!;

  const paths = useMemo(() => {
    let list = sector.paths;
    if (tier !== "all") list = list.filter((p) => p.tier === tier);
    if (clientType !== "all") list = list.filter((p) => p.clientType === clientType);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.steps.some((s) => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [sector, tier, clientType, search]);

  const grouped = useMemo(() => {
    if (clientType !== "all") return { all: paths };
    const order: ClientType[] = ["clients", "no-clients", "self-promotion"];
    const g: Partial<Record<ClientType, typeof paths>> = {};
    for (const k of order) {
      const items = paths.filter((p) => p.clientType === k);
      if (items.length) g[k] = items;
    }
    return g;
  }, [paths, clientType]);

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-5">
        <p className="mb-3 text-sm text-slate-400">
          <strong className="text-slate-200">Step 1:</strong> Select category →{" "}
          <strong className="text-slate-200">Step 2:</strong> Browse flows →{" "}
          <strong className="text-slate-200">Show flow diagram</strong> → Minimize
        </p>
        <div className="flex flex-wrap gap-2">
          {sectors.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => {
                setSectorKey(s.key);
                setExpandedId(null);
              }}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                sectorKey === s.key
                  ? "bg-blue-600 text-white"
                  : "border border-slate-600 text-slate-300 hover:border-blue-500"
              }`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-5">
        <h2 className="text-xl font-semibold">
          {sector.icon} {sector.label}
        </h2>
        <p className="mt-1 text-slate-400">{sector.description}</p>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div>
            <h3 className="mb-2 text-sm font-medium text-slate-300">Master money flow</h3>
            <MermaidDiagram chart={sector.masterMermaid} />
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium text-slate-300">Revenue split</h3>
            <div className="space-y-2">
              {sector.revenue.map((r) => (
                <div key={r.label} className="flex items-center gap-2 text-sm">
                  <span className="w-36 shrink-0 text-slate-400">{r.label}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-700">
                    <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.color }} />
                  </div>
                  <span className="w-10 text-right text-slate-300">{r.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {(["all", "free", "low", "medium", "high"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              className={`rounded-lg px-3 py-1 text-xs font-medium ${
                tier === t ? "bg-blue-600 text-white" : "border border-slate-600 text-slate-400"
              }`}
            >
              {t === "all" ? "All investment" : t}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {(["all", "clients", "no-clients", "self-promotion"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setClientType(c)}
              className={`rounded-lg px-3 py-1 text-xs font-medium ${
                clientType === c ? "bg-amber-600/80 text-white" : "border border-slate-600 text-slate-400"
              }`}
            >
              {c === "all" ? "All types" : CLIENT_TYPE_META[c].label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-medium">Income flows ({paths.length})</h3>
          <input
            type="search"
            placeholder="Search flows…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 px-3 py-1.5 text-sm text-slate-200"
          />
        </div>

        <div className="mt-4 space-y-3">
          {Object.entries(grouped).map(([groupKey, groupPaths]) => (
            <div key={groupKey}>
              {groupKey !== "all" && CLIENT_TYPE_META[groupKey as ClientType] && (
                <div
                  className="mb-2 border-l-4 pl-3 text-sm font-medium"
                  style={{ borderColor: CLIENT_TYPE_META[groupKey as ClientType].color }}
                >
                  {CLIENT_TYPE_META[groupKey as ClientType].label}
                  <span className="ml-2 font-normal text-slate-500">
                    {CLIENT_TYPE_META[groupKey as ClientType].description}
                  </span>
                </div>
              )}
              {groupPaths!.map((p) => {
                const open = expandedId === p.id;
                return (
                  <article
                    key={p.id}
                    className={`rounded-xl border transition ${
                      open ? "border-blue-500 bg-slate-800/80" : "border-slate-700 bg-slate-900/40"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3 p-4">
                      <span className="rounded bg-blue-500/20 px-2 py-0.5 text-xs font-bold text-blue-400">
                        #{p.id}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold">{p.title}</h4>
                        <div className="mt-1 flex flex-wrap gap-2">
                          <span className="rounded px-2 py-0.5 text-xs" style={{ background: `${p.tierColor}22`, color: p.tierColor }}>
                            {p.tierLabel}
                          </span>
                          <span className="rounded px-2 py-0.5 text-xs" style={{ background: `${p.clientTypeColor}22`, color: p.clientTypeColor }}>
                            {p.clientTypeLabel}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                        <span>{p.investment}</span>
                        <span>{p.time}</span>
                        <span className="text-emerald-400">{p.income}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedId(open ? null : p.id)}
                        className="rounded-lg border border-blue-500/50 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-400 hover:bg-blue-500 hover:text-white"
                      >
                        {open ? "▼ Minimize" : "▶ Show flow diagram"}
                      </button>
                    </div>
                    {open && (
                      <div className="border-t border-slate-700 p-4 space-y-4">
                        <div className="grid gap-3 sm:grid-cols-5 text-sm">
                          <div><span className="text-slate-500">Investment</span><p className="font-medium">{p.investment}</p></div>
                          <div><span className="text-slate-500">Build</span><p className="font-medium">{p.time}</p></div>
                          <div><span className="text-slate-500">Income</span><p className="font-medium text-emerald-400">{p.income}</p></div>
                          <div><span className="text-slate-500">ROI</span><p className="font-medium text-amber-400">{p.roi}</p></div>
                          <div><span className="text-slate-500">Difficulty</span><p className="font-medium">{p.difficulty}</p></div>
                        </div>
                        <div className="grid gap-4 lg:grid-cols-2">
                          <div>
                            <h5 className="mb-2 text-sm font-medium">Money flow diagram</h5>
                            <MermaidDiagram chart={p.mermaid} />
                          </div>
                          <div>
                            <h5 className="mb-2 text-sm font-medium">Build timeline</h5>
                            <ul className="space-y-3 text-sm">
                              {p.timeline.map((phase) => (
                                <li key={phase.period} className="rounded-lg border border-slate-700 p-3">
                                  <strong>{phase.period}</strong>
                                  <ul className="mt-1 list-disc pl-4 text-slate-400">
                                    {phase.tasks.map((t) => (
                                      <li key={t}>{t}</li>
                                    ))}
                                  </ul>
                                  {phase.milestone && (
                                    <p className="mt-1 text-xs text-amber-400">🎯 {phase.milestone}</p>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {p.tools.map((t) => (
                            <span key={t} className="rounded bg-blue-500/10 px-2 py-0.5 text-xs text-blue-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
