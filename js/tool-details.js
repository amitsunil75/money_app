/* Tool detail helpers — 20 use cases, multi-currency pricing estimates */

const FX = { INR: 83, EUR: 0.92, USD: 1, AED: 3.67 };

const CATEGORY_LABELS = {
  video: 'Video',
  marketing: 'Marketing',
  branding: 'Branding',
  photo: 'Photo',
  coding: 'Coding',
  beauty: 'Beauty',
  shopping: 'Shopping',
  healthcare: 'Healthcare',
  dentistry: 'Dentistry',
  psychiatry: 'Psychiatry',
  retail: 'Retail & Hardware',
  restaurant: 'Restaurant',
  'pet-clinic': 'Pet Clinic',
  pharmacy: 'Pharmacy',
  'small-clinic': 'Small Clinic',
  'home-services': 'Home Services',
  grocery: 'Grocery',
  'shop-finance': 'Shop Finance',
  general: 'General AI'
};

function inferToolAudience(tool) {
  const t = `${tool.u || ''} ${tool.d || ''}`.toLowerCase();
  if (/client|agency|freelance|corporate|b2b|for business|sell to|manage \d|customer|practice|store|shop|restaurant|clinic|retail/i.test(t)) {
    return 'clients';
  }
  if (/self|own channel|personal|yourself|passive|faceless|affiliate|your |creator channel|solo/i.test(t)) {
    return 'self';
  }
  return 'solo';
}

function parseMonthlyUsd(priceHint, pricingType) {
  const s = (priceHint || '').toLowerCase();
  if (/free|\$0|₹0|no cost/.test(s) && pricingType === 'free') return 0;
  const m = s.match(/\$(\d+(?:\.\d+)?)\s*\+?\s*\/?\s*mo/);
  if (m) return parseFloat(m[1]);
  const m2 = s.match(/\$(\d+(?:\.\d+)?)/);
  if (m2) return parseFloat(m2[1]);
  const yr = s.match(/\$(\d+(?:\.\d+)?)\s*\/?\s*yr/);
  if (yr) return Math.round(parseFloat(yr[1]) / 12);
  if (/enterprise|custom|contact/i.test(s)) return null;
  const defaults = { free: 0, freemium: 19, paid: 39 };
  return defaults[pricingType] ?? 25;
}

function buildPricingTiers(tool) {
  const base = parseMonthlyUsd(tool.$, tool.p);
  const isFree = tool.p === 'free' || base === 0;
  const medium = isFree ? 0 : (base ?? 25);
  const premium = isFree ? 9 : Math.round(medium * 1.85);
  const enterprise = isFree ? 49 : Math.round((base ?? 25) * 4.2);

  const tiers = [
    { id: 'medium', label: 'Individual — Medium', monthlyUsd: medium },
    { id: 'premium', label: 'Individual — Premium', monthlyUsd: premium },
    { id: 'enterprise', label: 'Enterprise', monthlyUsd: enterprise }
  ];

  return tiers.map(t => {
    const m = t.monthlyUsd;
    const six = Math.round(m * 6 * 0.95);
    const year = Math.round(m * 12 * 0.85);
    return {
      ...t,
      periods: {
        monthly: formatAllCurrencies(m),
        sixMonth: formatAllCurrencies(six),
        yearly: formatAllCurrencies(year)
      },
      note: isFree && t.id === 'medium' ? 'Free tier — paid upgrades optional' : null
    };
  });
}

function formatAllCurrencies(usd) {
  if (usd === 0) {
    return { INR: '₹0', EUR: '€0', USD: '$0', AED: 'AED 0' };
  }
  return {
    INR: `₹${Math.round(usd * FX.INR).toLocaleString('en-IN')}`,
    EUR: `€${(usd * FX.EUR).toFixed(2)}`,
    USD: `$${usd.toFixed(2)}`,
    AED: `AED ${(usd * FX.AED).toFixed(2)}`
  };
}

function generateUseCases(tool, categoryKey) {
  const cat = CATEGORY_LABELS[categoryKey] || 'Business';
  const name = tool.n;
  const desc = tool.d || '';
  const use = tool.u || '';
  const audience = inferToolAudience(tool);

  const seeds = [
    `Primary monetization: ${use}`,
    `Daily workflow automation with ${name}`,
    `Batch-process repetitive ${cat.toLowerCase()} tasks faster`,
    `Create client deliverables and charge per project`,
    `Build templates once, resell to multiple customers`,
    `Combine with free tools (Sheets, Canva) for ₹0 stack`,
    `Train team members — standardize quality across staff`,
    `A/B test outputs before publishing to clients`,
    `Export assets for WhatsApp / Instagram / YouTube`,
    `Document SOPs so freelancers can use the same tool`,
    `Integrate API/webhook with Zapier or n8n`,
    `Use AI drafts — human review for premium pricing`,
    `Offer setup service: install + configure for local shops`,
    `Monthly retainer: manage tool + reporting for 5 clients`,
    `Reduce outsourcing — keep margin in-house`,
    `Localize content (Hindi/regional) with AI assist`,
    `Track ROI: time saved × your hourly rate`,
    `Upsell premium tier after free trial results`,
    `Bundle with related tools in your service package`,
    `Scale output 3× without hiring full-time staff`
  ];

  const audienceExtra = {
    clients: [
      `Agency model: ${name} for 3–10 client accounts`,
      `Invoice clients for “AI-powered ${cat}” line item`,
      `White-label reports using ${name} exports`
    ],
    self: [
      `Grow personal brand — ${cat} content calendar`,
      `Affiliate/referral income tied to ${name} niche`,
      `Passive product: templates made with ${name}`
    ],
    solo: [
      `Solo business — no employees, full margin`,
      `Side income evenings/weekends with ${name}`,
      `Productized service: fixed price packages`
    ]
  };

  const fromDesc = desc.split(/[,;]/).map(s => s.trim()).filter(s => s.length > 12);
  const merged = [...seeds, ...(audienceExtra[audience] || []), ...fromDesc.map(s => `${name}: ${s}`)];

  const unique = [];
  const seen = new Set();
  for (const item of merged) {
    const key = item.slice(0, 40).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
    if (unique.length >= 20) break;
  }
  while (unique.length < 20) {
    unique.push(`${name} — advanced use #${unique.length + 1} in ${cat}`);
  }
  return unique.slice(0, 20);
}

window.ToolDetails = {
  CATEGORY_LABELS,
  FX,
  inferToolAudience,
  buildPricingTiers,
  generateUseCases
};
