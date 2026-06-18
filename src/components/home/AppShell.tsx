import { HomeClient } from "@/components/home/HomeClient";
import type { AppView } from "@/components/home/ToolsDirectory";
import {
  getAllSectors,
  getToolsByCategory,
  TOOL_CATEGORIES,
} from "@/lib/repositories/data";
import type { ToolCategory } from "@/lib/models";

interface Props {
  initialView?: AppView;
}

export function AppShell({ initialView }: Props) {
  const sectors = getAllSectors();
  const toolsByCategory = {} as Record<ToolCategory, ReturnType<typeof getToolsByCategory>>;
  for (const cat of TOOL_CATEGORIES) {
    toolsByCategory[cat.key] = getToolsByCategory(cat.key);
  }

  return (
    <>
      <header className="hero">
        <div className="container">
          <span className="badge">1900+ AI Tools · 19 Categories · Updated 2026</span>
          <h1>How to Make Money Online with AI Tools</h1>
          <p className="subtitle">
            Complete directory — video, marketing, branding, photo, coding, beauty, shopping,
            healthcare, dentistry, psychiatry &amp; more. Free &amp; paid tools with monetization tips.
          </p>
          <div className="hero-stats">
            <div><strong>100+</strong><span>Video</span></div>
            <div><strong>100+</strong><span>Marketing</span></div>
            <div><strong>100+</strong><span>Branding</span></div>
            <div><strong>100+</strong><span>Photo</span></div>
            <div><strong>100+</strong><span>Coding</span></div>
            <div><strong>100+</strong><span>Beauty</span></div>
            <div><strong>100+</strong><span>Shopping</span></div>
            <div><strong>100+</strong><span>Healthcare</span></div>
            <div><strong>100+</strong><span>Dentistry</span></div>
            <div><strong>100+</strong><span>Psychiatry</span></div>
          </div>
        </div>
      </header>

      <HomeClient
        sectors={sectors}
        toolsByCategory={toolsByCategory}
        initialView={initialView}
      />

      <footer className="footer">
        <div className="container">
          <p>
            AI Tools Directory — For education and business planning. Verify pricing on official
            sites before subscribing.
          </p>
        </div>
      </footer>
    </>
  );
}
