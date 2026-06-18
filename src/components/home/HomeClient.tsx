"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MoneyFlowSection } from "@/components/home/MoneyFlowSection";
import { StickyNav, type AppView } from "@/components/home/ToolsDirectory";
import { ToolsHub } from "@/components/home/ToolsHub";
import type { MoneyFlowSector, Tool, ToolCategory } from "@/lib/models";
import { isToolCategory } from "@/lib/repositories/data";

interface Props {
  sectors: MoneyFlowSector[];
  toolsByCategory: Record<ToolCategory, Tool[]>;
  initialView?: AppView;
}

export function HomeClient({ sectors, toolsByCategory, initialView }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [view, setView] = useState<AppView>(initialView ?? { type: "flow" });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const match = pathname.match(/^\/tools\/([^/]+)/);
    if (match && isToolCategory(match[1])) {
      setView({ type: "tools", category: match[1] });
    }
  }, [pathname]);

  return (
    <>
      <StickyNav
        view={view}
        setView={setView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className={`container view-${view.type}`}>
        {view.type === "flow" && <MoneyFlowSection sectors={sectors} />}
        {view.type === "guide" && <MoneyGuideSection />}
        {view.type === "tools" && (
          <ToolsHub
            category={view.category}
            tools={toolsByCategory[view.category] || []}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onCategoryChange={(cat) => {
              router.push(`/tools/${cat}`);
              setView({ type: "tools", category: cat });
            }}
            onBack={() => {
              router.push("/");
              setView({ type: "flow" });
            }}
          />
        )}
      </main>
    </>
  );
}

function MoneyGuideSection() {
  return (
    <section id="money-guide" className="section guide-section">
      <h2>How to Make Money Online Using These Tools</h2>
      <div className="guide-grid">
        <article className="guide-card">
          <h3>🎬 Video AI → Income</h3>
          <ul>
            <li><strong>Faceless YouTube</strong> — CapCut + Pexels + Edge TTS = ₹0 cost Shorts → AdSense + affiliate</li>
            <li><strong>Freelance editing</strong> — Descript, VEED for clients at ₹500–5000/video</li>
            <li><strong>UGC for brands</strong> — HeyGen, Synthesia avatar videos for businesses</li>
            <li><strong>Clip repurposing</strong> — OpusClip, Klap turn podcasts into 20 Shorts/week</li>
            <li><strong>Course/training videos</strong> — Synthesia, Colossyan for corporate clients</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>📣 Marketing AI → Income</h3>
          <ul>
            <li><strong>Social media agency</strong> — Jasper + Canva + Buffer = manage 5 clients at ₹10k–30k each</li>
            <li><strong>SEO content writing</strong> — Surfer + Claude = sell articles ₹500–3000 each</li>
            <li><strong>Email marketing setup</strong> — Klaviyo/Mailchimp for e-commerce stores</li>
            <li><strong>Ad creative service</strong> — AdCreative.ai + Meta Ads for local shops</li>
            <li><strong>Lead gen automation</strong> — Zapier + Apollo.io outreach for B2B</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🎨 Branding AI → Income</h3>
          <ul>
            <li><strong>Logo packages</strong> — Looka/Recraft + manual polish = sell at ₹2k–15k</li>
            <li><strong>Full brand kits</strong> — Tailor Brands, Kittl for startups</li>
            <li><strong>Print-on-demand</strong> — Kittl + Printful = passive T-shirt income</li>
            <li><strong>Fiverr/Upwork gigs</strong> — Logo + mockups + social templates bundle</li>
            <li><strong>Naming + branding</strong> — Namelix + brand strategy PDFs</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>📸 Photo AI → Income</h3>
          <ul>
            <li><strong>Product photography</strong> — Photoroom + Claid for e-commerce sellers</li>
            <li><strong>Headshot service</strong> — Aragon, HeadshotPro for professionals</li>
            <li><strong>Real estate photo edit</strong> — Lightroom AI + sky replacement</li>
            <li><strong>Background removal bulk</strong> — Remove.bg API for marketplaces</li>
            <li><strong>Restoration service</strong> — Remini, GFPGAN for old photo repair</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>💻 Coding AI → Income</h3>
          <ul>
            <li><strong>Freelance dev</strong> — Cursor + Copilot = ship apps 3x faster, charge ₹20k–2L/project</li>
            <li><strong>MVP builder</strong> — Bolt, Lovable, v0 for client prototypes in days</li>
            <li><strong>Automation gigs</strong> — Zapier, n8n, Make workflows for businesses</li>
            <li><strong>AI SaaS products</strong> — Replicate + OpenRouter API = sell micro-tools</li>
            <li><strong>Code review service</strong> — CodeRabbit, Sourcery for team quality audits</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>💄 Beauty AI → Income</h3>
          <ul>
            <li><strong>Salon social media</strong> — YouCam + Canva for 5 salons at ₹5k–15k/mo</li>
            <li><strong>Skincare affiliate</strong> — Haut.AI, Proven content + product links</li>
            <li><strong>Virtual try-on demos</strong> — Perfect Corp SDK for beauty brands</li>
            <li><strong>Product photo service</strong> — Flair + Pebblely for cosmetic e-commerce</li>
            <li><strong>Beauty YouTube/Reels</strong> — FaceApp, CapCut AR filter tutorials</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🛒 Shopping AI → Income</h3>
          <ul>
            <li><strong>Dropshipping</strong> — Sell The Trend + AutoDS + Shopify Sidekick</li>
            <li><strong>Affiliate reviews</strong> — Amazon Rufus research + comparison blog</li>
            <li><strong>Deal channels</strong> — Keepa + Honey alerts on Telegram/YouTube</li>
            <li><strong>Etsy/Meesho reselling</strong> — eRank + Meesho AI product picks</li>
            <li><strong>Store setup service</strong> — Shopify Magic + Gorgias for clients</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🏥 Healthcare AI → Income</h3>
          <ul>
            <li><strong>Health content/blog</strong> — Research with Perplexity + Ada-style education</li>
            <li><strong>Wearable reviews</strong> — Oura, Whoop, Apple Health affiliate content</li>
            <li><strong>Telehealth referrals</strong> — K Health, Teladoc affiliate programs</li>
            <li><strong>Medical writing</strong> — Claude + UpToDate for health articles (fact-checked)</li>
            <li><strong>Health app consulting</strong> — Setup MyFitnessPal, Flo for clinics</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🦷 Dentistry AI → Income</h3>
          <ul>
            <li><strong>Dental marketing</strong> — PatientPop, Weave AI setup for practices</li>
            <li><strong>Smile simulation content</strong> — Invisalign SmileView demo videos</li>
            <li><strong>Lab design freelance</strong> — exocad, 3Shape AI CAD/CAM skills</li>
            <li><strong>Dental SEO/blog</strong> — ChatGPT dental content + local SEO</li>
            <li><strong>Aligner affiliate</strong> — ClearCorrect, at-home aligner reviews</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🧠 Psychiatry AI → Income</h3>
          <ul>
            <li><strong>Mental health content</strong> — Calm, Headspace affiliate marketing</li>
            <li><strong>Therapy referrals</strong> — BetterHelp, Talkspace affiliate programs</li>
            <li><strong>Meditation products</strong> — ElevenLabs + AI guided audio to sell</li>
            <li><strong>Wellness coaching</strong> — Wysa, Woebot-inspired self-help courses</li>
            <li><strong>Practice setup</strong> — SimplePractice, TherapyNotes for therapists</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🏪 Retail &amp; Hardware → Income</h3>
          <ul>
            <li><strong>Kirana WhatsApp store</strong> — Vyapar + catalog + delivery fees</li>
            <li><strong>Inventory AI</strong> — Zoho + reorder alerts reduce dead stock</li>
            <li><strong>Shop setup gigs</strong> — POS + UPI for ₹8k–25k per shop</li>
            <li><strong>Local SEO</strong> — Google Maps reviews = more customers</li>
            <li><strong>B2B wholesale</strong> — Bulk supply to other retailers</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🐾 Pet Clinic → Income</h3>
          <ul>
            <li><strong>Appointment reminders</strong> — PetDesk / DaySmart — fewer no-shows</li>
            <li><strong>Grooming packages</strong> — Monthly bath + nail trim subscriptions</li>
            <li><strong>Pet retail shelf</strong> — Vyapar + food &amp; accessories 25–35% margin</li>
            <li><strong>Boarding &amp; daycare</strong> — Peak holiday pricing + WhatsApp bookings</li>
            <li><strong>Multi-vet clinic setup</strong> — PetExec ops for 2+ branches</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>💊 Pharmacy → Income</h3>
          <ul>
            <li><strong>OTC WhatsApp catalog</strong> — Interakt + same-day local delivery</li>
            <li><strong>E-pharmacy partner</strong> — PharmEasy / 1mg extra order volume</li>
            <li><strong>Expiry &amp; batch AI</strong> — GOFRUGAL alerts — less dead stock</li>
            <li><strong>Local SEO pharmacy</strong> — Google Maps + reviews for walk-ins</li>
            <li><strong>B2B medicine supply</strong> — Wholesale to clinics — thin margin, scale</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🩺 Small Clinic → Income</h3>
          <ul>
            <li><strong>Online booking</strong> — Practo / Cliniko — fill empty slots</li>
            <li><strong>Follow-up WhatsApp</strong> — Appointment + report reminders (admin only)</li>
            <li><strong>Clinic local SEO</strong> — Google Business + ethical health content</li>
            <li><strong>Insurance desk setup</strong> — Charge setup fee for cashless workflow</li>
            <li><strong>Lab tie-up referrals</strong> — Partner diagnostics — legal referral fees</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🍽️ Restaurant → Income</h3>
          <ul>
            <li><strong>Aggregator boost</strong> — Petpooja + better photos + ratings</li>
            <li><strong>Direct orders</strong> — Own website — save 25% commission</li>
            <li><strong>Food cost AI</strong> — Track ingredient cost weekly</li>
            <li><strong>Corporate catering</strong> — Office lunch contracts</li>
            <li><strong>Menu consultant</strong> — Sell menu audits to restaurants</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🔧 Home Services → Income</h3>
          <ul>
            <li><strong>Carpentry</strong> — SketchUp quotes + portfolio Reels</li>
            <li><strong>House painting</strong> — MagicPlan + Jobber jobs</li>
            <li><strong>Electric work</strong> — AMC ₹500+/month per home</li>
            <li><strong>Full renovation</strong> — Coordinate trades — % project fee</li>
            <li><strong>ServiceTitan scale</strong> — Multi-crew field business</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>🛒 Grocery → Income</h3>
          <ul>
            <li><strong>WhatsApp kirana</strong> — Daily rates + home delivery</li>
            <li><strong>Smart purchase</strong> — Compare distributors — save margin</li>
            <li><strong>Udhar digital</strong> — OkCredit — better cash collection</li>
            <li><strong>Quick commerce</strong> — Supply Blinkit/Zepto</li>
            <li><strong>Subscription baskets</strong> — Weekly organic boxes</li>
          </ul>
        </article>
        <article className="guide-card">
          <h3>💳 Shop Finance → Income</h3>
          <ul>
            <li><strong>Expense track</strong> — QuickBooks + receipt scan</li>
            <li><strong>Credit card bills</strong> — Pay on time — Cred/Paytm</li>
            <li><strong>Purchase control</strong> — Approve big orders — free cash</li>
            <li><strong>Bookkeeping service</strong> — ₹3k–8k/shop/month</li>
            <li><strong>GST + loan ready books</strong> — MSME loan access</li>
          </ul>
        </article>
      </div>

      <div className="disclaimer-box">
        <strong>Medical &amp; mental health disclaimer:</strong> Healthcare, dentistry, and psychiatry tools listed here are for education and business reference only. They do not replace licensed doctors, dentists, or therapists. In crisis, contact local emergency services or a suicide helpline immediately.
      </div>

      <div className="stack-box">
        <h3>₹0 Starter Stack (No Money Needed)</h3>
        <table className="stack-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Free Tools</th>
              <th>Monetization</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Scripts</td><td>ChatGPT, Gemini, Claude (free tiers)</td><td>YouTube, blogs, client copy</td></tr>
            <tr><td>Video</td><td>CapCut, DaVinci Resolve, Pexels, Edge TTS</td><td>Shorts, freelance edits</td></tr>
            <tr><td>Design</td><td>Canva, Microsoft Designer, Leonardo.ai</td><td>Social posts for clients</td></tr>
            <tr><td>Photos</td><td>Photopea, Remove.bg free, Pixlr</td><td>Product photo cleanup</td></tr>
            <tr><td>Marketing</td><td>Buffer free, Mailchimp free tier, GA4</td><td>Manage small business accounts</td></tr>
            <tr><td>Automation</td><td>Zapier free, n8n self-hosted</td><td>Sell workflow setups</td></tr>
            <tr><td>Shop billing</td><td>Vyapar free, Khatabook, Google Sheets</td><td>Kirana + retail billing</td></tr>
            <tr><td>Expenses</td><td>Google Sheets + Gemini, Wave accounting free</td><td>Track shop P&amp;L</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
