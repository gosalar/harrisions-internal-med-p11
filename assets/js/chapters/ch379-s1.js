/* Slide Lab interactive widgets for Ch 379-s1: Sarcoidosis.
   All content, numbers, cut-offs, and categories come strictly from section.md.
   Uses only theme CSS variables so light and dark modes stay synchronized. */

Site.ready(() => {
  /* ------------------------------------------------------------------------
     1. Immunopathogenesis Stage Explorer (#w-granuloma-pathway)
     ------------------------------------------------------------------------ */
  const gp = document.querySelector('#w-granuloma-pathway .w-body');
  if (gp) {
    const stages = [
      {
        id: 'ap',
        label: '1. Antigen Presentation',
        title: 'Unknown Antigen + MHC Presentation',
        summary: 'A poorly degradable or insoluble material is presumed to be identified and presented to lymphocytes by dendritic cells or macrophages via the major histocompatibility complex (MHC). Antigen recognition and presentation molecule polymorphisms reflect genetic susceptibility.',
        pills: ['Dendritic cell / Macrophage', 'MHC class presentation', 'Unknown antigen', 'Innate trigger'],
        nodeId: 'gp-n1'
      },
      {
        id: 'tc',
        label: '2. T Cell Response',
        title: 'Oligoclonal CD4+ TH1 Polarization',
        summary: 'Amplification of oligoclonal T cells of undefined antigenic specificity drives highly polarized CD4+ TH1 lymphocytes (and less so CD8+ lymphocytes) producing IFN-γ. TH1-promoting cytokines and chemokines are consistently upregulated at inflammation sites, while TH17 cells branch into granuloma crosstalk.',
        pills: ['TCR (αβ)', 'CD4+ TH1', 'IFN-γ', 'IL-1, IL-2, IL-15, IL-18, CXCR3', 'TH17 cell'],
        nodeId: 'gp-n2'
      },
      {
        id: 'gr',
        label: '3. Granuloma Formation',
        title: 'Tightly Formed Nonnecrotizing Granuloma',
        summary: 'Macrophages, epithelioid cells, and multinucleated giant cells cluster tightly within a rim of lymphocytes and fibroblasts (CD4+ center; CD8+ and B cells at the periphery). Accumulation reflects both in situ proliferation and redistribution from peripheral blood to the lung.',
        pills: ['Macrophages', 'Epithelioid cells', 'Giant cells', 'In situ proliferation', 'Peripheral redistribution'],
        nodeId: 'gp-n3'
      },
      {
        id: 'reg',
        label: '4. Regulatory Fork',
        title: 'Resolution vs Progression to Fibrosis',
        summary: 'Altered regulatory T-cell (Treg) and TH17 responses are thought to participate in the body’s inability to control inflammation. Most patients eventually recover, yet the critical step deciding why some transition to hyalinization and fibrosis is not understood.',
        pills: ['Treg cells', 'TH17 dysregulation', 'Resolution (most cases)', 'Fibrosis (step unknown)'],
        nodeId: 'gp-n4'
      }
    ];

    gp.innerHTML = `
      <div class="w-choices" role="group" aria-label="Immunopathogenesis stages">
        ${stages.map((s, i) => `<button type="button" data-stage="${s.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${Site.esc(s.label)}</button>`).join('')}
      </div>
      <div class="gp-svg-wrap" style="margin:10px 0;">
        <svg class="w-svg" viewBox="0 0 560 128" role="img" aria-label="Four-stage sarcoidosis immunopathogenesis flow">
          <defs>
            <marker id="gp-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--line-strong)"/>
            </marker>
          </defs>
          <rect id="gp-n1" x="8" y="22" width="118" height="76" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
          <text x="67" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">1. Antigen</text>
          <text x="67" y="67" text-anchor="middle" font-size="11" fill="var(--ink-soft)">DC / Macrophage</text>
          <text x="67" y="83" text-anchor="middle" font-size="10.5" fill="var(--muted)">MHC → TCR</text>

          <line x1="126" y1="60" x2="146" y2="60" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#gp-arr)"/>

          <rect id="gp-n2" x="150" y="22" width="118" height="76" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
          <text x="209" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">2. TH1 / TH17</text>
          <text x="209" y="67" text-anchor="middle" font-size="11" fill="var(--ink-soft)">CD4+ T cells</text>
          <text x="209" y="83" text-anchor="middle" font-size="10.5" fill="var(--muted)">IFN-γ · CXCR3</text>

          <line x1="268" y1="60" x2="288" y2="60" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#gp-arr)"/>

          <rect id="gp-n3" x="292" y="22" width="118" height="76" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
          <text x="351" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">3. Granuloma</text>
          <text x="351" y="67" text-anchor="middle" font-size="11" fill="var(--ink-soft)">Tight nonnecrotizing</text>
          <text x="351" y="83" text-anchor="middle" font-size="10.5" fill="var(--muted)">CD4+ core · CD8+ rim</text>

          <line x1="410" y1="60" x2="430" y2="60" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#gp-arr)"/>

          <rect id="gp-n4" x="434" y="22" width="118" height="76" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
          <text x="493" y="48" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">4. Treg Fork</text>
          <text x="493" y="66" text-anchor="middle" font-size="11" fill="var(--good)">Resolution</text>
          <text x="493" y="82" text-anchor="middle" font-size="11" fill="var(--bad)">or Fibrosis</text>
        </svg>
      </div>
      <div class="w-out" aria-live="polite">
        <div class="w-big" id="gp-title"></div>
        <div class="gp-meta" id="gp-pills"></div>
        <p class="w-note" id="gp-desc"></p>
      </div>
    `;

    const btns = Array.from(gp.querySelectorAll('[data-stage]'));
    const titleEl = gp.querySelector('#gp-title');
    const pillsEl = gp.querySelector('#gp-pills');
    const descEl = gp.querySelector('#gp-desc');

    const render = (id) => {
      const stage = stages.find((s) => s.id === id) || stages[0];
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stage === stage.id)));
      stages.forEach((s) => {
        const rect = gp.querySelector('#' + s.nodeId);
        if (!rect) return;
        const active = s.id === stage.id;
        rect.setAttribute('fill', active ? 'var(--accent-soft)' : 'var(--surface)');
        rect.setAttribute('stroke', active ? 'var(--accent)' : 'var(--line-strong)');
        rect.setAttribute('stroke-width', active ? '2.8' : '1.8');
      });
      titleEl.textContent = stage.title;
      pillsEl.innerHTML = stage.pills.map((p) => `<span class="gp-pill">${Site.esc(p)}</span>`).join('');
      descEl.textContent = stage.summary;
    };

    btns.forEach((b) => b.addEventListener('click', () => render(b.dataset.stage)));
    render('ap');
  }

  /* ------------------------------------------------------------------------
     2. Diagnostic Approach Walkthrough (#w-dx-decision)
     ------------------------------------------------------------------------ */
  const dx = document.querySelector('#w-dx-decision .w-body');
  if (dx) {
    const cases = [
      {
        id: 'c1',
        tab: 'Case 1 · Classic Acute',
        stem: 'A 29-year-old European woman has 2 weeks of fever, tender erythematous nodules on both anterior shins, ankle arthralgias, and symmetric bilateral hilar lymphadenopathy on chest radiograph.',
        options: [
          { id: 'a', ok: false, text: 'Order serum biomarkers alone to secure the diagnosis with certainty' },
          { id: 'b', ok: true, text: 'Recognize classic Löfgren syndrome; lymph node biopsy may be deferred with close clinical follow-up' },
          { id: 'c', ok: false, text: 'Proceed directly to surgical lung biopsy before discussing options' }
        ],
        explain: {
          a: 'There are no well-established, clinically useful diagnostic serum biomarkers that can secure a diagnosis of sarcoidosis.',
          b: 'Classic Löfgren syndrome (fever, erythema nodosum, ankle arthralgias, bilateral hilar lymphadenopathy) is one of the compelling presentations—alongside Heerfordt syndrome and lupus pernio—where lymph node sampling may not be necessary. Close clinical follow-up is still recommended because the diagnosis is never fully secure.',
          c: 'Surgical lung biopsy is rarely indicated and reserved for cases where less invasive procedures were nondiagnostic and no accessible biopsy site exists.'
        }
      },
      {
        id: 'c2',
        tab: 'Case 2 · Thoracic Nodes',
        stem: 'A 46-year-old man has subacute cough, dyspnea, and mediastinal plus bilateral hilar lymphadenopathy without skin lesions or conjunctival nodules. What is the preferred diagnostic procedure?',
        options: [
          { id: 'a', ok: true, text: 'Bronchoscopy with endobronchial ultrasound-guided lymph node sampling plus BAL (and transbronchial biopsy if needed)' },
          { id: 'b', ok: false, text: 'Mediastinoscopy as the first-line sampling method' },
          { id: 'c', ok: false, text: 'Cancel biopsy if a BAL CD4:CD8 ratio is normal because that rules out sarcoidosis' }
        ],
        explain: {
          a: 'When lung involvement and mediastinal/hilar lymphadenopathy predominate, bronchoscopy is preferred. Endobronchial ultrasound-guided lymph node sampling offers high diagnostic yield and low procedural risk; BAL helps exclude infection and assess lymphocytosis (CD4:CD8 >3.5 supports sarcoidosis).',
          b: 'Mediastinoscopy or surgical lung biopsy is rarely needed—only after less invasive methods prove nondiagnostic and no other accessible site exists.',
          c: 'A normal BAL CD4:CD8 ratio does not exclude sarcoidosis; it must be interpreted with clinical, radiographic, and histologic findings while ruling out infection.'
        }
      },
      {
        id: 'c3',
        tab: 'Case 3 · Difficult / Occult',
        stem: 'A patient with suspected multisystem sarcoidosis had a nondiagnostic initial evaluation and no obvious skin or superficial lymph node lesions. Which imaging test helps pinpoint active inflammation to guide biopsy?',
        options: [
          { id: 'a', ok: false, text: 'Repeat routine chest x-ray alone' },
          { id: 'b', ok: false, text: 'Kveim-Siltzbach intradermal skin reagent injection' },
          { id: 'c', ok: true, text: '18F-FDG PET-CT to identify active tissue inflammation and a high-yield biopsy site' }
        ],
        explain: {
          a: 'A plain radiograph shows anatomic patterns (Scadding stage) but does not pinpoint metabolically active extrathoracic targets in difficult cases.',
          b: 'The Kveim-Siltzbach splenic homogenate reagent is only of historical note in the chapter—not a current diagnostic test.',
          c: '18F-fluorodeoxyglucose (FDG) PET-CT can identify active tissue inflammation and help select a site to biopsy in difficult diagnostic cases.'
        }
      }
    ];

    dx.innerHTML = `
      <div class="w-choices" role="group" aria-label="Diagnostic case scenarios">
        ${cases.map((c, i) => `<button type="button" data-case="${c.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${Site.esc(c.tab)}</button>`).join('')}
      </div>
      <div class="dx-stem" id="dx-stem"></div>
      <div class="dx-opts w-choices" id="dx-opts" role="group" aria-label="Diagnostic options"></div>
      <div class="w-feedback" id="dx-fb" hidden aria-live="polite"></div>
    `;

    const caseBtns = Array.from(dx.querySelectorAll('[data-case]'));
    const stemEl = dx.querySelector('#dx-stem');
    const optsEl = dx.querySelector('#dx-opts');
    const fbEl = dx.querySelector('#dx-fb');

    const loadCase = (id) => {
      const item = cases.find((c) => c.id === id) || cases[0];
      caseBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.case === item.id)));
      stemEl.textContent = item.stem;
      fbEl.hidden = true;
      fbEl.className = 'w-feedback';
      fbEl.textContent = '';
      optsEl.innerHTML = item.options
        .map((o) => `<button type="button" data-opt="${o.id}" aria-pressed="false">${Site.esc(o.text)}</button>`)
        .join('');
      const optBtns = Array.from(optsEl.querySelectorAll('[data-opt]'));
      optBtns.forEach((ob) => {
        ob.addEventListener('click', () => {
          const chosen = item.options.find((o) => o.id === ob.dataset.opt);
          if (!chosen) return;
          optBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === ob)));
          fbEl.hidden = false;
          fbEl.className = 'w-feedback ' + (chosen.ok ? 'ok' : 'no');
          fbEl.textContent = (chosen.ok ? 'Correct reasoning: ' : 'Not preferred: ') + item.explain[chosen.id];
        });
      });
    };

    caseBtns.forEach((b) => b.addEventListener('click', () => loadCase(b.dataset.case)));
    loadCase('c1');
  }

  /* ------------------------------------------------------------------------
     3. Table 379-1 Filter & Rapid Classifier (#w-mimic-sorter)
     ------------------------------------------------------------------------ */
  const ms = document.querySelector('#w-mimic-sorter .w-body');
  if (ms) {
    const categories = [
      { id: 'infections', label: 'Infections' },
      { id: 'environmental', label: 'Environmental' },
      { id: 'medication', label: 'Medications' },
      { id: 'autoimmune', label: 'Autoimmune / Inflammatory' },
      { id: 'malignancy', label: 'Malignancy Related' }
    ];

    const mimics = [
      { name: 'Tuberculosis', cat: 'infections', sub: 'Mycobacterial infection' },
      { name: 'Atypical mycobacteria', cat: 'infections', sub: 'Mycobacterial infection' },
      { name: 'Histoplasmosis', cat: 'infections', sub: 'Fungal infection' },
      { name: 'Coccidiomycosis', cat: 'infections', sub: 'Fungal infection' },
      { name: 'Blastomycosis', cat: 'infections', sub: 'Fungal infection' },
      { name: 'Aspergillosis', cat: 'infections', sub: 'Fungal infection' },
      { name: 'Cryptococcus', cat: 'infections', sub: 'Fungal infection' },
      { name: 'Toxoplasmosis', cat: 'infections', sub: 'Parasitic infection' },
      { name: 'Schistosomiasis', cat: 'infections', sub: 'Parasitic infection' },
      { name: 'Herpes zoster', cat: 'infections', sub: 'Other bacterial/viral' },
      { name: 'Tularemia (Francisella tularensis)', cat: 'infections', sub: 'Other bacterial/viral' },
      { name: 'Q fever (Coxiella burnetii)', cat: 'infections', sub: 'Other bacterial/viral' },
      { name: 'Bartonella henselae', cat: 'infections', sub: 'Other bacterial/viral' },
      { name: 'Hypersensitivity pneumonitis', cat: 'environmental', sub: 'Environmental exposure' },
      { name: 'Aspiration pneumonitis', cat: 'environmental', sub: 'Environmental exposure' },
      { name: 'Chronic beryllium disease', cat: 'environmental', sub: 'Environmental exposure' },
      { name: 'Silicosis', cat: 'environmental', sub: 'Environmental exposure' },
      { name: 'Talc inhalation or injection', cat: 'environmental', sub: 'Environmental exposure' },
      { name: 'Local or systemic reaction to tattoo ink', cat: 'environmental', sub: 'Environmental exposure' },
      { name: 'Immune checkpoint inhibitors', cat: 'medication', sub: 'Medication sarcoid-like reaction' },
      { name: 'Antiretroviral therapy', cat: 'medication', sub: 'Medication sarcoid-like reaction' },
      { name: 'Interferon', cat: 'medication', sub: 'Medication sarcoid-like reaction' },
      { name: 'TNF-α antagonist', cat: 'medication', sub: 'Medication sarcoid-like reaction' },
      { name: 'ANCA-associated vasculitis', cat: 'autoimmune', sub: 'Autoimmune/Inflammatory' },
      { name: 'Granulomatous-lymphocytic interstitial lung disease (CVID)', cat: 'autoimmune', sub: 'Autoimmune/Inflammatory' },
      { name: 'IgG4-related disease', cat: 'autoimmune', sub: 'Autoimmune/Inflammatory' },
      { name: 'Rheumatoid nodules', cat: 'autoimmune', sub: 'Autoimmune/Inflammatory' },
      { name: 'Inflammatory bowel disease', cat: 'autoimmune', sub: 'Autoimmune/Inflammatory' },
      { name: 'Bronchocentric granulomatosis', cat: 'autoimmune', sub: 'Autoimmune/Inflammatory' },
      { name: 'Local granulomatous reaction surrounding tumor', cat: 'malignancy', sub: 'Malignancy' },
      { name: 'Systemic sarcoid-like reaction to malignancy', cat: 'malignancy', sub: 'Malignancy' },
      { name: 'Chemotherapy or immunotherapy sarcoid-like reaction', cat: 'malignancy', sub: 'Chemotherapy or immunotherapy' }
    ];

    const drillSet = [
      mimics.find((m) => m.name.startsWith('Chronic beryllium')),
      mimics.find((m) => m.name.startsWith('TNF-α')),
      mimics.find((m) => m.name.startsWith('Q fever')),
      mimics.find((m) => m.name.startsWith('Granulomatous-lymphocytic')),
      mimics.find((m) => m.name.startsWith('Local or systemic reaction')),
      mimics.find((m) => m.name.startsWith('Immune checkpoint')),
      mimics.find((m) => m.name.startsWith('Local granulomatous reaction')),
      mimics.find((m) => m.name.startsWith('Bronchocentric'))
    ].filter(Boolean);

    const catLabel = (id) => (categories.find((c) => c.id === id) || {}).label || id;

    ms.innerHTML = `
      <div class="w-choices" role="group" aria-label="Differential tool mode">
        <button type="button" data-mode="browse" aria-pressed="true">Browse &amp; Filter (Table 379-1)</button>
        <button type="button" data-mode="drill" aria-pressed="false">Classify It Drill (8 items)</button>
      </div>
      <div id="ms-browse-pane">
        <div class="ms-controls">
          <div class="w-choices" role="group" aria-label="Category filter">
            <button type="button" data-cat="all" aria-pressed="true">All (${mimics.length})</button>
            ${categories.map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="false">${Site.esc(c.label)}</button>`).join('')}
          </div>
          <label for="ms-search" class="sr-only">Filter mimics by name</label>
          <input id="ms-search" class="w-input" type="search" placeholder="Search mimic (e.g., talc, interferon, Coxiella)…">
        </div>
        <div class="w-note" id="ms-count" aria-live="polite"></div>
        <div class="ms-list" id="ms-list"></div>
      </div>
      <div id="ms-drill-pane" hidden>
        <div class="ms-drill-card">
          <div class="w-note" id="ms-progress">Item 1 of ${drillSet.length} · Score: 0</div>
          <div class="ms-drill-item" id="ms-prompt"></div>
          <div class="w-choices" role="group" aria-label="Assign category" id="ms-guess-btns">
            ${categories.map((c) => `<button type="button" data-guess="${c.id}" aria-pressed="false">${Site.esc(c.label)}</button>`).join('')}
          </div>
          <div class="w-feedback" id="ms-drill-fb" hidden aria-live="polite" style="margin-top:10px;"></div>
          <div style="margin-top:10px; display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="btn primary" id="ms-next" hidden>Next mimic</button>
            <button type="button" class="btn" id="ms-reset">Restart drill</button>
          </div>
        </div>
      </div>
    `;

    const modeBtns = Array.from(ms.querySelectorAll('[data-mode]'));
    const browsePane = ms.querySelector('#ms-browse-pane');
    const drillPane = ms.querySelector('#ms-drill-pane');
    const catBtns = Array.from(ms.querySelectorAll('[data-cat]'));
    const searchInput = ms.querySelector('#ms-search');
    const countEl = ms.querySelector('#ms-count');
    const listEl = ms.querySelector('#ms-list');

    let activeCat = 'all';
    const renderList = () => {
      const q = (searchInput.value || '').trim().toLowerCase();
      const filtered = mimics.filter((m) => {
        const matchCat = activeCat === 'all' || m.cat === activeCat;
        const matchQ = !q || m.name.toLowerCase().includes(q) || m.sub.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      countEl.textContent = `Showing ${filtered.length} of ${mimics.length} exclusionary causes from Table 379-1.`;
      listEl.innerHTML = filtered.length
        ? filtered.map((m) => `
          <div class="ms-item">
            <span class="ms-cat">${Site.esc(m.sub)}</span>
            <span class="ms-name">${Site.esc(m.name)}</span>
          </div>
        `).join('')
        : '<p class="w-note">No matching causes found. Try clearing the search filter.</p>';
    };

    catBtns.forEach((b) => {
      b.addEventListener('click', () => {
        activeCat = b.dataset.cat;
        catBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        renderList();
      });
    });
    searchInput.addEventListener('input', renderList);
    renderList();

    /* Drill state */
    let idx = 0;
    let score = 0;
    let answered = false;
    const progEl = ms.querySelector('#ms-progress');
    const promptEl = ms.querySelector('#ms-prompt');
    const guessBtns = Array.from(ms.querySelectorAll('[data-guess]'));
    const drillFb = ms.querySelector('#ms-drill-fb');
    const nextBtn = ms.querySelector('#ms-next');
    const resetBtn = ms.querySelector('#ms-reset');

    const drawDrill = () => {
      const item = drillSet[idx];
      if (!item) {
        progEl.textContent = `Completed ${drillSet.length} of ${drillSet.length} · Final Score: ${score} / ${drillSet.length}`;
        promptEl.textContent = score === drillSet.length ? 'All mimics classified accurately!' : `Review complete (${score}/${drillSet.length}).`;
        guessBtns.forEach((b) => { b.hidden = true; });
        drillFb.hidden = false;
        drillFb.className = 'w-feedback ' + (score >= 6 ? 'ok' : '');
        drillFb.textContent = 'Use Browse & Filter above to review any Table 379-1 subcategory you missed.';
        nextBtn.hidden = true;
        return;
      }
      answered = false;
      guessBtns.forEach((b) => {
        b.hidden = false;
        b.setAttribute('aria-pressed', 'false');
      });
      progEl.textContent = `Item ${idx + 1} of ${drillSet.length} · Score: ${score}`;
      promptEl.textContent = item.name;
      drillFb.hidden = true;
      nextBtn.hidden = true;
    };

    guessBtns.forEach((b) => {
      b.addEventListener('click', () => {
        if (answered || !drillSet[idx]) return;
        answered = true;
        const item = drillSet[idx];
        const ok = b.dataset.guess === item.cat;
        if (ok) score += 1;
        guessBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        progEl.textContent = `Item ${idx + 1} of ${drillSet.length} · Score: ${score}`;
        drillFb.hidden = false;
        drillFb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        drillFb.textContent = (ok ? 'Correct — ' : 'Check Table 379-1 — ') +
          `${item.name} sits under ${catLabel(item.cat)} (${item.sub}).`;
        nextBtn.hidden = false;
      });
    });

    nextBtn.addEventListener('click', () => {
      idx += 1;
      drawDrill();
    });
    resetBtn.addEventListener('click', () => {
      idx = 0;
      score = 0;
      drawDrill();
    });

    modeBtns.forEach((mb) => {
      mb.addEventListener('click', () => {
        const isBrowse = mb.dataset.mode === 'browse';
        modeBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === mb)));
        browsePane.hidden = !isBrowse;
        drillPane.hidden = isBrowse;
        if (!isBrowse) drawDrill();
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Baseline Checklist (Table 379-2) & Presentation Frequency (Fig. 379-3)
     ------------------------------------------------------------------------ */
  const bl = document.querySelector('#w-baseline-checklist .w-body');
  if (bl) {
    const items = [
      { label: 'Full history, review of systems, physical exam', note: 'Screen ~half of patients who have extrapulmonary signs or symptoms.' },
      { label: 'Pulmonary function testing', note: 'Baseline lung impairment; detects restrictive or obstructive patterns.' },
      { label: 'Chest imaging', note: 'Classifies Scadding stage and identifies parenchymal or hilar disease.' },
      { label: 'Eye exam', note: 'Mandatory even without visual symptoms to catch clinically silent uveitis.' },
      { label: 'Serum creatinine, alkaline phosphatase, calcium level, complete blood counts', note: 'Screens renal, hepatic (ALP most common), calcium, and hematologic abnormalities.' },
      { label: '25- and 1,25-hydroxyvitamin D levels if assessing vitamin D metabolism', note: 'Evaluates dysregulated macrophage calcitriol synthesis.' },
      { label: 'Electrocardiogram', note: 'Screens for silent conduction block, ST-T changes, Q waves, PVCs, or resting tachycardia.' }
    ];

    const organs = [
      { name: 'Lungs', pct: 95, group: 'Thoracic', note: 'Most common site upon presentation (Fig. 379-3: 95%); chapter text cites >90% overall.' },
      { name: 'Skin', pct: 16, group: 'Cutaneous/LN', note: 'Maculopapular/nodular plaques, scars/tattoos, erythema nodosum, or chronic lupus pernio.' },
      { name: 'Peripheral Lymph Nodes', pct: 15, group: 'Cutaneous/LN', note: 'Discrete, movable, nontender cervical, axillary, epitrochlear, or inguinal nodes.' },
      { name: 'Eyes', pct: 12, group: 'Head/Sensory', note: 'Uveitis most common; baseline eye exam required to detect silent disease.' },
      { name: 'Liver', pct: 12, group: 'Abdominal', note: 'Abnormal LFTs in up to 1/3 overall; clinically significant disease in up to 15%.' },
      { name: 'Spleen', pct: 7, group: 'Abdominal', note: 'Commonly silent splenomegaly; hypodense nodules may be seen on imaging.' },
      { name: 'Neurologic', pct: 5, group: 'Systemic', note: 'Facial and optic cranial nerves most common; predilection for base of brain.' },
      { name: 'Salivary / Parotid Glands', pct: 4, group: 'Head/Sensory', note: 'Associated with Heerfordt syndrome; can mimic Sjögren’s syndrome.' },
      { name: '↑ Calcium', pct: 4, group: 'Systemic', note: '4% at presentation (Fig. 379-3); chapter cites 10–20% hypercalcemia and up to 50% hypercalciuria overall.' },
      { name: 'Ear / Nose / Throat', pct: 3, group: 'Head/Sensory', note: 'Rare larynx, pharynx, or sinus involvement linked to more chronic severe disease.' },
      { name: 'Heart', pct: 2, group: 'Thoracic', note: '2% at presentation in Baughman et al. (2001); chapter cites <5% U.S. and 23% Japanese clinical rates.' },
      { name: 'Kidneys', pct: 1, group: 'Abdominal', note: 'Dysfunction mostly from hypercalcemia/nephrocalcinosis rather than direct infiltration.' },
      { name: 'Bones / Joints / Muscles', pct: 1, group: 'Systemic', note: '1% at presentation in Fig. 379-3; acute arthritis (Löfgren) is common early.' }
    ];

    bl.innerHTML = `
      <div class="w-grid">
        <div>
          <p class="w-note"><strong>Table 379-2 Baseline Checklist</strong> — tick each item ordered at initial diagnosis:</p>
          <div class="bl-chk-wrap">
            ${items.map((it, i) => `
              <label class="w-check">
                <input type="checkbox" data-bl="${i}">
                <span>${Site.esc(it.label)}<span class="bl-check-note">${Site.esc(it.note)}</span></span>
              </label>
            `).join('')}
          </div>
          <div class="w-out" style="margin-top:10px;" aria-live="polite">
            <div class="w-big" id="bl-score">0 / ${items.length} ordered</div>
            <div class="meter"><i id="bl-bar" style="width:0%"></i></div>
            <p class="w-note" id="bl-msg">Further testing depends upon signs or symptoms indicating potential organ involvement.</p>
          </div>
          <button type="button" class="btn" id="bl-reset" style="margin-top:8px;">Clear checklist</button>
        </div>

        <div>
          <p class="w-note"><strong>Fig. 379-3 Organ Frequency Upon Presentation</strong> (tap a bar):</p>
          <div class="w-choices" role="group" aria-label="Sort organ presentation chart">
            <button type="button" data-sort="pct" aria-pressed="true">Highest first</button>
            <button type="button" data-sort="name" aria-pressed="false">A–Z</button>
          </div>
          <div class="bl-freq-list" id="bl-freq-list"></div>
          <div class="w-out" style="margin-top:8px;" aria-live="polite">
            <p class="w-note" id="bl-org-note">Select an organ row above to inspect its clinical context.</p>
          </div>
        </div>
      </div>
    `;

    const boxes = Array.from(bl.querySelectorAll('[data-bl]'));
    const scoreEl = bl.querySelector('#bl-score');
    const barEl = bl.querySelector('#bl-bar');
    const msgEl = bl.querySelector('#bl-msg');
    const resetEl = bl.querySelector('#bl-reset');

    const updateChecklist = () => {
      const done = boxes.filter((b) => b.checked).length;
      const pct = Math.max(0, Math.min(100, Math.round((done / items.length) * 100)));
      scoreEl.textContent = `${done} / ${items.length} ordered`;
      barEl.style.width = pct + '%';
      msgEl.textContent = done === items.length
        ? 'Complete minimum baseline panel from Table 379-2. Repeat testing if new signs or symptoms emerge.'
        : `${items.length - done} baseline item(s) remaining. Note: asymptomatic eye exam and ECG catch silent life- or sight-threatening disease.`;
    };

    boxes.forEach((b) => b.addEventListener('change', updateChecklist));
    resetEl.addEventListener('click', () => {
      boxes.forEach((b) => { b.checked = false; });
      updateChecklist();
    });
    updateChecklist();

    const sortBtns = Array.from(bl.querySelectorAll('[data-sort]'));
    const freqList = bl.querySelector('#bl-freq-list');
    const orgNote = bl.querySelector('#bl-org-note');
    let selectedOrgan = 'Lungs';

    const renderOrgans = (mode) => {
      const list = organs.slice().sort((a, b) => mode === 'name' ? a.name.localeCompare(b.name) : b.pct - a.pct);
      freqList.innerHTML = list.map((o) => {
        const w = Math.max(2, Math.min(100, o.pct));
        return `
          <button type="button" class="bl-freq-btn" data-org="${Site.esc(o.name)}" aria-pressed="${o.name === selectedOrgan ? 'true' : 'false'}">
            <span>${Site.esc(o.name)}</span>
            <span class="bl-track"><span class="bl-fill" style="width:${w}%"></span></span>
            <span class="bl-pct">${o.pct}%</span>
          </button>
        `;
      }).join('');
      Array.from(freqList.querySelectorAll('[data-org]')).forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedOrgan = btn.dataset.org;
          const found = organs.find((x) => x.name === selectedOrgan);
          Array.from(freqList.querySelectorAll('[data-org]')).forEach((x) => x.setAttribute('aria-pressed', String(x === btn)));
          if (found) orgNote.textContent = `${found.name} (${found.pct}% at presentation): ${found.note}`;
        });
      });
      const sel = organs.find((x) => x.name === selectedOrgan);
      if (sel) orgNote.textContent = `${sel.name} (${sel.pct}% at presentation): ${sel.note}`;
    };

    sortBtns.forEach((sb) => {
      sb.addEventListener('click', () => {
        sortBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === sb)));
        renderOrgans(sb.dataset.sort);
      });
    });
    renderOrgans('pct');
  }

  /* ------------------------------------------------------------------------
     5. Scadding Stage & Resolution Explorer (#w-scadding-explorer)
     ------------------------------------------------------------------------ */
  const sc = document.querySelector('#w-scadding-explorer .w-body');
  if (sc) {
    const stages = [
      {
        s: 1,
        label: 'Stage 1',
        desc: 'Bilateral hilar lymphadenopathy without parenchymal lung involvement',
        rate: '55–90%',
        midPct: 72,
        hilar: true,
        parenchyma: false,
        fibrosis: false,
        note: 'Highest spontaneous resolution rate (55–90%). Remember: normal lung exam or PFTs can coexist with radiographic lymphadenopathy.'
      },
      {
        s: 2,
        label: 'Stage 2',
        desc: 'Bilateral hilar lymphadenopathy and parenchymal lung involvement',
        rate: '40–70%',
        midPct: 55,
        hilar: true,
        parenchyma: true,
        fibrosis: false,
        note: 'Combines hilar node enlargement with parenchymal infiltrates; spontaneous resolution occurs in 40–70%.'
      },
      {
        s: 3,
        label: 'Stage 3',
        desc: 'Parenchymal lung involvement without lymphadenopathy',
        rate: '10–20%',
        midPct: 15,
        hilar: false,
        parenchyma: true,
        fibrosis: false,
        note: 'Isolated parenchymal disease without visible hilar nodes drops spontaneous resolution sharply to 10–20%.'
      },
      {
        s: 4,
        label: 'Stage 4',
        desc: 'Pulmonary fibrosis with architectural distortion and volume loss',
        rate: '0%',
        midPct: 0,
        hilar: false,
        parenchyma: false,
        fibrosis: true,
        note: 'Irreversible scarring (0% spontaneous resolution). Watch for cavitary lung disease, chronic pulmonary aspergillosis/aspergillomas, pulmonary hypertension, and airflow obstruction.'
      }
    ];

    sc.innerHTML = `
      <div class="w-choices" role="group" aria-label="Scadding stages">
        ${stages.map((st, i) => `<button type="button" data-sc="${st.s}" aria-pressed="${i === 0 ? 'true' : 'false'}">${Site.esc(st.label)}</button>`).join('')}
      </div>
      <div class="w-grid" style="margin-top:10px;">
        <div class="sc-svg-wrap">
          <svg class="w-svg" viewBox="0 0 260 176" role="img" aria-label="Schematic chest diagram illustrating Scadding stage findings">
            <!-- Trachea -->
            <rect x="124" y="10" width="12" height="42" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.4"/>
            <!-- Right & left lung outlines -->
            <path d="M122 46 C96 42, 46 66, 38 118 C34 146, 56 156, 86 154 C106 152, 118 140, 122 122 Z" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.8"/>
            <path id="sc-left-lung" d="M138 46 C164 42, 214 66, 222 118 C226 146, 204 156, 174 154 C154 152, 142 140, 138 122 Z" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.8"/>
            <!-- Bilateral hilar lymph nodes -->
            <g id="sc-hilar">
              <ellipse cx="109" cy="86" rx="11" ry="16" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
              <ellipse cx="151" cy="86" rx="11" ry="16" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
            </g>
            <!-- Parenchymal stippling -->
            <g id="sc-stipple" hidden fill="var(--accent)">
              <circle cx="72" cy="78" r="3"/><circle cx="88" cy="68" r="2.6"/><circle cx="60" cy="100" r="2.8"/>
              <circle cx="78" cy="112" r="2.5"/><circle cx="66" cy="130" r="3"/><circle cx="92" cy="126" r="2.4"/>
              <circle cx="188" cy="78" r="3"/><circle cx="172" cy="68" r="2.6"/><circle cx="200" cy="100" r="2.8"/>
              <circle cx="182" cy="112" r="2.5"/><circle cx="194" cy="130" r="3"/><circle cx="168" cy="126" r="2.4"/>
            </g>
            <!-- Fibrotic distortion bands -->
            <g id="sc-fib" hidden stroke="var(--bad)" stroke-width="2.2" fill="none">
              <path d="M54 76 Q76 86 96 68 M48 104 Q74 116 102 98 M60 132 Q80 124 98 138"/>
              <path d="M164 68 Q184 86 206 76 M160 98 Q184 114 210 100 M168 126 Q186 118 202 132"/>
            </g>
            <text x="130" y="170" text-anchor="middle" font-size="10.5" fill="var(--muted)" id="sc-svg-cap">Stage 1 schematic</text>
          </svg>
        </div>
        <div class="w-out" aria-live="polite">
          <div class="w-big" id="sc-rate">Resolution: 55–90%</div>
          <div class="meter"><i id="sc-bar" style="width:72%"></i></div>
          <div class="sc-tags" id="sc-tags"></div>
          <p id="sc-desc" style="margin:6px 0; font-weight:600;"></p>
          <p class="w-note" id="sc-note"></p>
        </div>
      </div>
    `;

    const scBtns = Array.from(sc.querySelectorAll('[data-sc]'));
    const hilarEl = sc.querySelector('#sc-hilar');
    const stipEl = sc.querySelector('#sc-stipple');
    const fibEl = sc.querySelector('#sc-fib');
    const leftLung = sc.querySelector('#sc-left-lung');
    const svgCap = sc.querySelector('#sc-svg-cap');
    const rateEl = sc.querySelector('#sc-rate');
    const barEl = sc.querySelector('#sc-bar');
    const tagsEl = sc.querySelector('#sc-tags');
    const descEl = sc.querySelector('#sc-desc');
    const noteEl = sc.querySelector('#sc-note');

    const drawStage = (num) => {
      const st = stages.find((x) => x.s === Number(num)) || stages[0];
      scBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.sc) === st.s)));
      hilarEl.toggleAttribute('hidden', !st.hilar);
      stipEl.toggleAttribute('hidden', !st.parenchyma);
      fibEl.toggleAttribute('hidden', !st.fibrosis);
      // Reflect volume loss subtly on Stage 4 schematic
      leftLung.setAttribute('d', st.fibrosis
        ? 'M138 46 C164 44, 210 64, 216 108 C218 128, 198 138, 174 136 C156 135, 144 128, 138 114 Z'
        : 'M138 46 C164 42, 214 66, 222 118 C226 146, 204 156, 174 154 C154 152, 142 140, 138 122 Z');
      svgCap.textContent = st.label + ' schematic (Fig. 379-4)';
      rateEl.textContent = `Resolution: ${st.rate}`;
      barEl.style.width = Math.max(0, Math.min(100, st.midPct)) + '%';
      tagsEl.innerHTML = [
        `<span class="sc-pill ${st.hilar ? 'safe' : ''}">Hilar Nodes: ${st.hilar ? 'Present' : 'Absent'}</span>`,
        `<span class="sc-pill ${st.parenchyma ? 'on' : ''}">Parenchyma: ${st.parenchyma ? 'Infiltrates' : (st.fibrosis ? 'Fibrotic' : 'Clear')}</span>`,
        `<span class="sc-pill ${st.fibrosis ? 'on' : ''}">Volume Loss: ${st.fibrosis ? 'Yes' : 'No'}</span>`
      ].join('');
      descEl.textContent = st.desc;
      noteEl.textContent = st.note;
    };

    scBtns.forEach((b) => b.addEventListener('click', () => drawStage(b.dataset.sc)));
    drawStage(1);
  }

  /* ------------------------------------------------------------------------
     6. Calcitriol & Calcium Regulation Switcher (#w-vitd-pathway)
     ------------------------------------------------------------------------ */
  const vd = document.querySelector('#w-vitd-pathway .w-body');
  if (vd) {
    vd.innerHTML = `
      <div class="w-choices" role="group" aria-label="Vitamin D pathway mode">
        <button type="button" data-vd="normal" aria-pressed="true">Normal Renal Control</button>
        <button type="button" data-vd="sarcoid" aria-pressed="false">Sarcoidosis Granuloma</button>
      </div>
      <div class="w-choices" role="group" aria-label="Substrate exposure" style="margin-top:6px;">
        <button type="button" data-sun="low" aria-pressed="true">Controlled Vitamin D / Sun</button>
        <button type="button" data-sun="high" aria-pressed="false">Excess Sunlight / Intake</button>
      </div>
      <div class="vd-svg-wrap" style="margin:10px 0;">
        <svg class="w-svg" viewBox="0 0 540 132" role="img" aria-label="Comparison of PTH-regulated renal vs unregulated macrophage calcitriol production">
          <defs>
            <marker id="vd-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--line-strong)"/>
            </marker>
          </defs>
          <rect x="8" y="34" width="110" height="62" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.6"/>
          <text x="63" y="59" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">Vitamin D</text>
          <text x="63" y="77" text-anchor="middle" font-size="10.5" fill="var(--muted)" id="vd-sub-txt">Baseline substrate</text>

          <line x1="118" y1="65" x2="146" y2="65" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#vd-arr)"/>

          <rect id="vd-enz-box" x="150" y="22" width="152" height="86" rx="2" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/>
          <text x="226" y="47" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)" id="vd-site-txt">Kidney CYP27B1</text>
          <text x="226" y="66" text-anchor="middle" font-size="11" fill="var(--ink-soft)" id="vd-reg-txt">1-α-hydroxylase</text>
          <text x="226" y="85" text-anchor="middle" font-size="10.8" font-weight="600" fill="var(--good)" id="vd-ctl-txt">Regulated by PTH</text>

          <line x1="302" y1="65" x2="330" y2="65" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#vd-arr)"/>

          <rect id="vd-out-box" x="334" y="26" width="198" height="78" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>
          <text x="433" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)" id="vd-res-txt">Balanced Calcitriol</text>
          <text x="433" y="69" text-anchor="middle" font-size="10.8" fill="var(--ink-soft)" id="vd-gut-txt">Normal gut absorption &amp; bone</text>
          <text x="433" y="86" text-anchor="middle" font-size="10.5" fill="var(--muted)" id="vd-ca-txt">Calcium maintained · PTH normal</text>
        </svg>
      </div>
      <div class="w-out" aria-live="polite">
        <div class="vd-tags" id="vd-tags"></div>
        <p class="w-note" id="vd-note"></p>
      </div>
    `;

    const modeBtns = Array.from(vd.querySelectorAll('[data-vd]'));
    const sunBtns = Array.from(vd.querySelectorAll('[data-sun]'));
    let mode = 'normal';
    let sun = 'low';

    const update = () => {
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vd === mode)));
      sunBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sun === sun)));

      const subTxt = vd.querySelector('#vd-sub-txt');
      const enzBox = vd.querySelector('#vd-enz-box');
      const siteTxt = vd.querySelector('#vd-site-txt');
      const regTxt = vd.querySelector('#vd-reg-txt');
      const ctlTxt = vd.querySelector('#vd-ctl-txt');
      const outBox = vd.querySelector('#vd-out-box');
      const resTxt = vd.querySelector('#vd-res-txt');
      const gutTxt = vd.querySelector('#vd-gut-txt');
      const caTxt = vd.querySelector('#vd-ca-txt');
      const tagsEl = vd.querySelector('#vd-tags');
      const noteEl = vd.querySelector('#vd-note');

      subTxt.textContent = sun === 'high' ? 'High substrate load' : 'Baseline substrate';

      if (mode === 'normal') {
        enzBox.setAttribute('fill', 'var(--good-soft)');
        enzBox.setAttribute('stroke', 'var(--good)');
        outBox.setAttribute('fill', 'var(--surface)');
        outBox.setAttribute('stroke', 'var(--line-strong)');
        siteTxt.textContent = 'Kidney CYP27B1';
        regTxt.textContent = '1-α-hydroxylase';
        ctlTxt.textContent = 'Regulated by PTH';
        ctlTxt.setAttribute('fill', 'var(--good)');
        resTxt.textContent = 'Regulated Calcitriol';
        gutTxt.textContent = 'Controlled gut & bone flux';
        caTxt.textContent = 'Normal serum Ca²⁺ & feedback';
        tagsEl.innerHTML = [
          '<span class="vd-pill safe">Control: PTH-regulated</span>',
          '<span class="vd-pill safe">Calcitriol: Balanced</span>',
          '<span class="vd-pill safe">Nephrocalcinosis: Absent</span>'
        ].join('');
        noteEl.textContent = sun === 'high'
          ? 'In normal physiology, renal 1-α-hydroxylase (CYP27B1) stays tightly regulated by the parathyroid gland, buffering extra substrate.'
          : 'Normally, conversion of vitamin D to active calcitriol occurs in the kidney under tight parathyroid regulation.';
      } else {
        enzBox.setAttribute('fill', 'var(--bad-soft)');
        enzBox.setAttribute('stroke', 'var(--bad)');
        outBox.setAttribute('fill', sun === 'high' ? 'var(--bad-soft)' : 'var(--warn-soft)');
        outBox.setAttribute('stroke', sun === 'high' ? 'var(--bad)' : 'var(--warn)');
        siteTxt.textContent = 'Macrophage CYP27B1';
        regTxt.textContent = 'Granuloma · IFN-γ';
        ctlTxt.textContent = 'UNREGULATED';
        ctlTxt.setAttribute('fill', 'var(--bad)');
        resTxt.textContent = sun === 'high' ? 'Excess Calcitriol Surge' : '↑ Calcitriol (active)';
        gutTxt.textContent = '↑ Gut absorption & bone resorption';
        caTxt.textContent = sun === 'high' ? 'Severe Ca²⁺ rise despite low PTH' : 'Hypercalciuria (≤50%) / Ca²⁺ (10–20%)';
        tagsEl.innerHTML = [
          '<span class="vd-pill alert">PTH: Low (suppressed)</span>',
          '<span class="vd-pill alert">Calcitriol: Elevated</span>',
          `<span class="vd-pill alert">${sun === 'high' ? 'Risk: Acute severe hypercalcemia' : 'Risk: Nephrocalcinosis / renal injury'}</span>`
        ].join('');
        noteEl.textContent = sun === 'high'
          ? 'Extra sunlight or vitamin D intake feeds unregulated macrophage 1-α-hydroxylase directly. Monitor vitamin D intake, avoid excessive sunlight, maintain hydration, and treat severe acute symptomatic hypercalcemia urgently with corticosteroids.'
          : 'Activated macrophages produce calcitriol independently of PTH in the setting of abundant cytokines such as IFN-γ. Left untreated, hypercalcemia leads to nephrocalcinosis and renal dysfunction.';
      }
    };

    modeBtns.forEach((b) => b.addEventListener('click', () => { mode = b.dataset.vd; update(); }));
    sunBtns.forEach((b) => b.addEventListener('click', () => { sun = b.dataset.sun; update(); }));
    update();
  }
});
