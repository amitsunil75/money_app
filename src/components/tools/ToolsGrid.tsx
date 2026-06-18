import Link from "next/link";
import type { Tool } from "@/lib/models";

interface Props {
  tools: Tool[];
  title: string;
}

export function ToolsGrid({ tools, title }: Props) {
  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">{title} ({tools.length})</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <article
            key={t.id}
            className="rounded-xl border border-slate-700 bg-slate-800/40 p-4 transition hover:border-blue-500/50"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold">{t.name}</h3>
              <span
                className={`shrink-0 rounded px-2 py-0.5 text-xs font-medium ${
                  t.pricing === "free"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : t.pricing === "paid"
                      ? "bg-rose-500/20 text-rose-400"
                      : "bg-amber-500/20 text-amber-400"
                }`}
              >
                {t.pricing}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">{t.description}</p>
            <p className="mt-2 text-sm text-emerald-400/90">💰 {t.moneyUse}</p>
            <p className="mt-1 text-xs text-slate-500">{t.priceHint}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CategoryNav({
  categories,
}: {
  categories: { key: string; label: string; icon: string }[];
}) {
  return (
    <nav className="mb-8 flex flex-wrap gap-2">
      {categories.map((c) => (
        <Link
          key={c.key}
          href={`/tools/${c.key}`}
          className="rounded-full border border-slate-600 px-3 py-1.5 text-sm text-slate-300 hover:border-blue-500 hover:text-white"
        >
          {c.icon} {c.label}
        </Link>
      ))}
    </nav>
  );
}
