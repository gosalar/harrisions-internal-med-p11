/* Slide Lab widgets for ch362-s3 (Primary Immunodeficiencies Affecting Regulatory Pathways).
   Strict source fidelity to Harrison's 22e Ch. 362 section.md. Zero external dependencies. */
Site.ready(() => {
  'use strict';

  const h = Site.h;

  /* -------------------------------------------------------------------------
     1. HLH Subset & Cytotoxic Pathway Workbench (#w-hlh-workbench)
     ------------------------------------------------------------------------- */
  (function initHlhWorkbench() {
    const body = document.querySelector('#w-hlh-workbench .w-body');
    if (!body) return;

    const clues = [
      { id: 'exocytosis', label: 'Abnormal postactivation CD107 exocytosis (no albinism)', hits: ['fhl'], nodes: ['n-granule', 'n-cd107'] },
      { id: 'perforin', label: 'Reduced intracellular perforin expression', hits: ['fhl'], nodes: ['n-perf'] },
      { id: 'hair', label: 'Partial albinism / abnormal pigmentation on hair exam', hits: ['albinism'], nodes: ['n-albinism', 'n-granule'] },
      { id: 'lysosome', label: 'Giant leukocyte lysosomes + slow neurologic disorder', hits: ['albinism'], nodes: ['n-albinism'] },
      { id: 'xlp1', label: 'EBV-triggered HLH, CVID-like low Ig, or lymphoma (X-linked)', hits: ['xlp1'], nodes: ['n-sap'] },
      { id: 'xlp2', label: 'EBV-triggered HLH (possibly milder) + colitis (X-linked)', hits: ['xlp2'], nodes: ['n-xiap'] }
    ];

    const subsets = [
      {
        id: 'fhl',
        title: 'Subset 1 · Familial HLH (Autosomal Recessive)',
        detail: 'Perforin (30%, recognized by intracellular perforin assay), Munc13-4 (30%), Munc18-2 (20%), syntaxin 11 (10%), rare FAAP24 and RHOG, plus residual unknown defects.'
      },
      {
        id: 'albinism',
        title: 'Subset 2 · HLH with Partial Albinism',
        detail: 'Chédiak-Higashi syndrome (giant lysosomes + slowly progressive neurologic disorder, Chap. 67), Griscelli syndrome, and Hermansky-Pudlak syndrome type II. Hair examination helps diagnosis.'
      },
      {
        id: 'xlp1',
        title: 'Subset 3a · XLP (SH2DIA [SH2D1A] / SAP · X-linked)',
        detail: 'EBV-induced HLH, CVID-like progressive hypogammaglobulinemia, and/or lymphomas. Low 2B4-mediated NK cytotoxicity, impaired NKT differentiation, defective antigen-induced T-cell death & B-cell help.'
      },
      {
        id: 'xlp2',
        title: 'Subset 3b · XLP2 (XIAP · X-linked)',
        detail: 'Often EBV-triggered HLH (clinical manifestation may be less pronounced) and frequent colitis. Deficient antiapoptotic XIAP; functional link to NLRC4 inflammasome component.'
      }
    ];

    const active = new Set(['exocytosis']);

    const split = h('div', { class: 'hlh-split' });
    const left = h('div');
    const cluesWrap = h('div', { class: 'hlh-clues' });
    const checkInputs = new Map();

    clues.forEach((c) => {
      const inp = h('input', { type: 'checkbox', 'data-clue': c.id });
      inp.checked = active.has(c.id);
      inp.addEventListener('change', () => {
        if (inp.checked) active.add(c.id);
        else active.delete(c.id);
        render();
      });
      checkInputs.set(c.id, inp);
      cluesWrap.appendChild(h('label', { class: 'w-check' }, inp, h('span', {}, c.label)));
    });

    const resetBtn = h('button', { type: 'button', class: 'btn' }, 'Clear clues');
    resetBtn.addEventListener('click', () => {
      active.clear();
      checkInputs.forEach((inp) => { inp.checked = false; });
      render();
    });

    const matchList = h('ul', { class: 'hlh-match-list', 'aria-live': 'polite' });
    left.append(cluesWrap, h('div', { class: 'hlh-btn-row' }, resetBtn), matchList);

    const svgWrap = h('div', { class: 'hlh-svg-wrap' });
    const svgNS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs, text) => {
      const node = document.createElementNS(svgNS, tag);
      if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      if (text !== undefined) node.textContent = text;
      return node;
    };

    const svg = el('svg', {
      class: 'w-svg',
      viewBox: '0 0 360 220',
      role: 'img',
      'aria-label': 'Interactive schematic of cytotoxic granule exocytosis, partial-albinism trafficking, SLAM-SAP signaling, and macrophage XIAP-NLRC4 link in HLH'
    });

    svg.appendChild(el('rect', { x: 8, y: 8, width: 344, height: 138, rx: 2, fill: 'none', stroke: 'var(--line-strong)', 'stroke-dasharray': '4 3', 'stroke-width': 1.2 }));
    svg.appendChild(el('text', { x: 18, y: 24, 'font-size': 10, 'font-weight': 600, class: 'svg-muted' }, 'CD8+ T / NK LYMPHOCYTE'));

    const nodeMeta = [
      { id: 'n-granule', x: 20, y: 36, w: 146, h: 40, t1: 'Granule Docking', t2: 'Munc13-4 · Stx11 · Munc18-2' },
      { id: 'n-albinism', x: 194, y: 36, w: 146, h: 40, t1: 'Pigment & Lysosome', t2: 'CHS / Griscelli / HPS II' },
      { id: 'n-perf', x: 20, y: 92, w: 112, h: 40, t1: 'Perforin (30%)', t2: 'Intracellular assay' },
      { id: 'n-cd107', x: 142, y: 92, w: 94, h: 40, t1: 'CD107', t2: 'Surface readout' },
      { id: 'n-sap', x: 246, y: 92, w: 94, h: 40, t1: 'SLAM–SAP', t2: 'XLP · SH2D1A*' },
      { id: 'n-xiap', x: 20, y: 164, w: 320, h: 44, t1: 'Macrophage Control: XIAP ↔ NLRC4 (XLP2)', t2: 'Inflammasome link · EBV-HLH + frequent colitis' }
    ];

    const svgNodes = new Map();
    const connector1 = el('path', { d: 'M93 76 V92 M194 56 H166 M215 76 V92', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 1.4 });
    svg.appendChild(connector1);
    const connector2 = el('path', { d: 'M180 146 V164', fill: 'none', stroke: 'var(--line-strong)', 'stroke-dasharray': '3 3', 'stroke-width': 1.4 });
    svg.appendChild(connector2);

    nodeMeta.forEach((n) => {
      const g = el('g');
      const rect = el('rect', { class: 'svg-node', x: n.x, y: n.y, width: n.w, height: n.h, rx: 2 });
      const t1 = el('text', { x: n.x + n.w / 2, y: n.y + 17, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600 }, n.t1);
      const t2 = el('text', { x: n.x + n.w / 2, y: n.y + 31, 'text-anchor': 'middle', 'font-size': 9.5, class: 'svg-muted' }, n.t2);
      g.append(rect, t1, t2);
      svg.appendChild(g);
      svgNodes.set(n.id, rect);
    });

    const svgCap = h('p', { class: 'w-note', style: 'margin:6px 0 0;font-size:0.82rem;' }, 'Impaired cytotoxicity or inflammasome control → unremitting CD8+ T & macrophage activation. *Book prints SH2DIA; official HGNC symbol: SH2D1A.');
    const statusLine = h('p', { class: 'w-note', style: 'margin-top:6px;' });
    svgWrap.append(svg, svgCap, statusLine);
    split.append(left, svgWrap);
    body.appendChild(split);

    function render() {
      const scores = new Map();
      const litNodes = new Set();
      subsets.forEach((s) => scores.set(s.id, 0));

      clues.forEach((c) => {
        if (!active.has(c.id)) return;
        c.hits.forEach((id) => scores.set(id, (scores.get(id) || 0) + 1));
        c.nodes.forEach((nid) => litNodes.add(nid));
      });

      const maxScore = Math.max(0, ...scores.values());

      matchList.textContent = '';
      subsets.forEach((s) => {
        const sc = scores.get(s.id) || 0;
        const cls = sc === 0 ? 'hlh-match-item' : (sc === maxScore ? 'hlh-match-item is-top' : 'hlh-match-item is-hit');
        const badge = sc > 0 ? ` · ${sc} clue${sc > 1 ? 's' : ''} matched` : '';
        matchList.appendChild(
          h('li', { class: cls },
            h('div', {}, h('b', {}, s.title), badge ? h('span', { style: 'font-family:var(--font-mono);font-size:0.75rem;color:var(--good);' }, badge) : ''),
            h('div', { style: 'font-size:0.86rem;color:var(--ink-soft);margin-top:2px;' }, s.detail)
          )
        );
      });

      svgNodes.forEach((rect, id) => {
        rect.classList.remove('is-active', 'is-dim');
        if (litNodes.size === 0) return;
        if (litNodes.has(id)) rect.classList.add('is-active');
        else rect.classList.add('is-dim');
      });

      statusLine.textContent = active.size === 0
        ? 'Select one or more patient clues to highlight matching HLH subsets and pathway nodes.'
        : `${active.size} clue${active.size > 1 ? 's' : ''} selected. Remission requires aggressive immunosuppression (etoposide, anti–T-cell antibodies, or IFN-γ/JAK1 therapy); only HSCT cures inherited HLH.`;
    }

    render();
  })();

  /* -------------------------------------------------------------------------
     2. Regulatory PID Differential Drill & Pathway Ledger (#w-colitis-sorter)
     ------------------------------------------------------------------------- */
  (function initColitisSorter() {
    const body = document.querySelector('#w-colitis-sorter .w-body');
    if (!body) return;

    const drillItems = [
      {
        stem: 'Male infant with widespread inflammatory enteropathy, food intolerance, skin rashes, autoimmune cytopenias, diabetes, and absent blood CD4+CD25+ Tregs.',
        options: ['IPEX (FOXP3)', 'APECED (AIRE)', 'PLAID / APLAID (PLCγ2)', 'ALPS (Fas)'],
        answer: 0,
        explain: 'Classic IPEX is X-linked FOXP3 loss of function; CD4+CD25+ Tregs are absent in most cases. Only allogeneic HSCT is curative.'
      },
      {
        stem: 'IPEX-like enteropathy and autoimmunity without a FOXP3 mutation, accompanied by increased risk of opportunistic infections.',
        options: ['APECED (AIRE)', 'CD25 (IL-2Rα) / CD122 (IL-2Rβ)', 'Chédiak-Higashi syndrome', 'VEXAS (UBA-1 [UBA1])'],
        answer: 1,
        explain: 'Defective IL-2 receptor expression impairs both regulatory T-cell expansion/function and broader T-cell immunity, driving opportunistic infection risk.'
      },
      {
        stem: 'Multifaceted lymphoproliferation, autoimmune syndrome, inflammatory bowel disease, and hypogammaglobulinemia requiring molecular diagnosis before adapted targeted therapy.',
        options: ['Griscelli syndrome', 'STIM1 deficiency alone', 'CTLA-4, LRBA, or STAT3 GOF', 'Hermansky-Pudlak type II'],
        answer: 2,
        explain: 'Dominant CTLA-4, recessive LRBA (CTLA-4 recycling), and dominant STAT3 gain-of-function mutations overlap closely and require molecular diagnosis before targeted therapy.'
      },
      {
        stem: 'Autosomal recessive multi-endocrine and solid-organ autoimmunity paired with mild, chronic Candida infection.',
        options: ['XLP2 (XIAP)', 'BACH2 deficiency', 'ALPS (protein kinase Cδ)', 'APECED (AIRE)'],
        answer: 3,
        explain: 'AIRE mutations impair thymic medullary epithelial self-antigen expression and negative selection of self-reactive T cells.'
      },
      {
        stem: 'Hypogammaglobulinemia, autoantibodies, cold-induced urticaria, and skin granulomas or autoinflammation.',
        options: ['PLAID / APLAID (PLCγ2)', 'IL-10 / IL-10R deficiency', 'IK2F1 [IKZF1] (Ikaros) GOF', 'XLP (SH2DIA [SH2D1A] / SAP)'],
        answer: 0,
        explain: 'PLCγ2-associated antibody deficiency and immune dysregulation (PLAID or APLAID) combines these exact cutaneous and humoral features.'
      },
      {
        stem: 'Nonmalignant splenomegaly, lymphadenopathy, autoimmune cytopenias, high IgG and IgA, and 2–50% blood CD4–CD8– TCRαβ+ T cells.',
        options: ['IPEX (FOXP3)', 'ALPS (Fas pathway)', 'Perforin familial HLH', 'CTLA-4 deficiency'],
        answer: 1,
        explain: 'Defective Fas-mediated apoptosis causes lymphocyte accumulation; 70% have autoimmunity, and proapoptotic drugs must be used carefully.'
      },
      {
        stem: 'X-linked EBV-triggered HLH (possibly less pronounced than classic XLP) that is frequently accompanied by colitis.',
        options: ['Classic XLP (SH2DIA [SH2D1A] / SAP)', 'Munc13-4 deficiency', 'XLP2 (XIAP deficiency)', 'Syntaxin 11 deficiency'],
        answer: 2,
        explain: 'XLP2 stems from antiapoptotic XIAP deficiency with a functional link to the NLRC4 inflammasome and frequent colitis.'
      },
      {
        stem: 'Late-onset inflammation, severe treatment-resistant vasculitis, and cytopenias arising from a somatic mutation in an X-linked gene.',
        options: ['WAS somatic attenuation', 'APECED (AIRE)', 'IL-10 deficiency', 'VEXAS syndrome (UBA-1 [UBA1])'],
        answer: 3,
        explain: 'Somatic mutation in X-linked UBA-1 (official symbol: UBA1) creates VEXAS syndrome—an adult PID-like disease state—whereas somatic mutations in WAS typically attenuate disease.'
      }
    ];

    const ledgerRows = [
      { name: 'Familial HLH (FHL)', axis: 'hlh', tag: 'Cytotoxicity · AR', desc: 'Perforin (30%), Munc13-4 (30%), Munc18-2 (20%), syntaxin 11 (10%), rare FAAP24/RHOG, residual unknown.' },
      { name: 'HLH with partial albinism', axis: 'hlh', tag: 'Cytotoxicity / Pigment', desc: 'Chédiak-Higashi (giant lysosomes, slow neurologic), Griscelli, Hermansky-Pudlak type II; hair exam aids diagnosis.' },
      { name: 'XLP (SH2DIA [SH2D1A] / SAP)', axis: 'hlh', tag: 'SLAM–SAP · X-linked', desc: 'EBV-HLH, CVID-like hypogammaglobulinemia, lymphoma; low 2B4 NK killing, impaired NKT cells.' },
      { name: 'XLP2 (XIAP)', axis: 'hlh', tag: 'Macrophage / NLRC4 · X-linked', desc: 'EBV-HLH (may be less pronounced) + frequent colitis; XIAP links to NLRC4 inflammasome.' },
      { name: 'Classic ALPS (Fas)', axis: 'alps', tag: 'Apoptosis · AD / Biallelic', desc: 'Splenomegaly, lymphadenopathy, 70% autoimmunity, 2–50% CD4–CD8– TCRαβ+ T cells, high IgG/IgA.' },
      { name: 'ALPS variants & PKCδ', axis: 'alps', tag: 'Apoptosis · Rare / Somatic', desc: 'FasL, caspase 10/8, somatic NRAS/KRAS; B cell–predominant ALPS with protein kinase Cδ mutation.' },
      { name: 'IPEX (FOXP3)', axis: 'treg', tag: 'Treg · X-linked', desc: 'Enteropathy, food intolerance, rashes, cytopenias, diabetes; absent CD4+CD25+ Tregs; allogeneic HSCT.' },
      { name: 'CD25 / CD122 deficiency', axis: 'treg', tag: 'IL-2R · IPEX-like', desc: 'Impairs Treg expansion/function + functional T-cell deficiency → opportunistic infections.' },
      { name: 'Secondary Treg defects', axis: 'treg', tag: 'Treg · Associated PIDs', desc: 'Omenn syndrome, STAT5b, STIM1 (Ca flux), WAS, and a small fraction of DiGeorge’s syndrome.' },
      { name: 'IL-10 / IL-10R deficiency', axis: 'treg', tag: 'Anti-inflammatory Cytokine', desc: 'Severe, early-onset inflammatory gut disease.' },
      { name: 'CTLA-4 / LRBA / STAT3 GOF', axis: 'checkpoint', tag: 'Checkpoint & STAT3', desc: 'AD CTLA-4, AR LRBA (recycles CTLA-4), AD STAT3 GOF: lymphoproliferation, IBD, low Ig. Molecular dx first.' },
      { name: 'IK2F1 [IKZF1] (Ikaros) GOF & BACH2', axis: 'checkpoint', tag: 'Transcription Factors', desc: 'Colitis with multiple autoimmune features.' },
      { name: 'APECED (AIRE)', axis: 'thymus', tag: 'Central Tolerance · AR', desc: 'Endocrine & solid-organ autoimmunity + mild chronic Candida; impaired medullary negative selection.' },
      { name: 'PLAID / APLAID (PLCγ2)', axis: 'thymus', tag: 'Ab Deficiency / Cold Urticaria', desc: 'Hypogammaglobulinemia, autoantibodies, cold-induced urticaria, skin granulomas, autoinflammation.' },
      { name: 'VEXAS (UBA-1 [UBA1])', axis: 'mimic', tag: 'Somatic · X-linked', desc: 'Late-onset inflammation, severe treatment-resistant vasculitis, and cytopenias.' },
      { name: 'Cytokine autoantibodies', axis: 'mimic', tag: 'PID Phenocopy', desc: 'Neutralizing autoantibodies against IFN-γ, IL-6, IL-7, or type I interferon.' }
    ];

    let mode = 'drill';
    let idx = 0;
    let score = 0;
    const answered = new Map();
    let axisFilter = 'all';

    const modeBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Slide Lab mode' });
    const btnDrill = h('button', { type: 'button', 'aria-pressed': 'true' }, 'Differential Drill (8 cases)');
    const btnLedger = h('button', { type: 'button', 'aria-pressed': 'false' }, 'Filterable Pathway Ledger (16)');
    modeBar.append(btnDrill, btnLedger);

    const stage = h('div');
    body.append(modeBar, stage);

    function setMode(next) {
      mode = next;
      btnDrill.setAttribute('aria-pressed', String(mode === 'drill'));
      btnLedger.setAttribute('aria-pressed', String(mode === 'ledger'));
      render();
    }

    btnDrill.addEventListener('click', () => setMode('drill'));
    btnLedger.addEventListener('click', () => setMode('ledger'));

    function renderDrill() {
      const item = drillItems[idx];
      const prior = answered.get(idx);

      const prog = h('div', { class: 'cs-progress' },
        h('span', {}, `Case ${idx + 1} of ${drillItems.length}`),
        h('span', {}, `Score: ${score} / ${answered.size} answered`)
      );

      const prompt = h('div', { class: 'cs-prompt' },
        h('span', { class: 'cs-kicker' }, 'Clinical Signature'),
        h('div', {}, item.stem)
      );

      const optsWrap = h('div', { class: 'cs-options', role: 'group', 'aria-label': 'Matching molecular defect' });
      item.options.forEach((opt, i) => {
        const mark = prior === undefined ? '' : (i === item.answer ? ' ✓' : (i === prior ? ' ✗' : ''));
        const b = h('button', {
          type: 'button',
          class: 'btn cs-opt',
          'aria-pressed': String(prior === i),
          disabled: prior !== undefined
        }, `${String.fromCharCode(65 + i)}. ${opt}${mark}`);
        if (prior !== undefined) {
          if (i === item.answer) {
            b.style.borderColor = 'var(--good)';
            b.style.background = 'var(--good-soft)';
          } else if (i === prior) {
            b.style.borderColor = 'var(--bad)';
            b.style.background = 'var(--bad-soft)';
          }
        }
        b.addEventListener('click', () => {
          if (answered.has(idx)) return;
          answered.set(idx, i);
          if (i === item.answer) score += 1;
          render();
        });
        optsWrap.appendChild(b);
      });

      const fb = h('div', {
        class: prior === undefined ? 'w-feedback' : (prior === item.answer ? 'w-feedback ok' : 'w-feedback no'),
        'aria-live': 'polite'
      });
      if (prior === undefined) {
        fb.hidden = true;
      } else {
        fb.textContent = (prior === item.answer ? 'Correct — ' : `Not quite (Best match: ${item.options[item.answer]}) — `) + item.explain;
      }

      const prevBtn = h('button', { type: 'button', class: 'btn', disabled: idx === 0 }, 'Previous');
      const nextBtn = h('button', { type: 'button', class: 'btn primary', disabled: idx === drillItems.length - 1 }, 'Next case');
      const resetBtn = h('button', { type: 'button', class: 'btn' }, 'Reset drill');
      prevBtn.addEventListener('click', () => { idx = Math.max(0, idx - 1); render(); });
      nextBtn.addEventListener('click', () => { idx = Math.min(drillItems.length - 1, idx + 1); render(); });
      resetBtn.addEventListener('click', () => { idx = 0; score = 0; answered.clear(); render(); });

      const nav = h('div', { class: 'cs-nav' }, prevBtn, nextBtn, resetBtn);
      stage.append(prog, prompt, optsWrap, fb, nav);
    }

    function renderLedger() {
      const filters = [
        { id: 'all', label: 'All (16)' },
        { id: 'hlh', label: 'HLH' },
        { id: 'alps', label: 'ALPS' },
        { id: 'treg', label: 'Treg / IL-2R / IL-10' },
        { id: 'checkpoint', label: 'CTLA-4 / STAT3 / Ikaros' },
        { id: 'thymus', label: 'APECED / PLAID' },
        { id: 'mimic', label: 'Mimics' }
      ];

      const fBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter by immune axis' });
      filters.forEach((f) => {
        const b = h('button', { type: 'button', 'aria-pressed': String(axisFilter === f.id) }, f.label);
        b.addEventListener('click', () => { axisFilter = f.id; render(); });
        fBar.appendChild(b);
      });

      const grid = h('div', { class: 'cs-ref-grid', 'aria-live': 'polite' });
      ledgerRows
        .filter((r) => axisFilter === 'all' || r.axis === axisFilter)
        .forEach((r) => {
          grid.appendChild(
            h('div', { class: 'cs-ref-card' },
              h('span', { class: 'tag' }, r.tag),
              h('h5', {}, r.name),
              h('p', {}, r.desc)
            )
          );
        });

      stage.append(fBar, grid);
    }

    function render() {
      stage.textContent = '';
      if (mode === 'drill') renderDrill();
      else renderLedger();
    }

    render();
  })();

  /* -------------------------------------------------------------------------
     3. Why PIDs Vary & Mimic Each Other (#w-phenotype-modulators)
     ------------------------------------------------------------------------- */
  (function initPhenotypeModulators() {
    const body = document.querySelector('#w-phenotype-modulators .w-body');
    if (!body) return;

    const scenarios = {
      mutation: {
        label: 'Mutation Type',
        pos: 52,
        headline: 'Allelic Heterogeneity Within the Same Gene',
        tone: 'Variable disease expression',
        summary: 'Differing consequences of various mutations in a given gene produce a wide clinical spectrum—from milder to severe disease.',
        examples: ['WAS (classic example)', 'XLA (to a lesser extent)', 'CTLA4 deficiency (to a lesser extent)']
      },
      modifier: {
        label: 'Modifier Genes',
        pos: 42,
        headline: 'Modifier Genes Shift Clinical Expression',
        tone: 'Genetic background effect',
        summary: 'Background modifier genes can alter severity or phenotype even when patients share a similar primary defect.',
        examples: ['Suspected in XLA']
      },
      env: {
        label: 'EBV Trigger',
        pos: 70,
        headline: 'Environmental Factors Precipitate Disease',
        tone: 'Trigger-dependent flare',
        summary: 'A specific environmental trigger can be the decisive spark that turns an underlying defect into life-threatening disease.',
        examples: ['EBV infection as the main trigger in XLP conditions (and most frequent viral trigger in inherited HLH)']
      },
      somatic_att: {
        label: 'Somatic · Attenuate',
        pos: 18,
        headline: 'Somatic Mutations Can Attenuate T-Cell PIDs',
        tone: 'Milder / attenuated phenotype',
        summary: 'Somatic mutations occurring in an affected gene can soften the expected severe phenotype of several T-cell PIDs.',
        examples: ['WAS (most frequent)', 'ADA deficiency', 'X-linked SCID', 'RAG deficiencies', 'NF-κB essential modulator (NEMO) deficiency']
      },
      somatic_create: {
        label: 'Somatic · Mimic',
        pos: 88,
        headline: 'Somatic Mutations Can Create PID-Like Disease',
        tone: 'Acquired genetic phenocopy',
        summary: 'Conversely, somatic mutations can generate disease states analogous to inherited PID—even with late adult onset.',
        examples: ['ALPS (somatic NRAS and KRAS mutations reported in a few cases)', 'VEXAS syndrome: late-onset inflammation, severe treatment-resistant vasculitis, cytopenias (somatic X-linked UBA-1 [UBA1] mutation)']
      },
      autoab: {
        label: 'Cytokine Autoantibodies',
        pos: 94,
        headline: 'Cytokine-Neutralizing Autoantibodies Mimic PID',
        tone: 'Non-genetic phenocopy',
        summary: 'Acquired autoantibodies that neutralize key cytokines can clinically mimic a primary immunodeficiency.',
        examples: ['IFN-γ', 'IL-6', 'IL-7', 'Type I interferon']
      }
    };

    let current = 'somatic_att';

    const btnBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Phenotype modifier mechanism' });
    const btns = new Map();
    Object.entries(scenarios).forEach(([key, sc]) => {
      const b = h('button', { type: 'button', 'aria-pressed': String(key === current) }, sc.label);
      b.addEventListener('click', () => {
        current = key;
        render();
      });
      btns.set(key, b);
      btnBar.appendChild(b);
    });

    const split = h('div', { class: 'pm-split' });
    const detail = h('div', { class: 'pm-detail', 'aria-live': 'polite' });

    const svgWrap = h('div', { class: 'pm-svg-wrap' });
    const svgNS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs, text) => {
      const node = document.createElementNS(svgNS, tag);
      if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      if (text !== undefined) node.textContent = text;
      return node;
    };

    const svg = el('svg', {
      class: 'w-svg',
      viewBox: '0 0 360 116',
      role: 'img',
      'aria-label': 'Spectrum showing how modifiers shift presentation from attenuated PID to classic PID to non-inherited phenocopy'
    });

    svg.appendChild(el('text', { x: 180, y: 20, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600 }, 'Expression & Phenocopy Spectrum'));

    // Track bar (x = 24..336, width = 312)
    svg.appendChild(el('rect', { x: 24, y: 52, width: 104, height: 14, fill: 'var(--good-soft)', stroke: 'var(--line-strong)', 'stroke-width': 1 }));
    svg.appendChild(el('rect', { x: 128, y: 52, width: 104, height: 14, fill: 'var(--accent-soft)', stroke: 'var(--line-strong)', 'stroke-width': 1 }));
    svg.appendChild(el('rect', { x: 232, y: 52, width: 104, height: 14, fill: 'var(--bad-soft)', stroke: 'var(--line-strong)', 'stroke-width': 1 }));

    const pin = el('circle', { cx: 80, cy: 59, r: 9, fill: 'var(--accent)', stroke: 'var(--surface)', 'stroke-width': 2.5 });
    const pinStem = el('line', { x1: 80, y1: 68, x2: 80, y2: 86, stroke: 'var(--accent)', 'stroke-width': 1.8 });
    const pinTag = el('text', { x: 180, y: 104, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 600, fill: 'var(--accent)' }, '');

    svg.append(pin, pinStem, pinTag);
    svg.appendChild(el('text', { x: 24, y: 44, 'text-anchor': 'start', 'font-size': 9.5, class: 'svg-muted' }, 'Attenuated'));
    svg.appendChild(el('text', { x: 180, y: 44, 'text-anchor': 'middle', 'font-size': 9.5, class: 'svg-muted' }, 'Classic PID'));
    svg.appendChild(el('text', { x: 336, y: 44, 'text-anchor': 'end', 'font-size': 9.5, class: 'svg-muted' }, 'PID Mimic'));

    const pmCap = h('p', { class: 'w-note', style: 'margin:6px 0 0;font-size:0.82rem;' }, 'Molecular diagnosis resolves variability and separates mimics from germline PIDs.');
    svgWrap.append(svg, pmCap);
    split.append(detail, svgWrap);
    body.append(btnBar, split);

    function render() {
      const sc = scenarios[current];
      btns.forEach((b, key) => b.setAttribute('aria-pressed', String(key === current)));

      const pct = Math.max(0, Math.min(100, Number(sc.pos) || 0));
      const x = Math.max(24, Math.min(336, 24 + (312 * pct) / 100));
      pin.setAttribute('cx', String(x));
      pinStem.setAttribute('x1', String(x));
      pinStem.setAttribute('x2', String(x));
      pinTag.textContent = sc.tone;

      detail.textContent = '';
      detail.appendChild(h('h5', {}, sc.headline));
      detail.appendChild(h('p', { style: 'margin:0 0 6px;font-size:0.92rem;color:var(--ink-soft);' }, sc.summary));
      const ul = h('ul');
      sc.examples.forEach((ex) => ul.appendChild(h('li', {}, ex)));
      detail.appendChild(ul);
    }

    render();
  })();
});
