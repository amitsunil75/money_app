const CATEGORIES = [
  { key: 'video', label: 'Video', nav: '#videos' },
  { key: 'marketing', label: 'Marketing', nav: '#marketing' },
  { key: 'branding', label: 'Branding', nav: '#branding' },
  { key: 'photo', label: 'Photo', nav: '#photos' },
  { key: 'coding', label: 'Coding', nav: '#coding' },
  { key: 'beauty', label: 'Beauty', nav: '#beauty' },
  { key: 'shopping', label: 'Shopping', nav: '#shopping' },
  { key: 'healthcare', label: 'Healthcare', nav: '#healthcare' },
  { key: 'dentistry', label: 'Dentistry', nav: '#dentistry' },
  { key: 'psychiatry', label: 'Psychiatry', nav: '#psychiatry' },
  { key: 'retail', label: 'Retail', nav: '#retail' },
  { key: 'restaurant', label: 'Restaurant', nav: '#restaurant' },
  { key: 'pet-clinic', label: 'Pet Clinic', nav: '#pet-clinic' },
  { key: 'pharmacy', label: 'Pharmacy', nav: '#pharmacy' },
  { key: 'small-clinic', label: 'Clinic', nav: '#small-clinic' },
  { key: 'home-services', label: 'Home Services', nav: '#home-services' },
  { key: 'grocery', label: 'Grocery', nav: '#grocery' },
  { key: 'shop-finance', label: 'Finance', nav: '#shop-finance' },
  { key: 'general', label: 'General', nav: '#general' }
];

const hubState = {
  view: 'flow',
  category: null,
  search: '',
  price: 'all',
  audience: 'all',
  selectedTool: null,
  panelMinimized: false
};

function badgeClass(p) {
  if (p === 'free') return 'badge-free';
  if (p === 'paid') return 'badge-paid';
  return 'badge-freemium';
}

function badgeLabel(p) {
  if (p === 'free') return 'Free';
  if (p === 'paid') return 'Paid';
  return 'Freemium';
}

function getCategoryTools(key) {
  return TOOLS[key] || [];
}

function matchesHubFilters(tool) {
  if (hubState.price !== 'all' && tool.p !== hubState.price) return false;
  if (hubState.audience !== 'all') {
    const aud = ToolDetails.inferToolAudience(tool);
    if (hubState.audience === 'with-clients' && aud !== 'clients') return false;
    if (hubState.audience === 'no-clients' && aud !== 'solo') return false;
    if (hubState.audience === 'self-promotion' && aud !== 'self') return false;
  }
  if (!hubState.search) return true;
  const q = hubState.search.toLowerCase();
  return (
    tool.n.toLowerCase().includes(q) ||
    (tool.d || '').toLowerCase().includes(q) ||
    (tool.u || '').toLowerCase().includes(q) ||
    (tool.$ || '').toLowerCase().includes(q)
  );
}

function setBodyView(view) {
  hubState.view = view;
  document.body.classList.remove('view-flow', 'view-guide', 'view-tools');
  document.body.classList.add(`view-${view}`);

  document.querySelectorAll('.nav-inner a[data-nav]').forEach(a => {
    a.classList.toggle('nav-active', a.dataset.nav === view);
  });
}

function openCategory(key) {
  hubState.category = key;
  hubState.selectedTool = null;
  closeToolPanel();
  setBodyView('tools');
  const cat = CATEGORIES.find(c => c.key === key);
  const title = document.getElementById('toolsHubTitle');
  const note = document.getElementById('toolsHubNote');
  if (title) title.textContent = `${ToolDetails.CATEGORY_LABELS[key] || cat?.label || key} — AI Tools`;
  if (note) note.textContent = `Showing all tools in this category only. Money Flow is hidden here.`;
  const sel = document.getElementById('hubCategorySelect');
  if (sel) sel.value = key;
  renderToolsHub();
  const hub = document.getElementById('tools-hub');
  if (hub) hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderToolCard(tool, index) {
  const aud = ToolDetails.inferToolAudience(tool);
  const audLabel = aud === 'clients' ? '👥 Clients' : aud === 'self' ? '📣 Self' : '🏠 Solo';
  return `
    <article class="tool-card tool-card-clickable" role="button" tabindex="0"
      data-index="${index}" aria-label="Open ${tool.n} details">
      <div class="tool-header">
        <span class="tool-name">${tool.n}</span>
        <span class="tool-badge ${badgeClass(tool.p)}">${badgeLabel(tool.p)}</span>
      </div>
      <p class="tool-desc">${tool.d}</p>
      <p class="tool-use">💰 ${tool.u}</p>
      <p class="tool-price">${tool.$}</p>
      <span class="tool-audience-tag">${audLabel}</span>
    </article>
  `;
}

function renderToolsHub() {
  const grid = document.getElementById('toolsHubGrid');
  const countEl = document.getElementById('toolsHubCount');
  if (!grid || !hubState.category) return;

  const tools = getCategoryTools(hubState.category);
  const filtered = tools.filter(matchesHubFilters);

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="no-results">No tools match your search or filters.</p>';
  } else {
    grid.innerHTML = filtered
      .map((t, i) => renderToolCard(t, tools.indexOf(t)))
      .join('');

    grid.querySelectorAll('.tool-card-clickable').forEach(card => {
      card.addEventListener('click', () => openToolDetail(parseInt(card.dataset.index, 10)));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openToolDetail(parseInt(card.dataset.index, 10));
        }
      });
    });
  }

  if (countEl) {
    countEl.textContent = `${filtered.length} of ${tools.length} tools`;
  }
}

function renderPricingTable(tiers) {
  const rows = tiers
    .map(
      t => `
    <tr>
      <td>${t.label}</td>
      <td>${t.periods.monthly.INR}<br><small>${t.periods.monthly.EUR} · ${t.periods.monthly.USD} · ${t.periods.monthly.AED}</small></td>
      <td>${t.periods.sixMonth.INR}<br><small>${t.periods.sixMonth.EUR} · ${t.periods.sixMonth.USD} · ${t.periods.sixMonth.AED}</small></td>
      <td>${t.periods.yearly.INR}<br><small>${t.periods.yearly.EUR} · ${t.periods.yearly.USD} · ${t.periods.yearly.AED}</small></td>
    </tr>`
    )
    .join('');
  return `
    <table class="pricing-table">
      <thead>
        <tr>
          <th>Plan</th>
          <th>Monthly</th>
          <th>6 months <span class="pricing-disc">(~5% off)</span></th>
          <th>Yearly <span class="pricing-disc">(~15% off)</span></th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="pricing-footnote">Estimates from public pricing hints (FX: ₹83 / €0.92 / AED 3.67 per $1). Verify on the official site.</p>
  `;
}

function openToolDetail(index) {
  const tools = getCategoryTools(hubState.category);
  const tool = tools[index];
  if (!tool) return;

  hubState.selectedTool = { tool, index };
  hubState.panelMinimized = false;

  const panel = document.getElementById('toolDetailPanel');
  const body = document.getElementById('toolDetailBody');
  const title = document.getElementById('toolDetailTitle');
  if (!panel || !body || !title) return;

  const uses = ToolDetails.generateUseCases(tool, hubState.category);
  const tiers = ToolDetails.buildPricingTiers(tool);
  const aud = ToolDetails.inferToolAudience(tool);

  title.textContent = tool.n;
  body.innerHTML = `
    <div class="tool-detail-meta">
      <span class="tool-badge ${badgeClass(tool.p)}">${badgeLabel(tool.p)}</span>
      <span class="tool-detail-audience">${aud === 'clients' ? '👥 With clients' : aud === 'self' ? '📣 Self promotion' : '🏠 Without clients (solo)'}</span>
    </div>
    <p class="tool-detail-desc">${tool.d}</p>
    <p class="tool-detail-money"><strong>Make money:</strong> ${tool.u}</p>
    <p class="tool-detail-hint"><strong>Listed price hint:</strong> ${tool.$}</p>

    <h4>20 useful things you can do</h4>
    <ol class="use-cases-list">${uses.map(u => `<li>${u}</li>`).join('')}</ol>

    <h4>Estimated total cost (Medium, Premium, Enterprise)</h4>
    ${renderPricingTable(tiers)}
  `;

  panel.classList.remove('hidden', 'minimized');
  panel.setAttribute('aria-hidden', 'false');
}

function closeToolPanel() {
  hubState.selectedTool = null;
  hubState.panelMinimized = false;
  const panel = document.getElementById('toolDetailPanel');
  if (panel) {
    panel.classList.add('hidden');
    panel.classList.remove('minimized');
    panel.setAttribute('aria-hidden', 'true');
  }
}

function minimizeToolPanel() {
  hubState.panelMinimized = true;
  const panel = document.getElementById('toolDetailPanel');
  if (panel) panel.classList.add('minimized');
}

function restoreToolPanel() {
  hubState.panelMinimized = false;
  const panel = document.getElementById('toolDetailPanel');
  if (panel) panel.classList.remove('minimized');
}

function bindHubControls() {
  const hubSearch = document.getElementById('hubSearch');
  if (hubSearch) {
    let debounce;
    hubSearch.addEventListener('input', e => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        hubState.search = e.target.value.trim();
        const navSearch = document.getElementById('globalSearch');
        if (navSearch) navSearch.value = hubState.search;
        renderToolsHub();
      }, 180);
    });
  }

  const globalSearch = document.getElementById('globalSearch');
  if (globalSearch) {
    globalSearch.addEventListener('input', e => {
      hubState.search = e.target.value.trim();
      const hubSearchEl = document.getElementById('hubSearch');
      if (hubSearchEl) hubSearchEl.value = hubState.search;
      if (hubState.view === 'tools') renderToolsHub();
    });
  }

  document.getElementById('hubCategorySelect')?.addEventListener('change', e => {
    openCategory(e.target.value);
  });

  document.querySelectorAll('.hub-filter-btn[data-price]').forEach(btn => {
    btn.addEventListener('click', () => {
      hubState.price = btn.dataset.price;
      document.querySelectorAll('.hub-filter-btn[data-price]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderToolsHub();
    });
  });

  document.querySelectorAll('.hub-filter-btn[data-audience]').forEach(btn => {
    btn.addEventListener('click', () => {
      hubState.audience = btn.dataset.audience;
      document.querySelectorAll('.hub-filter-btn[data-audience]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderToolsHub();
    });
  });

  document.getElementById('toolDetailClose')?.addEventListener('click', closeToolPanel);
  document.getElementById('toolDetailMinimize')?.addEventListener('click', minimizeToolPanel);
  document.getElementById('toolDetailRestore')?.addEventListener('click', restoreToolPanel);
  document.getElementById('toolDetailBackdrop')?.addEventListener('click', closeToolPanel);

  document.querySelectorAll('.nav-inner a[data-nav]').forEach(link => {
    link.addEventListener('click', e => {
      const nav = link.dataset.nav;
      if (nav === 'flow') {
        setBodyView('flow');
        return;
      }
      if (nav === 'guide') {
        setBodyView('guide');
        return;
      }
      if (nav === 'tool' && link.dataset.category) {
        e.preventDefault();
        openCategory(link.dataset.category);
      }
    });
  });

  CATEGORIES.forEach(c => {
    const legacy = document.querySelector(`a[href="${c.nav}"]`);
    if (legacy && !legacy.dataset.category) {
      legacy.dataset.nav = 'tool';
      legacy.dataset.category = c.key;
    }
  });
}

function initCategorySelect() {
  const sel = document.getElementById('hubCategorySelect');
  if (!sel) return;
  sel.innerHTML = CATEGORIES.map(
    c => `<option value="${c.key}">${ToolDetails.CATEGORY_LABELS[c.key] || c.label}</option>`
  ).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initCategorySelect();
  bindHubControls();
  setBodyView('flow');

  if (location.hash && location.hash !== '#money-flow' && location.hash !== '#money-guide') {
    const cat = CATEGORIES.find(c => c.nav === location.hash);
    if (cat) openCategory(cat.key);
  }
});
