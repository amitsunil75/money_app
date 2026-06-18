// Enrich paths with investment, timeline, ROI + high-capital flows
const TIER_META = {
  free:    { label: "₹0 Free",     investment: "₹0",           investBreakdown: ["Phone/laptop you already have", "Free AI tool tiers", "Internet only"], roi: "∞ (no cash risk)", color: "#22c55e" },
  low:     { label: "Low ₹0-5k",   investment: "₹500 – ₹5,000", investBreakdown: ["Tool subscriptions ₹500-2k/mo", "Domain/hosting optional", "Marketing ₹0-2k"], roi: "200-500% in 3-6 mo", color: "#3b82f6" },
  medium:  { label: "Medium ₹5k-1L", investment: "₹5,000 – ₹1,00,000", investBreakdown: ["Pro software stack", "Initial ads or samples", "Small equipment"], roi: "150-400% in 6-12 mo", color: "#f59e0b" },
  high:    { label: "High Capital", investment: "₹1L – ₹25L+", investBreakdown: ["Team hire or outsource", "Paid ads at scale", "Premium tools + inventory", "Office/legal buffer"], roi: "300-1000%+ in 12-24 mo", color: "#ec4899" }
};

const HIGH_CAPITAL_FLOWS = {
  video: [
    { title: "Full video production agency", steps: ["Register agency + hire 2 editors", "Synthesia + DaVinci suite", "B2B sales LinkedIn outreach", "Retainer 5 corporate clients", "Scale to 15 staff"], tools: ["Synthesia", "DaVinci Studio", "HubSpot", "Descript"], income: "₹5L-30L/mo", time: "12-18 months", diff: "Hard", tier: "high", investment: "₹8L-20L", roi: "400-800% by year 2" },
    { title: "YouTube MCN network", steps: ["Sign 20+ creators contracts", "Centralized editing AI pipeline", "Brand deal negotiations", "Revenue share 20-30%", "Expand to Shorts factory"], tools: ["OpusClip", "n8n", "CapCut Pro", "Notion"], income: "₹10L-1Cr+/mo", time: "18-24 months", diff: "Hard", tier: "high", investment: "₹15L-40L", roi: "500-1200% at scale" },
    { title: "OTT / course video studio", steps: ["Studio space or remote team", "Course creator partnerships", "100+ hours content/year", "License to platforms", "Exclusive deals"], tools: ["Runway", "Synthesia", "Premiere", "Frame.io"], income: "₹20L-2Cr/project", time: "12 months", diff: "Hard", tier: "high", investment: "₹25L-60L", roi: "300-600% per project" },
    { title: "Regional TV ad factory", steps: ["Template library 500+ ads", "Local language AI dubbing", "Sales team per state", "Volume pricing SMEs", "Dominant regional player"], tools: ["HeyGen", "ElevenLabs", "After Effects", "CRM"], income: "₹8L-50L/mo", time: "12-15 months", diff: "Hard", tier: "high", investment: "₹10L-25L", roi: "350-700%" },
    { title: "AI stock footage empire", steps: ["Runway/Kling bulk generation", "5000+ clips library", "Adobe Stock + Artgrid", "SEO + creator bundles", "Passive + B2B license"], tools: ["Runway", "Kling", "Adobe Stock", "Gumroad"], income: "₹3L-15L/mo passive", time: "6-12 months", diff: "Hard", tier: "high", investment: "₹2L-8L", roi: "250-500% passive" }
  ],
  marketing: [
    { title: "Full-service digital agency", steps: ["Hire 5: SEO/SMM/ads/copy", "Office or remote HQ", "10 retainer clients target", "Case studies + referrals", "Expand to enterprise"], tools: ["HubSpot", "Ahrefs", "Jasper", "Semrush"], income: "₹8L-40L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹10L-30L", roi: "400-900%" },
    { title: "Performance ads agency", steps: ["Meta + Google certified", "₹5L/mo ad spend manage", "Creative team AdCreative.ai", "Profit share on ROAS", "20 e-commerce brands"], tools: ["Meta Ads", "Revealbot", "AdCreative.ai", "Triple Whale"], income: "₹5L-25L/mo", time: "9-12 mo", diff: "Hard", tier: "high", investment: "₹5L-15L", roi: "500-1000%" },
    { title: "SEO content at scale", steps: ["10 writers + AI editors", "Ahrefs enterprise", "50 articles/week", "Publisher partnerships", "Rank and rent sites"], tools: ["Ahrefs", "Claude", "Surfer", "WordPress"], income: "₹6L-30L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹3L-12L", roi: "300-600%" },
    { title: "Marketing automation firm", steps: ["n8n/Make certified devs", "Enterprise CRM integrations", "₹2L+ per implementation", "Support retainers", "SAP/ Salesforce niche"], tools: ["n8n", "HubSpot", "Salesforce", "Zapier"], income: "₹10L-50L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹5L-20L", roi: "400-800%" },
    { title: "Influencer marketing platform", steps: ["Build creator database", "AI match brands+creators", "Campaign management SaaS", "Commission 15-20%", "Series A potential"], tools: ["Custom SaaS", "Apollo", "Stripe", "Claude"], income: "₹15L-1Cr+/mo", time: "18-24 mo", diff: "Hard", tier: "high", investment: "₹20L-80L", roi: "800-2000% if exits" }
  ],
  branding: [
    { title: "Brand agency studio", steps: ["Hire designers + strategists", "Premium positioning", "₹50k-5L per rebrand", "10 clients/year minimum", "Award submissions"], tools: ["Figma", "Recraft Pro", "Adobe CC", "Notion"], income: "₹5L-40L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹5L-18L", roi: "350-700%" },
    { title: "POD fashion brand", steps: ["Kittl design team", "Printful Pro + inventory", "Instagram ads ₹50k/mo", "Influencer seeding", "Own label transition"], tools: ["Kittl", "Printful", "Shopify", "Meta Ads"], income: "₹8L-60L/mo", time: "9-15 mo", diff: "Hard", tier: "high", investment: "₹3L-15L", roi: "400-900%" },
    { title: "Packaging design firm", steps: ["Specialize FMCG packaging", "3D mockups AI pipeline", "Factory liaison services", "Per-SKU pricing", "National CPG clients"], tools: ["Blender", "Recraft", "Adobe Illustrator"], income: "₹6L-35L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹4L-12L", roi: "300-550%" },
    { title: "White-label brand SaaS", steps: ["Looka-style platform clone", "Lovable build MVP", "B2B agency resellers", "MRR model", "1000 subscribers"], tools: ["Lovable", "Stripe", "Recraft API"], income: "₹10L-80L MRR", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹8L-25L", roi: "600-1500%" },
    { title: "Merch licensing empire", steps: ["License art to 50 brands", "Automated Kittl pipeline", "Legal templates", "Royalty 8-12%", "Global distributors"], tools: ["Kittl", "LegalZoom", "Gumroad"], income: "₹5L-25L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹2L-10L", roi: "400-700%" }
  ],
  photo: [
    { title: "Product photo studio", steps: ["Rent small studio", "Photoroom + lighting kit", "50 SKUs/day capacity", "E-com brand contracts", "Automate batch API"], tools: ["Photoroom API", "Lightroom", "Claid.ai"], income: "₹4L-20L/mo", time: "6-12 mo", diff: "Hard", tier: "high", investment: "₹3L-10L", roi: "350-600%" },
    { title: "AI headshot franchise", steps: ["Aragon enterprise license", "Corporate team packages", "Sales B2B HR depts", "10 cities partner model", "Brand franchise fees"], tools: ["HeadshotPro", "Aragon", "CRM"], income: "₹5L-30L/mo", time: "9-12 mo", diff: "Hard", tier: "high", investment: "₹2L-8L", roi: "400-800%" },
    { title: "Real estate photo network", steps: ["Train 20 photographers", "AI edit central hub", "Agent subscription model", "Market dominance 1 city", "Expand statewide"], tools: ["Autoenhance.ai", "Lightroom", "Matterport"], income: "₹6L-25L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹5L-15L", roi: "300-500%" },
    { title: "Photo restoration business", steps: ["Remini + manual artists", "Emotional marketing", "Heritage project contracts", "Museum partnerships", "Premium ₹5k-50k/order"], tools: ["Remini", "Photoshop", "GFPGAN"], income: "₹3L-15L/mo", time: "6 mo", diff: "Medium", tier: "high", investment: "₹1L-5L", roi: "300-450%" },
    { title: "Fashion AI catalog SaaS", steps: ["Botika/Zmo API resell", "Shopify app build", "Per-image pricing", "1000 stores onboard", "MRR scale"], tools: ["Botika", "Shopify API", "Cursor"], income: "₹8L-50L MRR", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹6L-20L", roi: "500-1200%" }
  ],
  coding: [
    { title: "AI dev agency", steps: ["Hire 5 devs + 1 PM", "Cursor enterprise all", "Fixed-price MVPs ₹3L+", "Retainer support", "20 clients/year"], tools: ["Cursor", "GitHub", "Linear", "Vercel"], income: "₹15L-80L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹10L-35L", roi: "400-900%" },
    { title: "SaaS product studio", steps: ["Launch 3 micro-SaaS/year", "Lovable + Stripe", "Paid ads test ₹1L", "Kill 2 scale 1", "VC or bootstrap profitable"], tools: ["Lovable", "Stripe", "PostHog", "Claude"], income: "₹5L-2Cr MRR", time: "18-24 mo", diff: "Hard", tier: "high", investment: "₹5L-40L", roi: "1000%+ if hit" },
    { title: "Enterprise automation", steps: ["Salesforce/n8n certified", "Fortune 500 outreach", "₹10L+ implementations", "Support team India", "Partner program"], tools: ["n8n", "Salesforce", "Make"], income: "₹20L-1Cr+/mo", time: "18 mo", diff: "Hard", tier: "high", investment: "₹8L-25L", roi: "500-1000%" },
    { title: "White-label app factory", steps: ["Template 10 app types", "Client branding 2-week delivery", "₹2L per app", "Maintenance MRR", "Agency reseller channel"], tools: ["Bolt", "Flutter", "Supabase"], income: "₹10L-50L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹5L-18L", roi: "400-700%" },
    { title: "AI chatbot platform", steps: ["CustomGPT white-label", "Vertical: legal/medical/edu", "₹25k setup + ₹5k/mo", "100 business clients", "API revenue"], tools: ["CustomGPT", "OpenRouter", "Vercel"], income: "₹8L-40L/mo", time: "12-15 mo", diff: "Hard", tier: "high", investment: "₹4L-15L", roi: "450-900%" }
  ],
  beauty: [
    { title: "Salon chain marketing", steps: ["Sign 30 salons retainer", "YouCam + content team", "Centralized Reels factory", "₹12k/salon/month", "Expand cities"], tools: ["Canva", "YouCam", "Buffer"], income: "₹4L-20L/mo", time: "9-12 mo", diff: "Hard", tier: "high", investment: "₹2L-8L", roi: "400-700%" },
    { title: "D2C skincare brand", steps: ["AI formulate + label", "Manufacturing MOQ 5000", "Influencer launch ₹3L ads", "Nykaa listing", "Series funding optional"], tools: ["Canva", "Shopify", "Meta Ads"], income: "₹10L-1Cr+/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹8L-30L", roi: "500-2000%" },
    { title: "Beauty e-commerce store", steps: ["Curate 200 SKUs", "Photoroom all listings", "Google + Meta ads", "Warehouse tie-up", "Own label later"], tools: ["Shopify", "Photoroom", "Klaviyo"], income: "₹5L-40L/mo", time: "9-15 mo", diff: "Hard", tier: "high", investment: "₹5L-20L", roi: "350-800%" },
    { title: "AR try-on SDK reseller", steps: ["Perfect Corp partnership", "Integrate e-com clients", "₹50k-2L per integration", "10 brand clients", "Maintenance fees"], tools: ["Perfect Corp SDK", "Shopify"], income: "₹6L-30L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹3L-12L", roi: "400-600%" },
    { title: "Beauty influencer agency", steps: ["Roster 50 micro-influencers", "Brand campaign management", "15% commission", "AI content support", "Exclusive contracts"], tools: ["Notion", "Canva", "CapCut"], income: "₹8L-50L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹2L-10L", roi: "500-900%" }
  ],
  shopping: [
    { title: "Shopify brand portfolio", steps: ["Launch 5 niche stores", "₹2L ads each test", "Kill losers scale winner", "AutoDS + VA team", "8-figure exit goal"], tools: ["Shopify", "AutoDS", "Meta Ads"], income: "₹10L-1Cr+/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹10L-40L", roi: "500-2000%" },
    { title: "Amazon FBA brand", steps: ["Product research ₹1L", "Inventory first order ₹5L", "PPC optimize 90 days", "Review strategy", "Second SKU expand"], tools: ["Helium 10", "Jungle Scout"], income: "₹5L-50L/mo", time: "9-15 mo", diff: "Hard", tier: "high", investment: "₹8L-25L", roi: "300-800%" },
    { title: "B2B wholesale marketplace", steps: ["Build Meesho-style B2B", "Onboard 500 suppliers", "Commission 5-10%", "Logistics partner", "City expansion"], tools: ["Custom app", "Razorpay", "n8n"], income: "₹15L-80L/mo", time: "18-24 mo", diff: "Hard", tier: "high", investment: "₹20L-60L", roi: "600-1500%" },
    { title: "Deal aggregator platform", steps: ["Scrape + AI curate deals", "App + push notifications", "Affiliate at scale", "1M users target", "Ad revenue layer"], tools: ["Apify", "Claude", "Firebase"], income: "₹5L-30L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹5L-20L", roi: "400-1000%" },
    { title: "Import/export AI sourcing", steps: ["1688 + Alibaba Accio", "Quality inspection team", "Margin 30-50%", "Repeat B2B buyers", "Container logistics"], tools: ["Alibaba Accio", "WhatsApp", "Excel"], income: "₹10L-60L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹10L-50L", roi: "400-700%" }
  ],
  healthcare: [
    { title: "Health content media co", steps: ["Hire writers + MD reviewer", "SEO 200 articles", "Affiliate + sponsors", "YouTube channel", "Newsletter 100k subs"], tools: ["WordPress", "Ahrefs", "Claude"], income: "₹5L-30L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹3L-12L", roi: "350-600%" },
    { title: "Wellness app reseller", steps: ["White-label fitness app", "Gym chain partnerships", "₹50/user/year", "5000 users", "Corporate wellness B2B"], tools: ["Custom app", "Stripe"], income: "₹8L-40L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹8L-25L", roi: "400-800%" },
    { title: "Telehealth marketing agency", steps: ["Specialize clinic client acquisition", "Google ads compliant", "10 clinic retainers", "Landing page factory", "HIPAA-aware copy"], tools: ["Google Ads", "HubSpot", "Claude"], income: "₹6L-35L/mo", time: "9-12 mo", diff: "Hard", tier: "high", investment: "₹3L-10L", roi: "400-700%" },
    { title: "Medical device affiliate empire", steps: ["Review site 50 devices", "SEO dominate niches", "High ticket ₹10k-1L commission", "YouTube demos", "Email list monetize"], tools: ["WordPress", "Ahrefs", "CapCut"], income: "₹5L-40L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹2L-8L", roi: "500-900%" },
    { title: "Corporate wellness programs", steps: ["Package: apps + content + coach", "HR sales outreach", "₹200/employee/year", "20 companies 500 employees", "Scale nationally"], tools: ["Calm Business", "Notion", "Zoom"], income: "₹10L-50L/mo", time: "12-15 mo", diff: "Hard", tier: "high", investment: "₹5L-15L", roi: "450-800%" }
  ],
  dentistry: [
    { title: "Dental DSO marketing", steps: ["Partner 10 clinic locations", "PatientPop enterprise", "New patient guarantee model", "₹50k/clinic/month", "Private equity intro"], tools: ["PatientPop", "HubSpot", "Google Ads"], income: "₹5L-30L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹4L-15L", roi: "400-700%" },
    { title: "National aligner affiliate", steps: ["SEO 500 keywords", "YouTube review channel", "Compare all brands", "Commission optimize", "Email 50k list"], tools: ["Ahrefs", "WordPress", "CapCut"], income: "₹4L-25L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹2L-8L", roi: "450-900%" },
    { title: "Dental lab outsourcing hub", steps: ["Hire 10 CAD designers", "exocad/3Shape pipeline", "US/EU lab clients", "24hr turnaround", "Quality ISO cert"], tools: ["exocad", "3Shape", "DentalMonitoring"], income: "₹8L-40L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹5L-20L", roi: "400-800%" },
    { title: "Dentist practice rollup support", steps: ["Ops + marketing for acquisitions", "Weave + RevenueWell stack", "PE-backed groups", "Per-location fee", "20 locations"], tools: ["Weave", "Dentrix", "Notion"], income: "₹10L-60L/mo", time: "18 mo", diff: "Hard", tier: "high", investment: "₹6L-18L", roi: "500-1000%" },
    { title: "Dental equipment distribution", steps: ["Scanner + AI software bundle", "Demo roadshow", "Financing partnerships", "15% margin hardware", "Service contracts"], tools: ["iTero", "Pearl AI", "CRM"], income: "₹15L-80L/mo", time: "18-24 mo", diff: "Hard", tier: "high", investment: "₹25L-1Cr+", roi: "300-600%" }
  ],
  psychiatry: [
    { title: "Mental wellness platform", steps: ["Aggregate apps + therapists", "Subscription ₹499/mo", "Content + community", "10k subscribers", "Corporate B2B add"], tools: ["Custom app", "Stripe", "Calm API"], income: "₹8L-50L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹10L-35L", roi: "500-1200%" },
    { title: "Corporate EAP provider", steps: ["License therapist network", "Sell HR packages", "₹300/employee/year", "50 companies", "Crisis line included"], tools: ["Lyra model", "HubSpot", "Zoom"], income: "₹15L-80L/mo", time: "18 mo", diff: "Hard", tier: "high", investment: "₹8L-25L", roi: "400-900%" },
    { title: "Meditation content library", steps: ["500 guided sessions ElevenLabs", "License to apps/spas", "B2B wholesale", "Subscription consumer app", "International rights"], tools: ["ElevenLabs", "Suno", "Gumroad"], income: "₹5L-30L/mo", time: "9-12 mo", diff: "Hard", tier: "high", investment: "₹2L-10L", roi: "350-700%" },
    { title: "Therapist SaaS reseller", steps: ["SimplePractice white-label", "100 therapist onboard", "₹2k/mo each share", "Support + training", "Regional monopoly"], tools: ["SimplePractice", "Intercom"], income: "₹4L-20L/mo", time: "12 mo", diff: "Hard", tier: "high", investment: "₹3L-12L", roi: "400-650%" },
    { title: "Mental health media network", steps: ["5 podcasts + YouTube", "BetterHelp + Calm affiliates", "Sponsor mental health brands", "1M downloads/mo", "Live events"], tools: ["Descript", "Beehiiv", "CapCut"], income: "₹6L-40L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹3L-15L", roi: "450-900%" }
  ],
  general: [
    { title: "AI consulting firm", steps: ["Certify team on GPT/Claude", "Enterprise workshops ₹1L+", "Implementation projects", "Retainer advisory", "20 enterprise clients"], tools: ["OpenAI API", "Claude", "Notion"], income: "₹15L-1Cr+/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹5L-20L", roi: "500-1500%" },
    { title: "Multi-vertical AI agency", steps: ["Video+code+marketing under one roof", "Hire 10 specialists", "Full stack client packages", "₹5L+ per project", "Brand as AI partner"], tools: ["Cursor", "CapCut", "Jasper"], income: "₹20L-80L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹12L-40L", roi: "400-900%" },
    { title: "AI course empire", steps: ["10 courses Udemy+own site", "Webinar funnel", "₹999-9999 pricing", "Affiliate army 30%", "Live cohort premium"], tools: ["Teachable", "Claude", "Canva"], income: "₹5L-50L/mo", time: "9-15 mo", diff: "Hard", tier: "high", investment: "₹2L-10L", roi: "500-2000%" },
    { title: "Automation franchise", steps: ["Document 50 workflows", "Train local partners", "Franchise fee ₹3L", "20 territories", "Royalty 10%"], tools: ["n8n", "Make", "Notion"], income: "₹8L-40L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹4L-15L", roi: "450-800%" },
    { title: "AI product marketplace", steps: ["Curate 200 AI tools affiliate", "Comparison engine", "SEO + newsletter", "Premium listings ₹10k/mo", "Acquisition target"], tools: ["WordPress", "Ahrefs", "Stripe"], income: "₹6L-35L/mo", time: "12-18 mo", diff: "Hard", tier: "high", investment: "₹3L-12L", roi: "600-1200%" }
  ]
};

function inferTier(path) {
  if (path.tier) return path.tier;
  if (path.investment && /L| lakh| crore/i.test(path.investment)) return "high";
  const inc = (path.income || "").toLowerCase();
  if (path.diff === "Easy" && !/synthesia|ahrefs|enterprise|agency/i.test(path.title)) return "free";
  if (/freelance|fiverr|week|₹500|₹2k/i.test(inc + path.title)) return "low";
  if (/1L|2L|3L|agency|corporate|enterprise/i.test(inc + path.title)) return "medium";
  return "low";
}

function parseBuildWeeks(timeStr) {
  if (!timeStr) return 12;
  const t = timeStr.toLowerCase();
  if (t.includes("week")) { const m = t.match(/(\d+)/); return m ? Math.ceil(+m[1] / 4) : 1; }
  if (t.includes("month")) { const m = t.match(/(\d+)/); return m ? +m[1] * 4 : 8; }
  return 12;
}

function buildTimeline(path) {
  const weeks = parseBuildWeeks(path.time);
  const steps = path.steps || [];
  const chunk = Math.max(1, Math.ceil(steps.length / Math.min(weeks, 8)));
  const phases = [];
  let wi = 1;
  for (let i = 0; i < steps.length; i += chunk) {
    const slice = steps.slice(i, i + chunk);
    phases.push({
      period: wi <= 4 ? `Week ${wi}` : wi <= 8 ? `Week ${wi}` : `Month ${Math.ceil(wi / 4)}`,
      tasks: slice,
      milestone: i + chunk >= steps.length ? "First income target" : null
    });
    wi++;
  }
  if (phases.length && !phases[phases.length - 1].milestone) {
    phases[phases.length - 1].milestone = "Income: " + (path.income || "—");
  }
  return phases;
}

function buildPathMermaid(path) {
  const steps = path.steps || [];
  if (steps.length === 0) return "flowchart LR\n  A[Start] --> B[Income]";
  const safe = s => s.replace(/"/g, "'").replace(/[\[\]{}]/g, "").slice(0, 40);
  let chart = "flowchart LR\n";
  chart += `  START([🚀 Start])\n`;
  steps.forEach((step, i) => {
    const id = `S${i}`;
    const next = i < steps.length - 1 ? `S${i + 1}` : "END";
    chart += `  ${id}["${safe(step)}"]\n`;
    if (i === 0) chart += `  START --> ${id}\n`;
    else chart += `  S${i - 1} --> ${id}\n`;
    if (i === steps.length - 1) {
      chart += `  END([💰 ${safe(path.income || "Income")}])\n`;
      chart += `  ${id} --> END\n`;
    }
  });
  return chart;
}

function enrichPath(path, sectorKey) {
  const tier = inferTier(path);
  const meta = TIER_META[tier] || TIER_META.low;
  return {
    ...path,
    sector: sectorKey,
    tier,
    tierLabel: meta.label,
    tierColor: meta.color,
    investment: path.investment || meta.investment,
    investBreakdown: path.investBreakdown || meta.investBreakdown,
    roi: path.roi || meta.roi,
    timeline: path.timeline || buildTimeline(path),
    mermaid: path.mermaid || buildPathMermaid(path),
    firstIncome: path.firstIncome || path.time,
    buildDuration: path.time
  };
}

function mergeHighCapital(paths, sectorKey) {
  const high = (HIGH_CAPITAL_FLOWS[sectorKey] || []).map((p, i) => enrichPath({ ...p, id: 46 + i }, sectorKey));
  const regular = paths.slice(0, 45).map((p, i) => enrichPath({ ...p, id: i + 1 }, sectorKey));
  return [...regular, ...high];
}

Object.keys(MONEY_FLOW_SECTORS).forEach(key => {
  const raw = MONEY_FLOW_SECTORS[key].paths || [];
  MONEY_FLOW_SECTORS[key].paths = mergeHighCapital(raw, key);
});
