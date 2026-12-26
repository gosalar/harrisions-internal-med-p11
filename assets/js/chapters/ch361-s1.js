/* Interactive Slide Lab widgets for Ch 361:
   Mechanisms of Regulation and Dysregulation of the Immune System.
   All numbers, mechanisms, drugs, and disease associations come strictly from
   Harrison's 22e Ch. 361 (section.md). No external data or hard-coded hex colors.
*/
Site.ready(() => {
  const esc = (v) => (Site.esc ? Site.esc(String(v)) : String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const make = (tag, attrs, html) => {
    const el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (k === 'className') el.className = attrs[k];
        else if (attrs[k] !== undefined && attrs[k] !== null) el.setAttribute(k, String(attrs[k]));
      });
    }
    if (html !== undefined) el.innerHTML = html;
    return el;
  };

  /* ------------------------------------------------- 1. Synapse Atlas (#w-synapse-atlas) */
  (() => {
    const root = document.querySelector('#w-synapse-atlas .w-body');
    if (!root) return;

    const pairs = [
      { id: 'tcr', t: 'TCR', ligand: 'MHC Class I or II', pol: 'sig1', label: 'Signal 1', shared: false, note: 'Delivers peptide-antigen recognition (Signal 1). Without co-stimulation (Signal 2), the T cell becomes anergic or unresponsive.' },
      { id: 'cd28', t: 'CD28', ligand: 'B7-1 (CD80) / B7-2 (CD86)', pol: 'stim', label: 'Activating', shared: true, note: 'Original member of the CD28 Ig-superfamily subfamily. Signals through AKT and PI3 kinase to induce NF-κB, AP-1, and NFAT. Shares B7-1/B7-2 with inhibitory CTLA-4 (crossing lines in Fig. 361-1).' },
      { id: 'ctla4', t: 'CTLA4 (CD152)', ligand: 'B7-1 (CD80) / B7-2 (CD86)', pol: 'inhib', label: 'Inhibitory', shared: true, note: 'CD28 subfamily member upregulated after TCR engagement. Competes with CD28 for B7-1/B7-2 with higher affinity and mediates Treg suppression. Blockade relieves competition on APCs (Fig. 361-2B).' },
      { id: 'pd1', t: 'PD1 (CD279)', ligand: 'PD-L1 (CD274) / PD-L2 (CD273)', pol: 'inhib', label: 'Inhibitory', shared: false, note: 'CD28 subfamily member expressed on activated T/B cells, germinal-center Tfh CD4+ cells, and exhausted T cells. Recruits SHP2 to dephosphorylate CD28 and blunt TCR signaling (Fig. 361-2A).' },
      { id: 'icos', t: 'ICOS (CD278)', ligand: 'ICOS-L (CD275)', pol: 'stim', label: 'Activating', shared: false, note: 'CD28 subfamily co-stimulatory molecule. Engaging the ICOS pathway enhances the efficacy of CTLA-4 blockade in animal models of cancer immunotherapy.' },
      { id: 'ox40', t: 'OX40 (CD134)', ligand: 'OX40L (CD252)', pol: 'stim', label: 'Activating', shared: false, note: 'T-cell co-stimulatory receptor pairing shown in Figure 361-1 across the T cell–APC/tumor interface.' },
      { id: 'gitr', t: 'GITR (CD357)', ligand: 'GITRL', pol: 'stim', label: 'Activating', shared: false, note: 'Activating regulatory molecule on T cells paired with GITRL on APCs, tumor, or other cells (Fig. 361-1).' },
      { id: 'cd40', t: 'CD40', ligand: 'CD40L (CD154)', pol: 'stim', label: 'Activating', shared: false, note: 'Shown among the stimulatory pairs in Figure 361-1; Table 361-3 also notes germinal-center B-cell dependence on Tfh cells via CD40L and IL-21.' },
      { id: '41bb', t: '4-1BB (CD137)', ligand: '4-1BBL (CD137L)', pol: 'stim', label: 'Activating', shared: false, note: 'Co-stimulatory receptor in Figure 361-1 (printed “4-IBB” in the artwork). Its intracellular signaling motif is also used in CAR T-cell receptors (Fig. 361-3B).' },
      { id: 'tim3', t: 'TIM-3', ligand: 'Phosphatidylserine / Galectin-9', pol: 'inhib', label: 'Inhibitory', shared: false, note: 'Inhibitory receptor expressed on T cells and NK cells. TIM-3 inhibition has been suggested to enhance checkpoint blockade and augment CD8 tumor cell killing.' },
      { id: 'btla', t: 'BTLA-4 (CD272)', ligand: 'HVEM', pol: 'inhib', label: 'Inhibitory', shared: false, note: 'B- and T-cell attenuator (BTLA), a CD28 subfamily inhibitory receptor shown binding HVEM in Figure 361-1.' },
      { id: 'tigit', t: 'TIGIT', ligand: 'CD155 / CD112', pol: 'inhib', label: 'Inhibitory', shared: true, note: 'CD28 subfamily inhibitory receptor expressed on T cells and NK cells. Cross-competes with activating DNAM-1 (CD226) for CD155 and CD112 (Fig. 361-1).' },
      { id: 'dnam1', t: 'DNAM-1 (CD226)', ligand: 'CD155 / CD112', pol: 'stim', label: 'Activating', shared: true, note: 'Activating receptor pairing with CD155/CD112, opposing TIGIT across the crossing-line competition shown in Figure 361-1.' },
      { id: 'lag3', t: 'LAG-3 (CD223)', ligand: 'MHC Class II', pol: 'inhib', label: 'Inhibitory', shared: false, note: 'Inhibitory molecule expressed on T cells and NK cells. Dual blockade with relatlimab + nivolumab (LAG-3 + PD-1) is FDA-approved for melanoma (2022, Table 361-2).' }
    ];

    const stepData = {
      ctla4: [
        { k: 'Activation', t: 'T cell + APC', desc: 'TCR engages pMHC while CD28 binds B7-1/B7-2 on the APC, driving PI3K/AKT and Ca²⁺/MAPK signaling for effector activation.', badge: 'Signal 1 + Signal 2 ON', tone: 'good', left: 'CD28–B7', right: 'CTLA4 free', blocked: false },
        { k: 'Attenuation', t: 'T cell + APC', desc: 'CTLA-4 is upregulated after TCR engagement and outcompetes CD28 for B7-1/B7-2 on the APC because of higher affinity, dampening proliferation.', badge: 'CTLA-4 Brake ENGAGED', tone: 'bad', left: 'CD28 blocked', right: 'CTLA4–B7', blocked: false },
        { k: 'Therapy', t: 'T cell + APC (anti-CTLA-4)', desc: 'Anti-CTLA-4 antibody blocks CTLA-4 binding to B7-1/B7-2 (likely in tumor-draining lymph nodes, since tumor cells lack B7), restoring CD28–B7 signaling and enhancing effector activity.', badge: 'Brake RELEASED (anti-CTLA-4)', tone: 'good', left: 'CD28–B7 restored', right: 'anti-CTLA4', blocked: true }
      ],
      pd1: [
        { k: 'Activation', t: 'T cell + Tumor cell', desc: 'TCR engages pMHC on the tumor cell; PD-1 is unbound, allowing effector T-cell killing.', badge: 'Effector ACTIVE', tone: 'good', left: 'TCR–pMHC', right: 'PD-1 unbound', blocked: false },
        { k: 'Attenuation', t: 'T cell + Tumor cell', desc: 'Tumor PD-L1 (induced by TH1 cytokines) binds PD-1, recruiting SHP2 to dephosphorylate CD28 and attenuate TCR signaling—promoting T-cell exhaustion.', badge: 'PD-1/PD-L1 Exhaustion', tone: 'bad', left: 'TCR attenuated', right: 'PD-1–PD-L1', blocked: false },
        { k: 'Therapy', t: 'T cell + Tumor cell (anti-PD-1 / PD-L1)', desc: 'Anti-PD-1 or anti-PD-L1 antibody interrupts the PD-1–PD-L1 interaction in situ within the tumor microenvironment, reversing T-cell exhaustion and restoring effector activity.', badge: 'Exhaustion REVERSED', tone: 'good', left: 'TCR restored', right: 'anti-PD-1 / anti-PD-L1', blocked: true }
      ]
    };

    let filterPol = 'all';
    let selectedId = 'cd28';
    let axis = 'ctla4';
    let stepIdx = 0;

    root.innerHTML = '';
    const modeBar = make('div', { className: 'syn-mode', role: 'group', 'aria-label': 'Synapse Lab view' });
    const btnMap = make('button', { type: 'button', className: 'btn', 'aria-pressed': 'true' }, 'Fig. 361-1 Receptor–Ligand Map');
    const btnStep = make('button', { type: 'button', className: 'btn', 'aria-pressed': 'false' }, 'Fig. 361-2B Blockade Stepper');
    modeBar.append(btnMap, btnStep);
    root.append(modeBar);

    const mapPane = make('div');
    const stepPane = make('div', { hidden: 'hidden' });
    root.append(mapPane, stepPane);

    const renderMap = () => {
      mapPane.innerHTML = '';
      const fBar = make('div', { className: 'w-choices', role: 'group', 'aria-label': 'Filter receptor pairs' });
      [
        ['all', 'All (14)'],
        ['stim', 'Activating (7)'],
        ['inhib', 'Inhibitory (6)'],
        ['shared', 'Shared-ligand pairs (4)']
      ].forEach(([k, label]) => {
        const b = make('button', { type: 'button', 'aria-pressed': String(filterPol === k) }, label);
        b.addEventListener('click', () => {
          filterPol = k;
          const vis = pairs.filter((p) => (k === 'all' ? true : k === 'shared' ? p.shared : p.pol === k));
          if (!vis.some((p) => p.id === selectedId) && vis.length) selectedId = vis[0].id;
          renderMap();
        });
        fBar.append(b);
      });
      mapPane.append(fBar);

      const visible = pairs.filter((p) => (filterPol === 'all' ? true : filterPol === 'shared' ? p.shared : p.pol === filterPol));
      const active = pairs.find((p) => p.id === selectedId) || visible[0];
      const strokeVar = active.pol === 'stim' ? 'var(--good)' : active.pol === 'inhib' ? 'var(--bad)' : 'var(--info)';
      const softVar = active.pol === 'stim' ? 'var(--good-soft)' : active.pol === 'inhib' ? 'var(--bad-soft)' : 'var(--info-soft)';

      const svgWrap = make('div', { className: 'w-grid' });
      const svgBox = make('div');
      svgBox.innerHTML = `
        <svg class="w-svg" viewBox="0 0 360 156" role="img" aria-label="Selected T-cell to APC or tumor receptor-ligand pair">
          <rect x="10" y="14" width="112" height="128" rx="2" fill="var(--info-soft)" stroke="var(--info)" stroke-width="1.8"/>
          <text x="66" y="34" text-anchor="middle" font-size="11" font-weight="600">T CELL</text>
          <rect x="20" y="60" width="92" height="36" rx="2" fill="${softVar}" stroke="${strokeVar}" stroke-width="2"/>
          <text x="66" y="82" text-anchor="middle" font-size="11.5" font-weight="600">${esc(active.t)}</text>

          <line x1="112" y1="78" x2="248" y2="78" stroke="${strokeVar}" stroke-width="3" ${active.pol === 'inhib' ? 'stroke-dasharray="6 4"' : ''}/>
          <rect x="136" y="42" width="88" height="22" rx="2" fill="${softVar}" stroke="${strokeVar}" stroke-width="1"/>
          <text x="180" y="57" text-anchor="middle" font-size="10.5" font-weight="600">${esc(active.label.toUpperCase())}</text>
          ${active.shared ? '<text x="180" y="106" text-anchor="middle" class="svg-muted" font-size="10">CROSS-COMPETING</text>' : ''}

          <rect x="238" y="14" width="112" height="128" rx="2" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>
          <text x="294" y="34" text-anchor="middle" font-size="11" font-weight="600">APC / TUMOR</text>
          <rect x="246" y="54" width="96" height="48" rx="2" fill="var(--surface)" stroke="${strokeVar}" stroke-width="2"/>
          <text x="294" y="75" text-anchor="middle" font-size="10" font-weight="600">${esc(active.ligand.split(' / ')[0])}</text>
          <text x="294" y="90" text-anchor="middle" font-size="10">${esc(active.ligand.split(' / ')[1] || '')}</text>
        </svg>`;

      const outBox = make('div', { className: 'w-out', 'aria-live': 'polite' });
      outBox.innerHTML = `
        <div class="w-big">${esc(active.t)}</div>
        <p class="w-note" style="margin:2px 0 8px;"><strong>Partner:</strong> ${esc(active.ligand)} · <strong>Role:</strong> ${esc(active.label)}${active.shared ? ' · <em>Shared ligand</em>' : ''}</p>
        <p style="margin:0;font-size:14.5px;line-height:1.5;">${esc(active.note)}</p>`;
      svgWrap.append(svgBox, outBox);
      mapPane.append(svgWrap);

      const grid = make('div', { className: 'syn-pair-list' });
      visible.forEach((p) => {
        const b = make('button', {
          type: 'button',
          className: 'syn-pair-btn',
          'data-pol': p.pol,
          'aria-pressed': String(p.id === active.id)
        }, `<span>${esc(p.t)}</span><small>${esc(p.label)}</small>`);
        b.addEventListener('click', () => {
          selectedId = p.id;
          renderMap();
        });
        grid.append(b);
      });
      mapPane.append(grid);
    };

    const renderStep = () => {
      stepPane.innerHTML = '';
      const axisBar = make('div', { className: 'w-choices', role: 'group', 'aria-label': 'Checkpoint axis' });
      [['ctla4', 'CTLA-4 / APC Axis'], ['pd1', 'PD-1 / Tumor Axis']].forEach(([k, label]) => {
        const b = make('button', { type: 'button', 'aria-pressed': String(axis === k) }, label);
        b.addEventListener('click', () => { axis = k; stepIdx = 0; renderStep(); });
        axisBar.append(b);
      });
      const stBar = make('div', { className: 'w-choices', role: 'group', 'aria-label': 'Step' });
      stepData[axis].forEach((s, i) => {
        const b = make('button', { type: 'button', 'aria-pressed': String(stepIdx === i) }, `${i + 1}. ${s.k}`);
        b.addEventListener('click', () => { stepIdx = i; renderStep(); });
        stBar.append(b);
      });
      const cur = stepData[axis][stepIdx];
      const toneStroke = cur.tone === 'good' ? 'var(--good)' : 'var(--bad)';
      const toneSoft = cur.tone === 'good' ? 'var(--good-soft)' : 'var(--bad-soft)';
      const partnerName = axis === 'ctla4' ? 'APC' : 'TUMOR CELL';

      const svg = make('div');
      svg.innerHTML = `
        <svg class="w-svg" viewBox="0 0 360 132" role="img" aria-label="Stepwise checkpoint schematic: ${esc(cur.k)}">
          <rect x="12" y="16" width="110" height="100" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>
          <text x="67" y="38" text-anchor="middle" font-size="11" font-weight="600">T CELL</text>
          <text x="67" y="64" text-anchor="middle" font-size="10.5">${esc(cur.left)}</text>
          <text x="67" y="84" text-anchor="middle" class="svg-muted" font-size="10">${esc(cur.right)}</text>

          <line x1="122" y1="66" x2="238" y2="66" stroke="${toneStroke}" stroke-width="2.6" ${cur.tone === 'bad' ? 'stroke-dasharray="5 4"' : ''}/>
          <rect x="130" y="24" width="100" height="24" rx="2" fill="${toneSoft}" stroke="${toneStroke}" stroke-width="1.2"/>
          <text x="180" y="40" text-anchor="middle" font-size="9.5" font-weight="600">${esc(cur.k.toUpperCase())}</text>
          ${cur.blocked ? '<text x="180" y="92" text-anchor="middle" font-size="10" font-weight="600">mAb BLOCKING</text>' : ''}

          <rect x="238" y="16" width="110" height="100" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.8"/>
          <text x="293" y="38" text-anchor="middle" font-size="11" font-weight="600">${esc(partnerName)}</text>
          <text x="293" y="70" text-anchor="middle" font-size="10">${axis === 'ctla4' ? 'pMHC + B7-1/B7-2' : 'pMHC + PD-L1'}</text>
        </svg>`;
      const readout = make('div', { className: 'step-readout', 'aria-live': 'polite' },
        `<strong>${esc(cur.badge)} — ${esc(cur.t)}</strong><p style="margin:6px 0 0;">${esc(cur.desc)}</p>`);
      stepPane.append(axisBar, stBar, svg, readout);
    };

    btnMap.addEventListener('click', () => {
      btnMap.setAttribute('aria-pressed', 'true');
      btnStep.setAttribute('aria-pressed', 'false');
      mapPane.hidden = false;
      stepPane.hidden = true;
    });
    btnStep.addEventListener('click', () => {
      btnMap.setAttribute('aria-pressed', 'false');
      btnStep.setAttribute('aria-pressed', 'true');
      mapPane.hidden = true;
      stepPane.hidden = false;
    });

    renderMap();
    renderStep();
  })();

  /* ------------------------------------------- 2. Checkpoint Explorer (#w-checkpoint-explorer) */
  (() => {
    const root = document.querySelector('#w-checkpoint-explorer .w-body');
    if (!root) return;

    /* Exact 32 entries from Table 361-2 */
    const rows = [
      ['Melanoma', 'Ipilimumab', 'CTLA-4', 2011],
      ['Melanoma', 'Nivolumab', 'PD-1', 2014],
      ['Melanoma', 'Pembrolizumab', 'PD-1', 2014],
      ['Non-small-cell lung cancer', 'Nivolumab', 'PD-1', 2015],
      ['Non-small-cell lung cancer', 'Pembrolizumab', 'PD-1', 2015],
      ['Melanoma (BRAF wild-type)', 'Ipilimumab + nivolumab', 'CTLA-4 + PD-1', 2015],
      ['Melanoma (adjuvant)', 'Ipilimumab', 'CTLA-4', 2015],
      ['Renal cell carcinoma', 'Nivolumab', 'PD-1', 2015],
      ['Hodgkin’s lymphoma', 'Nivolumab', 'PD-1', 2016],
      ['Urothelial carcinoma', 'Atezolizumab', 'PD-L1', 2016],
      ['Head and neck squamous cell carcinoma', 'Nivolumab', 'PD-1', 2016],
      ['Head and neck squamous cell carcinoma', 'Pembrolizumab', 'PD-1', 2016],
      ['Melanoma (any BRAF status)', 'Ipilimumab + nivolumab', 'CTLA-4 + PD-1', 2016],
      ['Non-small-cell lung cancer', 'Atezolizumab', 'PD-L1', 2016],
      ['Hodgkin’s lymphoma', 'Pembrolizumab', 'PD-1', 2017],
      ['Merkel cell carcinoma', 'Avelumab', 'PD-L1', 2017],
      ['Urothelial carcinoma', 'Avelumab', 'PD-L1', 2017],
      ['Urothelial carcinoma', 'Durvalumab', 'PD-L1', 2017],
      ['Urothelial carcinoma', 'Nivolumab', 'PD-1', 2017],
      ['Urothelial carcinoma', 'Pembrolizumab', 'PD-1', 2017],
      ['MSI-high or MMR-deficient solid tumors of any histology', 'Pembrolizumab', 'PD-1', 2017],
      ['MSI-high, MMR-deficient metastatic colorectal cancer', 'Nivolumab', 'PD-1', 2017],
      ['Pediatric melanoma', 'Ipilimumab', 'CTLA-4', 2017],
      ['Hepatocellular carcinoma', 'Nivolumab', 'PD-1', 2017],
      ['Gastric and gastroesophageal carcinoma', 'Pembrolizumab', 'PD-1', 2017],
      ['Non-small-cell lung cancer', 'Durvalumab', 'PD-L1', 2018],
      ['Renal cell carcinoma', 'Ipilimumab + nivolumab', 'CTLA-4 + PD-1', 2018],
      ['Endometrial cancer', 'Dostarlimab', 'PD-1', 2021],
      ['Melanoma', 'Relatlimab + nivolumab', 'LAG-3 + PD-1', 2022],
      ['Liver cancer', 'Tremelimumab', 'CTLA-4', 2022],
      ['Merkle cell cancer', 'Retifanlimab', 'PD-1', 2023],
      ['Nasopharyngeal carcinoma, esophageal squamous cell carcinoma', 'Toripalimab', 'PD-1', 2023]
    ];

    let target = 'All';
    let era = 'all';
    let query = '';

    root.innerHTML = '';
    const tBar = make('div', { className: 'cp-filters', role: 'group', 'aria-label': 'Filter by target' });
    const eBar = make('div', { className: 'cp-filters', role: 'group', 'aria-label': 'Filter by approval era' });
    const qWrap = make('div', { style: 'margin-bottom:12px;' });
    const qLabel = make('label', { for: 'cp-search-input', className: 'w-note', style: 'display:block;margin-bottom:4px;' }, 'Search tumor or agent (Table 361-2):');
    const qInput = make('input', { id: 'cp-search-input', type: 'search', className: 'cp-search', placeholder: 'e.g., melanoma, MSI, atezolizumab…' });
    qWrap.append(qLabel, qInput);

    const out = make('div', { className: 'w-out', 'aria-live': 'polite' });
    const list = make('ul', { className: 'cp-list' });
    root.append(tBar, eBar, qWrap, out, list);

    const targets = ['All', 'CTLA-4', 'PD-1', 'PD-L1', 'CTLA-4 + PD-1', 'LAG-3 + PD-1'];
    const eras = [['all', 'All years (2011–2023)'], ['early', '2011–2015'], ['mid', '2016–2017'], ['late', '2018–2023']];

    const render = () => {
      const q = query.trim().toLowerCase();
      const filtered = rows.filter(([tumor, agent, tgt, yr]) => {
        if (target !== 'All' && tgt !== target) return false;
        if (era === 'early' && yr > 2015) return false;
        if (era === 'mid' && (yr < 2016 || yr > 2017)) return false;
        if (era === 'late' && yr < 2018) return false;
        if (q && !(tumor + ' ' + agent + ' ' + tgt + ' ' + yr).toLowerCase().includes(q)) return false;
        return true;
      });
      const pct = Math.max(0, Math.min(100, Math.round((filtered.length / rows.length) * 100)));
      const counts = {};
      filtered.forEach((r) => { counts[r[2]] = (counts[r[2]] || 0) + 1; });
      const breakdown = Object.keys(counts).map((k) => `${esc(k)}: ${counts[k]}`).join(' · ') || 'No matching entries';

      out.innerHTML = `
        <div class="w-big">${filtered.length} / ${rows.length} entries (${pct}%)</div>
        <div class="meter"><i style="width:${pct}%"></i></div>
        <p class="w-note" style="margin:6px 0 0;">${breakdown}</p>`;

      list.innerHTML = filtered.length
        ? filtered.map(([tumor, agent, tgt, yr]) =>
            `<li><span><strong>${esc(tumor)}</strong></span><span class="cp-agent">${esc(agent)}</span><span class="cp-tag">${esc(tgt)}</span><span class="cp-tag">${yr}</span></li>`
          ).join('')
        : '<li><span>No Table 361-2 rows match your filters. Try clearing the search box.</span></li>';

      Array.from(tBar.querySelectorAll('button')).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.val === target)));
      Array.from(eBar.querySelectorAll('button')).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.val === era)));
    };

    targets.forEach((t) => {
      const b = make('button', { type: 'button', className: 'btn', 'data-val': t, 'aria-pressed': String(t === target) }, t);
      b.addEventListener('click', () => { target = t; render(); });
      tBar.append(b);
    });
    eras.forEach(([k, label]) => {
      const b = make('button', { type: 'button', className: 'btn', 'data-val': k, 'aria-pressed': String(k === era) }, label);
      b.addEventListener('click', () => { era = k; render(); });
      eBar.append(b);
    });
    qInput.addEventListener('input', () => { query = qInput.value; render(); });
    render();
  })();

  /* ------------------------------------------- 3. Checkpoint Clinical Case (#w-checkpoint-case) */
  (() => {
    const root = document.querySelector('#w-checkpoint-case .w-body');
    if (!root) return;

    const cases = [
      {
        stem: 'Step 1 · A patient with melanoma fails to respond to single-agent checkpoint blockade. A tumor biopsy shows very few tumor-infiltrating lymphocytes (TILs) plus high indoleamine 2,3-dioxygenase (IDO) and myeloid-derived suppressor cells. What best explains resistance?',
        opts: [
          ['a', 'Excess tumor expression of B7-1 and B7-2 directly activates Tregs inside the tumor'],
          ['b', 'An immunosuppressive microenvironment (low TILs, IDO, MDSCs/Tregs) limits checkpoint blockade'],
          ['c', 'Loss of SHP2 prevents anti-PD-1 from binding CD28 on tumor cells']
        ],
        ans: 'b',
        explainOk: 'Correct: low numbers of TILs, tumor microenvironment IDO, and infiltration with myeloid-derived suppressor cells or Tregs all limit checkpoint blockade efficacy—alongside immune selection for mutated or reduced neoantigens.',
        explainNo: 'Not quite: tumor cells do not express B7 molecules, and CD28 sits on T cells rather than tumor cells. The limiting factors named in Chapter 361 are low TILs, immunosuppressive IDO, MDSCs, Tregs, and loss/mutation of neoantigens.'
      },
      {
        stem: 'Step 2 · A second melanoma patient on dual anti-CTLA-4 + anti-PD-1 develops colitis and hypothyroidism with antithyroid antibodies. What explains these immune-related adverse events (irAEs)?',
        opts: [
          ['a', 'Released autoimmunity with reduced Treg inhibition plus bystander immune activation; gut microbiome strains also associate with irAEs'],
          ['b', 'Direct antibody binding to thyroid follicular and colonic epithelial neoantigens'],
          ['c', 'Pure IgE-mediated mast-cell degranulation independent of T cells']
        ],
        ans: 'a',
        explainOk: 'Correct: irAEs favor barrier sites (skin, lungs, GI tract—colitis is among the most common) plus organ-specific autoantibody endocrinopathies. Both released autoimmunity (decreased Treg inhibition) and nonspecific bystander inflammation likely contribute, and certain gut microbiome strains associate with irAEs.',
        explainNo: 'Not quite: checkpoint antibodies target host immunoregulatory molecules rather than tissue-specific antigens or IgE. Released autoimmunity, reduced Treg inhibition, bystander activation, and gut microbiome makeup drive the picture described in Chapter 361.'
      }
    ];

    root.innerHTML = '';
    cases.forEach((c, idx) => {
      const box = make('div', { className: 'cc-step' });
      const stem = make('p', { className: 'cc-stem' }, `<strong>${esc(c.stem)}</strong>`);
      const optsWrap = make('div', { className: 'cc-opts', role: 'group', 'aria-label': `Case step ${idx + 1}` });
      const fb = make('div', { className: 'w-feedback', hidden: 'hidden', 'aria-live': 'polite' });
      c.opts.forEach(([key, txt]) => {
        const b = make('button', { type: 'button', 'aria-pressed': 'false' }, txt);
        b.addEventListener('click', () => {
          Array.from(optsWrap.querySelectorAll('button')).forEach((el) => el.setAttribute('aria-pressed', String(el === b)));
          fb.hidden = false;
          const ok = key === c.ans;
          fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
          fb.textContent = ok ? c.explainOk : c.explainNo;
        });
        optsWrap.append(b);
      });
      box.append(stem, optsWrap, fb);
      root.append(box);
    });
  })();

  /* ------------------------------------------- 4. CAR Architecture Lab (#w-car-builder) */
  (() => {
    const root = document.querySelector('#w-car-builder .w-body');
    if (!root) return;

    const platforms = {
      tcr: {
        name: 'Native / Redirected TCR',
        mhc: 'Yes — recognizes peptide held in an MHC complex',
        domains: 'Endogenous TCR complex (paired α/β recognition chains)',
        targets: 'NY-ESO antigen on MHC complex (Fig. 361-3A)',
        clinical: 'MHC-restricted; requires peptide presentation on cancer cell MHC molecules.',
        extra: ''
      },
      car: {
        name: 'Conventional CAR (e.g., Anti-CD19)',
        mhc: 'No — binds intact surface target directly via antibody scFv',
        domains: 'Extracellular anti-CD19 scFv + CD28 or 4-1BB co-stim. motif + CD3z TCR signaling motif',
        targets: 'CD19 (B-cell malignancies: 70–90% CR), NY-ESO (synovial cell sarcoma), BCMA (myeloma)',
        clinical: 'Output: killing, proliferation, cytokines. Excess systemic inflammation can cause cytokine release syndrome (CRS).',
        extra: 'scFv → CD28 / 4-1BB → CD3z'
      },
      universal: {
        name: 'Universal / Modified CAR T',
        mhc: 'Engineered to overcome the need for MHC matching with recipients',
        domains: 'CAR backbone modified to secrete checkpoint-blocking scFvs, express co-stimulatory ligands, or release cytokine',
        targets: 'Being developed for solid tumors and combined with tumor-antigen mRNAs to expand CAR T cells',
        clinical: 'Broadens donor/recipient compatibility and counters inhibitory tumor microenvironment signals.',
        extra: '+ co-stim. ligand / checkpoint scFv'
      },
      truck: {
        name: 'TRUCK (Next-Generation)',
        mhc: 'No — CAR recognition paired with local cytokine secretion',
        domains: 'T cells redirected for universal cytokine-mediated killing (CAR + inducible local cytokine release)',
        targets: 'Solid tumors & refractory cancers (paired strategies under development)',
        clinical: 'Delivers adjuvant recombinant cytokine locally to the tumor to reduce systemic cytokine release syndrome.',
        extra: '+ local cytokine payload'
      }
    };

    let activeKey = 'car';
    root.innerHTML = '';
    const bar = make('div', { className: 'car-tabs', role: 'group', 'aria-label': 'Select T-cell engineering platform' });
    const grid = make('div', { className: 'w-grid' });
    const svgBox = make('div');
    const infoBox = make('div', { 'aria-live': 'polite' });
    grid.append(svgBox, infoBox);
    root.append(bar, grid);

    const render = () => {
      const p = platforms[activeKey];
      const isTcr = activeKey === 'tcr';
      const isTruck = activeKey === 'truck';
      const isUni = activeKey === 'universal';

      svgBox.innerHTML = `
        <svg class="w-svg" viewBox="0 0 340 210" role="img" aria-label="${esc(p.name)} receptor schematic">
          <rect x="20" y="14" width="300" height="44" rx="2" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.6"/>
          <text x="170" y="34" text-anchor="middle" font-size="11.5" font-weight="600">CANCER CELL</text>
          <text x="170" y="49" text-anchor="middle" font-size="10">${isTcr ? 'Antigen + MHC complex (e.g., NY-ESO)' : 'Surface target (e.g., CD19 / BCMA)'}</text>

          <line x1="170" y1="58" x2="170" y2="96" stroke="var(--accent)" stroke-width="4"/>
          <rect x="108" y="68" width="124" height="22" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="170" y="83" text-anchor="middle" font-size="10.5" font-weight="600">${isTcr ? 'TCR (MHC-bound)' : 'Antibody scFv'}</text>

          <rect x="20" y="98" width="300" height="98" rx="2" fill="var(--info-soft)" stroke="var(--info)" stroke-width="1.6"/>
          <text x="170" y="117" text-anchor="middle" font-size="11.5" font-weight="600">${esc(p.name.toUpperCase())}</text>

          ${isTcr
            ? '<rect x="90" y="128" width="160" height="32" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/><text x="170" y="148" text-anchor="middle" font-size="10.5">Endogenous TCR signaling</text>'
            : `<rect x="52" y="128" width="110" height="30" rx="2" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.6"/><text x="107" y="147" text-anchor="middle" font-size="10">CD28 or 4-1BB</text>
               <rect x="178" y="128" width="110" height="30" rx="2" fill="var(--surface)" stroke="var(--good)" stroke-width="1.6"/><text x="233" y="147" text-anchor="middle" font-size="10">CD3z motif</text>`}

          ${(isTruck || isUni)
            ? `<rect x="52" y="164" width="236" height="22" rx="2" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.2" stroke-dasharray="4 3"/>
               <text x="170" y="179" text-anchor="middle" font-size="10" font-weight="600">${isTruck ? 'LOCAL CYTOKINE RELEASE (reduce CRS)' : 'MODIFIED: scFv / co-stim. ligand / cytokine'}</text>`
            : '<text x="170" y="180" text-anchor="middle" class="svg-muted" font-size="10">OUTPUT: Killing · Proliferation · Cytokines</text>'}
        </svg>`;

      infoBox.innerHTML = `
        <div class="car-specs">
          <div class="car-spec"><strong>MHC Matching</strong>${esc(p.mhc)}</div>
          <div class="car-spec"><strong>Architecture</strong>${esc(p.domains)}</div>
          <div class="car-spec"><strong>Targets &amp; Results</strong>${esc(p.targets)}</div>
          <div class="car-spec"><strong>Clinical / Safety Note</strong>${esc(p.clinical)}</div>
        </div>`;

      Array.from(bar.querySelectorAll('button')).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === activeKey)));
    };

    [['tcr', 'Native TCR'], ['car', 'Conventional CAR'], ['universal', 'Universal / Modified'], ['truck', 'TRUCK']].forEach(([k, label]) => {
      const b = make('button', { type: 'button', className: 'btn', 'data-key': k, 'aria-pressed': String(k === activeKey) }, label);
      b.addEventListener('click', () => { activeKey = k; render(); });
      bar.append(b);
    });
    render();
  })();

  /* ------------------------------------------- 5. Monogenic Sorter (#w-monogenic-sorter) */
  (() => {
    const root = document.querySelector('#w-monogenic-sorter .w-body');
    if (!root) return;

    const cats = [
      ['central', 'Central tolerance'],
      ['treg', 'Peripheral tolerance / Treg'],
      ['clearance', 'Complement / debris clearance'],
      ['signaling', 'IFN/STAT, apoptosis or lymphocyte activation']
    ];

    /* Grounded verbatim in Table 361-1 */
    const deck = [
      { gene: 'AIRE & del 22q11.2', cat: 'central', detail: 'Decrease in central tolerance. Ch. 22q11.2 → DiGeorge’s syndrome with autoimmune T cells; AIRE → APECED syndrome (autoimmunity, polyneuropathy, candidiasis, ectodermal dysplasia).' },
      { gene: 'FOXP3', cat: 'treg', detail: 'Decrease in peripheral immune tolerance with decrease in Treg function → IPEX syndrome (immune dysregulation, polyendocrinopathy, enteropathy, X-linked).' },
      { gene: 'LRBA', cat: 'treg', detail: 'Decrease in peripheral tolerance / Treg function → infant with enteritis, hypogammaglobulinemia, autoimmune cytopenias.' },
      { gene: 'C1q, C1r/s, C2, C4', cat: 'clearance', detail: 'Complement deficiencies → systemic lupus erythematosus (SLE).' },
      { gene: 'FcγRII, FcγRIII, CRP, ITGAM, COPA', cat: 'clearance', detail: 'Lack of removal of cell debris. FcγII/III, CRP, complement receptor for C3bi → SLE; COPA → autoimmune lung, renal, joint disease.' },
      { gene: 'STAT-1 gain of function', cat: 'signaling', detail: 'Modulation of type 1 interferons → chronic mucocutaneous candidiasis with autoimmune diseases (whereas STAT-1 deficiency reduces IFN-γ and increases TB susceptibility).' },
      { gene: 'Fas, FasL, CASP10', cat: 'signaling', detail: 'Apoptosis defects → autoimmune lymphoproliferative disease.' },
      { gene: 'CD25 & CTLA-4', cat: 'treg', detail: 'Decrease in peripheral tolerance / Treg function. CD25 → enteropathy, dermatitis, autoimmunity, infections; CTLA-4 → multiple autoimmune syndromes.' },
      { gene: 'PI3Kδ, PLCγ2, PKCδ', cat: 'signaling', detail: 'Hyperactivation of lymphocytes. PI3Kδ → lymphoproliferation, respiratory infections, hypogammaglobulinemia; PLCγ2 → cold urticaria, antibody deficiency, autoimmunity; PKCδ → early-onset SLE.' },
      { gene: 'STAT-3 deficiency / GOF', cat: 'signaling', detail: 'Modulation of type 1 interferons. STAT-3 deficiency → hyper-IgE syndrome (Job’s syndrome); gain of function → lymphopenia, autoimmune cytopenias, diabetes, enteropathy.' }
    ];

    let idx = 0;
    let score = 0;
    let answered = false;

    root.innerHTML = '';
    const card = make('div', { className: 'ms-card' });
    const catsBar = make('div', { className: 'ms-cats', role: 'group', 'aria-label': 'Classify functional deficit' });
    const fb = make('div', { className: 'w-feedback', hidden: 'hidden', 'aria-live': 'polite' });
    const acts = make('div', { className: 'ms-actions' });
    const nextBtn = make('button', { type: 'button', className: 'btn primary' }, 'Next mutation →');
    const resetBtn = make('button', { type: 'button', className: 'btn' }, 'Restart deck');
    acts.append(nextBtn, resetBtn);
    root.append(card, catsBar, fb, acts);

    const render = () => {
      const item = deck[idx];
      card.innerHTML = `
        <div class="ms-meta"><span>Mutation ${idx + 1} / ${deck.length}</span><span>Score: ${score} / ${deck.length}</span></div>
        <div class="ms-gene">${esc(item.gene)}</div>
        <p class="w-note" style="margin:0;">Which Table 361-1 functional category matches this defect?</p>`;
      fb.hidden = true;
      answered = false;
      catsBar.innerHTML = '';
      cats.forEach(([k, label]) => {
        const b = make('button', { type: 'button', className: 'btn', 'aria-pressed': 'false' }, label);
        b.addEventListener('click', () => {
          Array.from(catsBar.querySelectorAll('button')).forEach((el) => el.setAttribute('aria-pressed', String(el === b)));
          const ok = k === item.cat;
          if (!answered) {
            if (ok) score += 1;
            answered = true;
            const metaSpans = card.querySelectorAll('.ms-meta span');
            if (metaSpans[1]) metaSpans[1].textContent = `Score: ${score} / ${deck.length}`;
          }
          fb.hidden = false;
          fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
          fb.textContent = (ok ? 'Correct — ' : 'Not quite — ') + item.detail;
        });
        catsBar.append(b);
      });
    };

    nextBtn.addEventListener('click', () => {
      idx = (idx + 1) % deck.length;
      render();
    });
    resetBtn.addEventListener('click', () => {
      idx = 0;
      score = 0;
      render();
    });
    render();
  })();

  /* ------------------------------------------- 6. Biologic Atlas (#w-mab-matcher) */
  (() => {
    const root = document.querySelector('#w-mab-matcher .w-body');
    if (!root) return;

    const items = [
      { cat: 'cytokine', kind: 'std', target: 'TNF-α', agents: 'Adalimumab, certolizumab pegol, golimumab, infliximab, etanercept (+ biosimilars)', format: 'IgG1k mAbs; pegylated Fab (certolizumab); Fc:TNF-R trap (etanercept)', use: 'Crohn’s, UC, RA, JIA, PsA, AS, plaque psoriasis, hidradenitis suppurativa, uveitis' },
      { cat: 'cytokine', kind: 'std', target: 'IL-1', agents: 'Canakinumab (Ilaris), rilonacept (Arcalyst)', format: 'IgG1k mAb / IL-1R-Fc trap', use: 'Rare inflammatory syndromes, active juvenile arthritis, gouty arthritis' },
      { cat: 'cytokine', kind: 'std', target: 'IL-6 / IL-6R', agents: 'Siltuximab (IL-6); tocilizumab (IL-6R)', format: 'Chimeric (siltuximab); printed chimeric for tocilizumab (see correction)', use: 'Castleman’s disease (siltuximab); RA, polyarticular JA, JIA (tocilizumab)' },
      { cat: 'cytokine', kind: 'std', target: 'IL-17A & IL-23p19', agents: 'Ixekizumab, secukinumab (IL-17A); mirikizumab, risankizumab, guselkumab (IL-23p19)', format: 'IgG4 / IgG1k / humanized IgG4', use: 'Plaque psoriasis, ankylosing spondylitis (IL-17A); UC & plaque psoriasis (IL-23p19)' },
      { cat: 'cytokine', kind: 'std', target: 'IL-4Rα, IL-5, IL-13, IgE', agents: 'Dupilumab, reslizumab/mepolizumab, lebrikizumab/tralokinumab, omalizumab', format: 'IgG1k / IgG4 mAbs', use: 'Atopic dermatitis (dupilumab, IL-13) and asthma (dupilumab, IL-5, omalizumab)' },
      { cat: 'lymph', kind: 'std', target: 'CD20', agents: 'Obinutuzumab, rituximab, ofatumumab, ibritumomab tiuxetan, tositumomab', format: 'Glycoengineered IgG1 / chimeric / radioconjugates (mouse IgG2a)', use: 'RA and B-cell malignancies; obinutuzumab has enhanced ADCC (see Table 361-5 correction for Bexxar & ofatumumab)' },
      { cat: 'lymph', kind: 'std', target: 'BAFF & SLAMF7/CD319', agents: 'Belimumab (BAFF); elotuzumab (SLAMF7)', format: 'IgG1-γ/λ; IgG1k', use: 'SLE (belimumab); multiple myeloma (elotuzumab, ADCC + NK activation)' },
      { cat: 'lymph', kind: 'std', target: 'CD52', agents: 'Alemtuzumab (Lemtrada)', format: 'Humanized IgG1k', use: 'Multiple sclerosis and CLL (formerly Campath-1H for cancer)' },
      { cat: 'costim', kind: 'trap', target: 'CD80/CD86 (CTLA-4-Fc)', agents: 'Abatacept (Orencia), belatacept (Nulojix)', format: 'CTLA-4-Fc ligand traps', use: 'RA and transplant rejection — prevents CD28 co-stimulation' },
      { cat: 'costim', kind: 'safety', target: 'α4 & α4β7 Integrin', agents: 'Natalizumab (α4); vedolizumab (α4β7)', format: 'IgG4 vs IgG1k / humanized IgG1', use: 'MS, Crohn’s, UC. Natalizumab carries JC-virus PML association; vedolizumab may not.' },
      { cat: 'comp', kind: 'std', target: 'Complement C5', agents: 'Eculizumab (Solaris — see correction), pozelimab (Vepoz — see correction)', format: 'IgG2/4; IgG4', use: 'Paroxysmal nocturnal hemoglobinuria (eculizumab); CHAPLE disease (pozelimab)' },
      { cat: 'comp', kind: 'safety', target: 'FcRn', agents: 'Rozanolixizumab (Rustiggo — see correction)', format: 'IgG4 mAb', use: 'Myasthenia gravis — binds neonatal Fc receptor, reducing pathogenic IgG autoantibodies' },
      { cat: 'trap', kind: 'trap', target: 'VEGF & IGF-IR', agents: 'Aflibercept (VEGF trap), bevacizumab, ramucirumab, ranibizumab (Fab); teprotumumab (IGF-IR)', format: 'mAbs, Fab fragment, & ligand trap', use: 'Ophthalmic/cancer angiogenesis (VEGF); thyroid eye disease (teprotumumab)' }
    ];

    let activeCat = 'all';
    root.innerHTML = '';
    const bar = make('div', { className: 'mm-filters', role: 'group', 'aria-label': 'Filter biologic categories' });
    const grid = make('div', { className: 'mm-grid', 'aria-live': 'polite' });
    root.append(bar, grid);

    const render = () => {
      const list = activeCat === 'all' ? items : activeCat === 'trap' ? items.filter((i) => i.kind === 'trap' || i.cat === 'trap') : items.filter((i) => i.cat === activeCat);
      grid.innerHTML = list.map((i) => `
        <div class="mm-card" data-kind="${esc(i.kind)}">
          <div class="mm-kicker">${esc(i.format)}</div>
          <h5>${esc(i.target)}</h5>
          <p><strong>Agents:</strong> ${esc(i.agents)}</p>
          <p><strong>Table 361-5 Use / Note:</strong> ${esc(i.use)}</p>
        </div>`).join('');
      Array.from(bar.querySelectorAll('button')).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === activeCat)));
    };

    [
      ['all', 'All (13)'],
      ['cytokine', 'Cytokines'],
      ['lymph', 'Lymphocyte / B-cell'],
      ['costim', 'Co-stim / Trafficking'],
      ['comp', 'Complement / FcRn'],
      ['trap', 'Traps & Growth Factors']
    ].forEach(([k, label]) => {
      const b = make('button', { type: 'button', className: 'btn', 'data-cat': k, 'aria-pressed': String(k === activeCat) }, label);
      b.addEventListener('click', () => { activeCat = k; render(); });
      bar.append(b);
    });
    render();
  })();

  /* ------------------------------------------- 7. Aging & Thymic Atrophy (#w-aging-timeline) */
  (() => {
    const root = document.querySelector('#w-aging-timeline .w-body');
    if (!root) return;

    const stages = [
      { label: 'Pre-puberty', caption: 'Baseline thymus size and naïve T-cell output prior to onset of pubertal decline.', fatCells: 1 },
      { label: 'Puberty', caption: 'Beginning with puberty, thymocytes progressively decrease in number and thymus size begins to decline.', fatCells: 4 },
      { label: 'Mid-adulthood', caption: 'Ongoing perivascular adipocyte replacement reduces naïve T-cell output while senescent cells accumulate across tissues.', fatCells: 9 },
      { label: 'After ~50 yr', caption: 'After ~50 years of age, ~90% of thymocytes have been replaced by adipocytes in the thymus perivascular space (approximate benchmark from Chapter 361).', fatCells: 18 }
    ];

    const panels = {
      innate: '<strong>Innate Immunity Decline:</strong> Reduced NK cell function; reduced monocyte/macrophage TLR expression, chemotaxis, phagocytosis, and MHC expression/signaling; dysfunctional PMNs; fewer dendritic cells with impaired antigen presentation and signaling.',
      adaptive: '<strong>Adaptive Immunity Decline:</strong> Decreased antibody repertoire breadth, fewer B cells, reduced B-cell responses to specific antigens, and decreased T-cell responses (such as to seasonal influenza vaccination).',
      cytokines: '<strong>Thymic Adipocytes &amp; Respiratory CRS:</strong> Thymic adipocytes secrete leukemia inhibitory factor (LIF), oncostatin M, IL-6, and stem cell factor (SCF)—administering these to young mice induces thymic atrophy. Respiratory failure from SARS-CoV-1, Middle Eastern respiratory syndrome, or SARS-CoV-2 is linked to IL-6–overproducing cytokine release syndrome, most frequent in older individuals.'
    };

    let stageIdx = 3;
    let tabKey = 'cytokines';

    root.innerHTML = '';
    const grid = make('div', { className: 'w-grid' });
    const left = make('div');
    const right = make('div');

    const row = make('div', { className: 'w-row' });
    const lbl = make('label', { for: 'ag-slider' }, 'Life-course stage (qualitative until ~50 yr)');
    const outLbl = make('output', { id: 'ag-out', for: 'ag-slider' }, stages[stageIdx].label);
    const slider = make('input', { id: 'ag-slider', type: 'range', min: '0', max: '3', step: '1', value: String(stageIdx) });
    row.append(lbl, outLbl, slider);

    const stBar = make('div', { className: 'ag-stages', role: 'group', 'aria-label': 'Jump to life stage' });
    const stageDesc = make('p', { className: 'w-note', 'aria-live': 'polite' });

    const pBar = make('div', { className: 'ag-pills', role: 'group', 'aria-label': 'Aging domain details' });
    const pBox = make('div', { className: 'ag-panel', 'aria-live': 'polite' });

    left.append(row, stBar, stageDesc, pBar, pBox);
    grid.append(left, right);
    root.append(grid);

    const render = () => {
      const st = stages[stageIdx];
      outLbl.textContent = st.label;
      slider.value = String(stageIdx);
      stageDesc.textContent = st.caption;

      /* Qualitative 20-cell schematic (18/20 = 90% at stage 3) */
      let cells = '';
      for (let i = 0; i < 20; i += 1) {
        const col = i % 5;
        const r = Math.floor(i / 5);
        const x = 32 + col * 58;
        const y = 44 + r * 36;
        const isFat = i < st.fatCells;
        cells += `<rect x="${x}" y="${y}" width="48" height="28" rx="2" fill="${isFat ? 'var(--warn-soft)' : 'var(--accent-soft)'}" stroke="${isFat ? 'var(--warn)' : 'var(--accent)'}" stroke-width="1.5"/>`
               + `<text x="${x + 24}" y="${y + 18}" text-anchor="middle" font-size="9" font-weight="600">${isFat ? 'FAT' : 'T'}</text>`;
      }

      right.innerHTML = `
        <svg class="w-svg" viewBox="0 0 344 210" role="img" aria-label="Thymus cellular schematic at ${esc(st.label)}">
          <rect x="14" y="14" width="316" height="182" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>
          <text x="172" y="32" text-anchor="middle" font-size="11" font-weight="600">${stageIdx === 3 ? 'THYMUS AFTER ~50 YR (~90% ADIPOCYTES)' : 'THYMUS SCHEMATIC · ' + esc(st.label.toUpperCase())}</text>
          ${cells}
          <text x="172" y="188" text-anchor="middle" class="svg-muted" font-size="9.5">T = thymocytes · FAT = perivascular adipocytes${stageIdx < 3 ? ' (illustrative trend only)' : ''}</text>
        </svg>`;

      pBox.innerHTML = panels[tabKey];
      Array.from(stBar.querySelectorAll('button')).forEach((b, i) => b.setAttribute('aria-pressed', String(i === stageIdx)));
      Array.from(pBar.querySelectorAll('button')).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === tabKey)));
    };

    stages.forEach((s, i) => {
      const b = make('button', { type: 'button', className: 'btn', 'aria-pressed': String(i === stageIdx) }, s.label);
      b.addEventListener('click', () => { stageIdx = i; render(); });
      stBar.append(b);
    });
    [['cytokines', 'Cytokines & CRS'], ['innate', 'Innate Decline'], ['adaptive', 'Adaptive Decline']].forEach(([k, label]) => {
      const b = make('button', { type: 'button', className: 'btn', 'data-tab': k, 'aria-pressed': String(k === tabKey) }, label);
      b.addEventListener('click', () => { tabKey = k; render(); });
      pBar.append(b);
    });
    slider.addEventListener('input', () => {
      const v = Math.max(0, Math.min(3, Number(slider.value) || 0));
      stageIdx = v;
      render();
    });
    render();
  })();
});
