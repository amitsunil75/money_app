let mermaidReady = false;
let currentSector = null;
let flowSearchQuery = '';
let tierFilter = 'all';
let clientTypeFilter = 'all';
let expandedPathId = null;

function initMermaid() {
  if (typeof mermaid === 'undefined') return;
  mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    themeVariables: {
      primaryColor: '#1e3a5f',
      primaryTextColor: '#e8edf4',
      primaryBorderColor: '#3b82f6',
      lineColor: '#8b9cb3',
      secondaryColor: '#243044',
      tertiaryColor: '#1a2332',
      fontFamily: 'Inter, system-ui, sans-serif'
    },
    flowchart: { curve: 'basis', padding: 12, htmlLabels: true, nodeSpacing: 35 }
  });
  mermaidReady = true;
}

async function renderMermaid(el) {
  if (!el || !mermaidReady) return;
  const nodes = el.querySelectorAll('.mermaid:not([data-processed])');
  if (!nodes.length) return;
  try {
    await mermaid.run({ nodes });
  } catch (e) {
    console.warn('Mermaid render:', e);
  }
}

function renderRevenueChart(sector) {
  const container = document.getElementById('revenueChart');
  const data = MONEY_FLOW_SECTORS[sector];
  if (!container || !data?.revenue) return;
  container.innerHTML = `
    <h3 class="chart-title">Revenue split — ${data.label}</h3>
    <div class="bar-chart">
      ${data.revenue.map(r => `
        <div class="bar-row">
          <span class="bar-label">${r.label}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${r.pct}%;background:${r.color}"></div></div>
          <span class="bar-pct">${r.pct}%</span>
        </div>
      `).join('')}
    </div>
  `;
}

function renderMasterFlow(sector) {
  const wrap = document.getElementById('masterFlowDiagram');
  const data = MONEY_FLOW_SECTORS[sector];
  if (!wrap || !data) return;
  wrap.innerHTML = `<pre class="mermaid">${data.masterMermaid}</pre>`;
  renderMermaid(wrap);
}

function getFilteredPaths(sector) {
  let paths = MONEY_FLOW_SECTORS[sector]?.paths || [];
  if (tierFilter !== 'all') paths = paths.filter(p => p.tier === tierFilter);
  if (clientTypeFilter !== 'all') paths = paths.filter(p => p.clientType === clientTypeFilter);
  if (flowSearchQuery) {
    const q = flowSearchQuery.toLowerCase();
    paths = paths.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.steps.some(s => s.toLowerCase().includes(q)) ||
      p.investment.toLowerCase().includes(q) ||
      (p.clientTypeLabel && p.clientTypeLabel.toLowerCase().includes(q))
    );
  }
  return paths;
}

function renderExpandedDetails(path) {
  return `
    <div class="flow-expanded-panel">
      <div class="modal-stats-grid compact-stats">
        <div class="modal-stat"><span class="modal-stat-label">Investment</span><strong>${path.investment}</strong></div>
        <div class="modal-stat"><span class="modal-stat-label">Build time</span><strong>${path.buildDuration}</strong></div>
        <div class="modal-stat"><span class="modal-stat-label">First income</span><strong>${path.firstIncome}</strong></div>
        <div class="modal-stat"><span class="modal-stat-label">Income</span><strong class="stat-green">${path.income}</strong></div>
        <div class="modal-stat"><span class="modal-stat-label">ROI</span><strong class="stat-gold">${path.roi}</strong></div>
      </div>
      <div class="modal-grid-2">
        <div class="modal-section">
          <h4>📊 Money flow diagram</h4>
          <div class="mermaid-container inline-diagram" id="diagram-${path.id}">
            <pre class="mermaid">${path.mermaid}</pre>
          </div>
        </div>
        <div class="modal-section">
          <h4>📅 Build timeline</h4>
          <div class="build-timeline compact-timeline">
            ${path.timeline.map(phase => `
              <div class="timeline-phase">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                  <strong>${phase.period}</strong>
                  <ul>${phase.tasks.map(t => `<li>${t}</li>`).join('')}</ul>
                  ${phase.milestone ? `<span class="timeline-milestone">🎯 ${phase.milestone}</span>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="modal-grid-2">
        <div class="modal-section">
          <h4>💵 Investment breakdown</h4>
          <ul class="invest-list">${path.investBreakdown.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="modal-section">
          <h4>🛠 AI tools</h4>
          <div class="flow-tools">${path.tools.map(t => `<span class="flow-tool-tag">${t}</span>`).join('')}</div>
        </div>
      </div>
      <button type="button" class="btn-minimize" data-minimize="${path.id}">▲ Minimize — show other flows</button>
    </div>
  `;
}

function renderFlowList(sector) {
  const grid = document.getElementById('incomePathsGrid');
  const countEl = document.getElementById('pathCount');
  const step2 = document.getElementById('flowStep2');
  if (!grid || !sector) return;

  step2?.classList.remove('hidden');
  const paths = getFilteredPaths(sector);
  const all = MONEY_FLOW_SECTORS[sector].paths;
  const byType = {
    clients: all.filter(p => p.clientType === 'clients').length,
    'no-clients': all.filter(p => p.clientType === 'no-clients').length,
    'self-promotion': all.filter(p => p.clientType === 'self-promotion').length
  };

  if (countEl) {
    countEl.textContent = `${paths.length} flows · 👥${byType.clients} 🏠${byType['no-clients']} 📣${byType['self-promotion']}`;
  }

  if (paths.length === 0) {
    grid.innerHTML = '<p class="no-results">No flows match filters.</p>';
    return;
  }

  const grouped = clientTypeFilter === 'all' ? groupByClientType(paths) : { all: paths };

  grid.innerHTML = Object.entries(grouped).map(([groupKey, groupPaths]) => {
    const header = groupKey !== 'all' && CLIENT_TYPE_META[groupKey]
      ? `<div class="flow-group-header" style="border-color:${CLIENT_TYPE_META[groupKey].color}">
           <span>${CLIENT_TYPE_META[groupKey].label}</span>
           <span class="flow-group-desc">${CLIENT_TYPE_META[groupKey].desc}</span>
         </div>`
      : '';
    const cards = groupPaths.map(p => {
      const isOpen = expandedPathId === p.id;
      return `
        <article class="flow-accordion${isOpen ? ' expanded' : ''}" data-path-id="${p.id}">
          <div class="flow-accordion-header">
            <span class="flow-path-num">#${p.id}</span>
            <div class="flow-accordion-title-wrap">
              <h4 class="flow-path-title">${p.title}</h4>
              <div class="flow-badges-row">
                <span class="flow-tier-badge" style="background:${p.tierColor}22;color:${p.tierColor}">${p.tierLabel}</span>
                <span class="flow-tier-badge" style="background:${p.clientTypeColor}22;color:${p.clientTypeColor}">${p.clientTypeLabel}</span>
              </div>
            </div>
            <div class="flow-quick-stats horizontal">
              <span>💵 ${p.investment}</span>
              <span>⏱ ${p.buildDuration}</span>
              <span>💰 ${p.income}</span>
            </div>
            <button type="button" class="btn-show-flow${isOpen ? ' active' : ''}" data-show="${p.id}">
              ${isOpen ? '▼ Flow open' : '▶ Show flow diagram'}
            </button>
          </div>
          ${isOpen ? renderExpandedDetails(p) : ''}
        </article>
      `;
    }).join('');
    return groupKey === 'all' ? cards : `<div class="flow-group">${header}${cards}</div>`;
  }).join('');

  grid.querySelectorAll('.btn-show-flow').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleFlowExpand(sector, +btn.dataset.show);
    });
  });

  grid.querySelectorAll('.btn-minimize').forEach(btn => {
    btn.addEventListener('click', () => {
      expandedPathId = null;
      renderFlowList(sector);
    });
  });

  if (expandedPathId) {
    const diagramWrap = document.getElementById(`diagram-${expandedPathId}`);
    if (diagramWrap) renderMermaid(diagramWrap);
    document.querySelector(`.flow-accordion[data-path-id="${expandedPathId}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function groupByClientType(paths) {
  const order = ['clients', 'no-clients', 'self-promotion'];
  const g = {};
  order.forEach(k => {
    const items = paths.filter(p => p.clientType === k);
    if (items.length) g[k] = items;
  });
  return g;
}

function toggleFlowExpand(sector, pathId) {
  expandedPathId = expandedPathId === pathId ? null : pathId;
  renderFlowList(sector);
}

function renderSectorPanel(sector) {
  currentSector = sector;
  expandedPathId = null;
  const data = MONEY_FLOW_SECTORS[sector];
  if (!data) return;

  document.getElementById('flowStep1')?.classList.add('step-done');
  document.getElementById('sectorTitle').textContent = `${data.icon} ${data.label}`;
  document.getElementById('sectorDesc').textContent = data.desc;

  document.querySelectorAll('.sector-chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.sector === sector);
  });

  const select = document.getElementById('sectorSelect');
  if (select) select.value = sector;

  renderMasterFlow(sector);
  renderRevenueChart(sector);
  renderFlowList(sector);

  document.getElementById('flowStep2')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function buildSectorChips() {
  const container = document.getElementById('sectorChips');
  if (!container) return;
  container.innerHTML = Object.entries(MONEY_FLOW_SECTORS).map(([key, s]) => `
    <button type="button" class="sector-chip${key === currentSector ? ' active' : ''}" data-sector="${key}">
      ${s.icon} ${s.label}
    </button>
  `).join('');
  container.querySelectorAll('.sector-chip').forEach(chip => {
    chip.addEventListener('click', () => renderSectorPanel(chip.dataset.sector));
  });
}

function initMoneyFlow() {
  initMermaid();
  buildSectorChips();

  const select = document.getElementById('sectorSelect');
  if (select) {
    select.innerHTML = `<option value="">— Step 1: Select category —</option>` +
      Object.entries(MONEY_FLOW_SECTORS).map(([k, s]) =>
        `<option value="${k}">${s.icon} ${s.label}</option>`
      ).join('');
    select.addEventListener('change', e => {
      if (e.target.value) renderSectorPanel(e.target.value);
    });
  }

  document.querySelectorAll('.tier-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tierFilter = btn.dataset.tier;
      document.querySelectorAll('.tier-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      expandedPathId = null;
      if (currentSector) renderFlowList(currentSector);
    });
  });

  document.querySelectorAll('.client-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      clientTypeFilter = btn.dataset.client;
      document.querySelectorAll('.client-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      expandedPathId = null;
      if (currentSector) renderFlowList(currentSector);
    });
  });

  const flowSearch = document.getElementById('flowSearch');
  if (flowSearch) {
    let deb;
    flowSearch.addEventListener('input', e => {
      clearTimeout(deb);
      deb = setTimeout(() => {
        flowSearchQuery = e.target.value.trim();
        expandedPathId = null;
        if (currentSector) renderFlowList(currentSector);
      }, 200);
    });
  }

  document.getElementById('flowStep2')?.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', initMoneyFlow);

document.querySelectorAll('.sticky-nav a[href="#money-flow"]').forEach(a => {
  a.classList.add('nav-active');
});
