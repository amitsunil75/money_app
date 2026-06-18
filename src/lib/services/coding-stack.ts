import type { Tool } from "@/lib/models";

export type CodingStack =
  | "all"
  | "python"
  | "react"
  | "vue"
  | "javascript"
  | "go"
  | "aspnet";

export interface CodingStackMeta {
  key: CodingStack;
  label: string;
  short: string;
  icon: string;
  tip: string;
}

export const CODING_STACKS: CodingStackMeta[] = [
  { key: "all", label: "All stacks", short: "All", icon: "🧩", tip: "Every coding tool" },
  {
    key: "python",
    label: "Python",
    short: "Python",
    icon: "🐍",
    tip: "Django, FastAPI, data science, scripts",
  },
  {
    key: "react",
    label: "React / React.js",
    short: "React",
    icon: "⚛️",
    tip: "React, Next.js, JSX, UI components",
  },
  {
    key: "vue",
    label: "Vue.js",
    short: "Vue",
    icon: "💚",
    tip: "Vue 3, Nuxt, Composition API",
  },
  {
    key: "javascript",
    label: "JavaScript / Node",
    short: "JS",
    icon: "📜",
    tip: "Vanilla JS, Node.js, TypeScript, Express",
  },
  {
    key: "go",
    label: "Go (Golang)",
    short: "Go",
    icon: "🔵",
    tip: "Backend APIs, microservices, CLI",
  },
  {
    key: "aspnet",
    label: "ASP.NET / .NET",
    short: "ASP.NET",
    icon: "🟣",
    tip: "C#, Blazor, Visual Studio, Azure",
  },
];

const UNIVERSAL_IDES = [
  "cursor",
  "github copilot",
  "codeium",
  "tabnine",
  "windsurf",
  "continue.dev",
  "claude code",
  "blackbox",
  "bito ai",
  "supermaven",
  "cody",
  "amazon q developer",
];

const STACK_KEYWORDS: Record<Exclude<CodingStack, "all">, RegExp[]> = {
  python: [
    /\bpython\b/i,
    /\bdjango\b/i,
    /\bflask\b/i,
    /\bfastapi\b/i,
    /\bpytorch\b/i,
    /\bpandas\b/i,
    /\bpycharm\b/i,
    /\bjupyter\b/i,
    /\bdata science\b/i,
    /\bml\b/i,
  ],
  react: [
    /\breact\b/i,
    /\bnext\.?js\b/i,
    /\bjsx\b/i,
    /\bremix\b/i,
    /\btailwind ui\b/i,
    /\bvercel v0\b/i,
    /\bv0\b/i,
    /\breact native\b/i,
  ],
  vue: [/\bvue\b/i, /\bnuxt\b/i, /\bvuejs\b/i, /\bcomposition api\b/i],
  javascript: [
    /\bjavascript\b/i,
    /\btypescript\b/i,
    /\bnode\.?js\b/i,
    /\bexpress\b/i,
    /\bnpm\b/i,
    /\bfrontend\b/i,
    /\bweb app\b/i,
    /\bfull-stack\b/i,
    /\bfull stack\b/i,
  ],
  go: [/\bgolang\b/i, /\bgo language\b/i, /\bwritten in go\b/i, /\bgo backend\b/i, /\bgo api\b/i],
  aspnet: [
    /\basp\.?net\b/i,
    /\baspnet\b/i,
    /\.net\b/i,
    /\bc#\b/i,
    /\bcsharp\b/i,
    /\bblazor\b/i,
    /\bvisual studio\b/i,
    /\bintellicode\b/i,
    /\bazure\b/i,
    /\bentity framework\b/i,
  ],
};

/** Curated “best overall” boosts by tool name (lowercase) */
const NAME_BOOSTS: Record<string, Partial<Record<Exclude<CodingStack, "all">, number>>> = {
  "v0 (vercel)": { react: 10, javascript: 8 },
  "vercel v0 + deploy": { react: 10, javascript: 8 },
  sourcery: { python: 10 },
  "visual studio intellicode": { aspnet: 10 },
  "jetbrains ai assistant": { python: 8, javascript: 7 },
  "replit agent": { javascript: 8, python: 7, react: 7 },
  "bolt.new": { react: 8, javascript: 8, vue: 7 },
  lovable: { react: 8, javascript: 8, vue: 7 },
  langchain: { python: 9 },
  llamaindex: { python: 9 },
  autogen: { python: 8 },
  crewai: { python: 8 },
};

function toolText(tool: Tool): string {
  return `${tool.name} ${tool.description} ${tool.moneyUse}`.toLowerCase();
}

function scoreForStack(tool: Tool, stack: Exclude<CodingStack, "all">): number {
  const text = toolText(tool);
  const nameKey = tool.name.toLowerCase();

  let score = 5;

  if (UNIVERSAL_IDES.some((id) => nameKey.includes(id))) {
    score = 8;
  }

  for (const re of STACK_KEYWORDS[stack]) {
    if (re.test(text)) score = Math.min(10, score + 2);
  }

  const boosts = NAME_BOOSTS[nameKey];
  if (boosts?.[stack]) score = Math.max(score, boosts[stack]!);

  if (stack === "javascript" && (STACK_KEYWORDS.react.some((r) => r.test(text)) || STACK_KEYWORDS.vue.some((r) => r.test(text)))) {
    score = Math.max(score, 7);
  }

  if (stack === "react" && /\bvue\b/i.test(text)) score = Math.max(3, score - 3);
  if (stack === "vue" && /\breact\b/i.test(text) && !/\bvue\b/i.test(text)) score = Math.max(3, score - 3);

  return Math.min(10, Math.max(1, score));
}

export interface CodingStackFit {
  stacks: Exclude<CodingStack, "all">[];
  scores: Record<Exclude<CodingStack, "all">, number>;
  primary: Exclude<CodingStack, "all">;
  bestScore: number;
}

export function inferCodingStackFit(tool: Tool): CodingStackFit {
  const stacks = CODING_STACKS.filter((s) => s.key !== "all").map(
    (s) => s.key as Exclude<CodingStack, "all">
  );

  const scores = {} as Record<Exclude<CodingStack, "all">, number>;
  for (const s of stacks) {
    scores[s] = scoreForStack(tool, s);
  }

  let primary = stacks[0];
  let bestScore = scores[primary];
  for (const s of stacks) {
    if (scores[s] > bestScore) {
      bestScore = scores[s];
      primary = s;
    }
  }

  const matched = stacks.filter((s) => scores[s] >= 7);

  return {
    stacks: matched.length ? matched : [primary],
    scores,
    primary,
    bestScore,
  };
}

export function matchesCodingStack(tool: Tool, filter: CodingStack): boolean {
  if (filter === "all") return true;
  const fit = inferCodingStackFit(tool);
  return fit.scores[filter] >= 6;
}

export function sortByStackFit(tools: Tool[], stack: CodingStack): Tool[] {
  if (stack === "all") return [...tools];
  return [...tools].sort((a, b) => {
    const sa = inferCodingStackFit(a).scores[stack];
    const sb = inferCodingStackFit(b).scores[stack];
    return sb - sa || a.name.localeCompare(b.name);
  });
}

export function getTopPicksForStack(tools: Tool[], stack: Exclude<CodingStack, "all">, limit = 5): Tool[] {
  return sortByStackFit(tools, stack)
    .filter((t) => inferCodingStackFit(t).scores[stack] >= 7)
    .slice(0, limit);
}

export function fitLabel(score: number): "Excellent" | "Great" | "Good" | "OK" {
  if (score >= 9) return "Excellent";
  if (score >= 8) return "Great";
  if (score >= 7) return "Good";
  return "OK";
}

/** Short guidance on which tool types win per stack */
export const STACK_GUIDANCE: Record<Exclude<CodingStack, "all">, string> = {
  python:
    "Best combo: Cursor or GitHub Copilot (daily coding) + Sourcery (refactor). Data/ML: LangChain, LlamaIndex. Free start: Codeium.",
  react:
    "Best combo: v0 / Vercel (UI fast) + Cursor or Copilot (logic). Full apps: Bolt.new, Lovable. Deploy: Vercel v0 + Deploy.",
  vue:
    "Best combo: Cursor or Copilot (any Vue/Nuxt project) + Lovable/Bolt for prototypes. No Vue-only IDE — universal AI editors win.",
  javascript:
    "Best combo: Cursor + Copilot for Node/TS. MVPs: Replit Agent, Bolt.new. API docs: Mintlify.",
  go:
    "Best combo: Cursor + Copilot + Codeium (strong Go support). DevOps: Warp, GitLab Duo for backend teams.",
  aspnet:
    "Best combo: Visual Studio IntelliCode + GitHub Copilot + Amazon Q (.NET/Azure). Enterprise: JetBrains Rider + Cody.",
};

export function stackFilterSummary(stack: CodingStack, tools: Tool[]): string {
  if (stack === "all") return "";
  const meta = CODING_STACKS.find((s) => s.key === stack)!;
  const top = getTopPicksForStack(tools, stack, 3);
  const names = top.map((t) => t.name).join(", ");
  return `Best for ${meta.label}: ${names || "use filters above"}. Sorted by fit score (universal IDEs rank high for every stack).`;
}
