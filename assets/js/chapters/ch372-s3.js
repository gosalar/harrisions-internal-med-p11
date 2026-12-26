/* Widgets for ch372-s3: Management of Systemic Sclerosis */
Site.ready(() => {
  const { h, esc } = Site;

  const setPressed = (container, selector, activeEl) => {
    container.querySelectorAll(selector).forEach((btn) => {
      btn.setAttribute('aria-pressed', btn === activeEl ? 'true' : 'false');
    });
  };

  /* -----------------------------------------------------------------------
     Widget 1: SSc Drug Evidence & Role Classifier (#w-therapy-sorter)
     ----------------------------------------------------------------------- */
  (() => {
    const root = document.querySelector('#w-therapy-sorter .w-body');
    if (!root) return;

    const TIER_LABEL = {
      rct: 'Trial / Established',
      conditional: 'Modest / Open-Label / Conditional',
      unsupported: 'Not Well Supported / Early',
      caution: 'Caution / Ineffective for Role'
    };

    const DRUGS = [
      { name: 'Mycophenolate mofetil', domain: 'immuno', tier: 'rct', role: 'SSc-ILD & skin', note: 'IMPDH inhibitor impairing B- and T-cell proliferation; improved skin induration and ILD in RCTs, well tolerated, generally preferred over cyclophosphamide.' },
      { name: 'Cyclophosphamide', domain: 'immuno', tier: 'rct', role: 'SSc-ILD & skin', note: 'Oral or monthly IV (6–12 mo) reduces ILD progression; balance against marrow suppression, infections, hemorrhagic cystitis/bladder cancer, premature ovarian failure, and late malignancies.' },
      { name: 'Tocilizumab', domain: 'immuno', tier: 'rct', role: 'Early SSc-ILD', note: 'IL-6 receptor mAb; showed some skin and lung benefit in randomized SSc trials, well tolerated, role in relatively early SSc-ILD.' },
      { name: 'Autologous HSCT', domain: 'immuno', tier: 'rct', role: 'Severe selected SSc', note: 'High-dose immune ablation + stem cell reconstitution; durable remission and improved long-term survival in multiple RCTs, but carries morbidity, mortality, and high cost.' },
      { name: 'Glucocorticoids', domain: 'immuno', tier: 'caution', role: 'Early stiffness/aching only', note: 'Do not alter skin or organ progression; increase risk of scleroderma renal crisis. Use only if necessary, lowest dose (e.g., <5 mg/d prednisone for skin inflammation), brief duration.' },
      { name: 'Methotrexate', domain: 'immuno', tier: 'conditional', role: 'Skin / early arthralgia', note: 'Only modest effect on SSc skin involvement in small studies; also used for early musculoskeletal stiffness and arthralgia.' },
      { name: 'Rituximab', domain: 'immuno', tier: 'conditional', role: 'B-cell depletion', note: 'Anti-CD20 mAb sparing plasma cells and stem cells; supported by open-label studies and small clinical trials.' },
      { name: 'Abatacept, IVIG, ECP', domain: 'immuno', tier: 'conditional', role: 'Occasionally used', note: 'Abatacept inhibits T-cell co-stimulation; occasionally used along with IV immunoglobulin and extracorporeal photopheresis.' },
      { name: 'Cyclosporine, AZA, HCQ*, thalidomide, rapamycin', domain: 'immuno', tier: 'unsupported', role: 'Systemic SSc therapy', note: 'Currently not well supported by the literature for SSc therapy (*HCQ may still help early arthralgia).' },
      { name: 'CD19 CAR-T immunotherapies', domain: 'immuno', tier: 'unsupported', role: 'Investigational', note: 'Early stages of development; show promise for inducing sustained disease remission.' },
      { name: 'Nintedanib', domain: 'anti', tier: 'rct', role: 'SSc-ILD (mono or + MMF)', note: 'Tyrosine kinase inhibitor that significantly slows lung-function decline in SSc-ILD; no significant benefit on skin involvement.' },
      { name: 'D-Penicillamine', domain: 'anti', tier: 'caution', role: 'Historical antifibrotic', note: 'Older retrospective studies suggested benefit, but an RCT (750 mg/d vs 125 mg every other day) found no difference in skin involvement in early active SSc.' },
      { name: 'Amlodipine / diltiazem (ER CCBs)', domain: 'vasc', tier: 'rct', role: 'Raynaud’s phenomenon', note: 'Ameliorate Raynaud’s episodes; often limited by palpitations, dependent edema, and worsening GERD. (Correction: diltiazem is a nondihydropyridine CCB, not a dihydropyridine.)' },
      { name: 'ACE inhibitors (for Raynaud’s)', domain: 'vasc', tier: 'caution', role: 'Not for Raynaud’s (YES for SRC)', note: 'Do NOT reduce frequency or severity of Raynaud’s episodes — though short-acting ACE inhibitors are emergency therapy for scleroderma renal crisis.' },
      { name: 'ARBs (e.g., losartan)', domain: 'vasc', tier: 'rct', role: 'Raynaud’s phenomenon', note: 'Effective and well tolerated for reducing Raynaud’s episodes.' },
      { name: 'Prazosin, sildenafil, topical NTG, IV prostaglandins', domain: 'vasc', tier: 'conditional', role: 'Refractory Raynaud’s', note: 'Added when Raynaud’s is unresponsive to first-line therapy. Low-dose aspirin/dipyridamole may serve as adjuncts.' },
      { name: 'Bosentan (digital ulcers)', domain: 'vasc', tier: 'rct', role: 'Prevent new tip ulcers', note: 'Endothelin-1 receptor antagonist that reduces the risk of new ischemic digital tip ulcerations (also initial oral option for PAH).' },
      { name: 'Digital sympathectomy / Botox', domain: 'vasc', tier: 'conditional', role: 'Severe ongoing ischemia', note: 'May be considered for severe ongoing digital ischemia. Empirical statins/antioxidants may retard vascular obliteration.' },
      { name: 'Selective β blockers (metoprolol)', domain: 'vasc', tier: 'caution', role: 'Cardiac caution', note: 'Can precipitate vasospasm in SSc; avoid when alternative cardiac agents are appropriate.' },
      { name: 'Carvedilol / non-DHP CCBs', domain: 'vasc', tier: 'conditional', role: 'Cardiac complications', note: 'Non-DHP CCBs control atrial arrhythmia rates; nonselective α/β blockers like carvedilol can improve myocardial perfusion and LV systolic function.' }
    ];

    const DRILL = [
      { prompt: 'D-Penicillamine (750 mg/d) to prevent skin progression in early active SSc', answer: 'caution', why: 'An RCT comparing 750 mg/d vs 125 mg every other day found no difference in skin involvement, despite older retrospective studies.' },
      { prompt: 'Nintedanib added to mycophenolate in progressive SSc-ILD', answer: 'rct', why: 'Clinical trials show nintedanib alone or with MMF significantly slows lung-function decline (though not skin).' },
      { prompt: 'ACE inhibitor chosen specifically to cut the frequency of Raynaud’s attacks', answer: 'caution', why: 'ACE inhibitors do not reduce Raynaud’s frequency or severity; ARBs such as losartan are effective and well tolerated (reserve ACEi for SRC).' },
      { prompt: 'Bosentan in a patient with recurrent ischemic digital tip ulcerations', answer: 'rct', why: 'Bosentan reduces the risk of new ischemic digital tip ulcerations.' },
      { prompt: 'Thalidomide or cyclosporine for primary SSc modification', answer: 'unsupported', why: 'Cyclosporine, azathioprine, HCQ, thalidomide, and rapamycin are not well supported by the literature for SSc therapy.' },
      { prompt: 'Metoprolol started for rate control in an SSc patient with digital ischemia', answer: 'caution', why: 'Selective β blockers like metoprolol can precipitate vasospasm; non-DHP CCBs (atrial arrhythmias) or carvedilol (LV dysfunction) are preferred.' },
      { prompt: 'Intradigital botulinum type A (Botox) for severe refractory digital ischemia', answer: 'conditional', why: 'Digital sympathectomy and intradigital Botox injections may be considered in severe ongoing ischemia.' },
      { prompt: 'Tocilizumab in relatively early SSc-associated ILD', answer: 'rct', why: 'Randomized SSc trials showed some skin and lung benefit with good tolerability in relatively early SSc-ILD.' }
    ];

    let domain = 'all';
    let tier = 'all';
    let drillIdx = 0;

    const domainBar = h('div', { class: 'ws-filters', role: 'group', 'aria-label': 'Filter by domain' });
    const tierBar = h('div', { class: 'ws-filters', role: 'group', 'aria-label': 'Filter by evidence tier' });
    const countEl = h('p', { class: 'ws-count', 'aria-live': 'polite' });
    const listEl = h('div', { class: 'ws-list' });

    const DOMAINS = [
      ['all', 'All domains'],
      ['immuno', 'Immunomodulators'],
      ['anti', 'Antifibrotic'],
      ['vasc', 'Vascular & Cardiac']
    ];
    const TIERS = [
      ['all', 'All tiers'],
      ['rct', 'Trial / Established'],
      ['conditional', 'Conditional / Open-Label'],
      ['unsupported', 'Not Supported / Early'],
      ['caution', 'Caution / Ineffective']
    ];

    DOMAINS.forEach(([key, label]) => {
      const btn = h('button', { type: 'button', class: 'w-chip', 'aria-pressed': key === 'all' ? 'true' : 'false' }, label);
      btn.addEventListener('click', () => {
        domain = key;
        setPressed(domainBar, 'button', btn);
        renderList();
      });
      domainBar.append(btn);
    });

    TIERS.forEach(([key, label]) => {
      const btn = h('button', { type: 'button', class: 'w-chip', 'aria-pressed': key === 'all' ? 'true' : 'false' }, label);
      btn.addEventListener('click', () => {
        tier = key;
        setPressed(tierBar, 'button', btn);
        renderList();
      });
      tierBar.append(btn);
    });

    function renderList() {
      const items = DRUGS.filter((d) => (domain === 'all' || d.domain === domain) && (tier === 'all' || d.tier === tier));
      countEl.textContent = `Showing ${items.length} of ${DRUGS.length} agents from this section`;
      listEl.replaceChildren(
        ...items.map((d) =>
          h('div', { class: 'ws-item', 'data-tier': d.tier },
            h('div', { class: 'ws-item-head' },
              h('span', { class: 'ws-name' }, d.name),
              h('span', { class: `ws-badge ${d.tier}` }, TIER_LABEL[d.tier])
            ),
            h('div', { class: 'ws-meta' }, d.role),
            h('p', { class: 'ws-desc' }, d.note)
          )
        )
      );
      if (!items.length) {
        listEl.append(h('p', { class: 'w-note' }, 'No agents match both filters — pick “All tiers” or another domain.'));
      }
    }

    // Quick classify drill
    const drillBox = h('div', { class: 'ws-quiz' });
    const drillQ = h('p', { class: 'ws-quiz-q' });
    const drillBtns = h('div', { class: 'ws-quiz-btns', role: 'group', 'aria-label': 'Classify this scenario' });
    const drillFb = h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
    const nextBtn = h('button', { type: 'button', class: 'btn' }, 'Next agent →');

    const DRILL_CHOICES = [
      ['rct', 'Trial / Established'],
      ['conditional', 'Conditional / Open-Label'],
      ['unsupported', 'Not Supported'],
      ['caution', 'Caution / Ineffective']
    ];

    function showDrill() {
      const item = DRILL[drillIdx];
      drillQ.textContent = `Quick classify (${drillIdx + 1}/${DRILL.length}): ${item.prompt}`;
      drillFb.hidden = true;
      drillFb.className = 'w-feedback';
      drillFb.textContent = '';
      drillBtns.replaceChildren(
        ...DRILL_CHOICES.map(([val, label]) => {
          const b = h('button', { type: 'button', class: 'btn' }, label);
          b.addEventListener('click', () => {
            const ok = val === item.answer;
            drillFb.hidden = false;
            drillFb.className = `w-feedback ${ok ? 'ok' : 'no'}`;
            drillFb.innerHTML = `<strong>${ok ? 'Correct.' : `Not quite — classified as “${esc(TIER_LABEL[item.answer])}”.`}</strong> ${esc(item.why)}`;
          });
          return b;
        })
      );
    }

    nextBtn.addEventListener('click', () => {
      drillIdx = (drillIdx + 1) % DRILL.length;
      showDrill();
    });

    drillBox.append(
      h('span', { class: 'ws-meta' }, 'QUICK CLASSIFY DRILL'),
      drillQ,
      drillBtns,
      drillFb,
      h('div', {}, nextBtn)
    );

    root.append(domainBar, tierBar, countEl, listEl, drillBox);
    renderList();
    showDrill();
  })();

  /* -----------------------------------------------------------------------
     Widget 2: Interactive SSc-ILD Pathway Simulator (#w-ild-pathway)
     ----------------------------------------------------------------------- */
  (() => {
    const root = document.querySelector('#w-ild-pathway .w-body');
    if (!root) return;

    const HIGH_RISK_ITEMS = [
      'FVC decline in preceding 12 months',
      'Male sex',
      'Older age at initial presentation',
      'Anti-topoisomerase I positivity',
      'Progressive skin involvement',
      'Myocardial disease'
    ];

    let extent = 'limited';
    let fvc = 78;
    let status = 'baseline';
    const checked = new Set();

    const controls = h('div', {});
    const extentBar = h('div', { class: 'wi-seg', role: 'group', 'aria-label': 'Baseline HRCT extent' });
    const EXTENTS = [
      ['none', 'No ILD on HRCT'],
      ['limited', 'Limited ILD'],
      ['extensive', 'Extensive ILD']
    ];
    EXTENTS.forEach(([key, label]) => {
      const b = h('button', { type: 'button', class: 'w-chip', 'aria-pressed': key === extent ? 'true' : 'false' }, label);
      b.addEventListener('click', () => {
        extent = key;
        setPressed(extentBar, 'button', b);
        update();
      });
      extentBar.append(b);
    });

    const fvcOut = h('output', { for: 'wi-fvc' }, `${fvc}%`);
    const fvcInput = h('input', { id: 'wi-fvc', type: 'range', min: '35', max: '110', step: '1', value: String(fvc) });
    fvcInput.addEventListener('input', () => {
      fvc = Math.max(35, Math.min(110, Number(fvcInput.value) || 70));
      fvcOut.textContent = `${fvc}%`;
      update();
    });

    const riskWrap = h('div', { class: 'wi-checks' });
    HIGH_RISK_ITEMS.forEach((label) => {
      const cb = h('input', { type: 'checkbox' });
      cb.addEventListener('change', () => {
        if (cb.checked) checked.add(label);
        else checked.delete(label);
        update();
      });
      riskWrap.append(h('label', { class: 'w-check' }, cb, h('span', {}, label)));
    });

    const statusBar = h('div', { class: 'wi-seg', role: 'group', 'aria-label': 'Course on therapy' });
    const STATUSES = [
      ['baseline', 'Initial evaluation'],
      ['prog_immuno', 'Progressing on immunotherapy'],
      ['prog_med', 'Continued progression on medical Rx']
    ];
    STATUSES.forEach(([key, label]) => {
      const b = h('button', { type: 'button', class: 'w-chip', 'aria-pressed': key === status ? 'true' : 'false' }, label);
      b.addEventListener('click', () => {
        status = key;
        setPressed(statusBar, 'button', b);
        update();
      });
      statusBar.append(b);
    });

    controls.append(
      h('span', { class: 'wi-group-lab' }, '1. Baseline HRCT extent'),
      extentBar,
      h('div', { class: 'w-row' },
        h('label', { for: 'wi-fvc' }, '2. Baseline FVC (% predicted)'),
        fvcOut,
        fvcInput
      ),
      h('span', { class: 'wi-group-lab' }, '3. High-risk progression factors (text)'),
      riskWrap,
      h('span', { class: 'wi-group-lab' }, '4. Follow-up status'),
      statusBar
    );

    const svgHolder = h('div', {});
    const outBox = h('div', { class: 'w-out wi-rec', 'aria-live': 'polite' });

    const renderSvg = (branch, showTherapy, showRescue) => {
      const activeBox = (on, tone) =>
        on
          ? `fill="var(--${tone}-soft)" stroke="var(--${tone})" stroke-width="2.5"`
          : 'fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"';
      const activeLine = (on, tone) =>
        on ? `stroke="var(--${tone})" stroke-width="2.5"` : 'stroke="var(--line-strong)" stroke-width="1.3"';

      const bNone = branch === 'none';
      const bLim = branch === 'limited';
      const bExt = branch === 'extensive';
      const bMon = !showTherapy;
      const bRisk = bLim;

      return `
<svg class="w-svg wi-svg" viewBox="0 0 360 308" role="img" aria-label="Dynamic SSc-ILD decision algorithm reflecting Figure 372-15">
  <rect x="110" y="8" width="140" height="28" rx="2" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="180" y="26" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">New SSc · PFT + HRCT</text>

  <line x1="180" y1="36" x2="180" y2="54" stroke="var(--accent)" stroke-width="1.8"/>
  <line x1="56" y1="54" x2="302" y2="54" stroke="var(--line-strong)" stroke-width="1.3"/>
  <line x1="56" y1="54" x2="56" y2="68" ${activeLine(bNone, 'good')}/>
  <line x1="180" y1="54" x2="180" y2="68" ${activeLine(bLim, 'info')}/>
  <line x1="302" y1="54" x2="302" y2="68" ${activeLine(bExt, 'warn')}/>

  <rect x="8" y="68" width="96" height="44" rx="2" ${activeBox(bNone, 'good')}/>
  <text x="56" y="94" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">No ILD</text>

  <rect x="118" y="68" width="124" height="44" rx="2" ${activeBox(bLim, 'info')}/>
  <text x="180" y="86" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Limited ILD</text>
  <text x="180" y="100" text-anchor="middle" font-size="9.5" fill="var(--muted)">Mild–mod. (&gt;70%)</text>

  <rect x="254" y="68" width="98" height="44" rx="2" ${activeBox(bExt, 'warn')}/>
  <text x="303" y="86" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Extensive ILD</text>
  <text x="303" y="100" text-anchor="middle" font-size="9.5" fill="var(--muted)">Severe (FVC &lt;70%)</text>

  <line x1="180" y1="112" x2="180" y2="128" ${activeLine(bRisk, 'info')}/>
  <polygon points="180,128 232,158 180,188 128,158" ${activeBox(bRisk, 'accent')}/>
  <text x="180" y="155" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink)">High risk for</text>
  <text x="180" y="167" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink)">progression?</text>

  <line x1="56" y1="112" x2="56" y2="196" ${activeLine(bNone, 'good')}/>
  <polyline points="128,158 92,158 92,196" fill="none" ${activeLine(bLim && bMon, 'good')}/>
  <text x="108" y="152" text-anchor="middle" font-size="9" font-weight="600" fill="var(--muted)">No</text>

  <polyline points="232,158 272,158 272,196" fill="none" ${activeLine(bLim && showTherapy, 'warn')}/>
  <text x="252" y="152" text-anchor="middle" font-size="9" font-weight="600" fill="var(--muted)">Yes</text>
  <line x1="303" y1="112" x2="303" y2="196" ${activeLine(bExt, 'warn')}/>

  <rect x="8" y="196" width="128" height="48" rx="2" ${activeBox(bMon, 'good')}/>
  <text x="72" y="216" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Monitoring</text>
  <text x="72" y="230" text-anchor="middle" font-size="9.3" fill="var(--muted)">PFT q6 mo × 3–5 yr</text>

  <rect x="210" y="196" width="142" height="48" rx="2" ${activeBox(showTherapy, 'warn')}/>
  <text x="281" y="214" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Initiate Therapy</text>
  <text x="281" y="227" text-anchor="middle" font-size="9" fill="var(--muted)">MMF / CYC / Nintedanib</text>
  <text x="281" y="238" text-anchor="middle" font-size="8.6" fill="var(--muted)">(mono or combo)</text>

  <line x1="281" y1="244" x2="281" y2="258" ${activeLine(showRescue, 'bad')}/>
  <text x="287" y="254" font-size="8" font-weight="600" fill="var(--muted)">If progressing</text>
  <rect x="192" y="258" width="160" height="42" rx="2" ${activeBox(showRescue, 'bad')}/>
  <text x="272" y="275" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Rescue Therapy</text>
  <text x="272" y="289" text-anchor="middle" font-size="9.2" fill="var(--muted)">HSCT · Lung Tx · Palliative</text>
</svg>`;
    };

    function update() {
      const severeFvc = fvc < 70;
      const veryLowFvc = fvc < 55;
      const hasRisk = checked.size > 0;

      let branch = extent;
      if (severeFvc) branch = 'extensive';

      const showTherapy = branch === 'extensive' || (branch === 'limited' && hasRisk) || status !== 'baseline';
      const showRescue = showTherapy && status === 'prog_med';

      svgHolder.innerHTML = renderSvg(branch, showTherapy, showRescue);

      let badgeCls = 'monitor';
      let badgeTxt = 'MONITORING BRANCH';
      let headline = 'Serial PFT Monitoring';
      const bullets = [];

      if (showRescue) {
        badgeCls = 'rescue';
        badgeTxt = 'RESCUE THERAPY BRANCH';
        headline = 'HSCT, Lung Transplantation, or Palliative Care';
        bullets.push('Consider autologous HSCT (selected severe SSc; durable remission/survival benefit vs morbidity/mortality and cost) or lung transplantation as a life-prolonging option.');
        bullets.push('Assess GERD aggressively: significant GERD contributing to allograft rejection is a concern in SSc lung transplant candidates (SSc-ILD recurrence in allografts has not been reported).');
        bullets.push('Palliative care is included alongside HSCT and lung Tx in Figure 372-15.');
      } else if (showTherapy) {
        badgeCls = 'treat';
        badgeTxt = 'INITIATE / ESCALATE THERAPY';
        if (status === 'prog_immuno') {
          headline = 'Add Nintedanib to Immunotherapy';
          bullets.push('In patients showing ILD progression despite immunotherapy, the antifibrotic tyrosine kinase inhibitor nintedanib might be added (optimal duration under investigation).');
          bullets.push('Nintedanib significantly slows lung-function decline without significant skin benefit.');
        } else {
          headline = 'Monotherapy or Combination: MMF, Cyclophosphamide, or Nintedanib';
          bullets.push('Mycophenolate mofetil (MMF) is generally preferred over cyclophosphamide (monthly IV or oral for 6–12 mo) because of fewer side effects.');
          bullets.push('Tocilizumab (IL-6 receptor mAb) also has a role in relatively early SSc-associated ILD.');
        }
        bullets.push('Monitor high-risk patients with PFTs every 3–6 months (serial HRCT imaging is not recommended).');
      } else {
        headline = 'Monitor with PFTs — No Serial HRCT';
        bullets.push('Figure 372-15 specifies PFT monitoring every 6 months for 3–5 years when there is no ILD or limited low-risk ILD (FVC >70% predicted).');
        bullets.push('Serial HRCT imaging is not recommended.');
      }

      if (extent === 'none' && !severeFvc && status !== 'baseline') {
        bullets.unshift('Note: baseline “No ILD” patients are monitored unless ILD develops; showing the escalation branch selected above.');
      }
      if (fvc === 70) {
        bullets.unshift('Boundary note: Figure 372-15 prints “>70% predicted” (limited) and “<70% predicted” (extensive), placing exactly 70% on the cutoff — evaluate clinically and with HRCT extent.');
      }
      if (branch === 'none' && severeFvc) {
        bullets.unshift('Note: FVC <70% predicted triggers the severe restrictive changes branch in Figure 372-15 even without extensive HRCT wording — evaluate promptly.');
      }
      if (branch === 'limited' && !severeFvc && !hasRisk && status === 'baseline') {
        bullets.push('No high-risk progression factors ticked yet — tick any factor above (e.g., anti-topoisomerase I or prior 12-mo FVC decline) to see the branch flip to therapy.');
      }
      if (veryLowFvc) {
        bullets.push('Prognosis flag: lung vital capacity <55% predicted was linked to <40% 9-year survival in the composite severe-organ study cited in Prognosis.');
      }

      outBox.innerHTML =
        `<span class="wi-pill ${badgeCls}">${esc(badgeTxt)}</span>` +
        `<div class="w-big">${esc(headline)}</div>` +
        `<p class="w-note">Inputs: ${esc(extent === 'none' ? 'No ILD' : extent === 'limited' ? 'Limited ILD' : 'Extensive ILD')} · FVC ${fvc}% pred. · ${checked.size} high-risk factor${checked.size === 1 ? '' : 's'}</p>` +
        `<ul class="wi-list">${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;
    }

    const layout = h('div', { class: 'wi-layout' },
      controls,
      h('div', {}, svgHolder, outBox)
    );
    root.append(layout);
    update();
  })();

  /* -----------------------------------------------------------------------
     Widget 3: Choose the Next Step · 5 Bedside SSc Cases (#w-organ-cases)
     ----------------------------------------------------------------------- */
  (() => {
    const root = document.querySelector('#w-organ-cases .w-body');
    if (!root) return;

    const CASES = [
      {
        tab: '1 · Renal Crisis',
        kicker: 'Case 1 · Emergency Department',
        stem: 'A 45-year-old man with early dcSSc (18 months), palpable tendon friction rubs, and anti-RNA polymerase III antibodies presents with abrupt severe hypertension and oliguric acute kidney injury. Other causes of acute renal disease are excluded.',
        options: [
          'Start high-dose IV glucocorticoids immediately and monitor BP daily',
          'Hospitalize immediately and titrate short-acting ACE inhibitors toward rapid BP normalization',
          'Withhold ACE inhibitors until creatinine normalizes, and list for urgent kidney transplant',
          'Prescribe NSAIDs for concurrent arthralgia and repeat labs in 1 week'
        ],
        answer: 1,
        explain: 'Scleroderma renal crisis is a medical emergency requiring immediate hospitalization and prompt titration of short-acting ACE inhibitors to normalize BP rapidly. Glucocorticoids raise SRC risk and nephrotoxins must be avoided. Up to two-thirds need dialysis, 30–50% can later discontinue it, and kidney transplant waits until after 2 years.'
      },
      {
        tab: '2 · GI / GERD',
        kicker: 'Case 2 · Gastroenterology Clinic',
        stem: 'A 58-year-old woman with SSc has esophageal dysmotility and recurrent melena from gastric antral vascular ectasia (watermelon stomach). She denies heartburn, yet endoscopy shows erosive esophagitis. A surgeon offers Nissen fundoplication.',
        options: [
          'Proceed with Nissen fundoplication because she has erosive esophagitis',
          'Skip acid suppression because she has no GERD symptoms; use oral iron alone',
          'Give high-dose PPI + reflux precautions, treat GAVE with endoscopic laser/argon plasma photocoagulation, and avoid Nissen fundoplication',
          'Start rotating metronidazole, erythromycin, and rifaximin for GAVE bleeding'
        ],
        answer: 2,
        explain: 'GERD is often silent in SSc and warrants lifestyle measures plus often relatively high-dose PPIs. Nissen fundoplication can produce secondary achalasia and should generally be avoided. Episodic GAVE bleeding is treated with endoscopic laser or argon plasma photocoagulation (though recurrence is common). Rotating antibiotics treat SIBO, not GAVE.'
      },
      {
        tab: '3 · PAH',
        kicker: 'Case 3 · Cardiopulmonary Screening',
        stem: 'A 63-year-old woman with 12-year lcSSc feels well at her routine visit. She asks whether PAH screening is needed since she has no dyspnea, and wants to know initial options if PAH is confirmed.',
        options: [
          'Screen only after exertional syncope appears because early PAH is benign',
          'Screen at initial evaluation and yearly thereafter; start oral bosentan or sildenafil (add/use riociguat, selexipag, O₂ if hypoxemic, or prostacyclins as needed)',
          'Substitute annual chest radiograph for screening; treat exclusively with digoxin',
          'Treat empirically with metoprolol to lower right heart rate'
        ],
        answer: 1,
        explain: 'PAH causes 30% of SSc deaths and is asymptomatic until advanced — so screen at initial evaluation and yearly thereafter. Initial oral agents include bosentan or sildenafil; riociguat, selexipag, diuretics/digoxin, O₂ for hypoxemia, and prostacyclin analogues (epoprostenol/treprostinil) are key options; lung transplant 2-year survival is 64%.'
      },
      {
        tab: '4 · Digital Ulcer',
        kicker: 'Case 4 · Vascular & Skin Care',
        stem: 'A 41-year-old woman with SSc develops recurrent ischemic digital tip ulcerations despite warm gloves and calcium channel blockers. One ulcer is clean and ischemic; another fingertip shows purulent infection.',
        options: [
          'Add bosentan to reduce new ischemic tip ulcers, cover clean ischemic ulcers with occlusive dressing, and treat infected ulcers with topical antibiotics and surgical debridement',
          'Start an ACE inhibitor to stop Raynaud’s attacks and leave all ulcers open to air',
          'Prescribe high-dose oral prednisone to heal ischemic ulcers faster',
          'Start metoprolol for tachycardia and withhold dressings'
        ],
        answer: 0,
        explain: 'Bosentan reduces new ischemic digital tip ulcers; clean ischemic ulcers need occlusive dressings to promote healing and prevent infection, while infected ulcers require topical antibiotics and surgical debridement. ACE inhibitors do not reduce Raynaud’s episodes, metoprolol precipitates vasospasm, and high-dose steroids increase SRC risk.'
      },
      {
        tab: '5 · Skin & MSK',
        kicker: 'Case 5 · Early dcSSc Clinic',
        stem: 'A 37-year-old woman with early dcSSc has pruritus, dry tight skin, and distressing morning arthralgia/joint stiffness without visceral organ involvement. She asks for aggressive lifelong systemic immunosuppression solely to erase skin tightness.',
        options: [
          'Initiate high-dose daily prednisone (40 mg/d) indefinitely for pruritus and stiffness',
          'Use antihistamines, hydrophilic ointments/bath oils, skin massage, short-term low-dose prednisone (<5 mg/d) if needed, NSAIDs/MTX/HCQ cautiously for joints, and early PT/OT',
          'Delay PT/OT until skin softens at >6 years so stretching does not worsen fibrosis',
          'Prescribe D-penicillamine 750 mg/d to eradicate skin induration'
        ],
        answer: 1,
        explain: 'Skin involvement is never life-threatening and stabilizes or may regress spontaneously, so it should not dictate systemic therapy. Antihistamines, short-term low-dose glucocorticoids (<5 mg/d prednisone), hydrophilic ointments/bath oils, and massage help skin symptoms. Short courses of NSAIDs, MTX, HCQ, cautious low-dose steroids, and EARLY PT/OT help arthralgia and prevent contractures.'
      }
    ];

    let active = 0;
    const solved = {}; // idx -> boolean

    const tabs = h('div', { class: 'wc-tabs', role: 'group', 'aria-label': 'Select bedside case' });
    const stage = h('div', {});
    const scoreEl = h('span', {});
    const resetBtn = h('button', { type: 'button', class: 'btn' }, 'Reset cases');

    const renderTabs = () => {
      tabs.replaceChildren(
        ...CASES.map((c, i) => {
          const mark = solved[i] === true ? ' ✓' : solved[i] === false ? ' ✕' : '';
          const b = h('button', { type: 'button', class: 'w-chip', 'aria-pressed': i === active ? 'true' : 'false' }, c.tab + mark);
          b.addEventListener('click', () => {
            active = i;
            renderTabs();
            renderCase();
          });
          return b;
        })
      );
    };

    const renderCase = () => {
      const c = CASES[active];
      const box = h('div', { class: 'wc-case' },
        h('p', { class: 'wc-kicker' }, c.kicker),
        h('p', { class: 'wc-stem' }, c.stem)
      );
      const opts = h('div', { class: 'wc-opts' });
      const fb = h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });

      const chosenAlready = Object.prototype.hasOwnProperty.call(solved, active);

      c.options.forEach((optText, idx) => {
        const b = h('button', { type: 'button', class: 'wc-opt' }, `${String.fromCharCode(65 + idx)}. ${optText}`);
        if (chosenAlready) {
          b.disabled = true;
          if (idx === c.answer) b.setAttribute('data-state', 'right');
        }
        b.addEventListener('click', () => {
          const ok = idx === c.answer;
          solved[active] = ok;
          opts.querySelectorAll('button').forEach((ob, oi) => {
            ob.disabled = true;
            if (oi === c.answer) ob.setAttribute('data-state', 'right');
            else if (oi === idx && !ok) ob.setAttribute('data-state', 'wrong');
          });
          fb.hidden = false;
          fb.className = `w-feedback ${ok ? 'ok' : 'no'}`;
          fb.innerHTML = `<strong>${ok ? 'Best next step.' : `Prefer option ${String.fromCharCode(65 + c.answer)}.`}</strong> ${esc(c.explain)}`;
          renderTabs();
          updateScore();
        });
        opts.append(b);
      });

      if (chosenAlready) {
        fb.hidden = false;
        fb.className = `w-feedback ${solved[active] ? 'ok' : 'no'}`;
        fb.innerHTML = `<strong>${solved[active] ? 'Completed correctly.' : `Review option ${String.fromCharCode(65 + c.answer)}.`}</strong> ${esc(c.explain)}`;
      }

      const nextIdx = (active + 1) % CASES.length;
      const foot = h('div', { class: 'wc-foot' },
        scoreEl,
        h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' },
          resetBtn,
          h('button', {
            type: 'button',
            class: 'btn primary',
            onclick: () => { active = nextIdx; renderTabs(); renderCase(); }
          }, `Case ${nextIdx + 1} →`)
        )
      );

      stage.replaceChildren(box, opts, fb, foot);
      updateScore();
    };

    const updateScore = () => {
      const done = Object.keys(solved).length;
      const right = Object.values(solved).filter(Boolean).length;
      scoreEl.textContent = `Cases attempted: ${done}/${CASES.length} · Correct: ${right}`;
    };

    resetBtn.addEventListener('click', () => {
      Object.keys(solved).forEach((k) => delete solved[k]);
      renderTabs();
      renderCase();
    });

    root.append(tabs, stage);
    renderTabs();
    renderCase();
  })();

  /* -----------------------------------------------------------------------
     Widget 4: Survival Benchmarks & Risk Markers (#w-prognosis-explorer)
     ----------------------------------------------------------------------- */
  (() => {
    const root = document.querySelector('#w-prognosis-explorer .w-body');
    if (!root) return;

    const VIEWS = {
      subtype: {
        title: 'Survival by Subtype (Book Figures)',
        caption: 'dcSSc vs lcSSc survival rates; overall median survival in one population-based study was 11 years.',
        bars: [
          { label: 'lcSSc · 5-year survival', pct: 90, txt: '90%', tone: 'good' },
          { label: 'lcSSc · 10-year survival', pct: 75, txt: '75%', tone: 'good' },
          { label: 'dcSSc · 5-year survival', pct: 70, txt: '70%', tone: 'info' },
          { label: 'dcSSc · 10-year survival', pct: 55, txt: '55%', tone: 'warn' }
        ]
      },
      src: {
        title: 'Scleroderma Renal Crisis Era Shift',
        caption: 'Impact of ACE inhibitors on survival (note distinct 1-yr vs 3-yr horizons reported in the book).',
        bars: [
          { label: 'Pre–ACE inhibitor · 1-year survival', pct: 10, txt: '<10%', tone: 'bad' },
          { label: 'Current era · 3-year survival', pct: 70, txt: '>70%', tone: 'good' },
          { label: 'Overall SRC · 3-year mortality', pct: 30, txt: '30% died', tone: 'warn' }
        ]
      },
      trends: {
        title: 'Decade Trend & High-Risk Organ Anchors',
        caption: 'Exact benchmarks reported for 1970s vs 1990s survival and severe organ involvement.',
        bars: [
          { label: '1970s overall · 10-year survival', pct: 60, txt: '<60%', tone: 'warn' },
          { label: '1990s overall · 10-year survival', pct: 72, txt: '>66–78%', tone: 'good' },
          { label: 'Severe organ study · 9-year survival', pct: 40, txt: '<40%', tone: 'bad' },
          { label: 'PAH mPAP ≥45 mmHg · 3-year survival', pct: 33, txt: '33%', tone: 'bad' }
        ]
      }
    };

    const MARKERS = {
      'Clinical poor-prognosis markers': [
        { id: 'male', label: 'Male gender' },
        { id: 'afr', label: 'African ancestry' },
        { id: 'age', label: 'Older age at disease onset' },
        { id: 'trunk', label: 'Extensive skin thickening with truncal involvement' },
        { id: 'rubs', label: 'Palpable tendon friction rubs' },
        { id: 'visc', label: 'Significant or progressive visceral organ involvement' }
      ],
      'Baseline laboratory predictors': [
        { id: 'esr', label: 'Elevated ESR' },
        { id: 'anemia', label: 'Anemia' },
        { id: 'prot', label: 'Proteinuria' },
        { id: 'topo', label: 'Anti–topoisomerase I antibodies' }
      ],
      'Severe organ anchors (linked to exact study figures)': [
        { id: 'fvc55', label: 'Lung vital capacity <55% predicted', anchor: 'severe' },
        { id: 'gi_sev', label: 'Significant GI (pseudo-obstruction / malabsorption)', anchor: 'severe' },
        { id: 'card_sev', label: 'Clinical cardiac involvement', anchor: 'severe' },
        { id: 'src_sev', label: 'Scleroderma renal crisis', anchor: 'src' },
        { id: 'mpap45', label: 'PAH with mPAP ≥45 mmHg on catheterization', anchor: 'pah' }
      ]
    };

    let view = 'subtype';
    const picked = new Set();

    const seg = h('div', { class: 'wp-seg', role: 'group', 'aria-label': 'Select survival chart' });
    [['subtype', 'dcSSc vs lcSSc'], ['src', 'SRC & ACEi Era'], ['trends', 'Decades & Severe Anchors']].forEach(([key, label]) => {
      const b = h('button', { type: 'button', class: 'w-chip', 'aria-pressed': key === view ? 'true' : 'false' }, label);
      b.addEventListener('click', () => {
        view = key;
        setPressed(seg, 'button', b);
        drawChart();
      });
      seg.append(b);
    });

    const chartWrap = h('div', {});
    const checklistWrap = h('div', { class: 'wp-checks' });
    const summaryBox = h('div', { class: 'w-out', 'aria-live': 'polite', style: 'margin-top:12px;' });

    Object.entries(MARKERS).forEach(([cat, items]) => {
      checklistWrap.append(h('div', { class: 'wp-cat' }, cat));
      items.forEach((m) => {
        const cb = h('input', { type: 'checkbox' });
        cb.addEventListener('change', () => {
          if (cb.checked) picked.add(m.id);
          else picked.delete(m.id);
          drawSummary();
        });
        checklistWrap.append(h('label', { class: 'w-check' }, cb, h('span', {}, m.label)));
      });
    });

    const clearBtn = h('button', { type: 'button', class: 'btn wp-reset' }, 'Clear markers');
    clearBtn.addEventListener('click', () => {
      picked.clear();
      checklistWrap.querySelectorAll('input[type="checkbox"]').forEach((cb) => { cb.checked = false; });
      drawSummary();
    });

    function drawChart() {
      const v = VIEWS[view];
      const rowH = 40;
      const startY = 34;
      const totalH = Math.max(120, startY + v.bars.length * rowH + 14);
      const trackW = 240;

      const rowsSvg = v.bars.map((bar, i) => {
        const y = startY + i * rowH;
        const w = Math.max(0, Math.min(trackW, Math.round((bar.pct / 100) * trackW)));
        return `
  <text x="12" y="${y + 11}" font-size="10.8" font-weight="600" fill="var(--ink)">${esc(bar.label)}</text>
  <rect x="12" y="${y + 17}" width="${trackW}" height="14" rx="1" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="0.9"/>
  <rect x="12" y="${y + 17}" width="${w}" height="14" rx="1" fill="var(--${bar.tone})"/>
  <text x="${12 + trackW + 10}" y="${y + 28}" font-size="11.5" font-weight="700" fill="var(--ink)">${esc(bar.txt)}</text>`;
      }).join('');

      chartWrap.innerHTML = `
<svg class="w-svg wp-svg" viewBox="0 0 360 ${totalH}" role="img" aria-label="${esc(v.title)}">
  <text x="12" y="20" font-size="12" font-weight="700" fill="var(--accent)">${esc(v.title)}</text>
  ${rowsSvg}
</svg>
<p class="wp-sub">${esc(v.caption)}</p>`;
    }

    function drawSummary() {
      const total = picked.size;
      const hasSevere = ['trunk', 'fvc55', 'gi_sev', 'card_sev', 'src_sev'].some((k) => picked.has(k));
      const hasSrc = picked.has('src_sev');
      const hasPah = picked.has('mpap45');

      const lines = [];
      if (total === 0) {
        lines.push('Tick any clinical, laboratory, or severe-organ predictors printed in the book to view their exact associated benchmark (no artificial composite score is calculated).');
      } else {
        if (hasSevere) lines.push('Severe-organ anchor: in one study, patients with extensive skin involvement, lung VC <55% predicted, significant GI disease (pseudo-obstruction or malabsorption), clinical cardiac involvement, or SRC had a 9-year survival <40%.');
        if (hasSrc) lines.push('SRC anchor: 30% 3-year mortality overall (>70% 3-year survival in the current ACE-inhibitor era vs <10% 1-year survival pre–ACE inhibitor).');
        if (hasPah) lines.push('PAH severity anchor: mean pulmonary arterial pressure ≥45 mmHg on cardiac catheterization was associated with 33% 3-year survival.');
        if (picked.has('rubs') || picked.has('trunk')) lines.push('Early dcSSc skin/tendon alert: extensive skin thickening and palpable tendon friction rubs also identify high risk for scleroderma renal crisis (daily BP monitoring).');
        if (!hasSevere && !hasPah) lines.push('Baseline markers selected — all listed clinical and laboratory predictors are linked to increased mortality in SSc and warrant close proactive monitoring.');
      }

      summaryBox.innerHTML =
        `<div class="wp-count">${total} poor-prognosis marker${total === 1 ? '' : 's'} selected</div>` +
        `<ul class="wp-flags">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
    }

    const grid = h('div', { class: 'wp-grid' },
      h('div', {}, seg, chartWrap, summaryBox),
      h('div', {}, checklistWrap, clearBtn)
    );
    root.append(grid);
    drawChart();
    drawSummary();
  })();
});
