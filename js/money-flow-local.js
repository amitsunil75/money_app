// Local business money flow sectors — retail, restaurant, pet clinic, pharmacy, clinic, home services, grocery, shop finance
Object.assign(MONEY_FLOW_SECTORS, {
  retail: {
    label: "Retail & Hardware Shop",
    icon: "🏪",
    desc: "Shops, retail stores, hardware — billing, inventory, purchase, WhatsApp sales",
    masterMermaid: `flowchart TB
    subgraph START["🚀 START"]
      R1[Pick shop type]
      R2[Vyapar/GOFRUGAL POS]
    end
    subgraph OPS["📦 OPERATIONS"]
      O1[Stock + purchase orders]
      O2[WhatsApp catalog]
      O3[Google Maps local SEO]
    end
    subgraph MONEY["💰 INCOME"]
      M1[Daily retail margin]
      M2[Home delivery markup]
      M3[Setup other shops ₹10k+]
    end
    START --> OPS --> MONEY`,
    revenue: [
      { label: "Product margin", pct: 45, color: "#3b82f6" },
      { label: "Delivery/service fee", pct: 20, color: "#22c55e" },
      { label: "Digital setup gigs", pct: 18, color: "#8b5cf6" },
      { label: "B2B wholesale", pct: 12, color: "#f59e0b" },
      { label: "Affiliate/tools", pct: 5, color: "#ec4899" }
    ]
  },
  restaurant: {
    label: "Restaurant & Food",
    icon: "🍽️",
    desc: "Restaurants, cafes, cloud kitchens — orders, inventory, delivery, marketing",
    masterMermaid: `flowchart LR
    A[Petpooja/Toast POS] --> B[Menu + aggregators]
    B --> C[Inventory purchase AI]
    C --> D1[Dine-in margin]
    C --> D2[Delivery orders]
    C --> D3[Catering events]`,
    revenue: [
      { label: "Food margin", pct: 50, color: "#3b82f6" },
      { label: "Delivery apps", pct: 25, color: "#22c55e" },
      { label: "Catering", pct: 15, color: "#f59e0b" },
      { label: "Direct online", pct: 10, color: "#8b5cf6" }
    ]
  },
  "pet-clinic": {
    label: "Pet Clinic & Grooming",
    icon: "🐾",
    desc: "Vet clinics, pet grooming, boarding — appointments, retail, telehealth",
    masterMermaid: `flowchart TB
    V[Vet software Digitail/Provet] --> A[Appointments + records]
    A --> R[Retail pet products]
    A --> T[Telehealth add-on]
    R --> I1[Consult fees]
    T --> I2[Product margin]
    T --> I3[Insurance affiliate]`,
    revenue: [
      { label: "Consult & procedures", pct: 42, color: "#3b82f6" },
      { label: "Pet product retail", pct: 28, color: "#22c55e" },
      { label: "Grooming/boarding", pct: 18, color: "#f59e0b" },
      { label: "Telehealth/affiliate", pct: 12, color: "#8b5cf6" }
    ]
  },
  pharmacy: {
    label: "Pharmacy & Medical Store",
    icon: "💊",
    desc: "Pharmacy billing, expiry tracking, online orders, purchase management",
    masterMermaid: `flowchart LR
    P[Marg/Medeil POS] --> S[Batch expiry AI alerts]
    S --> W[WhatsApp OTC orders]
    S --> E[1mg/PharmEasy partner]
    W --> M[Margin + delivery]
    E --> M`,
    revenue: [
      { label: "Medicine margin", pct: 48, color: "#3b82f6" },
      { label: "OTC & wellness", pct: 22, color: "#22c55e" },
      { label: "Home delivery", pct: 18, color: "#f59e0b" },
      { label: "Online partner orders", pct: 12, color: "#8b5cf6" }
    ]
  },
  "small-clinic": {
    label: "Small Clinic & Polyclinic",
    icon: "🩺",
    desc: "OPD clinics, diagnostics — EMR, appointments, lab tie-ups, local SEO",
    masterMermaid: `flowchart TB
    C[Practo Ray / HealthPlix] --> P[Patients + Rx digital]
    P --> L[Lab partner commissions]
    P --> M[Marketing local SEO]
    L --> I[Consult + lab margin]
    M --> I`,
    revenue: [
      { label: "Consultation fees", pct: 45, color: "#3b82f6" },
      { label: "Lab diagnostics cut", pct: 25, color: "#22c55e" },
      { label: "Procedures", pct: 20, color: "#f59e0b" },
      { label: "Teleconsult", pct: 10, color: "#8b5cf6" }
    ]
  },
  "home-services": {
    label: "Home Services — Carpentry, Paint, Electric",
    icon: "🔧",
    desc: "Carpentry, painting, electrical, house renovation — quotes, jobs, crews",
    masterMermaid: `flowchart TB
    subgraph TRADES["🔨 TRADES"]
      T1[🪚 Carpentry]
      T2[🎨 Paint]
      T3[⚡ Electric work]
      T4[🏠 Full house works]
    end
    subgraph TOOLS["🛠 AI TOOLS"]
      J[Jobber/ServiceTitan]
      Q[MagicPlan quotes]
      M[Google Local ads]
    end
    TRADES --> TOOLS --> PAY[💰 Job margin ₹2k-2L+]`,
    revenue: [
      { label: "Carpentry jobs", pct: 30, color: "#8b5cf6" },
      { label: "Painting contracts", pct: 28, color: "#3b82f6" },
      { label: "Electrical work", pct: 25, color: "#f59e0b" },
      { label: "Full renovation", pct: 17, color: "#22c55e" }
    ]
  },
  grocery: {
    label: "Grocery & Kirana Management",
    icon: "🛒",
    desc: "Purchase products, stock, expiry, WhatsApp orders, quick commerce",
    masterMermaid: `flowchart LR
    G[GOFRUGAL/Vyapar] --> P[Purchase + reorder AI]
    P --> K[Khatabook credit track]
    P --> D[Delivery Blinkit partner]
    K --> M[Daily margin]
    D --> M`,
    revenue: [
      { label: "FMCG margin", pct: 40, color: "#3b82f6" },
      { label: "Fresh produce", pct: 25, color: "#22c55e" },
      { label: "Delivery fees", pct: 20, color: "#f59e0b" },
      { label: "Quick commerce supply", pct: 15, color: "#8b5cf6" }
    ]
  },
  "shop-finance": {
    label: "Shop Finance — Expenses & Bills",
    icon: "💳",
    desc: "Expense tracking, credit card bills, GST, purchase control, cash flow",
    masterMermaid: `flowchart TB
    F1[QuickBooks/Tally] --> E[Expense track AI]
    E --> C[Credit card bill pay]
    E --> P[Purchase approval]
    C --> S[💰 Save interest + clarity]
    P --> S`,
    revenue: [
      { label: "Cost saved (interest/fees)", pct: 35, color: "#22c55e" },
      { label: "Finance consulting shops", pct: 30, color: "#3b82f6" },
      { label: "Bookkeeping service", pct: 20, color: "#8b5cf6" },
      { label: "Loan/GST advisory", pct: 15, color: "#f59e0b" }
    ]
  }
});

function buildRetailPaths() {
  const bases = [
    ["Kirana WhatsApp catalog", ["Setup Vyapar billing", "Photoroom product photos", "WhatsApp Business catalog", "Daily rate broadcast AI", "Home delivery ₹20 fee", "50 regular customers"], "Vyapar, WhatsApp, ChatGPT", "₹30k-1.2L/mo", "2 weeks"],
    ["Hardware shop inventory AI", ["Sortly + Zoho Inventory", "Barcode all SKUs", "Low-stock WhatsApp alerts", "Supplier PO automation", "Margin report weekly"], "Sortly, Zoho, Zapier", "₹50k-2L/mo", "1 month"],
    ["Retail Google Maps dominance", ["Google Business Profile optimize", "Review Podium automation", "Local SEO Semrush", "Festival offer Canva posts", "Footfall +15% target"], "Google, Podium, Canva", "₹20k-80k/mo extra", "1 month"],
    ["Shop digitization consultant", ["Package: POS + WhatsApp + GST", "Train owner 2 hours", "Charge ₹8k-25k per shop", "Target 4 shops/month", "Referral from CA"], "Vyapar, Dukaan, ChatGPT", "₹32k-1L/mo", "1 month"],
    ["Multi-brand retail e-com", ["Dukaan/Shopify store", "Shiprocket delivery", "Meta ads local radius", "OTC hardware catalog online", "Margin 25%+ items"], "Shopify, Meta, Shiprocket", "₹40k-2L/mo", "2 months"],
    ["Purchase order automation retail", ["Zoho Inventory reorder points", "Email PO to distributors AI", "Compare 3 supplier prices sheet", "Reduce dead stock 20%", "Cash flow improves"], "Zoho, Claude, Sheets", "₹15k-50k saved/mo", "3 weeks"],
    ["Retail social Reels factory", ["CapCut daily offer Reels", "ChatGPT caption hooks", "Instagram + WhatsApp link", "Track redemptions", "3x festival sales"], "CapCut, ChatGPT, Meta", "₹25k-1L/mo peak", "2 weeks"],
    ["B2B wholesale retail side", ["IndiaMART leads hardware", "Bulk pricing 10% margin", "QuickBooks invoicing", "Credit Khatabook track", "5 B2B clients steady"], "IndiaMART, QuickBooks, Khatabook", "₹50k-3L/mo", "2 months"],
    ["Retail franchise playbook", ["Document SOP Notion AI", "Sell franchise kit ₹2L", "POS + marketing template", "Royalty 5% optional", "3 franchisees year 1"], "Notion, Vyapar, Canva", "₹6L-25L/year", "4 months"],
    ["Amazon/Flipkart retail expand", ["List top 50 SKUs online", "Photoroom listing images", "FBA or self-ship", "Keepa price monitor", "Omnichannel margin"], "Amazon Seller, Photoroom, Keepa", "₹30k-1.5L/mo", "2 months"]
  ];
  return expandTo50(bases, "retail");
}

function buildRestaurantPaths() {
  const bases = [
    ["Cloud kitchen delivery focus", ["Petpooja POS setup", "UrbanPiper all aggregators", "MenuTiger QR dine-in", "Inventory MarketMan", "Kill low-margin dishes monthly"], "Petpooja, UrbanPiper, MarketMan", "₹80k-4L/mo", "1 month"],
    ["Restaurant aggregator optimizer", ["Analyze Swiggy/Zomato reports AI", "Adjust menu prices 3 items", "Photo upgrade Photoroom", "Rating 4.5+ Podium reviews", "Orders +20%"], "ChatGPT, Photoroom, Podium", "₹30k-2L/mo extra", "3 weeks"],
    ["Direct ordering zero commission", ["GloriaFood/Owner.com website", "WhatsApp order bot", "Meta ads 3km radius", "Loyalty punch digital", "Save 25% aggregator fees"], "GloriaFood, ManyChat, Meta", "₹40k-1.5L/mo saved", "1 month"],
    ["Restaurant purchase cost control", ["MarginEdge invoice scan", "Recipe costing xtraCHEF", "Weekly food cost % target", "Wastage log AI summary", "Margin +5 points"], "MarginEdge, Claude, Sheets", "₹20k-1L/mo saved", "1 month"],
    ["Catering B2B corporate", ["LinkedIn outreach offices", "Fixed lunch packages AI quote", "Minimum 50 plates order", "Recurring weekly contracts", "Higher margin than delivery"], "Canva, ChatGPT, Calendly", "₹50k-3L/mo", "2 months"],
    ["Cafe Instagram growth", ["Daily coffee Reels CapCut", "Influencer micro 5/month", "Google Maps SEO", "Loyalty app simple", "Footfall doubles 6 mo"], "CapCut, Canva, Google", "₹40k-1.8L/mo", "3 months"],
    ["Restaurant staff scheduling AI", ["7shifts optimize labor", "Match staff to rush hours", "Cut labor cost 8%", "Integrate Petpooja sales data", "Profit without price hike"], "7shifts, Petpooja", "₹15k-60k/mo saved", "2 weeks"],
    ["Menu engineering consultant", ["Sell menu audit ₹5k", "AI suggest stars/puzzles", "Photo + description upgrade", "10 restaurants/month", "Upsell monthly optimization"], "ChatGPT, Canva, Photoroom", "₹50k-2L/mo", "1 month"],
    ["Regional cuisine delivery brand", ["One signature dish focus", "Sous-vide scale prep", "Packaging brand Canva", "Instagram + Swiggy parallel", "Brand premium pricing"], "Petpooja, CapCut, Canva", "₹1L-5L/mo", "3 months"],
    ["Restaurant tech setup freelancer", ["Bundle POS + aggregator + menu QR", "₹15k-40k per restaurant", "Support ₹3k/mo optional", "Partner with equipment vendors", "5 clients = full income"], "Petpooja, MenuTiger, Notion", "₹75k-2.5L/mo", "2 months"]
  ];
  return expandTo50(bases, "restaurant");
}

function buildPetClinicPaths() {
  const bases = [
    ["Vet clinic appointment system", ["Digitail or Provet setup", "WhatsApp reminder bot", "Google reviews Podium", "Reduce no-shows 30%", "Fill 2 extra slots/day"], "Digitail, ManyChat, Podium", "₹40k-2L/mo extra", "1 month"],
    ["Pet grooming add-on revenue", ["Grooming room setup", "MoeGo booking online", "Package bath+cut ₹800-2500", "Upsell from clinic wait area", "40% margin service"], "MoeGo, Canva, Instagram", "₹30k-1.2L/mo", "1 month"],
    ["Pet retail shelf clinic", ["Shopify/Vyapar retail module", "Food meds accessories 30% margin", "Photoroom catalog", "Recommend at checkout", "Passive product income"], "Vyapar, Photoroom", "₹20k-80k/mo", "2 weeks"],
    ["Pet telehealth evenings", ["AirVet/Teladoc model local", "After-hours consult ₹499-999", "No extra rent hours", "10 consults/week", "High margin time"], "Zoom, Razorpay, ChatGPT", "₹20k-60k/mo", "1 month"],
    ["Pet insurance referral desk", ["Partner Trupanion/Figo", "Explain at checkout ethical", "₹500-2000 per signup", "Train reception script", "Passive commission"], "CRM, Brochures AI", "₹10k-40k/mo", "2 weeks"],
    ["Pet clinic local SEO", ["Rank 'vet near me'", "Blog pet care tips weekly", "YouTube Shorts CapCut", "Practo listing optimize", "New clients organic"], "Semrush, CapCut, WordPress", "₹30k-1L/mo", "3 months"],
    ["Mobile vet home visits", ["Route4Me optimize rounds", "Premium home visit fee", "WhatsApp booking", "Target senior pet owners", "2x consult fee"], "Route4Me, WhatsApp", "₹50k-1.5L/mo", "1 month"],
    ["Pet clinic marketing agency", ["Serve 5 clinics retainer", "Social + reviews + ads", "₹12k-30k/clinic/month", "Case study one clinic first", "Scale city-wide"], "Canva, Meta, Podium", "₹60k-1.5L/mo", "2 months"],
    ["Diagnostic lab tie-up", ["Partner Thyrocare/Lal Path", "Sample collection center", "Commission per test", "Space in waiting room", "Passive lab income"], "Lab partner portal", "₹25k-80k/mo", "1 month"],
    ["Pet wellness subscription", ["₹299/mo checkup plan", "2 visits + chat support", "Beehiiv reminders", "50 subscribers goal", "Recurring revenue"], "Digitail, Razorpay, Beehiiv", "₹15k-50k MRR", "2 months"]
  ];
  return expandTo50(bases, "pet-clinic");
}

function buildPharmacyPaths() {
  const bases = [
    ["Pharmacy expiry reduction AI", ["GOFRUGAL expiry alerts", "Auto discount near-expiry", "WhatsApp flash sale list", "Cut wastage 40%", "Recover ₹10k+/month"], "GOFRUGAL, WhatsApp, Canva", "₹10k-50k saved/mo", "2 weeks"],
    ["OTC WhatsApp pharmacy", ["Catalog OTC vitamins skincare", "Interakt WhatsApp cart", "Same-day delivery local", "No Rx — compliance only OTC", "Margin 25-40%"], "Interakt, Vyapar", "₹40k-1.5L/mo", "1 month"],
    ["PharmEasy/1mg partner store", ["List on e-pharmacy platforms", "Fulfill delivery orders", "Commission model learn", "Expand reach beyond walk-in", "Extra order volume"], "PharmEasy, Marg ERP", "₹30k-1L/mo", "1 month"],
    ["Pharmacy purchase optimizer", ["Compare distributor rates sheet", "AI best price Claude", "Consolidate orders weekly", "Save 3-5% on purchase", "Direct profit"], "Claude, Sheets, Marg", "₹15k-60k/mo saved", "3 weeks"],
    ["Medical store GST digitization", ["Marg/Tally full setup", "Train staff billing", "Sell setup ₹8k-20k others", "Monthly support ₹2k", "B2B service income"], "Marg, Tally, ChatGPT", "₹40k-1.2L/mo", "1 month"],
    ["Chronic patient refill CRM", ["DocEngage refill reminders", "SMS/WhatsApp monthly", "Subscription refill packs", "Loyalty 5% discount", "Predictable revenue"], "DocEngage, Twilio", "₹25k-80k/mo", "1 month"],
    ["Pharmacy local SEO + reviews", ["Google Maps dominate area", "Podium review requests", "Health camp free BP monthly", "Trust = walk-in growth"], "Google, Podium, Canva", "₹20k-70k/mo extra", "2 months"],
    ["Home delivery medicine route", ["Hire part-time delivery", "Route optimize 20 stops", "Charge ₹30-50 delivery", "Subscription seniors weekly", "Service fee income"], "Route4Me, WhatsApp", "₹15k-50k/mo", "2 weeks"],
    ["Pharmacy inventory consultant", ["Audit stock for 3 pharmacies", "Implement reorder AI", "Charge ₹15k audit + ₹5k/mo", "Reduce overstock client", "Referral from distributors"], "Zoho, Claude, Notion", "₹50k-2L/mo", "2 months"],
    ["Wellness product private label", ["OTC ayurveda/supplements label", "Canva packaging design", "Sell in-store premium margin", "Instagram education content", "50% margin SKU"], "Canva, Shopify, Meta", "₹30k-1.5L/mo", "2 months"]
  ];
  return expandTo50(bases, "pharmacy");
}

function buildSmallClinicPaths() {
  const bases = [
    ["OPD clinic Practo setup", ["Practo Ray EMR billing", "Online appointment slot", "Digital Rx print", "Reduce queue chaos", "See 5 more patients/day"], "Practo Ray, WhatsApp", "₹50k-2L/mo extra", "1 month"],
    ["Lab collection center income", ["Partner Lal Path/Thyrocare", "Rent corner space", "Commission 15-25% tests", "No lab investment", "Passive diagnostic margin"], "Lab franchise portal", "₹30k-1.5L/mo", "1 month"],
    ["Clinic local SEO package", ["Website + Google Maps", "Patient education blog AI", "Review automation", "Rank specialty + city", "New patient flow"], "WordPress, Semrush, Podium", "₹40k-1.2L/mo", "3 months"],
    ["Teleconsult add-on evenings", ["Zoom consult ₹300-800", "Practo Consult listing", "Follow-ups remote", "Use dead hours", "High margin slots"], "Zoom, Practo, Razorpay", "₹20k-80k/mo", "2 weeks"],
    ["Corporate health camp B2B", ["Pitch HR departments", "Camp package ₹15k-50k", "Basic tests + consult", "10 companies/year repeat", "Bulk revenue days"], "Canva, Calendly, Sheets", "₹1L-5L/year", "2 months"],
    ["Clinic AI scribe save time", ["Nabla/Suki trial", "See 20% more patients", "Same hours more income", "ROI in 2 months", "Doctor pays self"], "Nabla, Practo Ray", "₹30k-1.5L/mo extra", "1 month"],
    ["Specialty clinic content marketing", ["Educational Shorts only", "No diagnosis online", "YouTube + Maps link", "Trust building 6 mo", "Organic appointments"], "CapCut, Claude, YouTube", "₹25k-90k/mo", "4 months"],
    ["Multi-doctor clinic scheduler", ["HealthPlix multi-physician", "Room slot optimization", "Reduce idle room time", "Revenue per sqft up", "Admin efficiency"], "HealthPlix, Notion", "₹40k-1L/mo extra", "1 month"],
    ["Clinic setup consultant", ["New clinic opening package", "EMR + branding + SEO", "₹50k-2L per project", "2 projects/month", "B2B clinic services"], "Practo, Canva, WordPress", "₹1L-4L/mo", "2 months"],
    ["Patient reminder reduce no-show", ["WhatsApp SMS reminders", "Solutionreach style flow", "Deposit for long slots", "No-show 5% to 1%", "Recovered revenue"], "Twilio, Gupshup", "₹15k-50k/mo", "2 weeks"]
  ];
  return expandTo50(bases, "small-clinic");
}

function buildHomeServicesPaths() {
  const bases = [
    ["Carpentry custom furniture local", ["SketchUp design quotes", "Instagram portfolio Reels", "Google Local Services Ads", "₹5k-50k per project", "Referral repeat clients"], "SketchUp, CapCut, Google LSA", "₹50k-2L/mo", "1 month"],
    ["House painting contractor", ["MagicPlan measure auto quote", "Before/after CompanyCam", "Thumbtack/Urban Company leads", "Premium paint upsell", "Team 2 painters scale"], "MagicPlan, Jobber, Meta", "₹60k-3L/mo", "1 month"],
    ["Electrician service business", ["Jobber scheduling invoicing", "Route4Me daily jobs", "Google reviews 50+", "AMC maintenance ₹500/mo homes", "Recurring electric AMC"], "Jobber, Route4Me, Podium", "₹40k-1.8L/mo", "1 month"],
    ["Full house renovation coordinator", ["Buildertrend client portal", "Subcontract carpentry paint electric", "15% project management fee", "One ₹5L project/quarter", "High ticket coordination"], "Buildertrend, PandaDoc", "₹75k-5L/mo", "3 months"],
    ["Kitchen modular carpentry niche", ["2020 Design/Cedreo renders", "Sell design ₹5k + build", "Partner hardware suppliers", "Margin on materials 20%", "Premium kitchen focus"], "Cedreo, Jobber, Canva", "₹80k-4L/mo", "2 months"],
    ["Interior paint color consultation", ["Sherwin Williams visualizer", "Charge ₹2k color consult", "Upsell premium paint labor", "Instagram transformation posts", "Authority pricing"], "Color apps, Instagram", "₹30k-1.2L/mo", "2 weeks"],
    ["Smart home electric upsell", ["Learn basic smart switches", "Bundle install ₹3k-15k", "Amazon affiliate smart devices", "Upsell on every electric job", "Higher ticket average"], "Jobber, YouTube, Amazon", "₹25k-90k/mo extra", "1 month"],
    ["Home services lead aggregator", ["Buy Angi/JustDial leads", "Dispatch to partner crews", "10% cut per job", "CRM track all leads", "Asset-light model"], "Housecall Pro, Sheets", "₹40k-1.5L/mo", "1 month"],
    ["Carpentry template IKEA-style", ["Standard wardrobe designs 5 models", "Fixed price transparent", "Fast 3-day install", "Volume over custom", "Predictable margin"], "SketchUp, Jobber", "₹60k-2.5L/mo", "2 months"],
    ["Property manager maintenance retainer", ["Sign 20 landlords", "₹2k/mo per property", "Paint touch-up electric fixes", "Predictable MRR", "Scale technician team"], "Jobber, Notion, WhatsApp", "₹40k-2L/mo", "2 months"]
  ];
  return expandTo50(bases, "home-services");
}

function buildGroceryPaths() {
  const bases = [
    ["Kirana WhatsApp delivery", ["Vyapar billing + catalog", "Daily veg rates broadcast AI", "Delivery boy 2km radius", "₹20 delivery fee", "100 families regular"], "Vyapar, WhatsApp, ChatGPT", "₹40k-1.5L/mo", "2 weeks"],
    ["Purchase reorder automation", ["Zoho/GOFRUGAL reorder AI", "Compare 2 distributor prices", "Weekly PO not guess", "Reduce stockout 80%", "Margin protected"], "GOFRUGAL, Claude", "₹20k-80k/mo impact", "3 weeks"],
    ["Khatabook credit control", ["Digital udhar OkCredit", "Weekly reminder WhatsApp", "Reduce bad debt 50%", "Cash flow improves", "Same sales better cash"], "OkCredit, WhatsApp", "₹15k-60k recovered/mo", "1 week"],
    ["Quick commerce supply partner", ["List Blinkit/Instamart dark store", "Supply top 100 SKUs", "Learn demand patterns", "Volume thin margin", "Extra channel revenue"], "Blinkit Seller portal", "₹30k-1L/mo", "1 month"],
    ["Organic grocery premium niche", ["Shopify + local delivery", "Story-driven Instagram", "2x margin organic SKU", "Subscription weekly basket", "Premium customers"], "Shopify, Meta, CapCut", "₹50k-2L/mo", "2 months"],
    ["Grocery expiry markdown AI", ["Near-expiry auto 20% off list", "WhatsApp flash to regulars", "Cut wastage fresh section", "Save ₹5k-20k/month", "Direct savings"], "GOFRUGAL, Canva", "₹5k-20k saved/mo", "2 weeks"],
    ["Mini supermarket scale-up", ["Lightspeed multi-counter POS", "Barcode weighted items", "Category margin reports", "Hire 2 cashiers", "Professional ops"], "Lightspeed, Power BI", "₹1L-5L/mo", "3 months"],
    ["B2B grocery supply offices", ["Morning delivery tea snacks", "Invoice monthly offices", "10 offices ₹5k/mo each", "Predictable B2B", "Higher margin packs"], "Vyapar, Route4Me", "₹50k-2L/mo", "1 month"],
    ["Grocery finance clarity", ["QuickBooks daily sales entry", "Expense vs margin weekly", "Cut unnecessary purchase", "Owner salary clarity", "Profit mindset"], "QuickBooks, Looker", "₹10k-40k saved/mo", "1 month"],
    ["Kirana digitization freelancer", ["Setup 5 kiranas/month", "Vyapar + WhatsApp + QR pay", "₹5k-12k per store", "Support ₹1k/mo", "Scale city kiranas"], "Vyapar, Paytm, ChatGPT", "₹40k-1.2L/mo", "1 month"]
  ];
  return expandTo50(bases, "grocery");
}

function buildShopFinancePaths() {
  const bases = [
    ["Shop expense tracking setup", ["QuickBooks/Tally + Expensify", "Scan all purchase receipts", "Category expense weekly", "Cut 10% unnecessary spend", "Direct savings"], "QuickBooks, Expensify", "₹10k-50k saved/mo", "2 weeks"],
    ["Credit card bill automation", ["Paytm/Cred pay all CC on time", "Never pay late fee interest", "Ramp card for shop purchases", "Cashback 1-2% all buys", "Save ₹2k-10k/mo"], "Cred, Ramp, Paytm", "₹2k-10k saved/mo", "1 week"],
    ["Purchase approval workflow", ["Procurify PO approval", "Owner approves >₹10k buys", "Stop impulse distributor orders", "Better negotiation leverage", "Working capital freed"], "Procurify, WhatsApp", "₹20k-80k cash freed", "1 month"],
    ["GST filing shop compliance", ["ClearTax + Tally integration", "File on time avoid penalty", "ITC maximize AI check", "CA fee reduce organized books", "Compliance = bank loan ready"], "ClearTax, Tally", "Avoid ₹10k+ penalties", "1 month"],
    ["Shop cash flow forecast", ["Float/Jirav 13-week forecast", "Know cash crunch before", "Delay purchase or promote sale", "Avoid emergency loan 18% APR", "Sleep better"], "Float, QuickBooks", "₹5k-30k interest saved", "2 weeks"],
    ["Multi-shop finance dashboard", ["Power BI all branches", "Daily sales expense one screen", "Compare branch margin", "Fix weak store fast", "Portfolio owner view"], "Power BI, Tally", "₹30k-1L/mo impact", "1 month"],
    ["Bookkeeping service for shops", ["Serve 8 shops remotely", "Dext receipt scan + QBO", "₹3k-8k/shop/month", "Shop owners hate accounts", "Recurring MRR"], "Dext, QuickBooks", "₹24k-64k/mo", "2 months"],
    ["MSME loan preparation", ["Clean 12mo books Tally", "Nav/Bajaj Finserv apply", "Inventory loan stock purchase", "Lower interest vs CC", "Growth capital"], "Tally, Nav", "₹5L-20L access", "2 months"],
    ["Shop owner personal vs business split", ["Separate bank accounts rule", "YNAB shop budget envelopes", "Owner salary fixed monthly", "Stop mixing cash", "Clarity profit real"], "YNAB, QuickBooks", "Better decisions", "2 weeks"],
    ["Supplier bill pay automation", ["Bill.com schedule payments", "Capture early pay discount 2%", "Never miss due dates", "Supplier trust better credit", "Margin on terms"], "Bill.com, Tally", "₹5k-25k/mo value", "3 weeks"]
  ];
  return expandTo50(bases, "shop-finance");
}

Object.assign(PATH_BUILDERS, {
  retail: () => buildRetailPaths(),
  restaurant: () => buildRestaurantPaths(),
  "pet-clinic": () => buildPetClinicPaths(),
  pharmacy: () => buildPharmacyPaths(),
  "small-clinic": () => buildSmallClinicPaths(),
  "home-services": () => buildHomeServicesPaths(),
  grocery: () => buildGroceryPaths(),
  "shop-finance": () => buildShopFinancePaths()
});

const LOCAL_SECTOR_KEYS = ["retail", "restaurant", "pet-clinic", "pharmacy", "small-clinic", "home-services", "grocery", "shop-finance"];
LOCAL_SECTOR_KEYS.forEach(key => {
  MONEY_FLOW_SECTORS[key].paths = PATH_BUILDERS[key]().map((p, i) => ({ ...p, id: i + 1 }));
});
