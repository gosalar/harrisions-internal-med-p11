/* Widgets for ch370-s3 (CLINICAL COURSE, Rheumatoid Arthritis) */
Site.ready(() => {
  'use strict';

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const esc = (s) => Site.esc(String(s ?? ''));

  /* =========================================================================
     Widget 1: RA Disability Component & Course Explorer (#w-haq-trajectory)
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-haq-trajectory .w-body');
    if (!body) return;

    const patterns = {
      persistent: {
        label: 'Persistent & progressive',
        share: 'Vast majority of patients',
        desc: 'Exhibits persistent and progressive disease activity that waxes and wanes in intensity over time. Early treat-to-target therapy curbs inflammation before irreversible damage accumulates.',
        inflamFactor: 1.0,
        dmgFactor: 1.0
      },
      spontaneous: {
        label: 'Spontaneous remission',
        share: 'Up to 10% (esp. seronegative)',
        desc: 'Fulfill ACR classification criteria for RA initially, then undergo spontaneous remission within 6 months, leaving minimal or no cumulative structural injury.',
        inflamFactor: 0.25,
        dmgFactor: 0.08
      },
      intermittent: {
        label: 'Intermittent explosive',
        share: 'Minority of patients',
        desc: 'Recurrent explosive attacks of inflammatory arthritis interspersed with periods of disease quiescence; damage accumulates primarily during uncontrolled flares.',
        inflamFactor: 0.72,
        dmgFactor: 0.52
      },
      aggressive: {
        label: 'Aggressive erosive',
        share: 'Unfortunate few',
        desc: 'Inexorable progression of severe erosive joint disease; less common in the modern treatment era with early aggressive DMARD and biologic intervention.',
        inflamFactor: 1.15,
        dmgFactor: 1.32
      }
    };

    let state = { pattern: 'persistent', controlled: false, years: 3 };

    body.innerHTML = `
      <div class="w-choices" role="group" aria-label="Natural history pattern">
        ${Object.entries(patterns).map(([k, p]) =>
          `<button type="button" data-pattern="${k}" aria-pressed="${k === state.pattern}">${esc(p.label)}</button>`
        ).join('')}
      </div>
      <div class="w-grid" style="margin-top:14px;">
        <div>
          <div class="w-row">
            <label for="haq-years">Disease duration (years)</label>
            <output id="haq-years-out" for="haq-years">${state.years} yr</output>
            <input id="haq-years" type="range" min="0" max="20" step="1" value="${state.years}">
          </div>
          <div class="w-choices" role="group" aria-label="Disease control">
            <button type="button" data-ctrl="poor" aria-pressed="true">Poorly controlled</button>
            <button type="button" data-ctrl="early" aria-pressed="false">Early treat-to-target</button>
          </div>
          <div class="w-out" style="margin-top:12px;" aria-live="polite">
            <div class="w-big" id="haq-stage">Early Disease</div>
            <p class="w-note" id="haq-meta" style="margin:0 0 6px;font-weight:600;"></p>
            <p class="w-note" id="haq-desc" style="margin:0;"></p>
          </div>
        </div>
        <div>
          <svg class="w-svg" id="haq-svg" viewBox="0 0 420 218" role="img" aria-label="Conceptual qualitative stacked chart of reversible inflammation-related versus irreversible damage-related RA disability over disease duration">
            <line x1="48" y1="22" x2="48" y2="170" stroke="var(--line-strong)" stroke-width="1.5"/>
            <line x1="48" y1="170" x2="396" y2="170" stroke="var(--line-strong)" stroke-width="1.5"/>
            <text x="16" y="96" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 16 96)">Relative HAQ Disability</text>
            <text x="222" y="191" text-anchor="middle" font-size="11" fill="var(--muted)">Disease Duration (0–20 years, qualitative model)</text>
            <path id="haq-area-dmg" d="" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.8"/>
            <path id="haq-area-inf" d="" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
            <line id="haq-marker" x1="100" y1="22" x2="100" y2="170" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>
            <circle id="haq-dot-tot" cx="100" cy="120" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>
            <rect x="64" y="198" width="12" height="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
            <text x="81" y="207" font-size="10.5" fill="var(--ink-soft)">Activity-related (reversible)</text>
            <rect x="234" y="198" width="12" height="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.2"/>
            <text x="251" y="207" font-size="10.5" fill="var(--ink-soft)">Damage-related (irreversible)</text>
          </svg>
          <p class="w-note" style="margin:6px 0 0;">Qualitative illustration of the two-component HAQ model described in Harrison’s; vertical axis has no numeric patient scale.</p>
        </div>
      </div>
    `;

    const yrInput = body.querySelector('#haq-years');
    const yrOut = body.querySelector('#haq-years-out');
    const stageEl = body.querySelector('#haq-stage');
    const metaEl = body.querySelector('#haq-meta');
    const descEl = body.querySelector('#haq-desc');
    const areaDmg = body.querySelector('#haq-area-dmg');
    const areaInf = body.querySelector('#haq-area-inf');
    const marker = body.querySelector('#haq-marker');
    const dotTot = body.querySelector('#haq-dot-tot');

    const computePoint = (t) => {
      const p = patterns[state.pattern];
      const ctrlScale = state.controlled ? 0.34 : 1.0;
      let dmg = 0;
      let inf = 0;
      if (state.pattern === 'spontaneous') {
        inf = Math.max(0.03, 0.42 * Math.exp(-t / 1.4));
        dmg = 0.04 * (1 - Math.exp(-t / 4));
      } else if (state.pattern === 'intermittent') {
        const wave = 0.55 + 0.45 * Math.abs(Math.sin(t * 0.9));
        inf = clamp(0.42 * wave * p.inflamFactor * ctrlScale, 0.05, 0.65);
        dmg = clamp(0.032 * t * p.dmgFactor * (state.controlled ? 0.36 : 1), 0, 0.72);
      } else {
        const baseInf = 0.48 * p.inflamFactor * (state.controlled ? 0.32 + 0.68 * Math.exp(-t / 2.2) : 0.92 + 0.08 * Math.sin(t * 0.8));
        inf = clamp(baseInf, 0.06, 0.62);
        dmg = clamp(Math.pow(t / 20, 1.08) * 0.78 * p.dmgFactor * (state.controlled ? 0.30 : 1.0), 0, 0.78);
      }
      const tot = clamp(dmg + inf, 0, 0.98);
      return { dmg, inf, tot };
    };

    const draw = () => {
      const tNow = clamp(Number(yrInput.value) || 0, 0, 20);
      state.years = tNow;
      yrOut.textContent = `${tNow} yr`;

      const x0 = 48, x1 = 396, y0 = 170, h = 142;
      const toX = (t) => x0 + (t / 20) * (x1 - x0);
      const toY = (v) => y0 - clamp(v, 0, 1) * h;

      const pts = [];
      for (let t = 0; t <= 20; t += 1) pts.push({ t, ...computePoint(t) });

      let dDmg = `M ${toX(0).toFixed(1)} ${y0}`;
      pts.forEach((pt) => { dDmg += ` L ${toX(pt.t).toFixed(1)} ${toY(pt.dmg).toFixed(1)}`; });
      dDmg += ` L ${toX(20).toFixed(1)} ${y0} Z`;
      areaDmg.setAttribute('d', dDmg);

      let dInf = `M ${toX(0).toFixed(1)} ${toY(pts[0].tot).toFixed(1)}`;
      pts.forEach((pt) => { dInf += ` L ${toX(pt.t).toFixed(1)} ${toY(pt.tot).toFixed(1)}`; });
      for (let i = pts.length - 1; i >= 0; i -= 1) {
        dInf += ` L ${toX(pts[i].t).toFixed(1)} ${toY(pts[i].dmg).toFixed(1)}`;
      }
      dInf += ' Z';
      areaInf.setAttribute('d', dInf);

      const nowPt = computePoint(tNow);
      const mx = toX(tNow).toFixed(1);
      marker.setAttribute('x1', mx);
      marker.setAttribute('x2', mx);
      dotTot.setAttribute('cx', mx);
      dotTot.setAttribute('cy', toY(nowPt.tot).toFixed(1));

      const p = patterns[state.pattern];
      const dmgDom = nowPt.dmg > nowPt.inf * 1.1;
      stageEl.textContent = state.pattern === 'spontaneous' && tNow >= 1
        ? 'Spontaneous Remission Window'
        : dmgDom
          ? 'Damage-Dominant Disability'
          : 'Inflammation-Dominant Disability';
      metaEl.textContent = `${p.share} · ${state.controlled ? 'Early treat-to-target reduces both components' : 'Poor control allows damage to overtake inflammation'}`;
      descEl.textContent = `${p.desc} ${dmgDom
        ? 'At this stage, fixed structural damage (carpal crowding, erosion, subluxation — Fig. 370-5) dominates; DMARD escalation alone cannot restore lost cartilage.'
        : 'Joint inflammation (synovitis/effusion — Fig. 370-6) is the primary reversible driver here, making early DMARD therapy decisive.'}`;
    };

    body.querySelectorAll('[data-pattern]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pattern = btn.dataset.pattern;
        body.querySelectorAll('[data-pattern]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn)));
        draw();
      });
    });

    body.querySelectorAll('[data-ctrl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.controlled = btn.dataset.ctrl === 'early';
        body.querySelectorAll('[data-ctrl]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn)));
        draw();
      });
    });

    yrInput.addEventListener('input', draw);
    draw();
  })();

  /* =========================================================================
     Widget 2: DMARD Mechanism, Screening & Safety Explorer (#w-dmard-explorer)
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-dmard-explorer .w-body');
    if (!body) return;

    const drugs = [
      {
        name: 'Hydroxychloroquine',
        cls: 'Conventional DMARD*',
        tags: ['preg-safe', 'eye'],
        dose: '200–400 mg/d orally (≤5 mg/kg)',
        serious: 'Irreversible retinal damage; Cardiotoxicity; Blood dyscrasia',
        common: 'Nausea, Diarrhea, Headache, Rash',
        init: 'Eye examination if >40 years old or prior ocular disease',
        mon: 'Optical coherence tomography and visual field testing every 12 months',
        note: 'Not a true DMARD (no proven radiographic delay). Safest DMARD option in pregnancy alongside sulfasalazine. Correction (AAO 2025): baseline exam advised for all patients regardless of age; annual OCT/wide-pattern FAF may be deferred for the first 5 years if no significant risk factors.'
      },
      {
        name: 'Sulfasalazine',
        cls: 'Conventional DMARD',
        tags: ['cbc', 'preg-safe'],
        dose: 'Initial: 500 mg orally twice daily; Maintenance: 1000–1500 mg twice daily',
        serious: 'Granulocytopenia; Hemolytic anemia (with G6PD deficiency)',
        common: 'Nausea, Diarrhea, Headache',
        init: 'CBC, LFTs, G6PD level',
        mon: 'CBC every 2–4 weeks for first 3 months, then every 3 months',
        note: 'Reduces joint inflammation and radiographic progression; part of oral triple therapy. Safest in pregnancy with HCQ.'
      },
      {
        name: 'Methotrexate',
        cls: 'Conventional DMARD (Anchor)',
        tags: ['hep', 'cbc', 'preg-no', 'organ'],
        dose: '10–25 mg/week orally or SQ; Folic acid 1 mg/d to reduce toxicities',
        serious: 'Hepatotoxicity; Myelosuppression; Infection; Interstitial pneumonitis; Pregnancy category X',
        common: 'Nausea, Diarrhea, Stomatitis/mouth ulcers, Alopecia, Fatigue',
        init: 'CBC, LFTs, Viral hepatitis panel (HBsAg, anti-HCV), Chest x-ray',
        mon: 'CBC, creatinine, LFTs every 2–3 months',
        note: 'First-choice DMARD (approved 1988; stimulates adenosine release). Contraindicated in pregnancy (FDA retired letter category X in 2015 under PLLR); adjust downward for declining renal function in older adults; pulmonary toxicity complicates RA-ILD.'
      },
      {
        name: 'Leflunomide',
        cls: 'Conventional DMARD',
        tags: ['hep', 'cbc', 'preg-no', 'organ'],
        dose: '10–20 mg/d',
        serious: 'Hepatotoxicity; Myelosuppression; Infection; Pregnancy category X',
        common: 'Alopecia, Diarrhea',
        init: 'CBC, LFTs, Viral hepatitis panel (HBsAg, anti-HCV)',
        mon: 'CBC, creatinine, LFTs every 2–3 months',
        note: 'Pyrimidine synthesis inhibitor; clinical efficacy similar to MTX. Contraindicated in pregnancy (FDA retired letter category X in 2015 under PLLR); associated with pulmonary toxicity in RA-ILD.'
      },
      {
        name: 'Infliximab',
        cls: 'Anti-TNF-α (Chimeric mAb)',
        tags: ['tb', 'hep', 'organ'],
        dose: '3 mg/kg IV at weeks 0, 2, 6, then every 8 weeks. May increase dose up to 10 mg/kg every 4 weeks',
        serious: '↑ Bacterial/fungal infections; Reactivation of latent TB; ↑ Lymphoma risk (controversial); Drug-induced lupus; Neurologic deficits',
        common: 'Infusion reaction, ↑ LFTs',
        init: 'Tuberculosis screening (Mantoux TST or IGRA)',
        mon: 'LFTs periodically',
        note: 'Contraindicated in chronic hepatitis B and class III/IV CHF. Treat LTBI ≥1 month before starting. 2020 ACR conditionally recommends continuing prior to/during pregnancy and stopping in 3rd trimester.'
      },
      {
        name: 'Etanercept',
        cls: 'Anti-TNF-α (TNFR2–IgG1 Fc Fusion)',
        tags: ['tb', 'hep', 'organ'],
        dose: '50 mg SQ weekly, or 25 mg SQ biweekly',
        serious: 'Same class risks as infliximab',
        common: 'Injection site reaction',
        init: 'Tuberculosis screening',
        mon: 'Monitor for injection site reactions',
        note: 'Soluble TNFR2-Fc fusion protein. Contraindicated in chronic hepatitis B and class III/IV CHF; discontinue in 3rd trimester of pregnancy (2020 ACR conditional). Note: Table 370-2 prints "25 mg SQ biweekly"; FDA adult RA label is 50 mg weekly (historical trial option 25 mg twice weekly).'
      },
      {
        name: 'Adalimumab',
        cls: 'Anti-TNF-α (Human IgG1 mAb)',
        tags: ['tb', 'hep', 'organ'],
        dose: '40 mg SQ every other week',
        serious: 'Same class risks as infliximab',
        common: 'Injection site reaction',
        init: 'Tuberculosis screening',
        mon: 'Monitor for injection site reactions',
        note: 'Fully human IgG1 mAb (book prints "humanized"; see correction). Contraindicated in chronic hepatitis B and class III/IV CHF; 2020 ACR conditionally recommends continuing prior to/during pregnancy and stopping in 3rd trimester.'
      },
      {
        name: 'Golimumab',
        cls: 'Anti-TNF-α (Human IgG1 mAb)',
        tags: ['tb', 'hep', 'organ'],
        dose: '50 mg SQ monthly',
        serious: 'Same class risks as infliximab',
        common: 'Injection site reaction',
        init: 'Tuberculosis screening',
        mon: 'Monitor for injection site reactions',
        note: 'Fully human IgG1 mAb (book prints "humanized"; see correction). Contraindicated in chronic hepatitis B and class III/IV CHF; 2020 ACR conditionally recommends continuing prior to/during pregnancy and stopping in 3rd trimester.'
      },
      {
        name: 'Certolizumab pegol',
        cls: 'Anti-TNF-α (Pegylated Fab′)',
        tags: ['tb', 'hep', 'organ'],
        dose: '400 mg SQ weeks 0, 2, 4, then 200 mg every other week',
        serious: 'Same class risks as infliximab',
        common: 'Injection site reaction',
        init: 'Tuberculosis screening',
        mon: 'Monitor for injection site reactions',
        note: 'Pegylated Fab′ fragment of a humanized mAb. Book states anti-TNF agents stop in the 3rd trimester; the 2020 ACR guideline strongly recommends continuing certolizumab throughout pregnancy (minimal placental transfer).'
      },
      {
        name: 'Abatacept',
        cls: 'Biologic (CTLA-4–Ig Fusion)',
        tags: ['tb', 'preg-stop'],
        dose: 'IV (<60 kg: 500 mg; 60–100 kg: 750 mg; >100 kg: 1000 mg) at weeks 0, 2, 4, then q4w OR 125 mg SQ weekly',
        serious: '↑ Risk bacterial, viral infections',
        common: 'Headache, Nausea',
        init: 'Tuberculosis screening',
        mon: 'Monitor for infusion reactions',
        note: 'Blocks CD28–CD80/86 T-cell co-stimulation; can inhibit vaccine response. Discontinue at conception.'
      },
      {
        name: 'Anakinra',
        cls: 'Biologic (IL-1Ra)',
        tags: ['tb', 'cbc'],
        dose: '100 mg SQ daily',
        serious: '↑ Risk bacterial, viral infections; Reactivation of latent TB; Neutropenia',
        common: 'Injection site reaction, Headache',
        init: 'Tuberculosis screening; CBC with differential',
        mon: 'CBC every month for 3 months, then every 4 months for 1 year; injection site reactions',
        note: 'Limited RA use because other biologic DMARDs have greater efficacy in practice.'
      },
      {
        name: 'Rituximab',
        cls: 'Biologic (Chimeric Anti-CD20)',
        tags: ['hep', 'cbc', 'preg-stop', 'organ'],
        dose: '1000 mg IV × 2, days 0 and 14; repeat q24w or more. Premedicate methylprednisolone 100 mg',
        serious: '↑ Risk bacterial/viral infections; Infusion reaction; Cytopenia; Hepatitis B reactivation',
        common: 'Rash, Fever',
        init: 'CBC; Viral hepatitis panel (HBsAg, anti-HCV)',
        mon: 'CBC at regular intervals',
        note: 'Approved for TNF-failure RA + MTX; better in seropositive RA. Rare PML (~1:25,000); strongly inhibits vaccine response (e.g., SARS-CoV-2). Used in RA-ILD. Discontinue at conception.'
      },
      {
        name: 'Interleukin-6 inhibitors (Tocilizumab / Sarilumab)',
        cls: 'Biologic (Anti-IL-6R mAbs)',
        tags: ['tb', 'cbc', 'preg-stop', 'organ'],
        dose: 'Tocilizumab: 4–8 mg/kg IV monthly OR 162 mg SQ q2w (<100 kg) / q1w (≥100 kg). Sarilumab: 200 mg SQ q2w',
        serious: 'Risk of infection; Infusion reaction; LFT elevation; Dyslipidemia; Cytopenias',
        common: 'Table 370-2 leaves this cell blank',
        init: 'Tuberculosis screening',
        mon: 'CBC and LFTs at regular intervals',
        note: 'Increased LDL cholesterol and reversible neutropenia/thrombocytopenia. GI perforation risk: avoid if possible in diverticulitis or recent gastric/duodenal ulcer. Discontinue at conception.'
      },
      {
        name: 'JAK inhibitors (Tofacitinib / Upadacitinib / Baricitinib)',
        cls: 'Targeted Synthetic DMARD (Oral)',
        tags: ['tb', 'cbc', 'preg-stop', 'organ'],
        dose: 'Tofacitinib: 5 mg PO BID or 11 mg PO daily; Upadacitinib: 15 mg PO daily; Baricitinib: 2 mg PO daily',
        serious: 'Risk of infection; LFT elevation; Dyslipidemia; Neutropenia; Thrombosis',
        common: 'URTIs, Diarrhea, Headache, Nasopharyngitis',
        init: 'Tuberculosis screening',
        mon: 'CBC, LFTs, and lipids at regular intervals',
        note: 'Increased bacterial infections, herpes zoster, HTN, ↑ Cr. Tofacitinib vs. TNFi: ↑ thrombosis, MACE, malignancies (highest in elderly). Discontinue at conception.'
      }
    ];

    const filters = [
      { id: 'all', label: 'All agents (14)' },
      { id: 'tb', label: 'TB screen' },
      { id: 'hep', label: 'HBV / HCV risk' },
      { id: 'cbc', label: 'CBC / lipids monitor' },
      { id: 'preg-no', label: 'Pregnancy contraindicated' },
      { id: 'preg-stop', label: 'Stop at conception' },
      { id: 'preg-safe', label: 'Pregnancy safest' },
      { id: 'organ', label: 'Major organ caution' }
    ];

    let activeFilter = 'all';
    let selectedName = drugs[2].name;

    body.innerHTML = `
      <div class="w-choices" role="group" aria-label="Filter DMARDs by safety requirement">
        ${filters.map((f) =>
          `<button type="button" data-filter="${f.id}" aria-pressed="${f.id === activeFilter}">${esc(f.label)}</button>`
        ).join('')}
      </div>
      <div class="w-row" style="margin-top:12px;">
        <label for="dmard-sel">Inspect agent details</label>
        <output id="dmard-count" for="dmard-sel">14 shown</output>
        <select id="dmard-sel" class="w-select" style="grid-column:1 / -1; width:100%;"></select>
      </div>
      <div class="w-out" id="dmard-card" aria-live="polite"></div>
    `;

    const sel = body.querySelector('#dmard-sel');
    const countEl = body.querySelector('#dmard-count');
    const card = body.querySelector('#dmard-card');

    const getVisible = () =>
      activeFilter === 'all' ? drugs : drugs.filter((d) => d.tags.includes(activeFilter));

    const renderCard = (d) => {
      if (!d) { card.innerHTML = '<p class="w-note">No agents match this filter.</p>'; return; }
      card.innerHTML = `
        <div class="w-big" style="font-size:1.25rem;">${esc(d.name)}</div>
        <p class="w-note" style="margin:0 0 10px;font-weight:600;color:var(--ink-soft);">${esc(d.cls)}</p>
        <dl class="dmard-dl">
          <dt>Dosage</dt><dd>${esc(d.dose)}</dd>
          <dt>Serious toxicities</dt><dd>${esc(d.serious)}</dd>
          <dt>Other common effects</dt><dd>${esc(d.common)}</dd>
          <dt>Initial evaluation</dt><dd>${esc(d.init)}</dd>
          <dt>Monitoring</dt><dd>${esc(d.mon)}</dd>
          <dt>Clinical caveat</dt><dd>${esc(d.note)}</dd>
        </dl>
      `;
    };

    const syncList = () => {
      const list = getVisible();
      countEl.textContent = `${list.length} shown`;
      sel.innerHTML = list.map((d) =>
        `<option value="${esc(d.name)}">${esc(d.name)}</option>`
      ).join('');
      const match = list.find((d) => d.name === selectedName) || list[0];
      if (match) {
        selectedName = match.name;
        sel.value = match.name;
      }
      renderCard(match);
    };

    body.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        body.querySelectorAll('[data-filter]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn)));
        syncList();
      });
    });

    sel.addEventListener('change', () => {
      selectedName = sel.value;
      renderCard(drugs.find((d) => d.name === selectedName));
    });

    syncList();
  })();

  /* =========================================================================
     Widget 3: ACR/EULAR Remission & SDAI Calculator (#w-remission-sdai)
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-remission-sdai .w-body');
    if (!body) return;

    const presets = {
      remission: { label: 'Strict remission', tjc: 0, sjc: 0, pga: 0.5, mdga: 0.5, crp: 0.3 },
      border:    { label: 'Borderline (SDAI 3.3)', tjc: 1, sjc: 0, pga: 1, mdga: 1, crp: 0.3 },
      damage:    { label: 'Damage-only pain', tjc: 0, sjc: 0, pga: 3, mdga: 0, crp: 0.3 },
      flare:     { label: 'Active flare', tjc: 6, sjc: 4, pga: 6, mdga: 5, crp: 2.8 }
    };

    body.innerHTML = `
      <div class="w-choices" role="group" aria-label="Load clinical preset">
        ${Object.entries(presets).map(([k, p]) =>
          `<button type="button" data-preset="${k}" aria-pressed="${k === 'remission'}">${esc(p.label)}</button>`
        ).join('')}
      </div>
      <div class="w-grid" style="margin-top:14px;">
        <div>
          <div class="w-row">
            <label for="sd-tjc">Tender joint count (0–28)</label>
            <output id="sd-tjc-out" for="sd-tjc">0</output>
            <input id="sd-tjc" type="range" min="0" max="28" step="1" value="0">
          </div>
          <div class="w-row">
            <label for="sd-sjc">Swollen joint count (0–28)</label>
            <output id="sd-sjc-out" for="sd-sjc">0</output>
            <input id="sd-sjc" type="range" min="0" max="28" step="1" value="0">
          </div>
          <div class="w-row">
            <label for="sd-pga">Patient global assessment (0–10)</label>
            <output id="sd-pga-out" for="sd-pga">0.5</output>
            <input id="sd-pga" type="range" min="0" max="10" step="0.5" value="0.5">
          </div>
          <div class="w-row">
            <label for="sd-mdga">Physician global assessment (0–10)</label>
            <output id="sd-mdga-out" for="sd-mdga">0.5</output>
            <input id="sd-mdga" type="range" min="0" max="10" step="0.5" value="0.5">
          </div>
          <div class="w-row">
            <label for="sd-crp">CRP (mg/dL)</label>
            <output id="sd-crp-out" for="sd-crp">0.3 mg/dL</output>
            <input id="sd-crp" type="range" min="0" max="10" step="0.1" value="0.3">
          </div>
        </div>
        <div class="w-out" aria-live="polite">
          <div class="w-note" style="margin:0 0 2px;font-weight:600;">SDAI Score (TJC + SJC + PGA + MDGA + CRP)</div>
          <div class="w-big" id="sd-score">1.3</div>
          <div class="meter"><i id="sd-bar" style="width:4%"></i></div>
          <div id="sd-checks" class="sd-checks"></div>
          <div class="w-feedback" id="sd-verdict"></div>
        </div>
      </div>
    `;

    const els = {
      tjc: body.querySelector('#sd-tjc'),
      sjc: body.querySelector('#sd-sjc'),
      pga: body.querySelector('#sd-pga'),
      mdga: body.querySelector('#sd-mdga'),
      crp: body.querySelector('#sd-crp')
    };
    const outs = {
      tjc: body.querySelector('#sd-tjc-out'),
      sjc: body.querySelector('#sd-sjc-out'),
      pga: body.querySelector('#sd-pga-out'),
      mdga: body.querySelector('#sd-mdga-out'),
      crp: body.querySelector('#sd-crp-out')
    };
    const scoreEl = body.querySelector('#sd-score');
    const barEl = body.querySelector('#sd-bar');
    const checksEl = body.querySelector('#sd-checks');
    const verdictEl = body.querySelector('#sd-verdict');

    const draw = () => {
      const tjc = clamp(Number(els.tjc.value) || 0, 0, 28);
      const sjc = clamp(Number(els.sjc.value) || 0, 0, 28);
      const pga = clamp(Number(els.pga.value) || 0, 0, 10);
      const mdga = clamp(Number(els.mdga.value) || 0, 0, 10);
      const crp = clamp(Number(els.crp.value) || 0, 0, 10);

      outs.tjc.textContent = String(tjc);
      outs.sjc.textContent = String(sjc);
      outs.pga.textContent = pga.toFixed(1).replace(/\.0$/, '');
      outs.mdga.textContent = mdga.toFixed(1).replace(/\.0$/, '');
      outs.crp.textContent = `${crp.toFixed(1)} mg/dL`;

      const sdai = Math.round((tjc + sjc + pga + mdga + crp) * 10) / 10;
      scoreEl.textContent = sdai.toFixed(1);
      const pct = clamp(Math.round((sdai / 30) * 100), 0, 100);
      barEl.style.width = `${pct}%`;

      const cTjc = tjc <= 1;
      const cSjc = sjc <= 1;
      const cCrp = crp <= 1.0;
      const cPga = pga <= 1.0;
      const boolMet = cTjc && cSjc && cCrp && cPga;
      const sdaiTableMet = sdai <= 3.3;

      const row = (ok, label) =>
        `<div class="sd-item ${ok ? 'ok' : 'no'}"><span>${ok ? 'PASS' : 'FAIL'}</span> ${esc(label)}</div>`;

      checksEl.innerHTML = [
        row(cTjc, `Tender joint count ≤1 (now ${tjc})`),
        row(cSjc, `Swollen joint count ≤1 (now ${sjc})`),
        row(cCrp, `CRP ≤1 mg/dL (now ${crp.toFixed(1)})`),
        row(cPga, `Patient global ≤1 (now ${pga.toFixed(1).replace(/\.0$/, '')})`),
        row(sdaiTableMet, `Table 370-3 SDAI ≤3.3 (now ${sdai.toFixed(1)})`)
      ].join('');

      let msg = '';
      if (boolMet && sdaiTableMet) {
        msg = `<strong>In remission (both definitions met).</strong> Satisfies all four Boolean criteria and SDAI ≤3.3.`;
      } else if (boolMet) {
        msg = `<strong>In remission (Boolean criteria met).</strong> SDAI (${sdai.toFixed(1)}) exceeds 3.3, but Table 370-3 requires Boolean <em>OR</em> SDAI ≤3.3.`;
      } else if (sdaiTableMet) {
        msg = `<strong>In remission (Table 370-3 SDAI ≤3.3 met).</strong> Boolean criteria failed, but SDAI is ${sdai.toFixed(1)}.`;
      } else {
        msg = `<strong>Not in remission.</strong> Neither Boolean criteria (all four ≤1) nor SDAI ≤3.3 is satisfied.`;
      }

      if (Math.abs(sdai - 3.3) < 0.001) {
        msg += ` <em>Note correction:</em> Table 370-3 and Felson et al. 2011 define remission as ≤3.3 (body prose prints &lt;3.3).`;
      }

      verdictEl.className = `w-feedback ${boolMet || sdaiTableMet ? 'ok' : 'no'}`;
      verdictEl.innerHTML = msg;
    };

    Object.values(els).forEach((el) => el.addEventListener('input', () => {
      body.querySelectorAll('[data-preset]').forEach((b) =>
        b.setAttribute('aria-pressed', 'false'));
      draw();
    }));

    body.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        if (!p) return;
        els.tjc.value = String(p.tjc);
        els.sjc.value = String(p.sjc);
        els.pga.value = String(p.pga);
        els.mdga.value = String(p.mdga);
        els.crp.value = String(p.crp);
        body.querySelectorAll('[data-preset]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn)));
        draw();
      });
    });

    draw();
  })();

  /* =========================================================================
     Widget 4: Treat-to-Target Clinical Walkthrough (#w-t2t-cases)
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-t2t-cases .w-body');
    if (!body) return;

    const cases = [
      {
        tag: 'Case 1 · MTX Step-Up',
        stem: 'A 46-year-old woman with early (<6 months) moderate-to-severe RA has persistent moderate disease activity after 4 months of optimized methotrexate monotherapy plus folic acid. What aligns best with the 2021 ACR treat-to-target approach?',
        options: [
          { id: 'a', text: 'Continue methotrexate alone for 2 more years before changing therapy', ok: false, fb: 'Waiting 2 years allows irreversible joint damage; step up rapidly (e.g., after 3–6 months) when moderate/high disease activity persists.' },
          { id: 'b', text: 'Escalate to combination DMARD therapy (e.g., oral triple therapy) or add/switch to an anti-TNF or non-TNF biologic', ok: true, fb: 'Correct. For persistent moderate/high disease activity despite DMARD monotherapy, the 2021 ACR guidelines recommend escalating to combination conventional DMARDs or adding/switching to an anti-TNF or non-TNF biologic (+/− MTX).' },
          { id: 'c', text: 'Switch to chronic daily NSAID monotherapy', ok: false, fb: 'NSAIDs are adjunctive symptom agents only and do not prevent structural progression; chronic use increases gastritis/PUD and kidney injury.' }
        ]
      },
      {
        tag: 'Case 2 · Anti-TNF Loss',
        stem: 'A patient initially responded well to an anti-TNF agent plus methotrexate, but now has worsening polyarthritis after 18 months. What is the best next strategy?',
        options: [
          { id: 'a', text: 'Switch to an alternative biologic with a different mechanism (e.g., abatacept) or another anti-TNF agent', ok: true, fb: 'Correct. Initial anti-TNF responders who later worsen may benefit from another anti-TNF agent or an alternative biologic with a different mechanism—and some studies suggest switching to a different mechanism such as abatacept is more effective than another anti-TNF drug.' },
          { id: 'b', text: 'Discontinue all DMARDs and rely on chronic prednisone 20 mg/d', ok: false, fb: 'Best practices minimize chronic prednisone owing to osteoporosis, infection, and mortality risks; an effective DMARD regimen should be sought.' },
          { id: 'c', text: 'Prescribe anakinra as first-choice rescue ahead of all other biologics', ok: false, fb: 'Anakinra has seen limited RA use because other biologic DMARDs have shown greater efficacy in practice.' }
        ]
      },
      {
        tag: 'Case 3 · Remission Taper',
        stem: 'A 52-year-old man with established RA achieved remission after aggressive combination therapy and asks to stop all DMARDs completely next week. How do you counsel him?',
        options: [
          { id: 'a', text: 'Stop all DMARDs abruptly; remission permanently resets RA immunity', ok: false, fb: 'Complete withdrawal of DMARD therapy during established disease almost invariably leads to relapse.' },
          { id: 'b', text: 'Consider cautious treatment reduction, but avoid complete DMARD withdrawal', ok: true, fb: 'Correct. With early aggressive therapy, many patients in remission can undergo dose reduction without increased flare risk—but complete withdrawal in established disease almost always relapses.' },
          { id: 'c', text: 'Replace all DMARDs permanently with hydroxychloroquine monotherapy for radiographic protection', ok: false, fb: 'Hydroxychloroquine has not been shown to delay radiographic progression of RA and is not considered a true DMARD.' }
        ]
      },
      {
        tag: 'Case 4 · Preconception',
        stem: 'A 29-year-old woman taking methotrexate and certolizumab pegol plans to conceive soon. Her arthritis is currently active. Which plan is best supported?',
        options: [
          { id: 'a', text: 'Continue methotrexate and add leflunomide if flares occur', ok: false, fb: 'Both methotrexate and leflunomide are strictly contraindicated during pregnancy due to teratogenicity in animals and humans.' },
          { id: 'b', text: 'Stop methotrexate; HCQ/sulfasalazine are safest, low-dose prednisone treats flares, and certolizumab may continue throughout pregnancy (unlike Fc-containing anti-TNFs stopped in the 3rd trimester)', ok: true, fb: 'Correct. Active disease worsens pregnancy outcomes, so maintain safe control: stop MTX (teratogenic), use HCQ or sulfasalazine if needed, and treat flares with low-dose prednisone. While the book broadly states anti-TNF agents stop in the third trimester, the 2020 ACR guideline strongly recommends continuing certolizumab pegol throughout pregnancy due to minimal placental transfer.' },
          { id: 'c', text: 'Stop all therapy now and switch to upadacitinib upon positive pregnancy test', ok: false, fb: 'Experience with JAK inhibitors (plus abatacept, anti-IL-6R, rituximab) is insufficient; they are discontinued at conception.' }
        ]
      },
      {
        tag: 'Case 5 · Older Adult',
        stem: 'A 74-year-old woman presents with new-onset seropositive RA and mild age-related renal decline typical of her eighth decade. Which approach is most appropriate?',
        options: [
          { id: 'a', text: 'Avoid DMARDs entirely because biologics and conventional DMARDs fail after age 60', ok: false, fb: 'Up to one-third of RA presents after age 60. Conventional DMARDs and biologics are equally effective and safe in older and younger patients (with the possible exception of JAK inhibitors).' },
          { id: 'b', text: 'Treat actively while adjusting methotrexate downward for renal clearance and minimizing NSAIDs', ok: true, fb: 'Correct. Methotrexate is mostly cleared by the kidneys, so check renal function and adjust the dose downward in the seventh and eighth decades; declining renal function also increases NSAID toxicity.' },
          { id: 'c', text: 'Choose tofacitinib first-line because elderly patients have the lowest cardiovascular/thrombotic risk', ok: false, fb: 'Recent studies found the highest risks of thrombosis, MACE, and malignancies with tofacitinib (vs. TNF inhibitors) in elderly patients.' }
        ]
      }
    ];

    const STORE_KEY = 'ch370-s3.t2t-cases';
    let saved = {};
    try {
      const raw = Site.store.get(STORE_KEY);
      if (raw && typeof raw === 'object') saved = raw;
    } catch (e) { saved = {}; }

    let idx = 0;

    const save = () => {
      try { Site.store.set(STORE_KEY, saved); } catch (e) { /* ignore storage quota errors */ }
    };

    const render = () => {
      const c = cases[idx];
      const chosenId = saved[idx] || null;
      const doneCount = cases.filter((_, i) => saved[i]).length;
      const rightCount = cases.filter((cs, i) => {
        const picked = cs.options.find((o) => o.id === saved[i]);
        return picked && picked.ok;
      }).length;
      const chosenOpt = c.options.find((o) => o.id === chosenId);

      body.innerHTML = `
        <div class="w-choices" role="group" aria-label="Select scenario">
          ${cases.map((cs, i) => {
            const mark = saved[i]
              ? (cs.options.find((o) => o.id === saved[i])?.ok ? ' [OK]' : ' [X]')
              : '';
            return `<button type="button" data-case="${i}" aria-pressed="${i === idx}">${i + 1}${esc(mark)}</button>`;
          }).join('')}
        </div>
        <div class="w-out" style="margin-top:12px;">
          <p class="w-note" style="margin:0 0 6px;font-weight:600;color:var(--accent);">${esc(c.tag)} · ${doneCount}/5 attempted (${rightCount} correct)</p>
          <p style="margin:0 0 12px;font-weight:600;">${esc(c.stem)}</p>
          <div class="t2t-opts" role="group" aria-label="Management choices">
            ${c.options.map((o) =>
              `<button type="button" class="btn t2t-opt" data-opt="${o.id}" aria-pressed="${chosenId === o.id}">${esc(o.id.toUpperCase())}. ${esc(o.text)}</button>`
            ).join('')}
          </div>
          ${chosenOpt ? `<div class="w-feedback ${chosenOpt.ok ? 'ok' : 'no'}" aria-live="polite"><strong>${chosenOpt.ok ? 'Best choice.' : 'Reconsider.'}</strong> ${esc(chosenOpt.fb)}</div>` : ''}
        </div>
        <div class="t2t-nav">
          <button type="button" class="btn" id="t2t-prev" ${idx === 0 ? 'disabled' : ''}>← Previous</button>
          <button type="button" class="btn" id="t2t-reset">Reset progress</button>
          <button type="button" class="btn primary" id="t2t-next" ${idx === cases.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
      `;

      body.querySelectorAll('[data-case]').forEach((btn) => {
        btn.addEventListener('click', () => { idx = Number(btn.dataset.case) || 0; render(); });
      });
      body.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => { saved[idx] = btn.dataset.opt; save(); render(); });
      });
      const prevBtn = body.querySelector('#t2t-prev');
      const nextBtn = body.querySelector('#t2t-next');
      const resetBtn = body.querySelector('#t2t-reset');
      if (prevBtn) prevBtn.addEventListener('click', () => { idx = Math.max(0, idx - 1); render(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { idx = Math.min(cases.length - 1, idx + 1); render(); });
      if (resetBtn) resetBtn.addEventListener('click', () => { saved = {}; idx = 0; save(); render(); });
    };

    render();
  })();
});
