/* Widgets for ch379-s2: Clinical Course and Prognosis (Chapter 379 · Sarcoidosis) */
Site.ready(() => {
  const { h } = Site;

  /* ========================================================================
     Widget 1: #w-prognosis-sorter — Prognostic Factor Classifier & Mortality
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-prognosis-sorter .w-body');
    if (!root) return;

    const items = [
      {
        title: 'Löfgren syndrome (erythema nodosum, fever, bilateral hilar adenopathy)',
        answer: 'favorable',
        note: 'Excellent prognosis with spontaneous remission in up to 80% (seen in 20–30% of Caucasians, particularly Northern Europeans, and <5% of Asians and African Americans). Erythema nodosum and fever usually remit within 6 weeks; immunosuppression is rarely necessary.'
      },
      {
        title: 'Heerfordt syndrome',
        answer: 'favorable',
        note: 'Patients presenting with Heerfordt (or Löfgren) syndrome reflect a robust initial immune response and tend to have an excellent prognosis with spontaneous remission in up to 80%.'
      },
      {
        title: 'Lupus pernio',
        answer: 'adverse',
        note: 'Listed among the adverse clinical prognostic factors associated with chronic, persistent sarcoidosis rather than spontaneous remission.'
      },
      {
        title: 'Cardiac involvement',
        answer: 'adverse',
        note: 'Adverse clinical prognostic factor and a cause of mortality (heart failure, cardiac block, sudden cardiac death, or arrhythmias). Vast majority of sarcoidosis deaths in Japanese patients are cardiac.'
      },
      {
        title: 'Pulmonary hypertension & fibrotic pulmonary sarcoidosis',
        answer: 'adverse',
        note: 'Both are adverse clinical prognostic factors. Most sarcoidosis deaths in the United States and Northern Europe stem from pulmonary complications (progressive respiratory insufficiency, hemoptysis, infection, aspergilloma).'
      },
      {
        title: 'Chronic hypercalcemia & nephrocalcinosis',
        answer: 'adverse',
        note: 'Both are adverse clinical prognostic factors signaling chronic, organ-threatening disease.'
      },
      {
        title: 'Neurosarcoidosis, chronic uveitis, sinus involvement, or cystic bone lesions',
        answer: 'adverse',
        note: 'Each is an adverse clinical prognostic factor alongside older age and African origins.'
      },
      {
        title: 'Scadding radiographic parenchymal stage (used alone)',
        answer: 'limited',
        note: 'Parenchymal infiltrates on Scadding stages reveal overall resolution rates, but do NOT predict inflammatory activity, progression of lung disease, or extrapulmonary involvement.'
      },
      {
        title: 'Serum ACE level',
        answer: 'limited',
        note: 'Macrophage-derived ACE lacks sensitivity as a diagnostic or prognostic tool for any one case; it is used only roughly to monitor systemic granulomatous burden.'
      },
      {
        title: 'High BAL fluid CD4:CD8 ratio',
        answer: 'limited',
        note: 'Supports diagnosis but does not correlate with disease progression or need for treatment in an individual—though higher values seem to implicate a better overall prognosis.'
      },
      {
        title: 'Increased BAL neutrophils (or eosinophils)',
        answer: 'limited',
        note: 'Appears in a higher proportion of individuals with progression, yet like other BAL markers lacks generalizability and utility to predict clinical course in any one individual.'
      },
      {
        title: 'Gene variants: BTNL2, TNF-α, ANXA11 & HLA haplotypes',
        answer: 'limited',
        note: 'Associated at the population level with acute/chronic phenotypes (HLA) or worse prognosis (BTNL2, TNF-α, ANXA11), but there are no clinically used biomarkers predicting course in any one individual.'
      }
    ];

    const labels = {
      favorable: 'Favorable / Remitting',
      adverse: 'Adverse Prognosis',
      limited: 'Not Individually Predictive'
    };

    let idx = 0;
    let region = 'us';
    const results = new Map(); // idx -> { chosen, correct }

    const progressEl = h('span', { class: 'ps-progress' });
    const scoreEl = h('span', { class: 'ps-progress' });
    const kickerEl = h('p', { class: 'ps-kicker' });
    const promptEl = h('p', { class: 'ps-prompt' });
    const feedbackEl = h('div', { class: 'w-feedback', 'aria-live': 'polite', hidden: true });
    const btnGroup = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Classify prognostic factor' });

    const choiceBtns = Object.entries(labels).map(([key, text]) => {
      const btn = h('button', { type: 'button', 'aria-pressed': 'false', 'data-cat': key }, text);
      btn.addEventListener('click', () => {
        const item = items[idx];
        const ok = key === item.answer;
        results.set(idx, { chosen: key, correct: ok });
        renderCard();
      });
      btnGroup.appendChild(btn);
      return btn;
    });

    const prevBtn = h('button', { type: 'button', class: 'btn' }, '← Previous');
    const nextBtn = h('button', { type: 'button', class: 'btn primary' }, 'Next factor →');
    const resetBtn = h('button', { type: 'button', class: 'btn' }, 'Reset deck');

    prevBtn.addEventListener('click', () => {
      idx = Math.max(0, idx - 1);
      renderCard();
    });
    nextBtn.addEventListener('click', () => {
      idx = Math.min(items.length - 1, idx + 1);
      renderCard();
    });
    resetBtn.addEventListener('click', () => {
      results.clear();
      idx = 0;
      renderCard();
    });

    const cardBox = h('div', { class: 'ps-card' }, kickerEl, promptEl);
    const actionsRow = h('div', { class: 'ps-actions' }, prevBtn, nextBtn, resetBtn);

    // Regional mortality & outcome spectrum
    const regTitle = h('span', { class: 'ps-mort-title' }, 'Outcome Spectrum & Leading Mortality Cause');
    const regGroup = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select population region' });
    const regUsBtn = h('button', { type: 'button', 'aria-pressed': 'true' }, 'US & Northern Europe');
    const regJpBtn = h('button', { type: 'button', 'aria-pressed': 'false' }, 'Japan');
    regGroup.append(regUsBtn, regJpBtn);

    const svgNS = 'http://www.w3.org/2000/svg';
    const makeSvg = (tag, attrs = {}, text = '') => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text) el.textContent = text;
      return el;
    };

    const mortNote = h('p', { class: 'w-note', 'aria-live': 'polite' });
    const svgWrap = h('div', { style: 'margin-top:8px;' });

    const drawSpectrum = () => {
      regUsBtn.setAttribute('aria-pressed', String(region === 'us'));
      regJpBtn.setAttribute('aria-pressed', String(region === 'jp'));

      svgWrap.innerHTML = '';
      const svg = makeSvg('svg', {
        class: 'w-svg',
        viewBox: '0 0 320 168',
        role: 'img',
        'aria-label': 'Four separate horizontal benchmark bars on a 0 to 60 percent scale: spontaneous resolution just over 50 percent, chronic disease 30 to 40 percent, serious extrapulmonary involvement at presentation 4 to 7 percent, and sarcoidosis-related mortality 1 to 5 percent (overlapping, not summed)'
      });

      const bx = 12;
      const bw = 236; // 0 to 60%
      const toW = (pct) => Math.max(0, Math.min(bw, (pct / 60) * bw));

      svg.appendChild(makeSvg('text', { x: bx, y: 14, class: 'svg-muted', 'font-size': 10.5, 'font-style': 'italic' }, 'Overlapping benchmarks (0–60% scale, not additive)'));

      const rows = [
        { y: 26, label: 'Spontaneous resolution', val: '>50%', lo: 0, hi: 50, extra: 55, fill: 'var(--good-soft)', stroke: 'var(--good)', valCls: '' },
        { y: 58, label: 'Chronic disease', val: '30–40%', lo: 30, hi: 40, extra: 0, fill: 'var(--warn-soft)', stroke: 'var(--warn)', valCls: '' },
        { y: 90, label: 'Serious extrapulm. (at dx)', val: '4–7%', lo: 4, hi: 7, extra: 0, fill: 'var(--info-soft)', stroke: 'var(--info)', valCls: '' },
        { y: 122, label: 'Sarcoidosis mortality', val: '1–5%', lo: 1, hi: 5, extra: 0, fill: 'var(--bad-soft)', stroke: 'var(--bad)', valCls: 'svg-bad' }
      ];

      rows.forEach((r) => {
        svg.appendChild(makeSvg('text', { x: bx, y: r.y + 8, 'font-size': 10.5, 'font-weight': 600 }, r.label));
        svg.appendChild(makeSvg('rect', { x: bx, y: r.y + 12, width: bw, height: 11, rx: 1, fill: 'var(--surface-2)', stroke: 'var(--line)', 'stroke-width': 0.8 }));
        if (r.extra > 0) {
          svg.appendChild(makeSvg('rect', { x: bx, y: r.y + 12, width: toW(r.hi), height: 11, fill: r.stroke, opacity: '0.32' }));
          svg.appendChild(makeSvg('rect', { x: bx + toW(r.hi), y: r.y + 12, width: Math.max(0, toW(r.extra) - toW(r.hi)), height: 11, fill: r.fill, stroke: r.stroke, 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }));
          svg.appendChild(makeSvg('rect', { x: bx, y: r.y + 12, width: toW(r.hi), height: 11, fill: 'none', stroke: r.stroke, 'stroke-width': 1.2 }));
        } else {
          // 0..hi tinted range background, 0..lo stronger fill, dashed line at lo, crisp border over 0..hi
          svg.appendChild(makeSvg('rect', { x: bx, y: r.y + 12, width: Math.max(4, toW(r.hi)), height: 11, fill: r.fill }));
          svg.appendChild(makeSvg('rect', { x: bx, y: r.y + 12, width: Math.max(2, toW(r.lo)), height: 11, fill: r.stroke, opacity: '0.35' }));
          svg.appendChild(makeSvg('line', { x1: bx + toW(r.lo), y1: r.y + 12, x2: bx + toW(r.lo), y2: r.y + 23, stroke: r.stroke, 'stroke-width': 1.2, 'stroke-dasharray': '2 2' }));
          svg.appendChild(makeSvg('rect', { x: bx, y: r.y + 12, width: Math.max(4, toW(r.hi)), height: 11, fill: 'none', stroke: r.stroke, 'stroke-width': 1.2 }));
        }
        const tAttrs = { x: bx + bw + 8, y: r.y + 21, 'font-size': 11, 'font-weight': 700 };
        if (r.valCls) tAttrs.class = r.valCls;
        svg.appendChild(makeSvg('text', tAttrs, r.val));
      });

      // Axis ticks at 0, 20, 40, 60%
      [0, 20, 40, 60].forEach((p) => {
        const tx = bx + toW(p);
        svg.appendChild(makeSvg('line', { x1: tx, y1: 147, x2: tx, y2: 151, stroke: 'var(--line-strong)', 'stroke-width': 1 }));
        svg.appendChild(makeSvg('text', { x: tx, y: 162, class: 'svg-muted', 'text-anchor': p === 0 ? 'start' : p === 60 ? 'end' : 'middle', 'font-size': 9.5 }, `${p}%`));
      });

      svgWrap.appendChild(svg);

      if (region === 'us') {
        mortNote.textContent = 'US & Northern Europe: Most deaths are due to pulmonary complications (progressive respiratory insufficiency, hemoptysis, infection, aspergilloma). Indirect deaths from immunosuppressive therapy also occur.';
      } else {
        mortNote.textContent = 'Japan: A vast majority of deaths due to sarcoidosis are from cardiac involvement (heart failure, cardiac block, sudden cardiac death, or arrhythmias). Transplantation can be lifesaving in severe progressive organ failure.';
      }
    };

    regUsBtn.addEventListener('click', () => { region = 'us'; drawSpectrum(); });
    regJpBtn.addEventListener('click', () => { region = 'jp'; drawSpectrum(); });

    const renderCard = () => {
      const item = items[idx];
      const rec = results.get(idx);
      const correctCount = [...results.values()].filter((r) => r.correct).length;

      progressEl.textContent = `Item ${idx + 1} of ${items.length}`;
      scoreEl.textContent = `Sorted: ${results.size}/${items.length} · Correct: ${correctCount}`;
      kickerEl.textContent = 'Classify this finding or marker';
      promptEl.textContent = item.title;

      choiceBtns.forEach((btn) => {
        const cat = btn.getAttribute('data-cat');
        btn.setAttribute('aria-pressed', String(Boolean(rec && rec.chosen === cat)));
      });

      if (rec) {
        feedbackEl.hidden = false;
        feedbackEl.className = 'w-feedback ' + (rec.correct ? 'ok' : 'no');
        const prefix = rec.correct
          ? `✓ Correct (${labels[item.answer]}). `
          : `✕ Best category: ${labels[item.answer]}. `;
        feedbackEl.textContent = prefix + item.note;
      } else {
        feedbackEl.hidden = true;
        feedbackEl.textContent = '';
      }

      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === items.length - 1;
    };

    root.append(
      h('div', { class: 'ps-top' }, progressEl, scoreEl),
      cardBox,
      btnGroup,
      feedbackEl,
      actionsRow,
      h('div', { class: 'ps-mort-wrap' },
        h('div', { class: 'ps-mort-head' }, regTitle, regGroup),
        svgWrap,
        mortNote
      )
    );

    renderCard();
    drawSpectrum();
  })();

  /* ========================================================================
     Widget 2: #w-followup-planner — Surveillance Cadence & Modality Planner
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-followup-planner .w-body');
    if (!root) return;

    const phases = {
      initial: {
        label: 'Initial 2 years',
        cadence: 'Most intensive period',
        interval: 'Decreasing frequency over the first 2 years after presentation',
        activeRange: [0, 24],
        why: 'Assesses prognosis and determines whether systemic therapy is needed. Most cases show CXR or spirometry improvement after 2 years (treated or untreated).',
        imaging: 'Chest x-ray or CT scans as indicated by clinical scenario; PET/CT or MRI in rarer cases.'
      },
      started: {
        label: 'Just started therapy',
        cadence: '1–3 months',
        interval: 'Reassess response and medication side effects in 1–3 months',
        activeRange: [0, 3],
        why: 'For pulmonary disease, greatest improvement occurs in the first weeks to months—allowing early consideration of corticosteroid tapering.',
        imaging: 'Imaging of affected organs to confirm response alongside periodic pulmonary function testing.'
      },
      stable: {
        label: 'Stable on therapy',
        cadence: 'Every 3–6 months',
        interval: 'Follow every 3–6 months while stable on treatment',
        activeRange: [3, 12],
        why: 'Tracks sustained response, organ function markers, and cumulative immunosuppressive toxicity. Total therapy is ~1 year for most patients (longer if severe or refractory).',
        imaging: 'Periodic pulmonary function testing and imaging of affected organs guided by scenario.'
      },
      remission: {
        label: 'Full remission',
        cadence: 'A few years (minimum)',
        interval: 'Continue follow-up for a few years to monitor for relapses',
        activeRange: [12, 36],
        why: 'Relapses are common (especially after shorter courses) and are treated with the last known effective dosing regimen.',
        imaging: 'Targeted reassessment guided by prior organ involvement and clinical symptoms.'
      },
      newsymptom: {
        label: 'New organ symptom',
        cadence: 'Prompt evaluation',
        interval: 'Do not wait for routine interval — evaluate that organ system in full',
        activeRange: [0, 36],
        why: 'Serious extrapulmonary involvement (cardiac, CNS, hepatic, etc.) can emerge as the disease evolves.',
        imaging: 'Choose modality by clinical scenario: CXR, CT scans, and in rarer cases PET/CT or MRI.'
      }
    };

    let active = 'initial';
    let severe = false;
    let residual = false;

    const btnGroup = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Patient surveillance phase' });
    const buttons = Object.entries(phases).map(([key, cfg]) => {
      const b = h('button', { type: 'button', 'aria-pressed': String(key === active) }, cfg.label);
      b.addEventListener('click', () => {
        active = key;
        draw();
      });
      btnGroup.appendChild(b);
      return [key, b];
    });

    const sevChk = h('input', { type: 'checkbox', id: 'fp-severe' });
    const resChk = h('input', { type: 'checkbox', id: 'fp-residual' });
    sevChk.addEventListener('change', () => { severe = sevChk.checked; draw(); });
    resChk.addEventListener('change', () => { residual = resChk.checked; draw(); });

    const outBig = h('div', { class: 'w-big' });
    const outInterval = h('p', { class: 'w-note' });
    const outWhy = h('p', { style: 'margin:8px 0 6px; font-size:14.5px;' });
    const outList = h('ul', { class: 'fp-list' });
    const extraAlert = h('div', { class: 'w-feedback', style: 'margin-top:10px;', hidden: true });
    const svgBox = h('div', { class: 'fp-svg-wrap' });

    const svgNS = 'http://www.w3.org/2000/svg';
    const makeSvg = (tag, attrs = {}, text = '') => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text) el.textContent = text;
      return el;
    };

    const draw = () => {
      const p = phases[active];
      buttons.forEach(([key, b]) => b.setAttribute('aria-pressed', String(key === active)));

      let cadenceLabel = p.cadence;
      if (active === 'remission' && (severe || residual)) {
        cadenceLabel = 'Lengthier observation warranted';
      }

      outBig.textContent = cadenceLabel;
      outInterval.textContent = p.interval;
      outWhy.textContent = p.why;

      outList.innerHTML = '';
      [
        'Review current symptoms (watch for any new organ complaints)',
        'Complete physical exam',
        `Imaging of affected organs: ${p.imaging}`,
        'Periodic pulmonary function testing',
        'Markers of specific organ dysfunction'
      ].forEach((txt) => outList.appendChild(h('li', {}, txt)));

      if (active === 'remission' && (severe || residual)) {
        extraAlert.hidden = false;
        extraAlert.className = 'w-feedback ok';
        const reasons = [];
        if (severe) reasons.push('severity of disease');
        if (residual) reasons.push('residual organ dysfunction');
        extraAlert.textContent = `Modified plan: Lengthier observation beyond a few years may be necessary because of ${reasons.join(' and ')}.`;
      } else if (active === 'newsymptom') {
        extraAlert.hidden = false;
        extraAlert.className = 'w-feedback no';
        extraAlert.textContent = '! Trigger rule: Any development of new symptoms over time warrants full evaluation of that organ system.';
      } else if (severe || residual) {
        extraAlert.hidden = false;
        extraAlert.className = 'w-feedback ok';
        const reasons = [];
        if (severe) reasons.push('severity of disease');
        if (residual) reasons.push('residual organ dysfunction');
        extraAlert.textContent = `Remission modifier noted (${reasons.join(' and ')}): once in full remission, lengthier observation beyond a few years may be necessary (select "Full remission" above to view).`;
      } else {
        extraAlert.hidden = true;
      }

      // Draw 0-36 month axis SVG
      svgBox.innerHTML = '';
      const svg = makeSvg('svg', {
        class: 'w-svg',
        viewBox: '0 0 320 74',
        role: 'img',
        'aria-label': `36-month surveillance window highlighting ${cadenceLabel}`
      });
      const xStart = 12;
      const axisW = 296;
      const toX = (m) => xStart + Math.max(0, Math.min(axisW, (m / 36) * axisW));

      // Background track
      svg.appendChild(makeSvg('rect', { x: xStart, y: 24, width: axisW, height: 14, rx: 2, fill: 'var(--surface-2)', stroke: 'var(--line-strong)', 'stroke-width': 1 }));

      // Active highlight span
      const hx1 = toX(p.activeRange[0]);
      const hx2 = toX(p.activeRange[1]);
      const hw = Math.max(6, hx2 - hx1);
      svg.appendChild(makeSvg('rect', {
        x: hx1,
        y: 22,
        width: hw,
        height: 18,
        rx: 2,
        fill: active === 'newsymptom' ? 'var(--bad-soft)' : 'var(--accent-soft)',
        stroke: active === 'newsymptom' ? 'var(--bad)' : 'var(--accent)',
        'stroke-width': 2
      }));

      // Ticks at 0, 3, 6, 12, 24, 36 months
      [0, 3, 6, 12, 24, 36].forEach((m) => {
        const tx = toX(m);
        svg.appendChild(makeSvg('line', { x1: tx, y1: 38, x2: tx, y2: 46, stroke: 'var(--line-strong)', 'stroke-width': 1.5 }));
        svg.appendChild(makeSvg('text', { x: tx, y: 61, 'text-anchor': m === 0 ? 'start' : m === 36 ? 'end' : 'middle', 'font-size': 10.5 }, m === 0 ? 'Dx' : `${m}m`));
      });

      svg.appendChild(makeSvg('text', { x: xStart, y: 14, 'font-size': 11, 'font-weight': 600 }, active === 'remission' && (severe || residual) ? 'Extended >3 yr window' : 'Illustrative 36-month surveillance window'));
      svgBox.appendChild(svg);
    };

    root.append(
      btnGroup,
      h('div', { class: 'fp-toggles' },
        h('span', { class: 'w-note', style: 'font-weight:600; color:var(--ink-soft);' }, 'Full-remission modifiers:'),
        h('label', { class: 'w-check', for: 'fp-severe' }, sevChk, h('span', {}, 'Severe prior disease')),
        h('label', { class: 'w-check', for: 'fp-residual' }, resChk, h('span', {}, 'Residual organ dysfunction'))
      ),
      h('div', { class: 'w-out', style: 'margin-top:12px;', 'aria-live': 'polite' },
        outBig,
        outInterval,
        svgBox,
        outWhy,
        h('p', { style: 'font-weight:600; font-size:13.5px; margin:8px 0 2px;' }, 'Core follow-up checklist:'),
        outList,
        extraAlert
      )
    );

    draw();
  })();

  /* ========================================================================
     Widget 3: #w-case-walkthrough — 3 Clinical Treatment Scenarios
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-case-walkthrough .w-body');
    if (!root) return;

    const cases = [
      {
        tab: 'Case 1 · Stage I',
        steps: [
          {
            label: 'Case 1 · Step 1 of 1',
            stem: 'A 31-year-old nonsmoker has bilateral hilar lymphadenopathy found incidentally on a pre-employment chest x-ray. Biopsy confirms noncaseating granulomas. She has no cough, dyspnea, skin lesions, or extrapulmonary findings, and spirometry is normal.',
            question: 'What is the most appropriate initial step?',
            options: [
              { id: 'a', text: 'A. Start prednisone 30 mg/d for 4 weeks, then taper over 1 year', ok: false, why: 'Incorrect. Oral corticosteroids carry high toxicity and are not indicated for asymptomatic stage I disease, which has an inherent high rate of spontaneous resolution.' },
              { id: 'b', text: 'B. Observe with longitudinal surveillance (no systemic therapy)', ok: true, why: 'Correct. Treatment is not indicated for asymptomatic stage I disease given high spontaneous resolution. Follow most intensively during the first 2 years to monitor symptoms, exam, imaging, and PFTs.' },
              { id: 'c', text: 'C. Start hydroxychloroquine 200–400 mg/d to prevent fibrosis', ok: false, why: 'Incorrect. Hydroxychloroquine is effective for skin disease or hypercalcemia—it is NOT recommended for pulmonary sarcoidosis, and this patient has no indication for systemic therapy.' },
              { id: 'd', text: 'D. Prescribe inhaled corticosteroids to shrink hilar nodes', ok: false, why: 'Incorrect. Inhaled corticosteroids have only a narrow symptomatic role (e.g., very mild cough) and have not shown benefit in the larger sarcoidosis population.' }
            ]
          }
        ]
      },
      {
        tab: 'Case 2 · Failed Taper',
        steps: [
          {
            label: 'Case 2 · Step 1 of 1',
            stem: 'A 48-year-old man with symptomatic parenchymal pulmonary sarcoidosis cannot taper prednisone below 20 mg/d without worsening dyspnea and falling spirometry. He drinks 5 alcoholic beverages daily and has early osteopenia.',
            question: 'Which steroid-sparing choice is most appropriate from Table 379-3?',
            options: [
              { id: 'a', text: 'A. Methotrexate 15 mg/wk orally with folic acid', ok: false, why: 'Trap! Although methotrexate is the most recommended second-line agent overall, Table 379-3 explicitly lists it as CONTRAINDICATED with significant alcohol use.' },
              { id: 'b', text: 'B. Hydroxychloroquine 400 mg/d', ok: false, why: 'Incorrect. Hydroxychloroquine is effective for skin disease or hypercalcemia, but NOT recommended for pulmonary sarcoidosis.' },
              { id: 'c', text: 'C. Switch to an alternative antimetabolite such as azathioprine (consider TPMT level) or leflunomide, with liver/renal/CBC monitoring', ok: true, why: 'Correct. When methotrexate is contraindicated by significant alcohol use, alternative second-line agents include azathioprine (50–200 mg/d or 1–2 mg/kg/d; consider TPMT activity; potentially higher infection risk) or leflunomide (10–20 mg/d; cholestyramine clears toxicity). Also consider bisphosphonates to minimize steroid-induced osteoporosis.' },
              { id: 'd', text: 'D. Increase prednisone permanently to 60 mg/d', ok: false, why: 'Incorrect. Higher starting doses are not largely effective in most cases and increase morbidity (including worsening osteopenia, diabetes, weight gain, glaucoma, and cataracts).' }
            ]
          }
        ]
      },
      {
        tab: 'Case 3 · Refractory (2-Step)',
        steps: [
          {
            label: 'Case 3 · Step 1 of 2 — Choose Biologic',
            stem: 'A 42-year-old woman has severe pulmonary and ocular sarcoidosis that remained active despite prednisone and trials of second-line antimetabolites (intolerance/inefficacy). She has normal left ventricular function.',
            question: 'Which third-line biologic strategy aligns with the chapter?',
            options: [
              { id: 'a', text: 'A. Etanercept (TNF receptor antagonist)', ok: false, why: 'Trap! Etanercept has been shown to be ineffective for sarcoidosis and should NOT be used for treatment.' },
              { id: 'b', text: 'B. Infliximab 3–5 mg/kg IV (wk 0, 2, then q4–8 wk) — or consider adalimumab particularly for ocular disease', ok: true, why: 'Correct. Only monoclonal anti–TNF-α antibodies are used: infliximab has the strongest RCT and case-series data for severe pulmonary disease, while adalimumab (40 mg SC q1–2 wk, exact dose unknown) has smaller-series support particularly in ocular sarcoidosis.' },
              { id: 'c', text: 'C. Shorten corticosteroid courses to 2 weeks to prevent relapses', ok: false, why: 'Incorrect. Shorter courses are associated with higher relapse rates, and longer courses may be necessary for refractory or life-threatening disease.' },
              { id: 'd', text: 'D. Add oral hydroxychloroquine alone for refractory lung disease', ok: false, why: 'Incorrect. Hydroxychloroquine is not recommended for pulmonary sarcoidosis.' }
            ]
          },
          {
            label: 'Case 3 · Step 2 of 2 — Pre-Treatment Safety',
            stem: 'You plan to initiate monoclonal anti–TNF-α therapy (infliximab).',
            question: 'Which safety screen and counseling pair from Table 379-3 is essential before starting?',
            options: [
              { id: 'a', text: 'A. Check TPMT activity level and co-prescribe folic acid', ok: false, why: 'Incorrect. TPMT activity applies to azathioprine, and folic acid co-administration applies to methotrexate.' },
              { id: 'b', text: 'B. Screen for tuberculosis, confirm no heart failure, and counsel on infusion allergies, demyelination/malignancy, and paradoxical sarcoid-like reactions', ok: true, why: 'Correct. Table 379-3 highlights TB screening prior to use, avoiding use in heart failure, infusion allergic reactions, longer-term association with demyelination syndrome and malignancy, and the risk of inducing sarcoid-like reactions.' },
              { id: 'c', text: 'C. Obtain baseline audiogram and plan cholestyramine washout after every dose', ok: false, why: 'Incorrect. Cholestyramine washout is considered for leflunomide toxicity, not routine infliximab infusions.' },
              { id: 'd', text: 'D. Monitor serum ACE levels exclusively in place of safety screening', ok: false, why: 'Incorrect. Serum ACE lacks sensitivity as a diagnostic/prognostic marker and never replaces TB screening or heart failure evaluation.' }
            ]
          }
        ]
      }
    ];

    let caseIdx = 0;
    let stepIdx = 0;
    const picks = new Map(); // `${caseIdx}-${stepIdx}` -> optId

    const tabsRow = h('div', { class: 'cw-tabs', role: 'group', 'aria-label': 'Select patient case' });
    const tabBtns = cases.map((c, i) => {
      const b = h('button', { type: 'button', class: 'btn', 'aria-pressed': String(i === 0) }, c.tab);
      b.addEventListener('click', () => {
        caseIdx = i;
        stepIdx = 0;
        draw();
      });
      tabsRow.appendChild(b);
      return b;
    });

    const stepLabel = h('p', { class: 'cw-step-label' });
    const stemText = h('p');
    const qText = h('p', { style: 'font-weight:700; margin:0 0 8px;' });
    const optsBox = h('div', { class: 'cw-opts', role: 'group', 'aria-label': 'Management options' });
    const feedback = h('div', { class: 'w-feedback', 'aria-live': 'polite', hidden: true });
    const navRow = h('div', { class: 'cw-nav' });

    const draw = () => {
      caseIdx = Math.max(0, Math.min(cases.length - 1, caseIdx));
      const curCase = cases[caseIdx];
      stepIdx = Math.max(0, Math.min(curCase.steps.length - 1, stepIdx));
      const step = curCase.steps[stepIdx];
      const key = `${caseIdx}-${stepIdx}`;
      const chosenId = picks.get(key) || null;

      tabBtns.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === caseIdx));
        b.className = i === caseIdx ? 'btn primary' : 'btn';
      });

      stepLabel.textContent = step.label;
      stemText.textContent = step.stem;
      qText.textContent = step.question;

      optsBox.innerHTML = '';
      step.options.forEach((opt) => {
        const b = h('button', {
          type: 'button',
          class: 'btn cw-opt',
          'aria-pressed': String(chosenId === opt.id)
        }, opt.text);
        b.addEventListener('click', () => {
          picks.set(key, opt.id);
          draw();
        });
        optsBox.appendChild(b);
      });

      const chosen = step.options.find((o) => o.id === chosenId);
      if (chosen) {
        feedback.hidden = false;
        feedback.className = 'w-feedback ' + (chosen.ok ? 'ok' : 'no');
        feedback.textContent = (chosen.ok ? '✓ ' : '✕ ') + chosen.why;
      } else {
        feedback.hidden = true;
      }

      navRow.innerHTML = '';
      const leftNav = h('div', { style: 'display:flex; gap:8px; flex-wrap:wrap;' });
      if (stepIdx > 0) {
        const targetStep = stepIdx - 1;
        const prev = h('button', { type: 'button', class: 'btn' }, '← Step 1');
        prev.addEventListener('click', () => { stepIdx = Math.max(0, targetStep); draw(); });
        leftNav.appendChild(prev);
      }
      if (stepIdx < curCase.steps.length - 1) {
        const targetStep = stepIdx + 1;
        const next = h('button', { type: 'button', class: 'btn primary' }, 'Continue to Step 2 →');
        next.addEventListener('click', () => { stepIdx = Math.min(curCase.steps.length - 1, targetStep); draw(); });
        leftNav.appendChild(next);
      }
      const nextCaseBtn = caseIdx < cases.length - 1
        ? h('button', { type: 'button', class: 'btn' }, `Next: ${cases[caseIdx + 1].tab} →`)
        : null;
      if (nextCaseBtn) {
        const targetCase = caseIdx + 1;
        nextCaseBtn.addEventListener('click', () => { caseIdx = Math.min(cases.length - 1, targetCase); stepIdx = 0; draw(); });
      }
      navRow.append(leftNav, nextCaseBtn || h('span'));
    };

    root.append(
      tabsRow,
      h('div', { class: 'cw-stem' }, stepLabel, stemText),
      qText,
      optsBox,
      feedback,
      navRow
    );

    draw();
  })();

  /* ========================================================================
     Widget 4: #w-drug-explorer — Table 379-3 Comorbidity & Safety Screener
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-drug-explorer .w-body');
    if (!root) return;

    const filters = [
      { id: 'pulm', label: 'Pulmonary disease' },
      { id: 'skinCa', label: 'Skin or hypercalcemia' },
      { id: 'alcohol', label: 'Significant alcohol use' },
      { id: 'preg', label: 'Pregnancy / reproductive risk' },
      { id: 'hf', label: 'Heart failure' },
      { id: 'tb', label: 'TB risk / unscreened' },
      { id: 'steroidComorb', label: 'Osteoporosis, DM, glaucoma, or cataracts' }
    ];

    const drugs = [
      {
        id: 'steroids',
        tier: 'Initial therapy',
        name: 'Corticosteroids (prednisone, prednisolone)',
        dose: '20–40 mg/d initial, tapered to 7.5–15 mg/d (prose target: ideally <10 mg/d)',
        considerations: [
          'Consider taper early based on clinical improvement',
          'Monitor bone health (consider bisphosphonates for steroid-induced osteoporosis)',
          'Consider implications of weight gain',
          'Assess risk of diabetes',
          'Monitor eye exams (glaucoma and cataracts)'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('steroidComorb')) {
            status = 'caution';
            flag = '! CAUTION · COMORBIDITY';
            alerts.push({ lvl: 'warn', text: 'Caution: Osteoporosis, diabetes, cataracts, or glaucoma may be aggravated by corticosteroids—plan early taper, bone protection (bisphosphonates), glycemic monitoring, and eye exams.' });
          }
          if (on.has('pulm')) {
            alerts.push({ lvl: 'good', text: 'First-line for symptomatic pulmonary sarcoidosis: improves CXR scores, symptoms, and spirometry short term (limited data beyond 2 yr).' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'mtx',
        tier: 'Second-line',
        name: 'Methotrexate',
        dose: '7.5–20 mg/wk orally or subcutaneously',
        considerations: [
          'Concurrent administration with folic acid',
          'Monitor liver and renal function and blood counts',
          'Contraindicated with significant alcohol use'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '★ #1 SECOND-LINE';
          if (on.has('alcohol')) {
            status = 'avoid';
            flag = '✕ CONTRAINDICATED';
            alerts.push({ lvl: 'bad', text: 'Contraindicated with significant alcohol use (Table 379-3).' });
          }
          if (on.has('preg')) {
            if (status !== 'avoid') status = 'caution';
            flag = status === 'avoid' ? flag : '! PREGNANCY RISK';
            alerts.push({ lvl: 'warn', text: 'Assess pregnancy risk: many second-line agents carry adverse reproductive effects; counsel before selection.' });
          }
          if (!on.has('alcohol') && on.has('pulm')) {
            status = 'preferred';
            flag = '✓ PREFERRED 2ND-LINE';
            alerts.push({ lvl: 'good', text: 'Most recommended second-line therapy due to efficacy and favorable side effect profile.' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'lef',
        tier: 'Second-line',
        name: 'Leflunomide',
        dose: '10–20 mg/d',
        considerations: [
          'Monitor liver and renal function and blood counts',
          'In cases of toxicity, consider cholestyramine to accelerate clearance'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('preg')) {
            status = 'caution';
            flag = '! PREGNANCY RISK';
            alerts.push({ lvl: 'warn', text: 'Assess pregnancy risk: many second-line agents have adverse reproductive effects.' });
          }
          if (on.has('alcohol')) {
            alerts.push({ lvl: 'warn', text: 'Consider liver comorbidity / monitoring of liver function, renal function, and blood counts.' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'aza',
        tier: 'Second-line',
        name: 'Azathioprine',
        dose: '50–200 mg/d or 1–2 mg/kg/d',
        considerations: [
          'Monitor liver and renal function and blood counts',
          'Consider thiopurine methyltransferase (TPMT) activity level',
          'Prose note: appears equally effective to methotrexate, although potentially higher rates of infectious complications'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('preg')) {
            status = 'caution';
            flag = '! ASSESS PREGNANCY RISK';
            alerts.push({ lvl: 'warn', text: 'Consider desire for pregnancy and adverse reproductive risks when choosing any second-line agent.' });
          }
          if (on.has('pulm') && on.has('alcohol')) {
            status = 'preferred';
            flag = '✓ ALTERNATIVE 2ND-LINE';
            alerts.push({ lvl: 'good', text: 'Appears equally effective to methotrexate (potentially higher rates of infectious complications)—consider TPMT activity level and monitor liver/renal function and blood counts.' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'mmf',
        tier: 'Second-line',
        name: 'Mycophenolate',
        dose: '1000–3000 mg/d',
        considerations: [
          'Monitor blood counts',
          'Enteric-coated option available (note: different dose range)'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('preg')) {
            status = 'caution';
            flag = '! PREGNANCY RISK';
            alerts.push({ lvl: 'warn', text: 'Consider desire for pregnancy and adverse reproductive effects when choosing second-line agents.' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'hcq',
        tier: 'Second-line',
        name: 'Hydroxychloroquine',
        dose: '200–400 mg/d',
        considerations: [
          'Periodic eye exams for retinopathy',
          'Assess QT (monitor drug interactions)',
          'Effective for skin or hypercalcemia, but not for pulmonary'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('pulm')) {
            status = 'avoid';
            flag = '✕ NOT FOR PULMONARY';
            alerts.push({ lvl: 'bad', text: 'Not recommended for pulmonary sarcoidosis (Table 379-3 & prose).' });
          }
          if (on.has('skinCa')) {
            if (status !== 'avoid') status = 'preferred';
            flag = status === 'avoid' ? '✕ NOT LUNG · ✓ SKIN/Ca²⁺' : '✓ SKIN / HYPERCALCEMIA';
            alerts.push({ lvl: 'good', text: 'Effective immunomodulator for skin disease or hypercalcemia.' });
          }
          if (on.has('steroidComorb')) {
            alerts.push({ lvl: 'warn', text: 'Requires periodic eye exams specifically for retinopathy (distinct from steroid glaucoma/cataract exams).' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'ifx',
        tier: 'Refractory disease',
        name: 'Infliximab',
        dose: '3–5 mg/kg IV at weeks 0 and 2, then every 4–8 weeks',
        considerations: [
          'Tuberculosis screening prior to use',
          'Avoid use in heart failure',
          'Allergic reactions possible with infusion',
          'Longer term association with demyelination syndrome and malignancy',
          'Can induce sarcoid-like reactions'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('hf')) {
            status = 'avoid';
            flag = '✕ AVOID IN HEART FAILURE';
            alerts.push({ lvl: 'bad', text: 'Avoid use in heart failure (Table 379-3).' });
          }
          if (on.has('tb')) {
            if (status !== 'avoid') status = 'caution';
            flag = status === 'avoid' ? flag : '! SCREEN TB FIRST';
            alerts.push({ lvl: 'warn', text: 'Tuberculosis screening prior to use (Table 379-3).' });
          }
          if (!on.has('hf') && !on.has('tb') && on.has('pulm')) {
            status = 'preferred';
            flag = '✓ MOST RCT DATA (SEVERE)';
            alerts.push({ lvl: 'good', text: 'Strongest supporting data (RCTs + larger series) for refractory/severe pulmonary disease.' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'ada',
        tier: 'Refractory disease',
        name: 'Adalimumab',
        dose: '40 mg SC every 1–2 weeks (exact dose unknown)',
        considerations: [
          'Similar precautions and adverse events as infliximab (TB screening, avoid in heart failure, demyelination/malignancy, sarcoid-like reactions)',
          'Prose note: efficacy in smaller series, particularly in ocular sarcoidosis'
        ],
        rules: (on) => {
          const alerts = [];
          let status = 'normal';
          let flag = '';
          if (on.has('hf')) {
            status = 'avoid';
            flag = '✕ AVOID IN HEART FAILURE';
            alerts.push({ lvl: 'bad', text: 'Similar precautions as infliximab: avoid use in heart failure.' });
          }
          if (on.has('tb')) {
            if (status !== 'avoid') status = 'caution';
            flag = status === 'avoid' ? flag : '! SCREEN TB FIRST';
            alerts.push({ lvl: 'warn', text: 'Similar precautions as infliximab: tuberculosis screening prior to use.' });
          }
          if (!on.has('hf') && !on.has('tb') && on.has('pulm')) {
            alerts.push({ lvl: 'good', text: 'Smaller-series efficacy (noted particularly in ocular sarcoidosis); infliximab has more supporting RCT data for severe pulmonary disease.' });
          }
          return { status, flag, alerts };
        }
      },
      {
        id: 'eta',
        tier: 'Text note (not Table 379-3)',
        name: 'Etanercept',
        dose: 'Do NOT use',
        considerations: [
          'TNF receptor antagonist',
          'Shown to be ineffective for sarcoidosis and should not be used for treatment'
        ],
        rules: () => ({
          status: 'avoid',
          flag: '✕ INEFFECTIVE · DO NOT USE',
          alerts: [{ lvl: 'bad', text: 'Ineffective for sarcoidosis — do not prescribe (use monoclonal TNF-α antibodies infliximab or adalimumab when refractory).' }]
        })
      }
    ];

    const activeFilters = new Set();
    let selectedId = 'mtx';

    const filterBox = h('div', { class: 'de-filters', role: 'group', 'aria-label': 'Patient factor filters' });
    filters.forEach((f) => {
      const inp = h('input', { type: 'checkbox', id: `de-f-${f.id}` });
      inp.addEventListener('change', () => {
        if (inp.checked) activeFilters.add(f.id);
        else activeFilters.delete(f.id);
        draw();
      });
      filterBox.appendChild(h('label', { for: `de-f-${f.id}` }, inp, h('span', {}, f.label)));
    });

    const grid = h('div', { class: 'de-grid' });
    const detail = h('div', { class: 'de-detail', 'aria-live': 'polite' });

    const draw = () => {
      grid.innerHTML = '';
      drugs.forEach((d) => {
        const res = d.rules(activeFilters);
        const cls = ['de-card'];
        if (res.status === 'avoid') cls.push('is-avoid');
        else if (res.status === 'caution') cls.push('is-caution');
        else if (res.status === 'preferred') cls.push('is-preferred');

        const card = h('button', {
          type: 'button',
          class: cls.join(' '),
          'aria-pressed': String(d.id === selectedId)
        },
          h('span', { class: 'de-tier' }, d.tier),
          h('span', { class: 'de-name' }, d.name),
          res.flag ? h('span', { class: 'de-flag' }, res.flag) : h('span', { class: 'de-flag', style: 'color:var(--muted);' }, 'Standard table profile')
        );
        card.addEventListener('click', () => {
          selectedId = d.id;
          draw();
        });
        grid.appendChild(card);
      });

      const cur = drugs.find((d) => d.id === selectedId) || drugs[0];
      const res = cur.rules(activeFilters);
      detail.innerHTML = '';
      detail.appendChild(h('h5', {}, cur.name));
      detail.appendChild(h('p', { class: 'de-dose' }, `Dose: ${cur.dose}`));
      if (res.alerts.length) {
        const alertWrap = h('div', { class: 'de-alerts' });
        res.alerts.forEach((a) => alertWrap.appendChild(h('div', { class: `de-alert ${a.lvl}` }, a.text)));
        detail.appendChild(alertWrap);
      }
      const ul = h('ul');
      cur.considerations.forEach((c) => ul.appendChild(h('li', {}, c)));
      detail.appendChild(h('p', { style: 'font-weight:600; font-size:13px; margin:10px 0 2px;' }, 'Key considerations:'));
      detail.appendChild(ul);
    };

    root.append(
      h('p', { class: 'w-note', style: 'margin-bottom:8px;' }, 'Toggle patient factors to flag contraindications, cautions, and organ-specific matches across Table 379-3 (plus etanercept from the text). Click any drug card for dosing and monitoring.'),
      filterBox,
      grid,
      detail
    );

    draw();
  })();
});
