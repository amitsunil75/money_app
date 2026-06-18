"use client";

import { useMemo, useState } from "react";
import type { Tool, ToolCategory, ToolPricing } from "@/lib/models";
import {
  audienceLabel,
  buildPricingTiers,
  CURRENCY_META,
  generateUseCases,
  getAmountForPeriod,
  inferToolAudience,
  PERIOD_META,
  type BillingPeriod,
  type CurrencyCode,
  type UseCaseTag,
} from "@/lib/services/tool-details";
import "@/app/tool-detail.css";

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

const USE_TAG_CLASS: Record<UseCaseTag, string> = {
  Earn: "uc-tag-earn",
  "Save time": "uc-tag-time",
  Clients: "uc-tag-clients",
  Solo: "uc-tag-solo",
  Setup: "uc-tag-setup",
  Scale: "uc-tag-scale",
};

const CURRENCIES: CurrencyCode[] = ["INR", "EUR", "USD", "AED"];

interface Props {
  tool: Tool;
  category: ToolCategory;
  minimized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onRestore: () => void;
}

export function ToolDetailPanel({
  tool,
  category,
  minimized,
  onClose,
  onMinimize,
  onRestore,
}: Props) {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [activeTier, setActiveTier] = useState<"medium" | "premium" | "enterprise">("medium");

  const useCases = useMemo(() => generateUseCases(tool, category), [tool, category]);
  const tiers = useMemo(() => buildPricingTiers(tool), [tool]);
  const aud = inferToolAudience(tool);
  const selectedTier = tiers.find((t) => t.id === activeTier) ?? tiers[0];

  return (
    <aside
      className={`td-panel${minimized ? " td-panel--min" : ""}`}
      role="dialog"
      aria-labelledby="td-title"
    >
      <header className="td-header">
        <div className="td-header-main">
          <h2 id="td-title" className="td-title">
            {tool.name}
          </h2>
          <div className="td-header-chips">
            <span className={`tool-badge ${badgeClass(tool.pricing)}`}>{badgeLabel(tool.pricing)}</span>
            <span className={`td-audience td-audience--${aud}`}>{audienceLabel(aud)}</span>
          </div>
        </div>
        <div className="td-header-actions">
          {minimized ? (
            <button type="button" className="td-icon-btn" onClick={onRestore} title="Expand">
              ▲
            </button>
          ) : (
            <button type="button" className="td-icon-btn" onClick={onMinimize} title="Minimize">
              ▼
            </button>
          )}
          <button type="button" className="td-icon-btn td-icon-btn--close" onClick={onClose} title="Close">
            ✕
          </button>
        </div>
      </header>

      {!minimized && (
        <div className="td-body">
          <section className="td-intro">
            <p className="td-desc">{tool.description}</p>
            <div className="td-money-box">
              <span className="td-money-label">How to make money</span>
              <p>{tool.moneyUse}</p>
            </div>
            <p className="td-hint">
              Official hint: <strong>{tool.priceHint}</strong>
            </p>
          </section>

          <section className="td-section">
            <div className="td-section-head">
              <span className="td-section-icon">✨</span>
              <div>
                <h3>20 useful things you can do</h3>
                <p>Practical ways to earn, save time, or serve clients with this tool</p>
              </div>
              <span className="td-count-pill">20</span>
            </div>
            <ul className="td-use-grid">
              {useCases.map((uc) => (
                <li key={uc.num} className="td-use-card">
                  <span className="td-use-num">{uc.num}</span>
                  <div className="td-use-content">
                    <span className={`td-use-tag ${USE_TAG_CLASS[uc.tag]}`}>{uc.tag}</span>
                    <p>{uc.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="td-section td-pricing-section">
            <div className="td-section-head">
              <span className="td-section-icon">💳</span>
              <div>
                <h3>Estimated total cost</h3>
                <p>Medium, Premium &amp; Enterprise — compare billing periods &amp; currencies</p>
              </div>
            </div>

            <div className="td-period-tabs" role="tablist" aria-label="Billing period">
              {(Object.keys(PERIOD_META) as BillingPeriod[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={period === p}
                  className={`td-period-tab${period === p ? " active" : ""}`}
                  onClick={() => setPeriod(p)}
                >
                  <span className="td-period-label">{PERIOD_META[p].label}</span>
                  {PERIOD_META[p].discount && (
                    <span className="td-period-disc">{PERIOD_META[p].discount}</span>
                  )}
                </button>
              ))}
            </div>

            <p className="td-period-hint">{PERIOD_META[period].sub}</p>

            <div className="td-currency-tabs" role="tablist" aria-label="Currency">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={currency === c}
                  className={`td-currency-tab${currency === c ? " active" : ""}`}
                  onClick={() => setCurrency(c)}
                >
                  <span>{CURRENCY_META[c].flag}</span>
                  {c}
                </button>
              ))}
            </div>

            <div className="td-tier-cards">
              {tiers.map((tier) => {
                const amount = getAmountForPeriod(tier, period, currency);
                const isActive = activeTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    className={`td-tier-card${isActive ? " active" : ""}`}
                    style={{ "--tier-accent": tier.accent } as React.CSSProperties}
                    onClick={() => setActiveTier(tier.id)}
                  >
                    <span className="td-tier-name">{tier.shortLabel}</span>
                    <span className="td-tier-amount">{amount}</span>
                    <span className="td-tier-desc">{tier.description}</span>
                    {tier.id === "premium" && <span className="td-tier-badge">Popular</span>}
                  </button>
                );
              })}
            </div>

            <div className="td-price-hero" style={{ "--tier-accent": selectedTier.accent } as React.CSSProperties}>
              <div className="td-price-hero-top">
                <span>{selectedTier.label}</span>
                <span className="td-price-hero-period">{PERIOD_META[period].label}</span>
              </div>
              <div className="td-price-hero-amount">
                {getAmountForPeriod(selectedTier, period, currency)}
              </div>
              <div className="td-price-hero-all">
                {CURRENCIES.map((c) => (
                  <span key={c} className={c === currency ? "active" : ""}>
                    <small>{c}</small> {getAmountForPeriod(selectedTier, period, c)}
                  </span>
                ))}
              </div>
            </div>

            <details className="td-table-details">
              <summary>Full comparison table (all plans &amp; currencies)</summary>
              <div className="td-table-wrap">
                <table className="td-table">
                  <thead>
                    <tr>
                      <th>Plan</th>
                      <th>Period</th>
                      {CURRENCIES.map((c) => (
                        <th key={c}>
                          {CURRENCY_META[c].flag} {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tiers.map((tier) =>
                      (["monthly", "sixMonth", "yearly"] as BillingPeriod[]).map((per) => (
                        <tr key={`${tier.id}-${per}`}>
                          <td>{tier.shortLabel}</td>
                          <td>{PERIOD_META[per].label}</td>
                          {CURRENCIES.map((c) => (
                            <td key={c}>{tier.periods[per][c]}</td>
                          ))}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </details>

            <p className="td-footnote">
              Estimates from public pricing hints. FX: ₹83 / €0.92 / AED 3.67 per $1. Always verify on
              the official website before paying.
            </p>
          </section>
        </div>
      )}
    </aside>
  );
}
