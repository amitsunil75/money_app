// Money Flow data — 50 income paths per sector
const MONEY_FLOW_SECTORS = {
  video: {
    label: "Video AI",
    icon: "🎬",
    desc: "Create, edit, and monetize video content with AI tools",
    masterMermaid: `flowchart TB
    subgraph START["🚀 START — ₹0"]
      S1[Pick niche]
      S2[Free tools stack]
    end
    subgraph TOOLS["🛠 AI TOOLS"]
      T1[CapCut / DaVinci]
      T2[Edge TTS / ElevenLabs]
      T3[Pexels / Runway]
    end
    subgraph CREATE["📹 CREATE"]
      C1[Scripts & Shorts]
      C2[Client edits]
      C3[UGC for brands]
    end
    subgraph MONEY["💰 INCOME"]
      M1[YouTube AdSense]
      M2[Freelance ₹500-5k/video]
      M3[Affiliate links]
      M4[Sponsor deals]
    end
    subgraph SCALE["📈 SCALE"]
      SC1[Agency / team]
      SC2[Courses & templates]
    end
    START --> TOOLS --> CREATE --> MONEY --> SCALE`,
    revenue: [
      { label: "Freelance editing", pct: 32, color: "#8b5cf6" },
      { label: "YouTube AdSense", pct: 22, color: "#3b82f6" },
      { label: "Affiliate", pct: 18, color: "#22c55e" },
      { label: "Brand sponsors", pct: 15, color: "#f59e0b" },
      { label: "Courses/templates", pct: 13, color: "#ec4899" }
    ]
  },
  marketing: {
    label: "Marketing AI",
    icon: "📣",
    desc: "Sell marketing services powered by AI automation",
    masterMermaid: `flowchart TB
    subgraph START["🚀 START"]
      A1[Learn 1 channel]
      A2[Free: Canva + Buffer]
    end
    subgraph TOOLS["🛠 AI TOOLS"]
      B1[Jasper / Claude]
      B2[Surfer / Ahrefs]
      B3[Zapier / Make]
    end
    subgraph SERVICE["📋 SERVICES"]
      C1[Social media mgmt]
      C2[SEO articles]
      C3[Email funnels]
      C4[Ad creatives]
    end
    subgraph MONEY["💰 INCOME"]
      D1[₹10k-30k/client/mo]
      D2[₹500-3k/article]
      D3[Setup fees ₹5k-20k]
    end
    START --> TOOLS --> SERVICE --> MONEY`,
    revenue: [
      { label: "SMM retainers", pct: 35, color: "#3b82f6" },
      { label: "SEO content", pct: 25, color: "#8b5cf6" },
      { label: "Ad setup", pct: 20, color: "#22c55e" },
      { label: "Automation gigs", pct: 12, color: "#f59e0b" },
      { label: "Consulting", pct: 8, color: "#ec4899" }
    ]
  },
  branding: {
    label: "Branding AI",
    icon: "🎨",
    desc: "Logo, brand kits, and visual identity services",
    masterMermaid: `flowchart LR
    A[Canva / Recraft / Looka] --> B[Logo + mockups]
    B --> C{Sell via}
    C --> D[Fiverr/Upwork]
    C --> E[Direct clients]
    C --> F[POD merch]
    D --> G[₹2k-15k/package]
    E --> G
    F --> H[Passive sales]`,
    revenue: [
      { label: "Logo packages", pct: 40, color: "#8b5cf6" },
      { label: "Full brand kits", pct: 28, color: "#3b82f6" },
      { label: "Print-on-demand", pct: 17, color: "#22c55e" },
      { label: "Social templates", pct: 15, color: "#f59e0b" }
    ]
  },
  photo: {
    label: "Photo AI",
    icon: "📸",
    desc: "Edit, enhance, and sell photo services",
    masterMermaid: `flowchart TB
    T[Photoroom / Lightroom AI] --> A[Product photos]
    T --> B[Headshots]
    T --> C[Real estate edits]
    A --> M1[E-commerce sellers]
    B --> M2[LinkedIn packages]
    C --> M3[Agent listings]
    M1 & M2 & M3 --> R[₹200-5k/job]`,
    revenue: [
      { label: "Product cleanup", pct: 38, color: "#3b82f6" },
      { label: "Headshots", pct: 27, color: "#8b5cf6" },
      { label: "Real estate", pct: 20, color: "#22c55e" },
      { label: "Restoration", pct: 15, color: "#f59e0b" }
    ]
  },
  coding: {
    label: "Coding AI",
    icon: "💻",
    desc: "Build apps, automations, and dev services faster",
    masterMermaid: `flowchart TB
    subgraph TOOLS["AI Dev Stack"]
      C1[Cursor / Copilot]
      C2[Bolt / v0 / Lovable]
      C3[n8n / Zapier]
    end
    TOOLS --> W1[Freelance projects]
    TOOLS --> W2[SaaS micro-products]
    TOOLS --> W3[Automation setups]
    W1 --> I1[₹20k-2L/project]
    W2 --> I2[MRR subscriptions]
    W3 --> I3[₹5k-50k/setup]`,
    revenue: [
      { label: "Freelance dev", pct: 45, color: "#3b82f6" },
      { label: "SaaS products", pct: 25, color: "#8b5cf6" },
      { label: "Automation", pct: 18, color: "#22c55e" },
      { label: "Templates/themes", pct: 12, color: "#f59e0b" }
    ]
  },
  beauty: {
    label: "Beauty AI",
    icon: "💄",
    desc: "Skincare, salon, and cosmetic content & services",
    masterMermaid: `flowchart LR
    A[YouCam / Canva] --> B[Salon social content]
    A --> C[Skincare affiliate]
    A --> D[Virtual try-on demos]
    B --> E[₹5k-15k/salon/mo]
    C --> F[Commission sales]
    D --> G[Brand consulting]`,
    revenue: [
      { label: "Salon SMM", pct: 34, color: "#ec4899" },
      { label: "Affiliate skincare", pct: 28, color: "#8b5cf6" },
      { label: "Product photos", pct: 22, color: "#3b82f6" },
      { label: "Beauty content", pct: 16, color: "#f59e0b" }
    ]
  },
  shopping: {
    label: "Shopping AI",
    icon: "🛒",
    desc: "Dropshipping, affiliate, and e-commerce income",
    masterMermaid: `flowchart TB
    R[Research: Keepa / Sell The Trend] --> S[Shopify / Meesho / Etsy]
    S --> M{Monetize}
    M --> A[Product sales]
    M --> B[Affiliate reviews]
    M --> C[Dropship margin]
    A & B & C --> P[Profit → reinvest ads]`,
    revenue: [
      { label: "Dropshipping", pct: 35, color: "#22c55e" },
      { label: "Affiliate", pct: 30, color: "#3b82f6" },
      { label: "Own store", pct: 22, color: "#8b5cf6" },
      { label: "Reselling", pct: 13, color: "#f59e0b" }
    ]
  },
  healthcare: {
    label: "Healthcare AI",
    icon: "🏥",
    desc: "Health content, affiliates, wellness coaching (not medical practice)",
    masterMermaid: `flowchart TB
    E[Education & content only] --> T[Research tools]
    T --> C[Blog / YouTube / Newsletter]
    C --> M1[Affiliate wearables]
    C --> M2[Telehealth referrals]
    C --> M3[Wellness courses]
    M1 & M2 & M3 --> N[⚠️ Not a doctor — content only]`,
    revenue: [
      { label: "Affiliate apps", pct: 35, color: "#3b82f6" },
      { label: "Health content", pct: 30, color: "#22c55e" },
      { label: "Telehealth refs", pct: 20, color: "#8b5cf6" },
      { label: "Coaching/courses", pct: 15, color: "#f59e0b" }
    ]
  },
  dentistry: {
    label: "Dentistry AI",
    icon: "🦷",
    desc: "Dental marketing, lab design, aligner affiliates",
    masterMermaid: `flowchart LR
    M[PatientPop / Weave AI] --> P[Dental practice clients]
    D[exocad / 3Shape] --> L[Lab design freelance]
    A[Aligner affiliates] --> R[Review content]
    P --> I1[Marketing ₹10k+/mo]
    L --> I2[₹5k-30k/case]
    R --> I3[Commission]`,
    revenue: [
      { label: "Dental marketing", pct: 42, color: "#3b82f6" },
      { label: "CAD/CAM design", pct: 28, color: "#8b5cf6" },
      { label: "Aligner affiliate", pct: 18, color: "#22c55e" },
      { label: "Content/SEO", pct: 12, color: "#f59e0b" }
    ]
  },
  psychiatry: {
    label: "Psychiatry & Mental Health",
    icon: "🧠",
    desc: "Wellness content, meditation products, therapy referrals",
    masterMermaid: `flowchart TB
    W[Wellness education] --> T[Calm / Headspace / Wysa]
    T --> C[Content + courses]
    C --> A1[App affiliates]
    C --> A2[Therapy referrals]
    C --> A3[Guided audio products]
    A1 & A2 & A3 --> X[⚠️ Not a therapist — support content]`,
    revenue: [
      { label: "App affiliates", pct: 38, color: "#8b5cf6" },
      { label: "Therapy referrals", pct: 28, color: "#3b82f6" },
      { label: "Meditation audio", pct: 20, color: "#22c55e" },
      { label: "Courses", pct: 14, color: "#f59e0b" }
    ]
  },
  general: {
    label: "General AI",
    icon: "⚡",
    desc: "ChatGPT, automation, and multi-skill income stacks",
    masterMermaid: `flowchart TB
    G[ChatGPT / Claude / Gemini] --> SK{Pick skill}
    SK --> F[Freelance writing]
    SK --> A[Automation]
    SK --> B[Bots & SaaS]
    SK --> T[Tutoring/coaching]
    F & A & B & T --> INR[₹5k-1L+/mo possible]`,
    revenue: [
      { label: "Freelance AI work", pct: 38, color: "#3b82f6" },
      { label: "Chatbots/SaaS", pct: 25, color: "#8b5cf6" },
      { label: "Automation", pct: 22, color: "#22c55e" },
      { label: "Courses", pct: 15, color: "#f59e0b" }
    ]
  }
};

// Compact path builder: [title, ...steps, tools|split, income, time, difficulty]
function P(title, steps, tools, income, time, diff) {
  return { title, steps, tools, income, time, diff: diff || "Medium" };
}

const PATH_BUILDERS = {
  video: () => [
    P("Faceless YouTube Shorts", ["Pick micro-niche", "Script with ChatGPT", "Voice: Edge TTS free", "Edit CapCut + Pexels B-roll", "Upload 1/day", "Monetize AdSense + affiliate"], "CapCut, ChatGPT, Pexels, Edge TTS", "₹10k-80k/mo", "3-6 months", "Easy"),
    P("Freelance video editor", ["Learn DaVinci Resolve free", "Portfolio: 3 sample edits", "Offer on Fiverr/Instagram", "Deliver with Descript captions", "Raise rates monthly"], "DaVinci, Descript, CapCut", "₹500-5k/video", "2-4 weeks", "Medium"),
    P("Podcast clip agency", ["Find podcasters without Shorts", "OpusClip/Klap auto-clips", "Add captions Submagic style", "Package 20 clips/month", "Charge retainer"], "OpusClip, CapCut, Descript", "₹8k-25k/client/mo", "1-2 months", "Medium"),
    P("UGC avatar videos", ["Learn HeyGen/Synthesia", "Offer product demo videos", "Target D2C brands on LinkedIn", "5 videos = pilot package", "Scale to monthly retainer"], "HeyGen, Synthesia, ChatGPT", "₹3k-15k/video", "1 month", "Medium"),
    P("Travel affiliate Shorts", ["City + budget niche", "AI script top 5 stays", "Stock footage + voiceover", "Link in bio affiliate", "SEO titles for search"], "CapCut, Gemini, Pexels", "₹5k-40k/mo", "2-5 months", "Easy"),
    P("Motivation quote channel", ["Leonardo.ai backgrounds", "ElevenLabs narration", "Batch 30 videos weekend", "Post 2 Shorts daily", "AdSense at 1k subs"], "Leonardo, ElevenLabs, CapCut", "₹3k-30k/mo", "4-8 months", "Easy"),
    P("AI news explainer", ["Perplexity research daily", "Script Claude", "Runway B-roll clips", "Weekly long + daily Shorts", "Sponsors at 10k subs"], "Perplexity, Claude, Runway", "₹15k-1L/mo", "6-12 months", "Medium"),
    P("Wedding highlight editor", ["Partner with photographers", "Wisecut/Descript fast cuts", "Deliver in 48 hours", "Premium pricing emotional content", "Referral loop"], "DaVinci, Wisecut, Descript", "₹5k-25k/wedding", "1-2 months", "Medium"),
    P("Real estate video tours", ["Approach local agents", "CapCut templates + drone stock", "Virtual tour packages", "Monthly retainer 4 listings"], "CapCut, Pexels, Canva", "₹10k-40k/mo", "1 month", "Easy"),
    P("Course promo videos", ["Target course creators", "Pictory script-to-video", "3-tier pricing", "Upsell monthly content"], "Pictory, InVideo, CapCut", "₹2k-10k/video", "2 weeks", "Easy"),
    P("Kids educational Shorts", ["Safe niche facts/animals", "Animaker/simple animations", "Parent-friendly content", "AdSense + merch later"], "Animaker, CapCut, ChatGPT", "₹5k-50k/mo", "4-6 months", "Easy"),
    P("Gaming clip channel", ["Streamers need editors", "OpusClip best moments", "Thumbnail Canva", "Per-stream or monthly"], "OpusClip, CapCut, Canva", "₹3k-20k/client", "2 weeks", "Easy"),
    P("Product unboxing AI style", ["E-com brands need UGC", "HeyGen or phone + AI VO", "A/B test hooks", "Performance bonus deals"], "HeyGen, CapCut, ChatGPT", "₹2k-8k/video", "1 month", "Medium"),
    P("Local business promos", ["Walk Main Street shops", "30-sec promo CapCut template", "₹2k one-time + upsell monthly", "100 businesses = scale"], "CapCut, Canva, Edge TTS", "₹50k+/mo scale", "1 month", "Easy"),
    P("Subtitle/caption service", ["Reach YouTubers globally", "VEED/Descript auto-caption", "₹200-500 per video", "Volume workflow"], "VEED, Descript, CapCut", "₹20k-60k/mo", "2 weeks", "Easy"),
    P("Stock footage seller", ["Runway/Kling generate clips", "Upload Adobe Stock/Pond5", "Keyword SEO titles", "Passive library grow"], "Runway, Kling, Pexels", "₹5k-30k/mo passive", "3-6 months", "Medium"),
    P("Music lyric videos", ["Independent musicians", "After Effects or CapCut", "AI art backgrounds", "Package per release"], "CapCut, Leonardo, Suno", "₹1k-5k/video", "2 weeks", "Easy"),
    P("Corporate training videos", ["Synthesia avatars", "HR departments B2B", "Compliance/training niche", "Annual contracts"], "Synthesia, Colossyan", "₹30k-2L/project", "2-3 months", "Hard"),
    P("Instagram Reels manager", ["5 Reels/week per client", "Batch film or AI B-roll", "Hook-first editing", "3 clients = full time"], "CapCut, Canva, ChatGPT", "₹12k-35k/client/mo", "1 month", "Medium"),
    P("TikTok shop live clips", ["Clip live streams for replay", "Product timestamp links", "Commission + editing fee"], "OpusClip, CapCut", "₹5k-25k/mo", "2 weeks", "Easy"),
    P("Documentary B-roll pack", ["Sell themed B-roll bundles", "AI generate + Pexels mix", "Gumroad/Payhip", "Market to YouTubers"], "Runway, Pexels, CapCut", "₹10k-40k/mo", "2 months", "Medium"),
    P("AI VFX freelance", ["Runway inpainting/VFX", "Music videos indie artists", "Portfolio Behance", "Premium creative rates"], "Runway, DaVinci", "₹5k-30k/project", "2 months", "Hard"),
    P("Church/nonprofit videos", ["Weekly sermon clips", "Auto captions essential", "Discount + volume", "Stable retainer"], "Descript, CapCut", "₹8k-20k/mo", "1 month", "Easy"),
    P("Sports highlight reels", ["Local teams parents pay", "Slow-mo CapCut", "Tournament packages", "Word of mouth"], "CapCut, DaVinci", "₹2k-10k/event", "2 weeks", "Easy"),
    P("Recipe Shorts channel", ["AI voice + overhead stock", "Affiliate kitchen tools", "Consistency beats quality early", "Food blog cross-link"], "CapCut, ChatGPT, Pexels", "₹8k-60k/mo", "3-6 months", "Easy"),
    P("Horror story narration", ["Reddit scripts rewritten", "Dark stock + AI voice", "High RPM niche some regions", "Daily upload schedule"], "ElevenLabs, CapCut, Pexels", "₹10k-80k/mo", "4-8 months", "Easy"),
    P("Tech tutorial screencasts", ["Cursor/Notion demos", "Screen record + AI polish", "Affiliate software links", "Build email list"], "CapCut, Descript, ChatGPT", "₹15k-1L/mo", "3-6 months", "Medium"),
    P("LinkedIn video ghostwriter", ["Execs need personal brand", "Teleprompter scripts AI", "Edit talking head", "B2B premium pricing"], "Descript, CapCut, Claude", "₹15k-50k/client/mo", "1-2 months", "Medium"),
    P("E-learning module builder", ["LMS content for companies", "Synthesia + slides", "SCORM export", "Project-based"], "Synthesia, Canva, ChatGPT", "₹50k-3L/project", "3 months", "Hard"),
    P("Meme/news reaction format", ["Trend jacking fast", "CapCut templates", "Volume game", "Multi-platform post"], "CapCut, ChatGPT", "₹5k-40k/mo", "2-4 months", "Easy"),
    P("ASMR AI ambient", ["AI generate visuals+sounds", "Long-form YouTube", "AdSense hours", "Low competition niches"], "Runway, CapCut, Suno", "₹8k-50k/mo", "4-6 months", "Medium"),
    P("Language learning Shorts", ["Word-of-day format", "Multi-language TTS", "App affiliate Duolingo etc", "Global audience"], "Edge TTS, CapCut, ChatGPT", "₹10k-70k/mo", "4-6 months", "Medium"),
    P("Finance explainer Shorts", ["Stock/crypto concepts simple", "Disclaimer compliance", "Affiliate broker cautiously", "Trust = growth"], "CapCut, Claude, Canva", "₹10k-1L/mo", "6-12 months", "Hard"),
    P("Pet content AI channel", ["Cute compilation + AI facts", "Pet product affiliate", "Shorts + community tab", "Brand deals at scale"], "CapCut, Pexels, ChatGPT", "₹5k-50k/mo", "3-6 months", "Easy"),
    P("Car review faceless", ["Stock car footage legal", "AI voice specs read", "Dealer affiliate rare", "AdSense primary"], "Pexels, ElevenLabs, CapCut", "₹8k-60k/mo", "4-8 months", "Medium"),
    P("Meditation video creator", ["Sell to Headspace-style startups", "Calm visuals AI", "License bundles", "B2B audio+video"], "Runway, Suno, CapCut", "₹20k-80k/license", "2 months", "Medium"),
    P("Event recap videos", ["Weddings corporate events", "Same-day rough cut premium", "Partner planners", "High season income"], "DaVinci, CapCut", "₹5k-20k/event", "1 month", "Medium"),
    P("Thumbnail design + edit bundle", ["YouTubers buy both", "Canva AI thumbs", "A/B test titles GPT", "Package deal"], "Canva, ChatGPT, CapCut", "₹1k-5k/package", "1 week", "Easy"),
    P("Vertical ad creative shop", ["Meta/TikTok ads 9:16", "AdCreative.ai assist", "3 variants per product", "Performance marketers clients"], "CapCut, AdCreative.ai", "₹10k-40k/client/mo", "1 month", "Medium"),
    P("Interview podcast video", ["Remote podcast setup guide", "Multi-cam Descript", "Clips + full episode", "Podcast network deals"], "Descript, OpusClip", "₹8k-30k/show/mo", "1 month", "Medium"),
    P("NFT/crypto art motion", ["Motion loops for creators", "Runway + After Effects lite", "Marketplace listings", "Niche but high ticket"], "Runway, CapCut", "₹5k-50k/piece", "2 months", "Hard"),
    P("Amazon product videos", ["Sellers need demo videos", "Pictory from listing text", "Fiverr gig standardized", "Volume pricing"], "Pictory, CapCut", "₹500-3k/video", "1 week", "Easy"),
    P("Nonprofit grant video", ["Grant applications need impact vids", "Emotional storytelling AI assist", "One project leads to referrals", "Mission-driven pricing"], "Canva, CapCut, Claude", "₹15k-60k/project", "2 months", "Medium"),
    P("Sports betting tips faceless", ["Where legal only", "Data visuals AI", "Affiliate books", "Compliance critical"], "CapCut, ChatGPT", "Varies by region", "3 months", "Hard"),
    P("AI video template shop", ["Sell CapCut/Premiere templates", "Etsy/Gumroad", "Trend research", "Passive after build"], "CapCut, Canva", "₹10k-50k/mo passive", "2 months", "Medium"),
    P("Hotel/hospitality promos", ["Tourism boards homestays", "Drone stock + AI grade", "Multi-language versions", "Tourism seasonality"], "DaVinci, CapCut, HeyGen", "₹8k-35k/property", "1 month", "Medium"),
    P("Music sync licensing", ["Upload AI music+video packs", "Artlist competitor niche", "Quality over quantity", "Passive royalties"], "Suno, CapCut, Runway", "₹5k-40k/mo", "4-6 months", "Hard"),
    P("Video SEO consultant", ["Title/desc/tags AI optimize", "Audit channels", "Monthly retention", "Results-based bonus"], "ChatGPT, TubeBuddy", "₹5k-25k/client/mo", "2 weeks", "Easy"),
    P("Bulk Shorts for agencies", ["White-label 100 Shorts/mo", "Template factory OpusClip", "Agency margin", "B2B scale"], "OpusClip, CapCut, n8n", "₹50k-2L/mo", "2 months", "Hard")
  ],
  marketing: () => buildMarketingPaths(),
  branding: () => buildBrandingPaths(),
  photo: () => buildPhotoPaths(),
  coding: () => buildCodingPaths(),
  beauty: () => buildBeautyPaths(),
  shopping: () => buildShoppingPaths(),
  healthcare: () => buildHealthcarePaths(),
  dentistry: () => buildDentistryPaths(),
  psychiatry: () => buildPsychiatryPaths(),
  general: () => buildGeneralPaths()
};

function buildMarketingPaths() {
  const bases = [
    ["Social media agency", ["Pick 1 niche: local shops", "Canva + Buffer free stack", "3 posts + 4 Reels/week", "Charge ₹10k-30k/month", "Add 1 client monthly"], "Canva, Buffer, ChatGPT", "₹30k-1.5L/mo", "1 month"],
    ["SEO article writer", ["Surfer SEO or free Frase trial", "Claude long-form drafts", "800-1500 word articles", "Fiverr + direct outreach", "Raise to ₹2k/article"], "Claude, Surfer, Grammarly", "₹20k-80k/mo", "2 weeks"],
    ["Email funnel setup", ["Klaviyo/Mailchimp free tier", "Learn 1 e-commerce niche", "Build welcome + cart abandon", "Charge setup ₹10k-25k"], "Klaviyo, ChatGPT, Canva", "₹15k-50k/project", "2 weeks"],
    ["Meta ads creative shop", ["AdCreative.ai variants", "Manage small budgets", "Performance fee optional", "Local restaurants start"], "AdCreative.ai, Canva, Meta", "₹15k-60k/mo", "1 month"],
    ["LinkedIn ghostwriting", ["Taplio or manual + ChatGPT", "Exec personal brand posts", "3-5 posts/week/client", "B2B premium"], "ChatGPT, Taplio, Canva", "₹20k-60k/client/mo", "2 weeks"],
    ["Google Business Profile SEO", ["Local SEO audits free tools", "Photo + post updates monthly", "Rank map pack", "10 clients recurring"], "GA4, ChatGPT, Canva", "₹5k-15k/client/mo", "2 weeks"],
    ["Influencer outreach VA", ["Apollo + Phantombuster cautious", "DM templates AI", "Brand connects creators", "Commission per deal"], "Apollo, ChatGPT, Sheet", "₹20k-70k/mo", "1 month"],
    ["Affiliate niche site", ["Ahrefs keyword research", "AI content at scale edited", "Amazon/ShareASale links", "6-12 mo SEO game"], "Ahrefs, Claude, WordPress", "₹10k-2L/mo", "6 months"],
    ["WhatsApp marketing setup", ["ManyChat WhatsApp API", "Small business automations", "Broadcast + catalog", "Setup + monthly"], "ManyChat, Canva, ChatGPT", "₹8k-25k/setup", "2 weeks"],
    ["CRM setup consultant", ["HubSpot free CRM", "Pipeline + email sequences", "Train staff 2 hours", "Industry templates"], "HubSpot, Zapier, ChatGPT", "₹15k-40k/project", "2 weeks"]
  ];
  return expandTo50(bases, "marketing");
}

function buildBrandingPaths() {
  const bases = [
    ["Logo package Fiverr", ["Looka/Recraft concepts", "Manual polish Inkscape", "3 revisions included", "Upsell brand kit"], "Recraft, Looka, Inkscape", "₹2k-15k/logo", "1 week"],
    ["Full brand identity", ["Namelix name + Looka logo", "Canva brand kit", "Social templates 20 pcs", "Startup package ₹25k"], "Looka, Canva, Namelix", "₹15k-50k/package", "2 weeks"],
    ["Print-on-demand merch", ["Kittl designs", "Printful integration", "Niche humor/quotes", "Instagram ads test"], "Kittl, Printful, Canva", "₹10k-60k/mo", "1 month"],
    ["Restaurant rebrand", ["Menu + logo + signage mockups", "Placeit mockups", "Local walk-in sales", "Fast turnaround wins"], "Canva, Placeit, Recraft", "₹10k-40k/project", "1 week"],
    ["YouTube channel branding", ["Banner thumb template pack", "Consistent colors fonts", "Sell bundle Gumroad", "Target new creators"], "Canva, Midjourney, Figma", "₹500-5k/package", "1 week"]
  ];
  return expandTo50(bases, "branding");
}

function buildPhotoPaths() {
  const bases = [
    ["E-commerce product photos", ["Photoroom background remove", "Batch 50 SKUs/day", "Per image or monthly", "Amazon sellers target"], "Photoroom, Remove.bg", "₹20-100/image", "1 week"],
    ["LinkedIn headshot AI", ["Aragon/HeadshotPro batch", "10 headshots per client", "Same-day delivery premium", "Corporate teams discount"], "Aragon, HeadshotPro", "₹2k-8k/client", "1 week"],
    ["Real estate photo edit", ["Lightroom AI sky replace", "HDR blend brackets", "Agent referral network", "24hr turnaround"], "Lightroom, Photoroom", "₹200-800/image", "2 weeks"],
    ["Old photo restoration", ["GFPGAN + Remini", "Emotional family market", "Before/after marketing", "Premium pricing"], "Remini, GFPGAN, Photoshop", "₹500-3k/photo", "1 week"],
    ["Instagram aesthetic presets", ["Sell Lightroom presets", "AI-assisted color grade", "Gumroad/Etsy", "Influencer affiliate"], "Lightroom, Etsy", "₹5k-30k/mo passive", "1 month"]
  ];
  return expandTo50(bases, "photo");
}

function buildCodingPaths() {
  const bases = [
    ["Freelance web dev", ["Cursor + v0 UI", "Next.js + Vercel deploy", "Upwork/Fiverr profile", "₹20k-80k per site"], "Cursor, v0, Vercel", "₹50k-2L/mo", "1 month"],
    ["Micro-SaaS tool", ["Identify 1 painful workflow", "Bolt/Lovable MVP weekend", "Stripe billing", "IndieHackers launch"], "Lovable, Stripe, Cursor", "MRR ₹10k-1L", "2-3 months"],
    ["Zapier automation gigs", ["Audit business manual tasks", "Make/n8n workflows", "Document SOP", "Monthly maintenance"], "Zapier, Make, n8n", "₹5k-30k/setup", "2 weeks"],
    ["WordPress AI sites", ["10Web or Elementor AI", "Local business niche", "₹15k package standard", "Upsell SEO"], "10Web, ChatGPT, Elementor", "₹40k-1.5L/mo", "1 month"],
    ["API integration freelance", ["OpenRouter/Replicate APIs", "Connect client apps", "Hourly ₹1500-4000", "Specialist premium"], "Cursor, Replicate, Postman", "₹80k-3L/mo", "2 months"]
  ];
  return expandTo50(bases, "coding");
}

function buildBeautyPaths() {
  const bases = [
    ["Salon Instagram manager", ["YouCam demo reels", "Before/after templates", "3 Reels + 5 posts/week", "₹8k-15k/salon"], "Canva, YouCam, CapCut", "₹24k-45k/3 salons", "2 weeks"],
    ["Skincare affiliate blog", ["Haut.AI quiz embed", "Review Indian brands", "Nykaa affiliate", "SEO long game"], "ChatGPT, WordPress", "₹10k-80k/mo", "4 months"],
    ["Virtual makeup tutorials", ["Perfect365/YouCam AR", "Affiliate product links", "YouTube Shorts", "Trust builds slowly"], "YouCam, CapCut", "₹5k-50k/mo", "3 months"],
    ["Homemade soap brand", ["AI label design Canva", "Instagram shop", "Local markets + ship", "Reinvest ads"], "Canva, Instagram", "₹20k-1L/mo", "2 months"],
    ["Beauty product photography", ["Flair AI + Photoroom", "Small brand packages", "10 products ₹5k", "Scale catalog shoots"], "Flair, Photoroom", "₹30k-80k/mo", "1 month"]
  ];
  return expandTo50(bases, "beauty");
}

function buildShoppingPaths() {
  const bases = [
    ["Meesho reselling", ["Pick 20 trending products", "WhatsApp catalog", "Margin ₹50-200/item", "No inventory risk"], "Meesho, WhatsApp", "₹10k-50k/mo", "1 week"],
    ["Shopify dropshipping", ["Sell The Trend research", "AutoDS import", "Meta ads test ₹500/day", "Kill losers fast"], "Shopify, AutoDS, Meta", "₹20k-2L/mo", "2 months"],
    ["Amazon affiliate site", ["Keepa price tracking", "Review comparison posts", "SEO + email list", "Trustpilot social proof"], "Keepa, Claude, WordPress", "₹15k-1L/mo", "6 months"],
    ["Etsy digital prints", ["Kittl AI art", "Trending quotes/niches", "SEO titles AI", "Passive listings"], "Kittl, Etsy", "₹8k-40k/mo", "1 month"],
    ["Deal Telegram channel", ["Honey + Keepa alerts", "Post daily deals", "Affiliate links", "Grow to 10k subs"], "Keepa, Telegram", "₹5k-30k/mo", "2 months"]
  ];
  return expandTo50(bases, "shopping");
}

function buildHealthcarePaths() {
  const bases = [
    ["Fitness wearable reviews", ["Whoop/Oura/Garmin compare", "Affiliate links honest", "YouTube + blog", "Disclose affiliate"], "WordPress, Canva", "₹10k-60k/mo", "4 months"],
    ["Nutrition app affiliate", ["MyFitnessPal/HealthifyMe", "Meal prep content", "Instagram Reels", "India market focus"], "CapCut, Instagram", "₹8k-40k/mo", "3 months"],
    ["Telehealth referral content", ["Compare K Health/Teladoc", "Educational not prescribing", "SEO health queries", "Compliance disclaimers"], "Claude, WordPress", "₹5k-30k/mo", "4 months"],
    ["Wellness newsletter", ["Beehiiv free tier", "AI research Perplexity", "Sponsor local gyms", "Email list asset"], "Beehiiv, Perplexity", "₹10k-50k/mo", "3 months"],
    ["Medical writing freelance", ["Upwork hospital blogs", "Fact-check everything", "Claude draft human edit", "Niche expertise premium"], "Claude, Grammarly", "₹30k-1L/mo", "2 months"]
  ];
  return expandTo50(bases, "healthcare");
}

function buildDentistryPaths() {
  const bases = [
    ["Dental practice SEO", ["Local Google ranking", "PatientPop setup", "Review generation system", "₹15k/month retainer"], "PatientPop, ChatGPT", "₹15k-40k/client", "1 month"],
    ["Aligner affiliate reviews", ["Compare at-home options", "Honest disclosure", "YouTube explainers", "Commission per signup"], "CapCut, WordPress", "₹5k-40k/mo", "3 months"],
    ["Dental lab CAD design", ["exocad/3Shape skills", "Outsource to labs globally", "Per crown fee", "Portfolio critical"], "exocad, 3Shape", "₹50k-2L/mo", "6 months"],
    ["Dentist social media", ["Before smile mockups", "Canva + AI disclaimers", "4 posts/week", "Referral from labs"], "Canva, SmileView", "₹10k-25k/client", "2 weeks"],
    ["Dental equipment reviews", ["Affiliate scanners chairs", "B2B long sales cycle", "LinkedIn audience", "High ticket commissions"], "LinkedIn, Claude", "₹20k-1L/mo", "6 months"]
  ];
  return expandTo50(bases, "dentistry");
}

function buildPsychiatryPaths() {
  const bases = [
    ["Calm/Headspace affiliate", ["Honest app reviews", "Stress niche content", "Blog + YouTube", "Mental health disclaimers"], "WordPress, CapCut", "₹8k-50k/mo", "3 months"],
    ["BetterHelp referral", ["Ethical promotion only", "Therapy awareness content", "Never diagnose", "US/UK audience"], "YouTube, Blog", "₹10k-80k/mo", "4 months"],
    ["Guided meditation audio", ["ElevenLabs calm voice", "Sell on Gumroad", "Bundle 10 sessions", "Passive income"], "ElevenLabs, Suno", "₹5k-30k/mo", "1 month"],
    ["ADHD productivity content", ["Tiimo/Goblin Tools reviews", "Affiliate apps", "TikTok educational", "Community trust"], "CapCut, TikTok", "₹8k-40k/mo", "3 months"],
    ["Therapist practice setup", ["SimplePractice config", "Website + booking", "One-time project", "Referral from therapists"], "SimplePractice, Wix", "₹20k-50k/project", "2 weeks"]
  ];
  return expandTo50(bases, "psychiatry");
}

function buildGeneralPaths() {
  const bases = [
    ["AI writing freelance", ["ChatGPT + Claude stack", "Upwork profile 5 samples", "Niche: tech/finance", "Raise rates quarterly"], "ChatGPT, Claude", "₹20k-1L/mo", "2 weeks"],
    ["Custom ChatGPT bots", ["Chatbase/CustomGPT", "Train on client docs", "Website embed", "Maintenance monthly"], "Chatbase, Zapier", "₹10k-40k/bot", "2 weeks"],
    ["Notion template shop", ["AI design systems", "Gumroad/Etsy", "Productivity niche", "Passive sales"], "Notion, Canva", "₹5k-40k/mo", "1 month"],
    ["AI tutoring online", ["Zoom + Gemini explain", "School/college subjects", "₹500-1500/hour", "Parent referrals"], "Gemini, Zoom", "₹30k-80k/mo", "2 weeks"],
    ["Data entry automation", ["Julius AI + Sheets", "Replace manual client work", "Show ROI calculator", "Retainer"], "Julius, Zapier", "₹15k-50k/mo", "1 month"]
  ];
  return expandTo50(bases, "general");
}

function expandTo50(bases, sector) {
  const diffs = ["Easy", "Medium", "Hard"];
  const paths = [];
  let id = 0;
  for (const [title, steps, tools, income, time] of bases) {
    paths.push({ id: ++id, title, steps, tools: tools.split(", "), income, time, diff: diffs[id % 3] });
  }
  const variants = ["Local", "Premium", "Budget", "B2B", "Global", "Niche", "Fast-start", "Passive", "Agency", "Solo"];
  const extras = ["Instagram outreach", "Cold email 20/day", "Portfolio site", "Testimonial video", "Referral discount 10%", "Bundle pricing", "Weekend sprint", "Template reuse", "Cross-sell monthly", "Audit free hook"];
  while (paths.length < 50) {
    const base = bases[paths.length % bases.length];
    const v = variants[paths.length % variants.length];
    const e = extras[paths.length % extras.length];
    paths.push({
      id: ++id,
      title: `${v} ${base[0]}`,
      steps: [...base[1].slice(0, 3), e, base[1][base[1].length - 1] || "Scale income"],
      tools: base[2].split(", "),
      income: base[3],
      time: base[4],
      diff: diffs[paths.length % 3]
    });
  }
  return paths.slice(0, 50);
}

Object.keys(PATH_BUILDERS).forEach(key => {
  MONEY_FLOW_SECTORS[key].paths = PATH_BUILDERS[key]().map((p, i) => ({ ...p, id: i + 1 }));
});
