/* Interactive Slide Lab widgets for ch362-s2
   (Primary Immunodeficiencies of the Adaptive Immune System)
   All facts, frequencies, genes, and kinetic parameters strictly from section.md. */

Site.ready(() => {
  const esc = (s) => Site.esc(String(s ?? ''));

  const setPressed = (group, activeBtn) => {
    group.querySelectorAll('button').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn === activeBtn ? 'true' : 'false');
    });
  };

  /* ----------------------------------------------------------------------
     1. T-Cell Effector Lineage & PID Fault Map (#w-tcell-pathway)
     ---------------------------------------------------------------------- */
  const initTcellPathway = () => {
    const body = document.querySelector('#w-tcell-pathway .w-body');
    if (!body) return;

    const lineages = [
      {
        id: 'tfh',
        label: 'TFh',
        full: 'Follicular helper CD4+ T cells (TFh)',
        cytokines: 'IL-21, etc. (per Fig. 362-2)',
        role: 'Required in germinal centers for T-dependent antibody production, including Ig class-switched, high-affinity antibodies.',
        pids: 'CD40L, SAP, ICOS deficiencies (Fig. 362-2)',
        y: 34,
      },
      {
        id: 'th1',
        label: 'TH1',
        full: 'CD4+ TH1 cells',
        cytokines: 'IFN-γ (predominant)',
        role: 'Provide cytokine-dependent help to macrophages for intracellular killing of microorganisms including mycobacteria and Salmonella.',
        pids: 'MSMD (Mendelian susceptibility to mycobacterial disease), RORC deficiency (Fig. 362-2)',
        y: 86,
      },
      {
        id: 'th2',
        label: 'TH2',
        full: 'CD4+ TH2 cells',
        cytokines: 'IL-4, IL-5, IL-13',
        role: 'Recruit and activate eosinophils and other cells required to fight helminth infections.',
        pids: 'Broad upstream T-cell defects (SCID, ZAP70, MHCII, Orai1/STIM1)',
        y: 138,
      },
      {
        id: 'th17',
        label: 'TH17',
        full: 'CD4+ TH17 cells',
        cytokines: 'IL-17, IL-22',
        role: 'Recruit neutrophils to skin and lungs to fight bacterial and fungal infections.',
        pids: 'STAT3 (AD hyper-IgE), DOCK8 (AR hyper-IgE), RORC, CMC (IL-17A/F, IL-17RA/RC, Act1, STAT1 GOF, AIRE autoantibodies)',
        y: 190,
      },
      {
        id: 'tc',
        label: 'CD8+ Tc',
        full: 'Cytotoxic CD8+ T cells (Tc)',
        cytokines: 'Cytotoxicity, IFN-γ, TNF, etc.',
        role: 'Kill infected target cells, notably in the context of viral infections.',
        pids: 'ZAP70, TAP-1/TAP-2 (HLA class I), Orai1/STIM1, HLH (Fig. 362-2)',
        y: 242,
      },
      {
        id: 'treg',
        label: 'Treg',
        full: 'Regulatory T cells (Treg)',
        cytokines: 'IL-10, TGF-β, etc.',
        role: 'Essential for controlling inflammation (notably reactivity to commensal gut bacteria) and preventing autoimmunity.',
        pids: 'IPEX (Foxp3), CD25, STAT5b (Fig. 362-2); defective Treg contributes to autoimmunity in WAS',
        y: 294,
      },
      {
        id: 'nkt',
        label: 'γδ / NKT',
        full: 'Limited-TCR subsets (γδTCR & NKT cells)',
        cytokines: 'γδ: IFN-γ · NKT: IL-4, IFN-γ, cytotoxicity',
        role: 'Exact roles in PIDs are less well known, but deficiency in specific subsets can aid diagnosis.',
        pids: 'NKT-cell deficiency in X-linked proliferative syndrome (XLP / SAP)',
        y: 346,
      },
    ];

    const svgEdges = lineages.map((l) => `
      <path d="M68 190 C78 190, 74 ${l.y}, 86 ${l.y}" fill="none" stroke="var(--line-strong)" stroke-width="1.6" class="tp-edge" data-edge="${l.id}"/>`).join('');

    const svgNodes = lineages.map((l) => `
      <g class="tp-node" data-lineage="${l.id}" role="button" tabindex="0" aria-label="${esc(l.full)}" aria-pressed="${l.id === 'tfh' ? 'true' : 'false'}" style="cursor:pointer;">
        <rect x="86" y="${l.y - 24}" width="146" height="48" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.6" class="tp-box"/>
        <text x="98" y="${l.y + 4}" font-size="12" font-weight="600" fill="var(--ink)" class="tp-text">${esc(l.label)}</text>
        <text x="222" y="${l.y + 4}" text-anchor="end" font-size="9.5" fill="var(--muted)" class="tp-sub">TAP</text>
      </g>`).join('');

    body.innerHTML = `
      <p class="w-note">Select a T-cell effector lineage via the buttons or tap directly on the pathway diagram to inspect its cytokines, defense role, and linked PIDs (Fig. 362-2).</p>
      <div class="w-choices tp-choices" role="group" aria-label="T-cell effector lineages">
        ${lineages.map((l, i) => `<button type="button" data-lineage="${l.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(l.label)}</button>`).join('')}
      </div>
      <div class="w-grid" style="margin-top:12px;">
        <div>
          <svg class="w-svg" viewBox="0 0 238 380" role="img" aria-label="Simplified T-cell effector pathway schematic">
            <rect x="4" y="156" width="64" height="68" rx="2" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="2"/>
            <text x="36" y="183" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Thymic</text>
            <text x="36" y="197" text-anchor="middle" font-size="9.5" fill="var(--ink-soft)">Precursor</text>
            <text x="36" y="213" text-anchor="middle" font-size="8.2" fill="var(--muted)">SCID block</text>
            <g class="tp-edges">${svgEdges}</g>
            ${svgNodes}
          </svg>
        </div>
        <div class="w-out tp-out" aria-live="polite">
          <div class="w-big" id="tp-title"></div>
          <p class="tp-meta"><strong>Signature cytokines:</strong> <span id="tp-cyto"></span></p>
          <p class="tp-meta"><strong>Host defense role:</strong> <span id="tp-role"></span></p>
          <p class="tp-meta"><strong>Linked PIDs:</strong> <span id="tp-pids"></span></p>
        </div>
      </div>`;

    const titleEl = body.querySelector('#tp-title');
    const cytoEl = body.querySelector('#tp-cyto');
    const roleEl = body.querySelector('#tp-role');
    const pidsEl = body.querySelector('#tp-pids');

    const select = (id) => {
      const item = lineages.find((l) => l.id === id) || lineages[0];
      body.querySelectorAll('.tp-choices button').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.lineage === item.id ? 'true' : 'false');
      });
      body.querySelectorAll('.tp-edge').forEach((edge) => {
        const active = edge.dataset.edge === item.id;
        edge.setAttribute('stroke', active ? 'var(--accent)' : 'var(--line-strong)');
        edge.setAttribute('stroke-width', active ? '2.6' : '1.4');
      });
      body.querySelectorAll('.tp-node').forEach((g) => {
        const active = g.dataset.lineage === item.id;
        g.setAttribute('aria-pressed', active ? 'true' : 'false');
        const box = g.querySelector('.tp-box');
        const sub = g.querySelector('.tp-sub');
        if (box) {
          box.setAttribute('fill', active ? 'var(--accent-soft)' : 'var(--surface)');
          box.setAttribute('stroke', active ? 'var(--accent)' : 'var(--line-strong)');
          box.setAttribute('stroke-width', active ? '2.2' : '1.4');
        }
        if (sub) {
          sub.textContent = active ? 'ACTIVE' : 'TAP';
          sub.setAttribute('fill', active ? 'var(--accent)' : 'var(--muted)');
        }
      });
      titleEl.textContent = item.full;
      cytoEl.textContent = item.cytokines;
      roleEl.textContent = item.role;
      pidsEl.textContent = item.pids;
    };

    body.querySelectorAll('.tp-choices button').forEach((btn) => {
      btn.addEventListener('click', () => select(btn.dataset.lineage));
    });
    body.querySelectorAll('.tp-node').forEach((g) => {
      g.addEventListener('click', () => select(g.dataset.lineage));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select(g.dataset.lineage);
        }
      });
    });

    select('tfh');
  };

  /* ----------------------------------------------------------------------
     2. SCID Immunophenotype & Mechanism Classifier (#w-scid-classifier)
     ---------------------------------------------------------------------- */
  const initScidClassifier = () => {
    const body = document.querySelector('#w-scid-classifier .w-body');
    if (!body) return;

    const state = { t: 'low', b: 'present', nk: 'low', clues: new Set() };

    const mechanisms = [
      {
        name: 'Cytokine-signaling SCID (γc or JAK3 deficiency)',
        pattern: 'T− B+ NK−',
        share: '30–40% of SCID (most frequent)',
        inherit: 'X-linked (γc) or autosomal recessive (JAK3)',
        detail: 'Common γ chain is shared by IL-2, -4, -7, -9, -15, and -21 receptors. JAK3 binds cytoplasmic γc.',
        tx: 'HSCT curative; gene therapy successful for X-linked γc deficiency.',
        match: (s) => s.t === 'low' && s.b === 'present' && s.nk === 'low' && !s.clues.has('rd'),
        score: (s) => (s.t === 'low' ? 2 : 0) + (s.b === 'present' ? 2 : 0) + (s.nk === 'low' ? 2 : 0) + (s.clues.has('maternal') ? 1 : 0) - (s.clues.has('rd') ? 4 : 0),
      },
      {
        name: 'IL-7Rα deficiency (selective cytokine signaling)',
        pattern: 'T− B+ NK+',
        share: 'Part of cytokine-signaling group',
        inherit: 'Not stated in section text (see Table 362-1)',
        detail: 'IL-7Rα pairs with γc for IL-7 signaling; deficiency spares NK cells and B cells.',
        tx: 'HSCT curative. (Hypomorphic IL-7Rα can also cause Omenn syndrome.)',
        match: (s) => s.t === 'low' && s.b === 'present' && s.nk === 'present',
        score: (s) => (s.t === 'low' ? 2 : 0) + (s.b === 'present' ? 2 : 0) + (s.nk === 'present' ? 2 : 0) - (s.clues.has('thymus') ? 2 : 0),
      },
      {
        name: 'Purine metabolism deficiency: ADA (or rare PNP)',
        pattern: 'T− B− NK−',
        share: '10–20% of SCID (ADA)',
        inherit: 'Not stated in section text (see Table 362-1)',
        detail: 'Accumulated ado and dAdo cause premature lymphocyte progenitor apoptosis. Bone dysplasia (costochondral/metaphyseal) in 50% and neurologic defects. Rare PNP deficiency causes incomplete T-cell loss with severe neurologic impairment.',
        tx: 'HSCT, gene therapy (ADA), or enzyme substitution with pegylated ADA.',
        match: (s) => s.t === 'low' && s.b === 'low' && s.nk === 'low',
        score: (s) => (s.t === 'low' ? 2 : 0) + (s.b === 'low' ? 2 : 0) + (s.nk === 'low' ? 2 : 0) + (s.clues.has('ada') ? 5 : 0),
      },
      {
        name: 'V(D)J recombination defect (RAG1, RAG2, DNA-PK, Artemis; DNA ligase 4, Cernunnos)',
        pattern: 'T− B− NK+',
        share: '20–30% of SCID',
        inherit: 'Autosomal recessive',
        detail: 'Impaired antigen-receptor gene rearrangement. DNA ligase 4 and Cernunnos produce variable severity and developmental defects (DNA repair role).',
        tx: 'HSCT curative; gene therapy successful for Artemis deficiency.',
        match: (s) => s.t === 'low' && s.b === 'low' && s.nk === 'present',
        score: (s) => (s.t === 'low' ? 2 : 0) + (s.b === 'low' ? 2 : 0) + (s.nk === 'present' ? 2 : 0) + (s.clues.has('vdj') ? 4 : 0),
      },
      {
        name: 'Pre-TCR / TCR signaling defect (CD3δ, ε, ζ; CD45)',
        pattern: 'T− B+ NK+',
        share: 'Rare',
        inherit: 'Not stated in section text (see Table 362-1)',
        detail: 'Selective thymic T-cell block due to absent pre-TCR/TCR signaling molecules.',
        tx: 'HSCT curative.',
        match: (s) => s.t === 'low' && s.b === 'present' && s.nk === 'present',
        score: (s) => (s.t === 'low' ? 2 : 0) + (s.b === 'present' ? 2 : 0) + (s.nk === 'present' ? 2 : 0) - (s.clues.has('thymus') ? 2 : 0),
      },
      {
        name: 'Reticular dysgenesis (adenylate kinase 2 / RAC-2 GOF)',
        pattern: 'T− NK− (+ severe neutropenia)',
        share: 'Extremely rare',
        inherit: 'AK2 deficiency / RAC-2 gain of function (mode not stated in section text)',
        detail: 'Unique combination of T and NK deficiencies, myeloid arrest (severe neutropenia), and sensorineural deafness.',
        tx: 'HSCT curative.',
        match: (s) => s.clues.has('rd'),
        score: (s) => (s.clues.has('rd') ? 9 : 0) + (s.t === 'low' ? 1 : 0) + (s.nk === 'low' ? 1 : 0),
      },
      {
        name: 'Complete DiGeorge’s syndrome / thymic aplasia (differential)',
        pattern: 'T− B+ NK+ (extrinsic)',
        share: '~1% of DiGeorge’s cases',
        inherit: 'Hemizygous chr 22 long-arm deletion (FISH)',
        detail: 'Thymus completely absent; oligoclonal T-cell expansion can cause skin lesions. Less frequent: CHARGE (CHD7) or “nude” (hairless + athymic).',
        tx: 'Requires a thymic graft (not HSCT).',
        match: (s) => s.clues.has('thymus'),
        score: (s) => (s.clues.has('thymus') ? 9 : 0) + (s.t === 'low' ? 1 : 0) + (s.b === 'present' ? 1 : 0),
      },
      {
        name: 'Omenn syndrome (hypomorphic RAG1/2, ARTEMIS, IL-7Rα)',
        pattern: 'T+ (oligoclonal) B low',
        share: 'Distinct hypomorphic variant',
        inherit: 'Hypomorphic mutations in SCID genes (RAG1, RAG2, ARTEMIS, IL-7Rα)',
        detail: 'Early-onset erythroderma, alopecia, hepatosplenomegaly, failure to thrive, T-cell lymphocytosis with low TCR heterogeneity, and eosinophilia.',
        tx: 'Simultaneous anti-infective therapy, nutritional support, and immunosuppression; curative HSCT.',
        match: (s) => s.clues.has('omenn'),
        score: (s) => (s.clues.has('omenn') ? 10 : 0) + (s.t === 'present' ? 2 : 0) + (s.b === 'low' ? 2 : 0),
      },
    ];

    const presets = [
      { label: 'Classic T−B+NK−', t: 'low', b: 'present', nk: 'low', clues: [] },
      { label: 'BCGosis + T 1,100 (trap)', t: 'present', b: 'present', nk: 'low', clues: ['maternal'] },
      { label: 'Rib flaring + hypotonia', t: 'low', b: 'low', nk: 'low', clues: ['ada'] },
      { label: 'Deaf + neutropenia', t: 'low', b: 'present', nk: 'low', clues: ['rd'] },
      { label: 'Erythroderma + high Eos', t: 'present', b: 'low', nk: 'present', clues: ['omenn'] },
      { label: 'Chr 22 del (no thymus)', t: 'low', b: 'present', nk: 'present', clues: ['thymus'] },
    ];

    const clueList = [
      { id: 'ada', label: 'Costochondral / metaphyseal bone dysplasia or neurologic defect' },
      { id: 'rd', label: 'Severe neutropenia + sensorineural deafness' },
      { id: 'vdj', label: 'Developmental defects suggesting DNA-repair involvement' },
      { id: 'maternal', label: 'Scaly skin eruption or suspected maternal T-cell engraftment' },
      { id: 'omenn', label: 'Erythroderma, alopecia, hepatosplenomegaly, eosinophilia' },
      { id: 'thymus', label: 'Absent thymus on FISH chr 22 del / CHARGE / hairless' },
    ];

    body.innerHTML = `
      <p class="w-note">Load a vignette preset or select circulating lymphocyte counts and clinical clues to classify the five SCID mechanisms (Fig. 362-3) and key mimics.</p>
      <div class="w-choices sc-presets" role="group" aria-label="Preset SCID scenarios">
        ${presets.map((p, i) => `<button type="button" data-preset="${i}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="w-grid" style="margin-top:14px;">
        <div>
          <div class="sc-group">
            <span class="sc-label">Circulating T cells</span>
            <div class="w-choices" data-key="t" role="group" aria-label="T cells">
              <button type="button" data-val="low" aria-pressed="true">Absent / Low</button>
              <button type="button" data-val="present" aria-pressed="false">Present / High</button>
            </div>
          </div>
          <div class="sc-group">
            <span class="sc-label">Circulating B cells</span>
            <div class="w-choices" data-key="b" role="group" aria-label="B cells">
              <button type="button" data-val="low" aria-pressed="false">Absent / Low</button>
              <button type="button" data-val="present" aria-pressed="true">Present</button>
            </div>
          </div>
          <div class="sc-group">
            <span class="sc-label">Circulating NK cells</span>
            <div class="w-choices" data-key="nk" role="group" aria-label="NK cells">
              <button type="button" data-val="low" aria-pressed="true">Absent / Low</button>
              <button type="button" data-val="present" aria-pressed="false">Present</button>
            </div>
          </div>
          <div class="sc-group" style="margin-top:10px;">
            <span class="sc-label">Extra-immune &amp; diagnostic clues</span>
            ${clueList.map((c) => `<label class="w-check"><input type="checkbox" data-clue="${c.id}"><span>${esc(c.label)}</span></label>`).join('')}
          </div>
        </div>
        <div class="w-out sc-out" aria-live="polite"></div>
      </div>`;

    const out = body.querySelector('.sc-out');

    const render = () => {
      const maternalWarning = state.t === 'present' && !state.clues.has('omenn')
        ? `<div class="w-feedback no" style="margin-bottom:10px;"><strong>Masking alert:</strong> Present T cells do <em>not</em> exclude SCID. Maternal T cells (from maternal-fetal blood transfer, usually &lt;500/μL but sometimes higher) can mask lymphopenia and cause a scaly skin eruption—screen with genetic markers.</div>`
        : state.clues.has('maternal')
          ? `<div class="w-feedback no" style="margin-bottom:10px;"><strong>Maternal engraftment alert:</strong> Perform genetic marker screening to distinguish maternal T cells from autologous T cells.</div>`
          : '';

      const ranked = mechanisms
        .map((m) => ({ m, s: m.score(state) }))
        .filter((x) => x.s >= 4)
        .sort((a, b) => b.s - a.s)
        .slice(0, 3);

      const cardsHtml = ranked.length
        ? ranked.map(({ m }, idx) => `
          <div class="sc-match ${idx === 0 ? 'top' : ''}">
            <div class="sc-match-head">
              <span class="sc-pattern">${esc(m.pattern)}</span>
              <span class="sc-share">${esc(m.share)}</span>
            </div>
            <div class="w-big" style="font-size:1.02rem;margin:4px 0;">${esc(m.name)}</div>
            <p class="w-note"><strong>Inheritance:</strong> ${esc(m.inherit)}</p>
            <p class="w-note">${esc(m.detail)}</p>
            <p class="w-note"><strong>Curative therapy:</strong> ${esc(m.tx)}</p>
          </div>`).join('')
        : `<p class="w-note">No exact classic SCID profile matches this combination alone. Check for maternal T-cell engraftment, Omenn syndrome, or a functional T-cell defect (e.g., ZAP70, HLA class I/II).</p>`;

      out.innerHTML = `${maternalWarning}<div class="sc-results">${cardsHtml}</div><p class="w-note" style="margin-top:10px;">Remember: TREC quantification on the newborn Guthrie card screens for SCID before live vaccines (<em>Rotavirus</em>, BCG) or opportunistic infections occur.</p>`;
    };

    const syncButtons = () => {
      ['t', 'b', 'nk'].forEach((k) => {
        body.querySelectorAll(`.w-choices[data-key="${k}"] button`).forEach((btn) => {
          btn.setAttribute('aria-pressed', btn.dataset.val === state[k] ? 'true' : 'false');
        });
      });
      body.querySelectorAll('input[data-clue]').forEach((cb) => {
        cb.checked = state.clues.has(cb.dataset.clue);
      });
    };

    body.querySelectorAll('.w-choices[data-key]').forEach((grp) => {
      grp.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state[grp.dataset.key] = btn.dataset.val;
          syncButtons();
          render();
        });
      });
    });

    body.querySelectorAll('input[data-clue]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.clues.add(cb.dataset.clue);
        else state.clues.delete(cb.dataset.clue);
        render();
      });
    });

    body.querySelectorAll('.sc-presets button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[Number(btn.dataset.preset)];
        if (!p) return;
        state.t = p.t;
        state.b = p.b;
        state.nk = p.nk;
        state.clues = new Set(p.clues);
        syncButtons();
        render();
      });
    });

    syncButtons();
    render();
  };

  /* ----------------------------------------------------------------------
     3. Syndromic & Functional T-Cell PID Sorter (#w-tcell-differential)
     ---------------------------------------------------------------------- */
  const initTcellDiff = () => {
    const body = document.querySelector('#w-tcell-differential .w-body');
    if (!body) return;

    const entries = [
      { cat: 'functional', name: 'ZAP70 deficiency', gene: 'ZAP70', clue: 'Almost absent CD8+; CD4+ present but cannot activate in vitro via TCR.', action: 'HSCT (worse prognosis than SCID if chronically infected).' },
      { cat: 'functional', name: 'Calcium signaling defects', gene: 'ORAI1 / STIM-1', clue: 'Defective Ca2+ influx in T & B cells; autoimmune cytopenias + nonprogressive muscle disease.', action: 'HSCT indicated.' },
      { cat: 'functional', name: 'HLA class II deficiency', gene: 'RFX5, RFXAP, RFXANK, CIITA', clue: 'Low variable CD4+; herpesvirus, adenovirus, enterovirus, chronic gut/liver Cryptosporidium.', action: 'HSCT (aggressive conditioning often needed).' },
      { cat: 'functional', name: 'HLA class I deficiency', gene: 'TAP-1, TAP-2, tapasin', clue: 'Low CD8+, lost HLA class I expression; COPD + severe vasculitis.', action: 'HSCT is indicated for most functional T-cell defects (worse prognosis if chronically infected).' },
      { cat: 'functional', name: 'EDA-ID (NF-κB pathway)', gene: 'X-linked IKKγ / GOF IκBα (printed IKbα)', clue: 'Combined immunodeficiency with anhidrotic ectodermic dysplasia.', action: 'NF-κB pathway defect; HSCT is indicated for most functional T-cell defects.' },
      { cat: 'dna', name: 'Ataxia-telangiectasia (AT)', gene: 'ATM (AT-like: MRE11)', clue: '1:40,000; IgA/IgG2 defect, progressive T-cell loss, ataxia/telangiectasia (may appear after 3–4 yr), chr 7 & 14 rearrangements, high lymphoma/leukemia/carcinoma risk.', action: 'Often requires Ig replacement; progressive course with high malignancy risk.' },
      { cat: 'dna', name: 'Nijmegen breakage syndrome (NBS)', gene: 'Nibrin (NBS1 / NBN; printed NBSI)', clue: 'Same chr 7 & 14 instability as AT; microcephaly + bird-like face, NO ataxia/telangiectasia, very high malignancy risk.', action: 'Very high risk of malignancies.' },
      { cat: 'dna', name: 'Dyskeratosis congenita (Hoyeraal-Hreidarsson)', gene: 'DKC1 & telomere proteins', clue: 'X-linked (rarely AR); absent B/NK possible, progressive BM failure, microcephaly, IUGR, GI disease.', action: 'Progressive immunodeficiency and bone marrow failure.' },
      { cat: 'dna', name: 'ICF syndrome', gene: 'DNMT3B, ZBTB24, CDCA7, HELLS', clue: 'Coarse face, GI disease, mild ID; severe B defect (normal B count possible); multiradial chr 1, 9, 16.', action: 'Agammaglobulinemia can occur despite normal peripheral B-cell counts.' },
      { cat: 'ige', name: 'AR hyper-IgE (DOCK8)', gene: 'DOCK8', clue: 'High IgE, skin/resp bacteria, severe pox virus & HPV skin/mucosal disease, severe allergy, low T & B counts.', action: 'Indication for HSCT.' },
      { cat: 'ige', name: 'Tyk-2 deficiency', gene: 'TYK2 (AR, very rare)', clue: 'Similar microbial susceptibility to AR hyper-IgE, including mycobacteria.', action: 'Very rare AR JAK-family kinase defect.' },
      { cat: 'ige', name: 'Autosomal dominant hyper-IgE syndrome', gene: 'STAT3 (AR mimic: ZNF341)', clue: 'High IgE, skin/lung abscesses + pneumatoceles, facial dysmorphy, retained primary teeth, hyperextensibility, scoliosis, osteoporosis; TH17 & IL-21R defect.', action: 'Consider Ig substitution as prophylaxis of bacterial infections.' },
      { cat: 'skeletal', name: 'Cartilage hair hypoplasia (CHH)', gene: 'RMRP (AR noncoding RNA)', clue: 'Short-limb dwarfism, metaphyseal dysostosis, sparse hair; variable quasi-SCID to asymptomatic; erythroblastopenia, autoimmunity, tumors.', action: 'Extremely variable PID (quasi-SCID to no significant defect).' },
      { cat: 'skeletal', name: 'Schimke immuno-osseous dysplasia', gene: 'AR (plus MOPD1)', clue: 'Combined immunodeficiency, bone disease, and more importantly severe nephropathy.', action: 'Rare AR immuno-osseous dysplasia with severe nephropathy.' },
      { cat: 'higm', name: 'CD40L / CD40 deficiencies', gene: 'X-linked CD40L / AR CD40', clue: 'Low IgG/IgA/IgE, maintained IgM; P. jirovecii, Cryptosporidium diarrhea/cholangitis, brain T. gondii.', action: 'Thorough workup of all HIGM; discuss HSCT case-by-case.' },
      { cat: 'was', name: 'Wiskott-Aldrich syndrome (WAS)', gene: 'WASP (AR mimic: WIP)', clue: '~1:200,000 X-linked; eczema, recurrent infections, micro-platelets, autoimmunity/vasculitis, EBV/KSHV lymphoma; intracellular WASp IF.', action: 'Abx, IgG, topical eczema care, HSCT/gene therapy. NO splenectomy!' },
      { cat: 'was', name: 'Sp110 deficiency', gene: 'Sp110', clue: 'T-cell PID with liver venoocclusive disease and hypogammaglobulinemia.', action: 'T-cell PID with liver VOD and hypogammaglobulinemia.' },
      { cat: 'was', name: 'CMC & CARD9', gene: 'AIRE autoAb, IL-17A/F/RA/RC, Act1, STAT1 GOF, CARD9', clue: 'Defective TH17 causing chronic mucocutaneous candidiasis (± bronchiectasis, brain aneurysms); CARD9 = invasive fungi.', action: 'CMC stems from defective TH17 function; CARD9 affects innate antifungal defense.' },
    ];

    const filters = [
      { id: 'all', label: 'All (18)' },
      { id: 'functional', label: 'Functional / Signal' },
      { id: 'dna', label: 'DNA Repair' },
      { id: 'ige', label: 'Hyper-IgE' },
      { id: 'skeletal', label: 'Skeletal / Hair' },
      { id: 'higm', label: 'CD40L / High IgM' },
      { id: 'was', label: 'WAS / Sp110 / CMC' },
    ];

    const quizItems = [
      {
        stem: 'Microcephaly, bird-like face, chromosomal rearrangements on 7 and 14, high malignancy risk—NO ataxia and NO telangiectasia.',
        opts: ['Ataxia-telangiectasia (ATM)', 'Nijmegen breakage syndrome (NBS1 / NBN)', 'ICF syndrome (DNMT3B)', 'Cartilage hair hypoplasia (RMRP)'],
        ans: 1,
        why: 'NBS shares the chromosome 7 and 14 instability of AT but displays microcephaly and a bird-like face without ataxia or telangiectasia.',
      },
      {
        stem: 'High IgE, recurrent skin/lung infections with pneumatoceles, retained primary teeth, hyperextensibility, scoliosis, and osteoporosis.',
        opts: ['DOCK8 deficiency', 'STAT3 deficiency (AD hyper-IgE)', 'Omenn syndrome', 'ZAP70 deficiency'],
        ans: 1,
        why: 'Heterozygous STAT3 mutations cause AD hyper-IgE with skeletal/dental features and pneumatoceles (TH17 + IL-21R defect). DOCK8 features severe pox/HPV viral skin disease and low T/B counts.',
      },
      {
        stem: 'Coarse face, digestive disease, mild intellectual disability, severe B-cell deficiency (normal B count possible), and multiradial chromosomes 1, 9, and 16.',
        opts: ['ICF syndrome (DNMT3B)', 'Dyskeratosis congenita (DKC1)', 'HLA class II deficiency', 'Wiskott-Aldrich syndrome'],
        ans: 0,
        why: 'Multiradial configurations on chromosomes 1, 9, and 16 reflect defective DNA methylation in ICF syndrome (most commonly DNMT3B).',
      },
      {
        stem: 'Child with autoimmune blood cytopenias, nonprogressive muscle disease, and profoundly impaired in vitro T- and B-cell Ca2+ influx.',
        opts: ['TAP-1 deficiency', 'ORAI1 / STIM-1 deficiency', 'RFXANK deficiency', 'CD40L deficiency'],
        ans: 1,
        why: 'ORAI1 (calcium channel) or STIM-1 (activator) mutations impair antigen receptor-mediated Ca2+ influx, causing cytopenias and nonprogressive muscle disease.',
      },
      {
        stem: 'Short-limb dwarfism, metaphyseal dysostosis, sparse hair, erythroblastopenia, and variable combined immunodeficiency.',
        opts: ['Schimke dysplasia', 'Complete DiGeorge’s syndrome', 'Cartilage hair hypoplasia (RMRP)', 'Sp110 deficiency'],
        ans: 2,
        why: 'RMRP mutations cause CHH with short-limb dwarfism, metaphyseal dysostosis, sparse hair, erythroblastopenia, and variable T/B PID. Schimke is distinguished by severe nephropathy.',
      },
      {
        stem: 'Chronic mucocutaneous candidiasis in a patient with autoimmune endocrinopathy and circulating autoantibodies to TH17 cytokines.',
        opts: ['AIRE deficiency', 'CARD9 deficiency', 'BTK deficiency', 'RMRP deficiency'],
        ans: 0,
        why: 'Moderate CMC in AIRE deficiency is linked to autoantibodies against TH17 cytokines; STAT1 GOF and IL-17A/F/RA/RC/Act1 mutations also disrupt TH17 function.',
      },
    ];

    let mode = 'filter';
    let filter = 'all';
    let qIdx = 0;
    let qScore = 0;
    let qAnswered = false;

    const render = () => {
      const modeBar = `
        <div class="w-choices td-mode" role="group" aria-label="Widget mode">
          <button type="button" data-mode="filter" aria-pressed="${mode === 'filter'}">Filter &amp; Compare</button>
          <button type="button" data-mode="quiz" aria-pressed="${mode === 'quiz'}">Mystery Clue Quiz (${qIdx + 1}/${quizItems.length})</button>
        </div>`;

      if (mode === 'filter') {
        const list = filter === 'all' ? entries : entries.filter((e) => e.cat === filter);
        body.innerHTML = `
          ${modeBar}
          <div class="w-choices td-filters" role="group" aria-label="Filter syndromes" style="margin-top:10px;">
            ${filters.map((f) => `<button type="button" data-filter="${f.id}" aria-pressed="${filter === f.id}">${esc(f.label)}</button>`).join('')}
          </div>
          <div class="td-list" style="margin-top:12px;">
            ${list.map((e) => `
              <div class="td-row">
                <div class="td-row-top">
                  <strong>${esc(e.name)}</strong>
                  <span class="td-gene">${esc(e.gene)}</span>
                </div>
                <p class="w-note">${esc(e.clue)}</p>
                <p class="w-note td-act"><strong>Management / Note:</strong> ${esc(e.action)}</p>
              </div>`).join('')}
          </div>`;
        body.querySelectorAll('.td-filters button').forEach((btn) => {
          btn.addEventListener('click', () => {
            filter = btn.dataset.filter;
            render();
          });
        });
      } else {
        const item = quizItems[qIdx];
        body.innerHTML = `
          ${modeBar}
          <div class="w-out" style="margin-top:12px;">
            <p class="w-note">Score: <strong>${qScore}</strong> / ${quizItems.length} solved</p>
            <p style="margin:6px 0 12px;"><strong>Mystery case clue:</strong> ${esc(item.stem)}</p>
            <div class="w-choices td-opts" role="group" aria-label="Answer options">
              ${item.opts.map((o, idx) => `<button type="button" data-opt="${idx}" aria-pressed="false">${esc(o)}</button>`).join('')}
            </div>
            <div class="w-feedback" id="td-fb" hidden aria-live="polite"></div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn primary" id="td-next">${qIdx + 1 < quizItems.length ? 'Next clue' : 'Restart quiz'}</button>
            </div>
          </div>`;
        const fb = body.querySelector('#td-fb');
        body.querySelectorAll('.td-opts button').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (qAnswered) return;
            qAnswered = true;
            const pick = Number(btn.dataset.opt);
            const ok = pick === item.ans;
            if (ok) qScore += 1;
            setPressed(body.querySelector('.td-opts'), btn);
            fb.hidden = false;
            fb.className = `w-feedback ${ok ? 'ok' : 'no'}`;
            fb.textContent = `${ok ? 'Correct — ' : 'Not quite — '}${item.why}`;
          });
        });
        body.querySelector('#td-next').addEventListener('click', () => {
          if (qIdx + 1 < quizItems.length) {
            qIdx += 1;
          } else {
            qIdx = 0;
            qScore = 0;
          }
          qAnswered = false;
          render();
        });
      }

      body.querySelectorAll('.td-mode button').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.mode;
          render();
        });
      });
    };

    render();
  };

  /* ----------------------------------------------------------------------
     4. B-Cell Humoral PID Pattern Matcher (#w-bcell-sorter)
     ---------------------------------------------------------------------- */
  const initBcellSorter = () => {
    const body = document.querySelector('#w-bcell-sorter .w-body');
    if (!body) return;

    const state = { b: 'absent', igg: 'vlow', iga: 'vlow', igm: 'vlow', clues: new Set() };

    const presets = [
      { label: '9-mo boy, <1% B cells', b: 'absent', igg: 'vlow', iga: 'vlow', igm: 'vlow', clues: [] },
      { label: '14-yo, big tonsils + ↑IgM', b: 'normal', igg: 'vlow', iga: 'vlow', igm: 'high', clues: ['lymph'] },
      { label: 'HIGM + P. jirovecii', b: 'normal', igg: 'vlow', iga: 'vlow', igm: 'high', clues: ['opp'] },
      { label: 'Adult, bronchiectasis + colitis', b: 'lownorm', igg: 'low', iga: 'low', igm: 'low', clues: [] },
      { label: 'Normal Igs, S. pneumoniae', b: 'normal', igg: 'normal', iga: 'normal', igm: 'normal', clues: ['poly'] },
      { label: 'Asymptomatic 1:600', b: 'normal', igg: 'normal', iga: 'vlow', igm: 'normal', clues: [] },
    ];

    const dxList = [
      {
        name: 'Agammaglobulinemia (85% XLA / BTK; ~10% pre-BCR genes; 5% unknown)',
        summary: '<1% blood B cells; leaky pre-B to B block; enterovirus/astrovirus risk (meningoencephalitis, hepatitis, dermatomyositis-like disease).',
        test: 'Intracellular BTK immunofluorescence in monocytes; bone marrow precursor evaluation.',
        score: (s) => (s.b === 'absent' ? 6 : 0) + (s.igg === 'vlow' ? 2 : 0) + (s.iga === 'vlow' ? 2 : 0) + (s.igm === 'vlow' ? 2 : 0) - (s.clues.has('icf') ? 3 : 0),
      },
      {
        name: 'ICF syndrome (agammaglobulinemia mimic with normal B count)',
        summary: 'Agammaglobulinemia can occur despite normal peripheral B-cell counts; coarse face, digestive disease, mild intellectual disability.',
        test: 'Cytogenetics showing multiradial figures on chromosomes 1, 9, and 16 (DNMT3B, ZBTB24, CDCA7, HELLS).',
        score: (s) => (s.clues.has('icf') ? 10 : 0) + (s.b === 'normal' && s.igg === 'vlow' ? 2 : 0),
      },
      {
        name: 'Thymoma-associated hypogammaglobulinemia / MDS',
        summary: 'Profound hypogammaglobulinemia occurs in adults with thymoma; agammaglobulinemia can also accompany myelodysplastic syndrome (± neutropenia).',
        test: 'Thoracic imaging / marrow evaluation as clinically indicated.',
        score: (s) => (s.clues.has('thymoma') ? 10 : 0),
      },
      {
        name: 'Combined HIGM (CD40L X-linked / CD40 AR)',
        summary: 'Defective CSR plus impaired innate activation: ~half develop P. jirovecii, Cryptosporidium diarrhea/cholangitis, or brain T. gondii.',
        test: 'Screen all HIGM for CD40L/CD40; poorer prognosis → evaluate HSCT case-by-case.',
        score: (s) => (s.igm === 'high' ? 4 : 0) + (s.igg === 'vlow' ? 2 : 0) + (s.iga === 'vlow' ? 2 : 0) + (s.clues.has('opp') ? 6 : 0),
      },
      {
        name: 'Isolated B-cell HIGM (50% AID; rare UNG, PMS2)',
        summary: 'Defective germinal-center CSR with enlarged lymphoid organs; enteroviral and chronic lung/sinus disease less frequent than XLA.',
        test: 'Exclude CD40L/CD40 first; monitor for IgM-mediated autoimmunity and lymphoma.',
        score: (s) => (s.igm === 'high' ? 4 : 0) + (s.igg === 'vlow' ? 2 : 0) + (s.iga === 'vlow' ? 2 : 0) + (s.clues.has('lymph') ? 5 : 0) - (s.clues.has('opp') ? 3 : 0),
      },
      {
        name: 'Common Variable Immunodeficiency (CVID)',
        summary: 'Prevalence 1 in 20,000; low ≥1 Ig isotype + defective vaccine response; normal or low B cells. Prognosis driven by splenomegaly, granulomas, colitis, autoimmunity, and lymphoma.',
        test: 'Diagnosis of exclusion (rule out hypomorphic BTK & subtle T-cell defects). Check switched μ−δ− CD27+ memory B cells. Heterozygous TACI = susceptibility factor (10% vs 1% controls).',
        score: (s) => (s.b === 'lownorm' ? 4 : s.b === 'normal' ? 1 : 0) + (s.igg === 'low' ? 3 : 0) + (s.iga === 'low' ? 2 : 0) + (s.igm === 'low' ? 2 : 0) - (s.clues.has('poly') ? 4 : 0) - (s.igm === 'high' ? 3 : 0),
      },
      {
        name: 'WHIM syndrome (CXCR4 gain of function)',
        summary: 'Hypogammaglobulinemia paired with neutropenia and lymphopenia due to cell retention in bone marrow.',
        test: 'Targeted CXCR4 mutation testing when cytopenias coexist.',
        score: (s) => (s.clues.has('whim') ? 10 : 0),
      },
      {
        name: 'Selective IgA deficiency (± IgG2/G4 deficiency)',
        summary: 'Most common PID (1 in 600); usually asymptomatic, or recurrent respiratory infections, drug allergies, atopy, and autoimmunity. Shares spectrum with CVID.',
        test: 'Monitor serum Ig levels longitudinally if infections recur to catch progression to CVID.',
        score: (s) => (s.iga === 'vlow' && s.igg === 'normal' && s.igm === 'normal' ? 9 : 0) + (s.b === 'normal' ? 1 : 0),
      },
      {
        name: 'Selective antibody deficiency to polysaccharide antigens',
        summary: 'Normal total serum Ig levels, yet recurrent S. pneumoniae and H. influenzae respiratory infections. Possible marginal zone B-cell defect (T-independent).',
        test: 'Measure antibody response after nonconjugated pneumococcal polysaccharide vaccine (compare with tetanus toxoid).',
        score: (s) => (s.clues.has('poly') ? 8 : 0) + (s.igg === 'normal' && s.iga === 'normal' && s.igm === 'normal' ? 3 : 0),
      },
    ];

    const clues = [
      { id: 'opp', label: 'Opportunistic infections (P. jirovecii, Cryptosporidium, T. gondii)' },
      { id: 'lymph', label: 'Enlarged lymphoid organs (tonsils / nodes)' },
      { id: 'poly', label: 'Poor unconjugated pneumococcal polysaccharide response' },
      { id: 'whim', label: 'Associated neutropenia & lymphopenia (bone marrow retention)' },
      { id: 'icf', label: 'Coarse face, GI disease, multiradial chr 1/9/16' },
      { id: 'thymoma', label: 'Adult patient with thymoma' },
    ];

    body.innerHTML = `
      <p class="w-note">Select a preset or adjust blood B-cell counts, serum Ig levels, and clinical clues to match humoral PID patterns from Fig. 362-4.</p>
      <div class="w-choices bc-presets" role="group" aria-label="Humoral PID presets">
        ${presets.map((p, i) => `<button type="button" data-preset="${i}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="w-grid" style="margin-top:12px;">
        <div>
          <div class="sc-group">
            <span class="sc-label">Blood B cells</span>
            <div class="w-choices" data-key="b" role="group" aria-label="Blood B cells">
              <button type="button" data-val="absent">&lt;1%</button>
              <button type="button" data-val="lownorm">Low / Normal</button>
              <button type="button" data-val="normal">Normal</button>
            </div>
          </div>
          <div class="sc-group">
            <span class="sc-label">Serum IgG</span>
            <div class="w-choices" data-key="igg" role="group" aria-label="Serum IgG">
              <button type="button" data-val="vlow">Very low</button>
              <button type="button" data-val="low">Low</button>
              <button type="button" data-val="normal">Normal</button>
            </div>
          </div>
          <div class="sc-group">
            <span class="sc-label">Serum IgA</span>
            <div class="w-choices" data-key="iga" role="group" aria-label="Serum IgA">
              <button type="button" data-val="vlow">Very low</button>
              <button type="button" data-val="low">Low</button>
              <button type="button" data-val="normal">Normal</button>
            </div>
          </div>
          <div class="sc-group">
            <span class="sc-label">Serum IgM</span>
            <div class="w-choices" data-key="igm" role="group" aria-label="Serum IgM">
              <button type="button" data-val="vlow">Very low</button>
              <button type="button" data-val="low">Low / Nl</button>
              <button type="button" data-val="normal">Normal</button>
              <button type="button" data-val="high">Normal / ↑</button>
            </div>
          </div>
          <div class="sc-group" style="margin-top:10px;">
            <span class="sc-label">Clues</span>
            ${clues.map((c) => `<label class="w-check"><input type="checkbox" data-clue="${c.id}"><span>${esc(c.label)}</span></label>`).join('')}
          </div>
        </div>
        <div class="w-out bc-out" aria-live="polite"></div>
      </div>`;

    const out = body.querySelector('.bc-out');

    const sync = () => {
      ['b', 'igg', 'iga', 'igm'].forEach((k) => {
        body.querySelectorAll(`.w-choices[data-key="${k}"] button`).forEach((btn) => {
          btn.setAttribute('aria-pressed', btn.dataset.val === state[k] ? 'true' : 'false');
        });
      });
      body.querySelectorAll('input[data-clue]').forEach((cb) => {
        cb.checked = state.clues.has(cb.dataset.clue);
      });
    };

    const render = () => {
      const top = dxList
        .map((d) => ({ d, s: d.score(state) }))
        .filter((x) => x.s >= 5)
        .sort((a, b) => b.s - a.s)
        .slice(0, 3);

      out.innerHTML = top.length
        ? top.map(({ d }, i) => `
          <div class="sc-match ${i === 0 ? 'top' : ''}">
            <div class="w-big" style="font-size:1.0rem;margin-bottom:4px;">${esc(d.name)}</div>
            <p class="w-note">${esc(d.summary)}</p>
            <p class="w-note"><strong>Key evaluation:</strong> ${esc(d.test)}</p>
          </div>`).join('')
        : `<p class="w-note">Adjust serum Ig isotypes, B-cell count, or clues (e.g., polysaccharide vaccine failure) to isolate a classic B-cell PID pattern. Consider also selective IgG2 (+G4) deficiency in recurrent sinopulmonary infections.</p>`;
    };

    body.querySelectorAll('.w-choices[data-key]').forEach((grp) => {
      grp.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          state[grp.dataset.key] = btn.dataset.val;
          sync();
          render();
        });
      });
    });
    body.querySelectorAll('input[data-clue]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.clues.add(cb.dataset.clue);
        else state.clues.delete(cb.dataset.clue);
        render();
      });
    });
    body.querySelectorAll('.bc-presets button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[Number(btn.dataset.preset)];
        if (!p) return;
        state.b = p.b;
        state.igg = p.igg;
        state.iga = p.iga;
        state.igm = p.igm;
        state.clues = new Set(p.clues);
        sync();
        render();
      });
    });

    sync();
    render();
  };

  /* ----------------------------------------------------------------------
     5. IgG Half-Life Curve & Replacement Safety Planner (#w-ig-replacement)
     ---------------------------------------------------------------------- */
  const initIgReplacement = () => {
    const body = document.querySelector('#w-ig-replacement .w-body');
    if (!body) return;

    let route = 'iv4';

    body.innerHTML = `
      <div class="w-grid">
        <div>
          <span class="sc-label">Administration route &amp; interval</span>
          <div class="w-choices ig-route" role="group" aria-label="Replacement route">
            <button type="button" data-route="iv4" aria-pressed="true">IV · q4 wk (28 d)</button>
            <button type="button" data-route="iv3" aria-pressed="false">IV · q3 wk (21 d)</button>
            <button type="button" data-route="sc" aria-pressed="false">SC · weekly (7 d)</button>
          </div>
          <div class="w-row" style="margin-top:12px;">
            <label for="ig-hl">IgG half-life (book range: 21–28 days)</label>
            <output id="ig-hl-out" for="ig-hl">24 d</output>
            <input id="ig-hl" type="range" min="21" max="28" step="1" value="24">
          </div>
          <svg class="w-svg" id="ig-svg" viewBox="0 0 380 185" role="img" aria-label="Normalized steady-state IgG decay curve over 42 days"></svg>
          <p class="w-note" style="margin-top:6px;">Illustrative normalized steady-state curve (post-dose peak = 100%) derived strictly from the book’s 21–28 day IgG half-life and dosing intervals. Hyaluronidase-containing SC products allow larger volumes and less frequent dosing.</p>
        </div>
        <div class="w-out" aria-live="polite">
          <div class="w-big" id="ig-trough-pct">—</div>
          <div class="meter"><i id="ig-meter" style="width:0%"></i></div>
          <p class="w-note" id="ig-route-note"></p>
          <hr style="border:0;border-top:1px solid var(--line);margin:12px 0;">
          <span class="sc-label">Initiation &amp; Anaphylaxis Safety Checklist</span>
          <label class="w-check"><input type="checkbox" id="ig-inf" checked><span>Recurrent / clinically significant infections present</span></label>
          <label class="w-check"><input type="checkbox" id="ig-iga"><span>Complete IgA deficiency</span></label>
          <label class="w-check"><input type="checkbox" id="ig-res"><span>Residual antibody production capacity</span></label>
          <label class="w-check"><input type="checkbox" id="ig-lung"><span>Chronic lung disease / bronchiectasis</span></label>
          <div class="w-feedback" id="ig-safety" style="margin-top:10px;"></div>
        </div>
      </div>`;

    const hlInput = body.querySelector('#ig-hl');
    const hlOut = body.querySelector('#ig-hl-out');
    const svg = body.querySelector('#ig-svg');
    const troughOut = body.querySelector('#ig-trough-pct');
    const meter = body.querySelector('#ig-meter');
    const routeNote = body.querySelector('#ig-route-note');
    const safety = body.querySelector('#ig-safety');
    const cbInf = body.querySelector('#ig-inf');
    const cbIga = body.querySelector('#ig-iga');
    const cbRes = body.querySelector('#ig-res');
    const cbLung = body.querySelector('#ig-lung');

    const drawCurve = () => {
      const hl = Math.max(21, Math.min(28, Number(hlInput.value) || 24));
      hlOut.textContent = `${hl} d`;
      const interval = route === 'iv4' ? 28 : route === 'iv3' ? 21 : 7;
      const troughRatio = Math.pow(0.5, interval / hl);
      const troughPct = Math.round(troughRatio * 1000) / 10;
      const swingPct = Math.round((100 - troughPct) * 10) / 10;

      troughOut.textContent = `Trough ≈ ${troughPct.toFixed(1)}% of peak (swing ${swingPct.toFixed(1)}%)`;
      meter.style.width = `${Math.max(0, Math.min(100, troughPct))}%`;

      routeNote.textContent = route === 'sc'
        ? 'Weekly SC dosing flattens peak-to-trough swings. IV and SC routes are equally safe and efficacious; route choice follows patient preference.'
        : `IV dosing every ${interval / 7} weeks yields wider peak-to-trough variation than weekly SC, while achieving equivalent protection. Route choice follows patient preference.`;

      const x0 = 42;
      const y0 = 150;
      const w = 324;
      const h = 122;
      const days = 42;

      const xAt = (d) => x0 + Math.max(0, Math.min(1, d / days)) * w;
      const yAt = (pct) => y0 - Math.max(0, Math.min(100, pct)) / 100 * h;

      const buildPath = (step) => {
        const pts = [];
        for (let d = 0; d <= days; d += 0.5) {
          const phase = d % step;
          if (d > 0 && phase === 0) {
            const low = 100 * Math.pow(0.5, step / hl);
            pts.push(`L ${xAt(d).toFixed(1)} ${yAt(low).toFixed(1)}`);
            pts.push(`L ${xAt(d).toFixed(1)} ${yAt(100).toFixed(1)}`);
          } else {
            const val = 100 * Math.pow(0.5, phase / hl);
            pts.push(`${d === 0 ? 'M' : 'L'} ${xAt(d).toFixed(1)} ${yAt(val).toFixed(1)}`);
          }
        }
        return pts.join(' ');
      };

      const activePath = buildPath(interval);
      const refPath = route === 'sc' ? buildPath(28) : buildPath(7);
      const refLabel = route === 'sc' ? 'IV q4 wk reference (dashed)' : 'SC weekly reference (dashed)';

      svg.innerHTML = `
        <line x1="${x0}" y1="${y0 - h}" x2="${x0}" y2="${y0}" stroke="var(--line-strong)" stroke-width="1.2"/>
        <line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="var(--line-strong)" stroke-width="1.2"/>
        <line x1="${x0}" y1="${yAt(50).toFixed(1)}" x2="${x0 + w}" y2="${yAt(50).toFixed(1)}" stroke="var(--line)" stroke-dasharray="3 3"/>
        <text x="36" y="${(yAt(100) + 4).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--muted)">100%</text>
        <text x="36" y="${(yAt(50) + 4).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--muted)">50%</text>
        <text x="36" y="${(yAt(0) + 4).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--muted)">0%</text>
        ${[0, 7, 14, 21, 28, 35, 42].map((d) => `<text x="${xAt(d).toFixed(1)}" y="${y0 + 14}" text-anchor="middle" font-size="9.5" fill="var(--muted)">${d}d</text>`).join('')}
        <path d="${refPath}" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>
        <path d="${activePath}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
        <text x="${x0 + 4}" y="16" font-size="9.5" font-weight="600" fill="var(--accent)">Selected schedule (solid)</text>
        <text x="${x0 + w}" y="16" text-anchor="end" font-size="9.5" fill="var(--muted)">${esc(refLabel)}</text>
        <text x="${x0 + w / 2}" y="180" text-anchor="middle" font-size="10" fill="var(--ink-soft)">Days across repeated steady-state dosing</text>`;
    };

    const drawSafety = () => {
      const notes = [];
      let isBad = false;
      if (!cbInf.checked) {
        isBad = true;
        notes.push('Do not initiate IgG replacement on laboratory values alone—replacement must be guided by infections to avoid unjustified infusions.');
      } else {
        notes.push('Indication met: lifelong infection-guided replacement; counsel patient and family closely to ensure adherence.');
      }
      if (cbIga.checked && cbRes.checked) {
        isBad = true;
        notes.push('ANAPHYLAXIS HAZARD: Complete IgA deficiency + residual antibody capacity risks anti-IgA antibodies and anaphylactic shock. Use IgA-free IgG preparations.');
      } else if (cbIga.checked) {
        notes.push('Note: Trace IgA is present in standard IgG products; assess residual antibody capacity before choosing standard vs IgA-free preparations.');
      }
      if (cbLung.checked) {
        notes.push('Chronic lung disease: add chest physical therapy, good pulmonary toilet, and antibiotics (notably azithromycin).');
      }
      safety.className = `w-feedback ${isBad ? 'no' : 'ok'}`;
      safety.textContent = notes.join(' ');
    };

    body.querySelectorAll('.ig-route button').forEach((btn) => {
      btn.addEventListener('click', () => {
        route = btn.dataset.route;
        setPressed(body.querySelector('.ig-route'), btn);
        drawCurve();
      });
    });
    hlInput.addEventListener('input', drawCurve);
    [cbInf, cbIga, cbRes, cbLung].forEach((cb) => cb.addEventListener('change', drawSafety));

    drawCurve();
    drawSafety();
  };

  initTcellPathway();
  initScidClassifier();
  initTcellDiff();
  initBcellSorter();
  initIgReplacement();
});
