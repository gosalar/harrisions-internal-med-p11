/* Widgets for ch369-s1 — Antiphospholipid Syndrome */
Site.ready(() => {
  const { h } = Site;

  /* ----------------------------------------------------------------------
   * 1. Clinical Feature Frequency Explorer (Table 369-1)
   * ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-feature-explorer .w-body');
    if (!body) return;

    const features = [
      { label: 'Deep-vein thrombosis', pct: 39, group: 'venous', tag: 'Venous/Skin' },
      { label: 'Livedo reticularis', pct: 24, group: 'venous', tag: 'Venous/Skin' },
      { label: 'Pulmonary embolism', pct: 14, group: 'venous', tag: 'Venous/Skin' },
      { label: 'Superficial thrombophlebitis', pct: 12, group: 'venous', tag: 'Venous/Skin' },
      { label: 'Thrombosis in various other sites', pct: 11, group: 'venous', tag: 'Venous/Skin' },
      { label: 'Stroke', pct: 20, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Cardiac valve thickening/dysfunction and/or Libman-Sacks vegetations', pct: 14, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Transient ischemic attack', pct: 11, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Myocardial ischemia (infarction or angina) and coronary bypass graft thrombosis', pct: 10, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Leg ulcers and/or digital gangrene', pct: 9, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Arterial thrombosis in the extremities', pct: 7, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Retinal artery thrombosis/amaurosis fugax', pct: 7, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Ischemia of visceral organs or avascular necrosis of bone', pct: 6, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Multi-infarct dementia', pct: 3, group: 'arterial', tag: 'Arterial/Card' },
      { label: 'Migraine', pct: 20, group: 'neuro', tag: 'Neurologic' },
      { label: 'Epilepsy', pct: 7, group: 'neuro', tag: 'Neurologic' },
      { label: 'Chorea', pct: 1, group: 'neuro', tag: 'Neurologic' },
      { label: 'Cerebellar ataxia', pct: 1, group: 'neuro', tag: 'Neurologic' },
      { label: 'Transverse myelopathy', pct: 0.5, group: 'neuro', tag: 'Neurologic' },
      { label: 'Renal manifestations (artery/vein/glomerular thrombosis, fibrous intima hyperplasia)', pct: 3, group: 'other', tag: 'Renal' },
      { label: 'Arthralgias', pct: 39, group: 'other', tag: 'MSK' },
      { label: 'Arthritis', pct: 27, group: 'other', tag: 'MSK' },
      { label: 'Preeclampsia (per pregnancies)', pct: 10, group: 'obfetal', tag: 'Obstetric' },
      { label: 'Eclampsia (per pregnancies)', pct: 4, group: 'obfetal', tag: 'Obstetric' },
      { label: 'Early fetal loss (<10 weeks, per pregnancies)', pct: 35, group: 'obfetal', tag: 'Fetal' },
      { label: 'Late fetal loss (≥10 weeks, per pregnancies)', pct: 17, group: 'obfetal', tag: 'Fetal' },
      { label: 'Premature birth among the live births', pct: 11, group: 'obfetal', tag: 'Fetal' },
      { label: 'Thrombocytopenia', pct: 30, group: 'other', tag: 'Heme' },
      { label: 'Autoimmune hemolytic anemia', pct: 10, group: 'other', tag: 'Heme' }
    ];

    const filters = [
      { id: 'all', label: 'All (29)' },
      { id: 'venous', label: 'Venous & Skin' },
      { id: 'arterial', label: 'Arterial & Cardiac' },
      { id: 'neuro', label: 'Neurologic' },
      { id: 'obfetal', label: 'Obstetric & Fetal' },
      { id: 'other', label: 'MSK / Renal / Heme' }
    ];

    let activeGroup = 'all';
    let sortDesc = true;

    const filterBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter Table 369-1 domains' });
    const sortBtn = h('button', { type: 'button', class: 'btn', 'aria-pressed': 'true' }, 'Sorted: % descending');
    const toolbar = h('div', { class: 'fe-toolbar' }, filterBar, sortBtn);
    const summary = h('p', { class: 'fe-summary', 'aria-live': 'polite' });
    const listWrap = h('div', { class: 'fe-bar-wrap' });
    const foot = h('p', { class: 'w-note', style: 'margin-top:10px' }, 'Percentages match Table 369-1 (Cervera et al., 2002). Obstetric and fetal frequencies refer to the number of pregnancies; premature birth refers to live births.');

    const filterBtns = filters.map((f) => {
      const btn = h('button', {
        type: 'button',
        'aria-pressed': f.id === activeGroup ? 'true' : 'false',
        'data-group': f.id
      }, f.label);
      btn.addEventListener('click', () => {
        activeGroup = f.id;
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.group === activeGroup ? 'true' : 'false'));
        render();
      });
      filterBar.appendChild(btn);
      return btn;
    });

    sortBtn.addEventListener('click', () => {
      sortDesc = !sortDesc;
      sortBtn.setAttribute('aria-pressed', sortDesc ? 'true' : 'false');
      sortBtn.textContent = sortDesc ? 'Sorted: % descending' : 'Sorted: Book order';
      render();
    });

    const render = () => {
      const rows = features.filter((item) => activeGroup === 'all' || item.group === activeGroup);
      if (sortDesc) rows.sort((a, b) => b.pct - a.pct);
      const top = rows.reduce((best, item) => (item.pct > best.pct ? item : best), rows[0]);
      summary.textContent = `Showing ${rows.length} rows · Highest: ${top.pct}% (${top.label.split(' (')[0]})`;
      listWrap.innerHTML = '';
      rows.forEach((item) => {
        const widthPct = Math.max(1, Math.min(100, Math.round((item.pct / 40) * 1000) / 10));
        const pctStr = Number.isInteger(item.pct) ? `${item.pct}%` : `${item.pct.toFixed(1)}%`;
        listWrap.appendChild(
          h('div', { class: 'fe-row' },
            h('div', { class: 'fe-label' }, item.label, h('span', { class: 'fe-domain-tag' }, item.tag)),
            h('div', { class: 'fe-track-wrap' },
              h('span', { class: 'fe-track', 'aria-hidden': 'true' },
                h('span', { class: 'fe-fill', style: `width:${widthPct}%` })
              ),
              h('span', { class: 'fe-val' }, pctStr)
            )
          )
        );
      });
    };

    body.innerHTML = '';
    body.append(toolbar, summary, listWrap, foot);
    render();
  })();

  /* ----------------------------------------------------------------------
   * 2. 2023 ACR/EULAR Classification Criteria Calculator (Table 369-2)
   * ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-acr-eular-calc .w-body');
    if (!body) return;

    const clinicalDomains = [
      {
        id: 'vte',
        label: '1. Venous thromboembolism (VTE)',
        options: [
          { v: '0', pts: 0, text: 'None (0 pts)' },
          { v: '1', pts: 1, text: 'With high-risk VTE profile (1 pt)' },
          { v: '3', pts: 3, text: 'Without a high-risk VTE profile (3 pts)' }
        ]
      },
      {
        id: 'art',
        label: '2. Arterial thrombosis',
        options: [
          { v: '0', pts: 0, text: 'None (0 pts)' },
          { v: '2', pts: 2, text: 'With high-risk CVD profile (2 pts)' },
          { v: '4', pts: 4, text: 'Without high-risk CVD profile (4 pts)' }
        ]
      },
      {
        id: 'micro',
        label: '3. Microvascular events',
        options: [
          { v: '0', pts: 0, text: 'None (0 pts)' },
          { v: '2', pts: 2, text: 'Suspected: livedo racemosa/livedoid vasculopathy (exam), aPL-nephropathy (exam/lab), or pulmonary hemorrhage (symptoms & imaging) (2 pts)' },
          { v: '5', pts: 5, text: 'Established: pathology-proven livedoid vasculopathy/aPL-nephropathy, BAL/pathology pulmonary hemorrhage, or imaging/pathology myocardial/adrenal hemorrhage (5 pts)' }
        ]
      },
      {
        id: 'ob',
        label: '4. Obstetric complications',
        options: [
          { v: '0', pts: 0, text: 'None (0 pts)' },
          { v: '1a', pts: 1, text: '≥3 consecutive prefetal (<10 w) and/or early fetal deaths (10w0d–15w6d) (1 pt; Table 369-2 prints >3)' },
          { v: '1b', pts: 1, text: 'Fetal death (16w0d–33w6d) without PEC/PI with severe features (1 pt)' },
          { v: '3', pts: 3, text: 'PEC with severe features (<34w0d) or PI with severe features (<34w0d) ± fetal death (3 pts)' },
          { v: '4', pts: 4, text: 'PEC with severe features (<34w0d) and PI with severe features (<34w0d) ± fetal death (4 pts)' }
        ]
      },
      {
        id: 'valve',
        label: '5. Cardiac valve disease',
        options: [
          { v: '0', pts: 0, text: 'None (0 pts)' },
          { v: '2', pts: 2, text: 'Thickening (2 pts)' },
          { v: '4', pts: 4, text: 'Vegetation (4 pts)' }
        ]
      },
      {
        id: 'heme',
        label: '6. Hematologic manifestations',
        options: [
          { v: '0', pts: 0, text: 'None (0 pts)' },
          { v: '2', pts: 2, text: 'Thrombocytopenia (otherwise unexplained lowest platelet count ever 20–130 × 10⁹/L) (2 pts)' }
        ]
      }
    ];

    const labDomains = [
      {
        id: 'la',
        label: 'Lupus anticoagulant (LA) test',
        options: [
          { v: '0', pts: 0, text: 'Negative / not done (0 pts)' },
          { v: '1', pts: 1, text: 'One time positive (1 pt)' },
          { v: '5', pts: 5, text: 'Persistent (two occasions 12 weeks apart) (5 pts)' }
        ]
      },
      {
        id: 'elisa',
        label: 'aCL and/or anti-β₂GPI antibodies (persistent)',
        options: [
          { v: '0', pts: 0, text: 'Negative / <40 units (0 pts)' },
          { v: '1', pts: 1, text: 'Moderate (40–79) or high (≥80) IgM aCL and/or anti-β₂GPI (1 pt)' },
          { v: '4', pts: 4, text: 'Moderate (40–79 units) IgG aCL and/or anti-β₂GPI (4 pts)' },
          { v: '5', pts: 5, text: 'High (≥80 units) positive IgG aCL or anti-β₂GPI (5 pts)' },
          { v: '7', pts: 7, text: 'High (≥80 units) IgG aCL and anti-β₂GPI (7 pts)' }
        ]
      }
    ];

    const selects = {};
    const makeField = (dom) => {
      const selId = `ae-sel-${dom.id}`;
      const sel = h('select', { id: selId });
      dom.options.forEach((opt) => {
        const optionEl = h('option', { value: opt.v }, opt.text);
        optionEl.dataset.pts = String(opt.pts);
        sel.appendChild(optionEl);
      });
      selects[dom.id] = sel;
      return h('div', { class: 'ae-field' }, h('label', { for: selId }, dom.label), sel);
    };

    const presetBar = h('div', { class: 'ae-presets', role: 'group', 'aria-label': 'Example cases' });
    const btnClassic = h('button', { type: 'button', class: 'btn' }, 'Classic VTE case');
    const btnBorder = h('button', { type: 'button', class: 'btn' }, 'Borderline single LA');
    const btnMixed = h('button', { type: 'button', class: 'btn' }, 'Arterial + low plts');
    const btnReset = h('button', { type: 'button', class: 'btn' }, 'Reset');
    presetBar.append(btnClassic, btnBorder, btnMixed, btnReset);

    const leftCol = h('div', { class: 'ae-domain-grid' });
    leftCol.appendChild(h('div', { class: 'ae-group-title' }, 'Clinical Domains (≥ 3 pts required)'));
    clinicalDomains.forEach((d) => leftCol.appendChild(makeField(d)));

    const altCheck = h('input', { type: 'checkbox', id: 'ae-alt-cause' });
    const altWrap = h('label', { class: 'w-check', for: 'ae-alt-cause', style: 'margin-top:6px' },
      altCheck,
      h('span', {}, 'All selected clinical finding(s) have an equally or more likely alternative explanation')
    );
    leftCol.appendChild(altWrap);

    leftCol.appendChild(h('div', { class: 'ae-group-title' }, 'Laboratory Domains (≥ 3 pts required)'));
    labDomains.forEach((d) => leftCol.appendChild(makeField(d)));

    const clinBox = h('div', { class: 'ae-score-box' });
    const clinVal = h('span', { class: 'ae-v' }, '0');
    clinBox.append(h('span', { class: 'ae-k' }, 'Clinical pts (need ≥ 3)'), clinVal);

    const labBox = h('div', { class: 'ae-score-box' });
    const labVal = h('span', { class: 'ae-v' }, '0');
    labBox.append(h('span', { class: 'ae-k' }, 'Laboratory pts (need ≥ 3)'), labVal);

    const verdictEl = h('div', { class: 'w-feedback', 'aria-live': 'polite' });
    const clinMeter = h('i', { style: 'width:0%' });
    const labMeter = h('i', { style: 'width:0%' });
    const outCol = h('div', { class: 'w-out' },
      h('div', { class: 'ae-scores' }, clinBox, labBox),
      h('p', { class: 'w-note', style: 'margin:0 0 3px' }, 'Clinical progress toward 3 pts'),
      h('div', { class: 'meter', style: 'margin-bottom:8px' }, clinMeter),
      h('p', { class: 'w-note', style: 'margin:0 0 3px' }, 'Laboratory progress toward 3 pts'),
      h('div', { class: 'meter', style: 'margin-bottom:10px' }, labMeter),
      verdictEl,
      h('p', { class: 'w-note', style: 'margin-top:10px' }, 'Per Table 369-2 and prose: clinical manifestations with other equally or more likely explanations are not counted, and laboratory persistence uses two occasions 12 weeks apart.')
    );

    const getPts = (id) => {
      const sel = selects[id];
      const opt = sel.options[sel.selectedIndex];
      return opt ? Math.max(0, Number(opt.dataset.pts) || 0) : 0;
    };

    const recalc = () => {
      const clinRaw = clinicalDomains.reduce((sum, d) => sum + getPts(d.id), 0);
      const lab = labDomains.reduce((sum, d) => sum + getPts(d.id), 0);
      const altExcluded = altCheck.checked;
      const clin = altExcluded ? 0 : clinRaw;

      clinVal.textContent = String(clin);
      labVal.textContent = String(lab);
      clinBox.classList.toggle('met', clin >= 3);
      labBox.classList.toggle('met', lab >= 3);

      clinMeter.style.width = `${Math.max(0, Math.min(100, Math.round((clin / 3) * 100)))}%`;
      labMeter.style.width = `${Math.max(0, Math.min(100, Math.round((lab / 3) * 100)))}%`;

      verdictEl.className = 'w-feedback';
      if (altExcluded && clinRaw > 0) {
        verdictEl.classList.add('no');
        verdictEl.textContent = '⚠ Excluded: clinical manifestations with an equally or more likely explanation cannot be counted under the 2023 ACR/EULAR criteria (effective clinical score: 0 pts).';
      } else if (clin >= 3 && lab >= 3) {
        verdictEl.classList.add('ok');
        verdictEl.textContent = `✓ Classified as APS: ${clin} clinical pts and ${lab} laboratory pts (meets both ≥ 3 thresholds).`;
      } else {
        verdictEl.classList.add('no');
        const missing = [];
        if (clin < 3) missing.push(`clinical (${clin}/3)`);
        if (lab < 3) missing.push(`laboratory (${lab}/3)`);
        verdictEl.textContent = `✕ Does not classify as APS yet — short on ${missing.join(' and ')}.`;
      }
    };

    const setValues = (vals, alt = false) => {
      Object.keys(selects).forEach((k) => { selects[k].value = vals[k] || '0'; });
      altCheck.checked = alt;
      recalc();
    };

    Object.values(selects).forEach((sel) => sel.addEventListener('change', recalc));
    altCheck.addEventListener('change', recalc);
    btnClassic.addEventListener('click', () => setValues({ vte: '3', la: '5' }));
    btnBorder.addEventListener('click', () => setValues({ vte: '3', la: '1' }));
    btnMixed.addEventListener('click', () => setValues({ art: '2', heme: '2', la: '5', elisa: '4' }));
    btnReset.addEventListener('click', () => setValues({}));

    const grid = h('div', { class: 'w-grid' }, leftCol, outCol);
    body.innerHTML = '';
    body.append(presetBar, grid);
    recalc();
  })();

  /* ----------------------------------------------------------------------
   * 3. CAPS 4-Criteria Classifier & TMA Mimic Check
   * ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-caps-check .w-body');
    if (!body) return;

    const criteria = [
      { id: 'c1', text: '(1) Thrombosis in three or more organs/systems' },
      { id: 'c2', text: '(2) Development in less than a week' },
      { id: 'c3', text: '(3) Histologic evidence of small-vessel thrombosis in at least one organ' },
      { id: 'c4', text: '(4) aPL presence' }
    ];

    const mimics = [
      { id: 'ttp', label: 'TTP', note: 'Thrombotic thrombocytopenic purpura — core TMA mimic (microangiopathic hemolytic anemia and severe thrombocytopenia).' },
      { id: 'hus', label: 'HUS', note: 'Hemolytic-uremic syndrome — core TMA mimic to exclude alongside CAPS.' },
      { id: 'dic', label: 'DIC', note: 'Disseminated intravascular coagulation — shares MAHA, severe thrombocytopenia, and multi-organ microvascular thrombosis.' },
      { id: 'hit', label: 'HIT', note: 'Heparin-induced thrombocytopenia — thrombotic microangiopathy mimic to exclude in the differential diagnosis of CAPS.' }
    ];

    const checksCol = h('div', {});
    const inputs = criteria.map((c) => {
      const inp = h('input', { type: 'checkbox', id: `caps-${c.id}` });
      checksCol.appendChild(h('label', { class: 'w-check', for: `caps-${c.id}` }, inp, h('span', {}, c.text)));
      return { inp, c };
    });
    const resetBtn = h('button', { type: 'button', class: 'btn', style: 'margin-top:8px' }, 'Reset criteria');
    checksCol.appendChild(resetBtn);

    const scoreBig = h('div', { class: 'w-big' }, '0 / 4 criteria');
    const meterFill = h('i', { style: 'width:0%' });
    const fb = h('div', { class: 'w-feedback', 'aria-live': 'polite' });

    const mimicDetail = h('p', { class: 'caps-mimic-detail', 'aria-live': 'polite' }, 'Tap a TMA mimic above to review the differential reminder.');
    const mimicBtnsWrap = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'CAPS TMA mimics' });
    const mimicBtns = mimics.map((m) => {
      const b = h('button', { type: 'button', 'aria-pressed': 'false', 'data-mimic': m.id }, m.label);
      b.addEventListener('click', () => {
        mimicBtns.forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.mimic === m.id ? 'true' : 'false'));
        mimicDetail.textContent = m.note;
      });
      mimicBtnsWrap.appendChild(b);
      return b;
    });

    const outCol = h('div', { class: 'w-out' },
      scoreBig,
      h('div', { class: 'meter', style: 'margin:8px 0 10px' }, meterFill),
      fb,
      h('div', { class: 'caps-mimics' },
        h('p', { class: 'w-note', style: 'margin:0 0 6px;font-weight:600' }, 'Exclude TMA Mimics (MAHA + severe thrombocytopenia):'),
        mimicBtnsWrap,
        mimicDetail
      )
    );

    const update = () => {
      const count = inputs.filter((x) => x.inp.checked).length;
      const missing = inputs.filter((x) => !x.inp.checked).map((x) => x.c.text.slice(0, 3));
      scoreBig.textContent = `${count} / 4 criteria`;
      meterFill.style.width = `${Math.max(0, Math.min(100, count * 25))}%`;
      fb.className = 'w-feedback';
      if (count === 4) {
        fb.classList.add('ok');
        fb.textContent = '✓ Definite CAPS: all four criteria fulfilled. Initiate glucocorticoids, heparin, and plasma exchange or IVIG together with management of triggering events (e.g., infections).';
      } else if (count >= 2) {
        fb.classList.add('no');
        fb.textContent = `Probable CAPS (combination of criteria present; missing ${missing.join(', ')}). Confirm missing elements—such as histology—while excluding TTP, HUS, DIC, and HIT.`;
      } else if (count === 1) {
        fb.classList.add('no');
        fb.textContent = `Insufficient on its own (${count}/4). Probable CAPS requires a combination of criteria; evaluate remaining features and TMA mimics.`;
      } else {
        fb.textContent = 'Check present findings to classify definite CAPS (4/4) versus probable CAPS.';
      }
    };

    inputs.forEach((x) => x.inp.addEventListener('change', update));
    resetBtn.addEventListener('click', () => {
      inputs.forEach((x) => { x.inp.checked = false; });
      update();
    });

    body.innerHTML = '';
    body.appendChild(h('div', { class: 'w-grid' }, checksCol, outCol));
    update();
  })();

  /* ----------------------------------------------------------------------
   * 4. Treatment Regimen Explorer & 5-Case Bedside Decision Lab
   * ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-treatment-lab .w-body');
    if (!body) return;

    const scenarios = [
      { id: 'asym', label: 'Asymptomatic / SLE (high-risk aPL)', rx: 'Prophylactic low-dose aspirin (LDA)', detail: 'Recommended for asymptomatic individuals or SLE patients with a high-risk aPL profile and no previous thrombotic event or pregnancy morbidity.' },
      { id: 'nonpreg-ob', label: 'Nonpregnant, prior obstetric APS', rx: 'Low-dose aspirin (LDA)', detail: 'Independently of whether underlying SLE is present, LDA seems to reduce the risk of a subsequent thrombotic event.' },
      { id: 'vte', label: 'First unprovoked venous thrombosis', rx: 'Lifelong VKA (INR 2.0–3.0)', detail: 'Do not substitute DOACs: meta-analysis of four open-label RCTs showed prior thrombosis type (arterial vs venous) did not affect the increased odds of arterial thrombosis with DOACs versus VKAs.' },
      { id: 'art', label: 'Arterial thrombosis', rx: 'Lifelong VKA (INR 3.0–4.0 or 2.0–3.0 ± LDA 75–100 mg daily)', detail: 'Target depends on the patient’s thrombotic/hemorrhagic profile. DOACs increase arterial event risk, especially in triple positivity or prior arterial thrombosis.' },
      { id: 'preg-ob', label: 'Pregnant: history of obstetric APS', rx: 'LDA + prophylactic-dose LMWH', detail: 'Standard combination regimen during pregnancy when there is prior obstetric APS without thrombosis.' },
      { id: 'preg-thromb', label: 'Pregnant: history of thrombotic APS', rx: 'LDA + therapeutic-dose LMWH', detail: 'Therapeutic-intensity LMWH is required alongside LDA for pregnant women with thrombotic APS.' },
      { id: 'preg-refrac', label: 'Recurrent obstetric complications', rx: 'Escalate LMWH to therapeutic OR oral HCQ 400 mg/d OR low-dose prednisolone (1st trimester)', detail: 'Alternative options when obstetric complications recur despite standard LDA + prophylactic LMWH treatment.' },
      { id: 'caps', label: 'Acute CAPS', rx: 'Glucocorticoids + heparin + plasma exchange or IVIG + treat triggers', detail: 'Promptly address triggering events such as infections alongside combination triple therapy.' },
      { id: 'caps-ref', label: 'Refractory CAPS', rx: 'Rituximab (B-cell depletion) or eculizumab (complement inhibition)', detail: 'Alternative options when CAPS fails to respond to glucocorticoids, heparin, and plasma exchange or IVIG.' }
    ];

    const cases = [
      {
        stem: '1. A 31-year-old woman with SLE and triple-positive high-titer IgG aPL has never had a blood clot or pregnancy complication. Best prophylactic strategy?',
        choices: ['Lifelong VKA (INR 2.0–3.0)', 'Prophylactic low-dose aspirin (LDA)', 'Prophylactic LMWH alone', 'Eculizumab'],
        ans: 1,
        fb: 'for asymptomatic individuals or SLE patients with a high-risk aPL profile and no prior thrombosis or pregnancy morbidity, prophylactic LDA is recommended.'
      },
      {
        stem: '2. A 35-year-old man with persistent triple-positive aPL presents after his first unprovoked DVT. Best long-term anticoagulation?',
        choices: ['DOAC for 6 months', 'LDA 75–100 mg daily alone', 'Lifelong VKA targeting INR 2.0–3.0', 'IVIG monthly'],
        ans: 2,
        fb: 'lifelong VKA with INR 2.0–3.0 is recommended after unprovoked venous thrombosis. DOACs raise arterial thrombosis odds versus VKAs regardless of whether prior thrombosis was venous or arterial.'
      },
      {
        stem: '3. A 28-year-old woman with a history of thrombotic APS (previous DVT) is now 6 weeks pregnant. Best regimen?',
        choices: ['LDA + prophylactic-dose LMWH', 'LDA + therapeutic-dose LMWH', 'Warfarin (INR 2.0–3.0) + LDA', 'No therapy until 20 weeks'],
        ans: 1,
        fb: 'in pregnant women with thrombotic APS, LDA plus therapeutic-dose LMWH is recommended (whereas obstetric-only APS uses prophylactic-dose LMWH).'
      },
      {
        stem: '4. A pregnant woman with obstetric APS experiences recurrent pregnancy complications despite LDA and prophylactic LMWH. Which alternative is listed in the chapter?',
        choices: ['Switch to a DOAC', 'Increase LMWH to therapeutic dose, or add oral HCQ 400 mg/d or low-dose prednisolone (1st trimester)', 'Stop LDA and continue observation', 'Start rituximab immediately'],
        ans: 1,
        fb: 'escalating LMWH from prophylactic to therapeutic, oral hydroxychloroquine 400 mg/d, or low-dose prednisolone in the first trimester are listed alternative options.'
      },
      {
        stem: '5. A patient with definite CAPS shows no improvement after glucocorticoids, heparin, plasma exchange, and antibiotics for triggering pneumonia. Next alternative option?',
        choices: ['Switch heparin to DOAC', 'Low-dose aspirin monotherapy', 'B-cell depletion (rituximab) or complement inhibition (eculizumab)', 'Hydroxychloroquine 400 mg/d alone'],
        ans: 2,
        fb: 'for refractory CAPS, B-cell depletion (e.g., rituximab) or complement inhibition (e.g., eculizumab) are alternative therapies.'
      }
    ];

    const modeTabs = h('div', { class: 'tl-mode-tabs', role: 'group', 'aria-label': 'Management lab mode' });
    const btnExplore = h('button', { type: 'button', class: 'btn primary', 'aria-pressed': 'true' }, 'Regimen Explorer');
    const btnQuiz = h('button', { type: 'button', class: 'btn', 'aria-pressed': 'false' }, '5-Case Decision Challenge');
    modeTabs.append(btnExplore, btnQuiz);

    /* Explorer Panel */
    const explorePanel = h('div', {});
    const pState = { iso: 'IgG', num: 'multi', titer: 'high', pers: 'yes' };
    const profileBadge = h('span', { class: 'tl-profile-badge high' });

    const makeToggleGroup = (title, key, opts) => {
      const grp = h('div', { class: 'w-choices', role: 'group', 'aria-label': title });
      const btns = opts.map((o) => {
        const b = h('button', { type: 'button', 'aria-pressed': pState[key] === o.v ? 'true' : 'false' }, o.l);
        b.addEventListener('click', () => {
          pState[key] = o.v;
          btns.forEach((x) => x.setAttribute('aria-pressed', 'false'));
          b.setAttribute('aria-pressed', 'true');
          updateProfile();
        });
        grp.appendChild(b);
        return b;
      });
      return h('div', { class: 'tl-profile-item' }, h('span', {}, title), grp);
    };

    const updateProfile = () => {
      const highCount = (pState.iso === 'IgG' ? 1 : 0) + (pState.num === 'multi' ? 1 : 0) + (pState.titer === 'high' ? 1 : 0) + (pState.pers === 'yes' ? 1 : 0);
      if (highCount >= 3) {
        profileBadge.className = 'tl-profile-badge high';
        profileBadge.textContent = `HIGH-RISK FEATURES: ${highCount} / 4`;
      } else {
        profileBadge.className = 'tl-profile-badge low';
        profileBadge.textContent = `HIGH-RISK FEATURES: ${highCount} / 4 (lower-risk elements present)`;
      }
    };

    const profileWrap = h('div', {},
      h('p', { class: 'w-note', style: 'margin:0 0 6px;font-weight:600' }, 'Step 1 · Gauge the aPL Risk Profile (4 determinants):'),
      h('div', { class: 'tl-profile-grid' },
        makeToggleGroup('Isotype', 'iso', [{ v: 'IgG', l: 'IgG' }, { v: 'IgM', l: 'IgM' }]),
        makeToggleGroup('No. of aPL', 'num', [{ v: 'multi', l: '2–3' }, { v: 'single', l: 'Single' }]),
        makeToggleGroup('Titer', 'titer', [{ v: 'high', l: 'Mod–High' }, { v: 'low', l: 'Low' }]),
        makeToggleGroup('Persistence', 'pers', [{ v: 'yes', l: 'Persistent' }, { v: 'no', l: 'Transient' }])
      ),
      h('div', { style: 'margin-bottom:12px' }, profileBadge)
    );

    const scBtnsWrap = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'APS treatment scenarios', style: 'margin-bottom:10px' });
    const scOut = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const scTitle = h('div', { class: 'w-big' });
    const scDetail = h('p', { class: 'w-note', style: 'margin:6px 0 0' });
    scOut.append(scTitle, scDetail);

    const scBtns = scenarios.map((sc, idx) => {
      const b = h('button', { type: 'button', 'aria-pressed': idx === 2 ? 'true' : 'false' }, sc.label);
      b.addEventListener('click', () => {
        scBtns.forEach((x) => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        scTitle.textContent = sc.rx;
        scDetail.textContent = sc.detail;
      });
      scBtnsWrap.appendChild(b);
      return b;
    });
    scTitle.textContent = scenarios[2].rx;
    scDetail.textContent = scenarios[2].detail;

    explorePanel.append(
      profileWrap,
      h('p', { class: 'w-note', style: 'margin:0 0 6px;font-weight:600' }, 'Step 2 · Pick a Clinical Scenario:'),
      scBtnsWrap,
      scOut
    );

    /* Case Challenge Panel */
    const quizPanel = h('div', { hidden: true });
    let caseIdx = 0;
    const answers = new Map();

    const progressEl = h('div', { class: 'tl-progress', 'aria-live': 'polite' });
    const stemEl = h('p', { class: 'tl-case-stem' });
    const optWrap = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Choose the best regimen' });
    const fbEl = h('div', { class: 'w-feedback', 'aria-live': 'polite', hidden: true });
    const prevBtn = h('button', { type: 'button', class: 'btn' }, '← Previous');
    const nextBtn = h('button', { type: 'button', class: 'btn' }, 'Next case →');
    const resetCasesBtn = h('button', { type: 'button', class: 'btn' }, 'Reset cases');

    const renderCase = () => {
      const cur = cases[caseIdx];
      const correctCount = [...answers.entries()].filter(([i, choice]) => cases[i].ans === choice).length;
      progressEl.textContent = `Case ${caseIdx + 1} of ${cases.length} · Answered: ${answers.size}/${cases.length} · Score: ${correctCount}/${cases.length}`;
      stemEl.textContent = cur.stem;
      optWrap.innerHTML = '';
      const picked = answers.get(caseIdx);

      cur.choices.forEach((txt, cIdx) => {
        const b = h('button', { type: 'button', 'aria-pressed': picked === cIdx ? 'true' : 'false' }, txt);
        b.addEventListener('click', () => {
          answers.set(caseIdx, cIdx);
          renderCase();
        });
        optWrap.appendChild(b);
      });

      if (picked !== undefined) {
        fbEl.hidden = false;
        fbEl.className = 'w-feedback ' + (picked === cur.ans ? 'ok' : 'no');
        fbEl.textContent = picked === cur.ans ? `✓ Correct — ${cur.fb}` : `✕ Not the best option — ${cur.fb}`;
      } else {
        fbEl.hidden = true;
        fbEl.textContent = '';
      }

      prevBtn.disabled = caseIdx === 0;
      nextBtn.disabled = caseIdx === cases.length - 1;
    };

    prevBtn.addEventListener('click', () => {
      if (caseIdx > 0) { caseIdx -= 1; renderCase(); }
    });
    nextBtn.addEventListener('click', () => {
      if (caseIdx < cases.length - 1) { caseIdx += 1; renderCase(); }
    });
    resetCasesBtn.addEventListener('click', () => {
      answers.clear();
      caseIdx = 0;
      renderCase();
    });

    quizPanel.append(progressEl, stemEl, optWrap, fbEl, h('div', { class: 'tl-nav' }, prevBtn, nextBtn, resetCasesBtn));

    const switchMode = (toQuiz) => {
      explorePanel.hidden = toQuiz;
      quizPanel.hidden = !toQuiz;
      btnExplore.setAttribute('aria-pressed', toQuiz ? 'false' : 'true');
      btnQuiz.setAttribute('aria-pressed', toQuiz ? 'true' : 'false');
      btnExplore.classList.toggle('primary', !toQuiz);
      btnQuiz.classList.toggle('primary', toQuiz);
    };

    btnExplore.addEventListener('click', () => switchMode(false));
    btnQuiz.addEventListener('click', () => switchMode(true));

    body.innerHTML = '';
    body.append(modeTabs, explorePanel, quizPanel);
    updateProfile();
    renderCase();
  })();
});
