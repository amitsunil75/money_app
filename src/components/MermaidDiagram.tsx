"use client";

import { useEffect, useId, useRef } from "react";

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

export function MermaidDiagram({ chart, className = "mermaid-container" }: MermaidDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    let cancelled = false;

    async function render() {
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({
        startOnLoad: false,
        theme: "dark",
        themeVariables: {
          primaryColor: "#1e3a5f",
          primaryTextColor: "#e8edf4",
          primaryBorderColor: "#3b82f6",
          lineColor: "#8b9cb3",
          secondaryColor: "#243044",
          tertiaryColor: "#1a2332",
          fontFamily: "Inter, system-ui, sans-serif",
        },
        flowchart: { curve: "basis", padding: 12, htmlLabels: true, nodeSpacing: 35 },
      });

      if (!ref.current || cancelled) return;
      ref.current.innerHTML = "";
      const { svg } = await mermaid.render(`mmd-${id}-${Date.now()}`, chart);
      if (!cancelled && ref.current) ref.current.innerHTML = svg;
    }

    render().catch(console.warn);
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  return <div ref={ref} className={className} />;
}
