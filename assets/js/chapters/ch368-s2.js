/* Widgets for ch368-s2: Drug-induced Lupus, Reproductive Health, Outcomes & Damage */

Site.ready(() => {
  'use strict';

  const setPressed = (group, activeBtn) => {
    group.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn === activeBtn ? 'true' : 'false');
    });
  };

  /* ----------------------------------------------------------------------
     Widget 1: DIL Offending-Drug Explorer & Bedside Differentiator
     ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-dil-triage .w-body');
    if (!body) return;

    const drugs = [
      { cat: 'classic', badge: 'Highest Risk · Up to 30%', hi: true, name: 'Procainamide', cls: 'Antiarrhythmic', note: 'Highest reported incidence of DIL (risk reported as high as 30%).' },
      { cat: 'classic', badge: 'First Identified · 1954', hi: true, name: 'Hydralazine', cls: 'Antihypertensive', note: 'First agent identified to cause lupus symptoms (1954).' },
      { cat: 'classic', badge: 'Associated', hi: false, name: 'Methyldopa', cls: 'Antihypertensive', note: 'Antihypertensive associated with DIL.' },
      { cat: 'classic', badge: 'Associated', hi: false, name: 'Other antiarrhythmics', cls: 'Antiarrhythmic', note: 'Additional antiarrhythmic agents associated with DIL.' },
      { cat: 'classic', badge: 'Associated', hi: false, name: 'ACE inhibitors & beta blockers', cls: 'Cardiovascular', note: 'Several ACE inhibitors and beta blockers are associated with DIL.' },
      { cat: 'classic', badge: 'Associated', hi: false, name: 'Hydrochlorothiazide', cls: 'Diuretic', note: 'Diuretic associated with DIL.' },
      { cat: 'abx', badge: 'Associated', hi: false, name: 'Minocycline', cls: 'Antibiotic', note: 'Antibiotic associated with DIL.' },
      { cat: 'abx', badge: 'Associated', hi: false, name: 'Isoniazid', cls: 'Antibiotic', note: 'Antibiotic associated with DIL.' },
      { cat: 'abx', badge: 'Associated', hi: false, name: 'Rifampin', cls: 'Antibiotic', note: 'Antibiotic associated with DIL.' },
      { cat: 'abx', badge: 'Associated', hi: false, name: 'Nitrofurantoin', cls: 'Antibiotic', note: 'Antibiotic associated with DIL.' },
      { cat: 'abx', badge: 'Associated', hi: false, name: 'Sulfasalazine', cls: 'Antirheumatic', note: 'Antirheumatic drug associated with DIL.' },
      { cat: 'cns', badge: 'Associated', hi: false, name: 'Phenytoin & carbamazepine', cls: 'Anticonvulsants', note: 'Anticonvulsants associated with DIL.' },
      { cat: 'cns', badge: 'Associated', hi: false, name: 'Chlorpromazine', cls: 'Antipsychotic', note: 'Antipsychotic listed among agents associated with DIL.' },
      { cat: 'cns', badge: 'Associated · Class Note', hi: false, name: 'Lithium', cls: 'Mood stabilizer (printed under antipsychotics in book)', note: 'Associated with DIL; FDA-classified as a mood-stabilizing agent rather than an antipsychotic.' },
      { cat: 'cns', badge: 'Associated', hi: false, name: 'Propylthiouracil', cls: 'Antithyroid', note: 'Antithyroid agent associated with DIL.' },
      { cat: 'cns', badge: 'Associated', hi: false, name: 'PPIs, NSAIDs & oral contraceptives', cls: 'Other small-molecule classes', note: 'Proton pump inhibitors, NSAIDs, and oral contraceptives.' },
      { cat: 'bio', badge: 'Biologic', hi: false, name: 'Infliximab & etanercept', cls: 'Anti–TNF-α agents', note: 'Antitumor necrosis factor α medications associated with DIL.' },
      { cat: 'bio', badge: 'Biologic', hi: false, name: 'IFN-α', cls: 'Interferon biologic', note: 'Biologic agent associated with DIL.' }
    ];

    const clues = [
      { id: 'timing', group: 'dil', label: 'Symptoms started weeks to several months after drug initiation' },
      { id: 'sx', group: 'dil', label: 'Fever, rash, arthralgia, myalgia, or serositis present' },
      { id: 'homo', group: 'dil', label: 'Homogeneous ANA pattern' },
      { id: 'histone', group: 'overlap', label: 'Antihistone antibody positive (75% of DIL; also majority of SLE)' },
      { id: 'cyto', group: 'dil', label: 'Mild cytopenias' },
      { id: 'skin', group: 'overlap', label: 'Positive skin biopsy (indistinguishable from SLE)' },
      { id: 'dsdna', group: 'sle', label: 'Other SLE autoantibodies / dsDNA present' },
      { id: 'organ', group: 'sle', label: 'Kidney or brain involvement' },
      { id: 'resolved', group: 'confirm', label: 'Symptoms resolved within several weeks after stopping drug' }
    ];

    body.innerHTML =
      '<div class="dil-mode-bar" role="group" aria-label="DIL Slide Lab mode">' +
        '<button type="button" class="w-chip" data-mode="drugs" aria-pressed="true">Offending-Drug Explorer</button>' +
        '<button type="button" class="w-chip" data-mode="diff" aria-pressed="false">Bedside Differentiator</button>' +
      '</div>' +
      '<div data-pane="drugs">' +
        '<div class="w-choices" role="group" aria-label="Filter DIL triggers by class" style="margin-bottom:10px;">' +
          '<button type="button" data-cat="all" aria-pressed="true">All (' + drugs.length + ')</button>' +
          '<button type="button" data-cat="classic" aria-pressed="false">Cardiovascular / Classic</button>' +
          '<button type="button" data-cat="abx" aria-pressed="false">Antibiotics &amp; DMARD</button>' +
          '<button type="button" data-cat="cns" aria-pressed="false">CNS / Endocrine / GI</button>' +
          '<button type="button" data-cat="bio" aria-pressed="false">Biologics</button>' +
        '</div>' +
        '<div class="dil-list" data-drug-list></div>' +
        '<p class="w-note" style="margin-top:8px;">Showing curated agents highlighted in Ch 368 (&gt;100 total potential triggers have been identified since 1954).</p>' +
      '</div>' +
      '<div data-pane="diff" hidden>' +
        '<div class="dil-grid">' +
          '<div data-clue-list></div>' +
          '<div class="w-out" aria-live="polite">' +
            '<div class="w-big" data-dil-verdict>Select findings to evaluate</div>' +
            '<p class="w-note" data-dil-detail>Toggle drug exposure, symptoms, autoantibodies, organ involvement, and response to discontinuation.</p>' +
            '<button type="button" class="btn" data-dil-reset style="margin-top:10px;">Reset findings</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    const modeBtns = Array.from(body.querySelectorAll('[data-mode]'));
    const panes = {
      drugs: body.querySelector('[data-pane="drugs"]'),
      diff: body.querySelector('[data-pane="diff"]')
    };
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(modeBtns, btn);
        const mode = btn.dataset.mode;
        panes.drugs.hidden = mode !== 'drugs';
        panes.diff.hidden = mode !== 'diff';
      });
    });

    const catBtns = Array.from(body.querySelectorAll('[data-cat]'));
    const drugList = body.querySelector('[data-drug-list]');
    const renderDrugs = (cat) => {
      const items = cat === 'all' ? drugs : drugs.filter((d) => d.cat === cat);
      drugList.innerHTML = items.map((d) =>
        '<div class="dil-drug">' +
          '<span class="dil-tag' + (d.hi ? ' hi' : '') + '">' + Site.esc(d.badge) + '</span>' +
          '<strong>' + Site.esc(d.name) + ' <span style="font-weight:400;color:var(--muted);">· ' + Site.esc(d.cls) + '</span></strong>' +
          '<span>' + Site.esc(d.note) + '</span>' +
        '</div>'
      ).join('');
    };
    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(catBtns, btn);
        renderDrugs(btn.dataset.cat);
      });
    });
    renderDrugs('all');

    const clueList = body.querySelector('[data-clue-list]');
    const verdictEl = body.querySelector('[data-dil-verdict]');
    const detailEl = body.querySelector('[data-dil-detail]');
    const resetBtn = body.querySelector('[data-dil-reset]');

    clueList.innerHTML = clues.map((c) =>
      '<label class="w-check"><input type="checkbox" value="' + Site.esc(c.id) + '"><span>' + Site.esc(c.label) + '</span></label>'
    ).join('');

    const inputs = Array.from(clueList.querySelectorAll('input[type="checkbox"]'));
    const evalDiff = () => {
      const picked = new Set(inputs.filter((i) => i.checked).map((i) => i.value));
      if (picked.size === 0) {
        verdictEl.textContent = 'Select findings to evaluate';
        detailEl.textContent = 'Toggle drug exposure, symptoms, autoantibodies, organ involvement, and response to discontinuation.';
        return;
      }

      const hasSx = picked.has('sx');
      const hasSleFlag = picked.has('organ') || picked.has('dsdna');
      const hasConfirm = picked.has('resolved');
      const hasOverlapOnly = [...picked].every((id) => id === 'homo' || id === 'histone' || id === 'skin');

      if (!hasSx && !hasSleFlag && !hasConfirm && hasOverlapOnly) {
        verdictEl.textContent = 'Insufficient for DIL Alone';
        detailEl.textContent = 'Many DIL-associated medications induce a positive ANA without symptoms, histone antibodies occur in the majority of SLE cases as well as 75% of DIL cases, and skin biopsy can be indistinguishable from SLE.';
      } else if (!hasSx && !hasSleFlag && !hasConfirm) {
        verdictEl.textContent = 'No Clinical Symptoms Selected';
        detailEl.textContent = 'Timing, mild cytopenias, or serology alone do not diagnose DIL without clinical features of SLE (fever, rash, arthralgia, myalgia, or serositis); many offending drugs induce ANA in patients who never develop symptoms.';
      } else if (hasConfirm && !hasSleFlag) {
        verdictEl.textContent = 'Consistent With Confirmed DIL';
        detailEl.textContent = 'Symptom resolution within several weeks after discontinuing the offending drug helps confirm DIL, especially when kidney/brain involvement and other SLE-specific autoantibodies are absent.';
      } else if (hasSleFlag && hasConfirm) {
        verdictEl.textContent = 'Mixed Pattern — Review Closely';
        detailEl.textContent = 'Improvement after withdrawal favors DIL, but kidney/brain disease and other SLE autoantibodies (with dsDNA less frequent in DIL) are uncommon in DIL and warrant evaluation for underlying idiopathic SLE.';
      } else if (hasSleFlag) {
        verdictEl.textContent = 'Favors Idiopathic SLE Evaluation';
        detailEl.textContent = 'Kidney or brain involvement is rare in DIL, and other autoantibodies (with dsDNA less frequent in DIL) may help distinguish idiopathic SLE from DIL. Combine labs with clinical judgment.';
      } else {
        verdictEl.textContent = 'Suspicious for DIL';
        detailEl.textContent = 'Clinical features arising weeks to several months after drug initiation—with homogeneous ANA (and antihistone in 75% of DIL) or mild cytopenias—support weighing medication discontinuation. Confirm by monitoring for resolution over several weeks.';
      }
    };

    inputs.forEach((i) => i.addEventListener('change', evalDiff));
    resetBtn.addEventListener('click', () => {
      inputs.forEach((i) => { i.checked = false; });
      evalDiff();
    });
  })();

  /* ----------------------------------------------------------------------
     Widget 2: Pregnancy Medication Compatibility & Risk Screener
     ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-pregnancy-rx .w-body');
    if (!body) return;

    const meds = [
      { id: 'hcq', name: 'HCQ', status: 'safe', badge: '✓ Safe · Standard of Care', summary: 'Safe and the standard of care for all SLE pregnancies.', extra: 'Reduces the risk of flares during pregnancy and postpartum, and significantly reduces congenital heart block risk in women with a prior affected fetus.' },
      { id: 'lda', name: 'Low-dose aspirin', status: 'safe', badge: '✓ Safe · Prevention', summary: 'Used during pregnancy for preeclampsia prevention.', extra: 'Pair with pregnancy-compatible SLE control and obstetric follow-up.' },
      { id: 'aza', name: 'Azathioprine', status: 'safe', badge: '✓ Compatible', summary: 'May be used safely in pregnancy for more severe disease and/or renal disease.', extra: 'Patients who get pregnant on belimumab, anifrolumab, or voclosporin may be switched to azathioprine or tacrolimus.' },
      { id: 'tac', name: 'Tacrolimus', status: 'safe', badge: '✓ Compatible', summary: 'May be used safely in pregnancy for more severe disease and/or renal disease.', extra: 'Patients who get pregnant on belimumab, anifrolumab, or voclosporin may be switched to azathioprine or tacrolimus.' },
      { id: 'lmwh', name: 'LMWH', status: 'safe', badge: '✓ Compatible · APS', summary: 'Low-molecular-weight heparin is used in SLE pregnancies with APS or prior pregnancy morbidity.', extra: 'Replaces warfarin, which is teratogenic.' },
      { id: 'pred', name: 'Prednisone', status: 'cond', badge: '! Conditional · Taper', summary: 'May be used for disease flares and can suppress disease activity.', extra: 'Taper to the lowest effective dose by adding pregnancy-compatible immunosuppressants. Note: glucocorticoid use during pregnancy is associated with worse pregnancy outcomes.' },
      { id: 'rtx', name: 'Rituximab', status: 'cond', badge: '! Discontinue at Conception', summary: 'Should be discontinued at conception.', extra: 'May be used during pregnancy in organ-threatening disease.' },
      { id: 'mmf', name: 'MMF', status: 'avoid', badge: '✕ Avoid · Teratogenic', summary: 'Teratogenic and should be avoided in pregnancy.', extra: 'For severe or renal disease in pregnancy, pregnancy-compatible alternatives include azathioprine or tacrolimus.' },
      { id: 'mtx', name: 'Methotrexate', status: 'avoid', badge: '✕ Avoid · Teratogenic', summary: 'Teratogenic and should be avoided in pregnancy.', extra: 'Use pregnancy-compatible medications (e.g., HCQ; azathioprine or tacrolimus for more severe and/or renal disease).' },
      { id: 'warfarin', name: 'Warfarin', status: 'avoid', badge: '✕ Avoid · Teratogenic', summary: 'Teratogenic and should be avoided in pregnancy.', extra: 'Switch to low-molecular-weight heparin in SLE pregnancies with APS or prior pregnancy morbidity.' },
      { id: 'bel', name: 'Belimumab', status: 'avoid', badge: '✕ Avoid · No Safety Data', summary: 'Currently avoided due to lack of safety data.', extra: 'Patients who get pregnant on belimumab may be switched to azathioprine or tacrolimus.' },
      { id: 'ani', name: 'Anifrolumab', status: 'avoid', badge: '✕ Avoid · No Safety Data', summary: 'Currently avoided due to lack of safety data.', extra: 'Patients who get pregnant on anifrolumab may be switched to azathioprine or tacrolimus.' },
      { id: 'voc', name: 'Voclosporin', status: 'avoid', badge: '✕ Avoid · No Safety Data', summary: 'Currently avoided due to lack of safety data.', extra: 'Patients who get pregnant on voclosporin may be switched to azathioprine or tacrolimus.' }
    ];

    const risks = [
      { id: 'apl', label: 'Antiphospholipid antibodies / lupus anticoagulant positive' },
      { id: 'active', label: 'Moderate-to-severe or active lupus' },
      { id: 'fatal', label: 'PAH, prior arterial thrombosis, or severe end-organ damage' },
      { id: 'worse', label: 'Maternal HTN, renal disease, glucocorticoids, stopped HCQ, or non-White ethnicity' },
      { id: 'ro', label: 'SS-A (Ro) antibodies (especially high titer)' },
      { id: 'chb', label: 'Prior fetus with congenital heart block' }
    ];

    body.innerHTML =
      '<div class="rx-mode-bar" role="group" aria-label="Reproductive Health Slide Lab mode">' +
        '<button type="button" class="w-chip" data-rxmode="meds" aria-pressed="true">Medication Lookup</button>' +
        '<button type="button" class="w-chip" data-rxmode="screen" aria-pressed="false">Risk &amp; Contraception Screener</button>' +
      '</div>' +
      '<div data-rxpane="meds">' +
        '<div class="w-choices" role="group" aria-label="Filter medications" style="margin-bottom:10px;">' +
          '<button type="button" data-rxfilter="all" aria-pressed="true">All (13)</button>' +
          '<button type="button" data-rxfilter="safe" aria-pressed="false">Safe / Compatible</button>' +
          '<button type="button" data-rxfilter="cond" aria-pressed="false">Conditional / Taper</button>' +
          '<button type="button" data-rxfilter="avoid" aria-pressed="false">Avoid</button>' +
        '</div>' +
        '<div class="rx-grid">' +
          '<div class="rx-btn-grid" data-med-grid role="group" aria-label="Select SLE medication"></div>' +
          '<div class="w-out" aria-live="polite" data-med-out></div>' +
        '</div>' +
      '</div>' +
      '<div data-rxpane="screen" hidden>' +
        '<div class="rx-grid">' +
          '<div data-risk-list></div>' +
          '<div class="w-out" aria-live="polite" data-risk-out>' +
            '<div class="w-big">Baseline SLE Counseling</div>' +
            '<ul class="rx-plan-list"><li>Discuss contraception and family planning with all women of reproductive age with SLE.</li><li>Progestin-only options (levonorgestrel IUD, etonogestrel implant) and emergency contraception are safe.</li><li>In pregnancy, continue HCQ (standard of care) and use low-dose aspirin for preeclampsia prevention.</li></ul>' +
          '</div>' +
        '</div>' +
      '</div>';

    const modeBtns = Array.from(body.querySelectorAll('[data-rxmode]'));
    const panes = {
      meds: body.querySelector('[data-rxpane="meds"]'),
      screen: body.querySelector('[data-rxpane="screen"]')
    };
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(modeBtns, btn);
        panes.meds.hidden = btn.dataset.rxmode !== 'meds';
        panes.screen.hidden = btn.dataset.rxmode !== 'screen';
      });
    });

    const filterBtns = Array.from(body.querySelectorAll('[data-rxfilter]'));
    const medGrid = body.querySelector('[data-med-grid]');
    const medOut = body.querySelector('[data-med-out]');
    let selectedMedId = 'hcq';

    const showMed = (id) => {
      const m = meds.find((x) => x.id === id) || meds[0];
      selectedMedId = m.id;
      medOut.innerHTML =
        '<span class="rx-tag ' + Site.esc(m.status) + '">' + Site.esc(m.badge) + '</span>' +
        '<div class="w-big">' + Site.esc(m.name) + '</div>' +
        '<p style="margin:0 0 6px;font-size:14.5px;color:var(--ink);">' + Site.esc(m.summary) + '</p>' +
        '<p class="w-note" style="margin:0;">' + Site.esc(m.extra) + '</p>';
      medGrid.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.med === m.id ? 'true' : 'false');
      });
    };

    const renderMedGrid = (filter) => {
      const list = filter === 'all' ? meds : meds.filter((m) => m.status === filter);
      medGrid.innerHTML = list.map((m) =>
        '<button type="button" data-med="' + Site.esc(m.id) + '" aria-pressed="' + (m.id === selectedMedId ? 'true' : 'false') + '">' +
          Site.esc(m.name) +
        '</button>'
      ).join('');
      const buttons = Array.from(medGrid.querySelectorAll('button'));
      buttons.forEach((b) => b.addEventListener('click', () => showMed(b.dataset.med)));
      if (!list.some((m) => m.id === selectedMedId) && list.length > 0) {
        showMed(list[0].id);
      } else {
        showMed(selectedMedId);
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(filterBtns, btn);
        renderMedGrid(btn.dataset.rxfilter);
      });
    });
    renderMedGrid('all');

    const riskList = body.querySelector('[data-risk-list]');
    const riskOut = body.querySelector('[data-risk-out]');
    riskList.innerHTML = risks.map((r) =>
      '<label class="w-check"><input type="checkbox" value="' + Site.esc(r.id) + '"><span>' + Site.esc(r.label) + '</span></label>'
    ).join('');
    const riskInputs = Array.from(riskList.querySelectorAll('input[type="checkbox"]'));

    const updateRisk = () => {
      const s = new Set(riskInputs.filter((i) => i.checked).map((i) => i.value));
      const notes = [];
      let title = 'Baseline SLE Counseling';

      if (s.has('fatal')) {
        title = 'Highest Maternal Mortality Risk';
        notes.push('Strongly consider avoiding pregnancy (PAH, prior arterial thrombosis, and severe end-organ damage carry the highest risk for maternal death).');
      } else if (s.size > 0) {
        title = 'Tailored High-Risk Plan (' + s.size + ' factor' + (s.size === 1 ? '' : 's') + ')';
      }

      if (s.has('apl')) {
        notes.push('Avoid estrogen compounds in both contraception and postmenopausal hormone replacement therapy (thromboembolism risk). Use progestin-only options (levonorgestrel IUD, etonogestrel implant) or emergency contraception.');
        notes.push('Lupus anticoagulant positivity is associated with worse pregnancy outcomes. In APS or prior pregnancy morbidity, use low-molecular-weight heparin (avoid warfarin).');
      }
      if (s.has('active')) {
        notes.push('Avoid estrogen-containing contraception during moderate-to-severe or active lupus.');
        notes.push('Active disease at conception is associated with more flares during pregnancy, and flaring or active disease increases the risk for adverse outcomes (pregnancy loss, preterm birth, preeclampsia/PIH, IUGR, cesarean section, maternal death).');
      }
      if (s.has('worse')) {
        notes.push('These factors are all associated with worse pregnancy outcomes; optimize control, keep HCQ, and minimize glucocorticoid dose using pregnancy-compatible immunosuppressants.');
      }
      if (s.has('ro')) {
        notes.push('Refer to high-risk obstetrics for fetal echocardiography to screen for congenital heart block. Consider fluorinated steroids if first- or second-degree heart block is detected.');
      }
      if (s.has('chb')) {
        notes.push('Use HCQ in pregnancy — it significantly reduces the risk of recurrent congenital heart block after a prior affected fetus.');
      }
      if (notes.length === 0) {
        notes.push('Discuss contraception and family planning with all women of reproductive age with SLE.');
        notes.push('Progestin-only options (levonorgestrel IUD, etonogestrel implant) and emergency contraception are safe.');
        notes.push('In pregnancy, continue HCQ (standard of care) and use low-dose aspirin for preeclampsia prevention.');
      }

      riskOut.innerHTML =
        '<div class="w-big">' + Site.esc(title) + '</div>' +
        '<ul class="rx-plan-list">' + notes.map((n) => '<li>' + Site.esc(n) + '</li>').join('') + '</ul>';
    };

    riskInputs.forEach((i) => i.addEventListener('change', updateRisk));
  })();

  /* ----------------------------------------------------------------------
     Widget 3: Treat-to-Target & Long-Term Damage Explorer
     ---------------------------------------------------------------------- */
  (() => {
    const body = document.querySelector('#w-t2t-damage .w-body');
    if (!body) return;

    const damageDomains = {
      gc: {
        title: 'Glucocorticoid-Related Damage',
        lead: 'Associated with irreversible organ damage independent of disease activity. Accrues dose-dependently — even low doses of 5 mg of prednisone or equivalent appear associated with damage accrual.',
        items: [
          { label: 'Cataracts', cls: 'warn' },
          { label: 'Osteoporosis-associated fractures', cls: 'warn' },
          { label: 'Avascular necrosis', cls: 'warn' },
          { label: 'Diabetes mellitus', cls: 'warn' }
        ],
        foot: 'High glucocorticoid dose is also a nontraditional risk factor for accelerated atherosclerosis.'
      },
      cv: {
        title: 'Accelerated Atherosclerosis (>5 Years)',
        lead: 'A major cause of death after 5 years of SLE disease duration, increasing myocardial infarction and cerebrovascular event rates.',
        items: [
          { label: 'Traditional: cardiovascular risk factors', cls: '' },
          { label: 'Nontraditional: antiphospholipid antibodies', cls: 'bad' },
          { label: 'Nontraditional: increased disease activity', cls: 'bad' },
          { label: 'Nontraditional: low C3 levels', cls: 'bad' },
          { label: 'Nontraditional: high glucocorticoid dose', cls: 'bad' },
          { label: 'Nontraditional: high homocysteine & leptin levels', cls: 'bad' }
        ],
        foot: 'Evidence note: Statin use has been demonstrated to reduce all-cause mortality in SLE patients with renal transplantation.'
      },
      ca: {
        title: 'Malignancy Risk (17 Noted Sites)',
        lead: 'Individual studies have been inconsistent, but recent meta-analyses suggest an increased risk of overall cancer and cancer-related death in SLE patients.',
        items: [
          { label: 'Digestive: esophagus, colon, anus, hepatobiliary, liver, pancreas', cls: '' },
          { label: 'Hematologic: lymphoma, Hodgkin’s, non-Hodgkin’s, leukemia, multiple myeloma', cls: 'warn' },
          { label: 'Other: lung, larynx, cervix, vagina/vulva, kidney, bladder, skin, thyroid', cls: '' }
        ],
        foot: 'Labels reflect the exact phrasing from Harrison’s 22e Ch 368.'
      }
    };

    body.innerHTML =
      '<div class="t2t-mode-bar" role="group" aria-label="Outcomes Slide Lab mode">' +
        '<button type="button" class="w-chip" data-t2tmode="target" aria-pressed="true">LLDAS vs DORIS</button>' +
        '<button type="button" class="w-chip" data-t2tmode="damage" aria-pressed="false">Damage &amp; Comorbidity Map</button>' +
      '</div>' +
      '<div data-t2tpane="target">' +
        '<div class="w-choices" role="group" aria-label="Highlight target definition" style="margin-bottom:10px;">' +
          '<button type="button" data-focus="both" aria-pressed="true">Compare Both</button>' +
          '<button type="button" data-focus="lldas" aria-pressed="false">Focus: LLDAS</button>' +
          '<button type="button" data-focus="doris" aria-pressed="false">Focus: DORIS Remission</button>' +
        '</div>' +
        '<div class="t2t-table-wrap">' +
          '<table class="t2t-table">' +
            '<thead><tr><th scope="col">Criterion</th><th scope="col">LLDAS</th><th scope="col">DORIS Remission</th></tr></thead>' +
            '<tbody>' +
              '<tr data-row="tool"><th scope="row">Activity tool</th><td>SLEDAI-2K</td><td>SLEDAI-2K</td></tr>' +
              '<tr data-row="act"><th scope="row">Disease activity</th><td>Low disease activity</td><td>No disease activity</td></tr>' +
              '<tr data-row="ster"><th scope="row">Steroids &amp; baseline Rx</th><td>Minimal steroids; stable antimalarials, immunosuppressants, and/or biologics</td><td>Minimal steroids; stable antimalarials, immunosuppressants, and/or biologics</td></tr>' +
              '<tr data-row="md"><th scope="row">Physician assessment</th><td>Low levels of disease activity</td><td>No evidence of disease activity</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="w-out" style="margin-top:12px;" aria-live="polite" data-t2t-note>' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap;">' +
            '<span class="t2t-tag">LLDAS Benchmark</span>' +
            '<span style="font-family:var(--font-mono);font-size:12.5px;color:var(--ink);">Up to 80% attainable</span>' +
          '</div>' +
          '<div class="meter"><i style="width:' + Math.max(0, Math.min(100, 80)) + '%"></i></div>' +
          '<p class="w-note" style="margin:0;">Achievement of sustained LLDAS for <strong>2 or more years</strong> (printed as “2 more years” in the book) is associated with significantly less overall damage.</p>' +
        '</div>' +
      '</div>' +
      '<div data-t2tpane="damage" hidden>' +
        '<div class="w-choices" role="group" aria-label="Select damage domain" style="margin-bottom:10px;">' +
          '<button type="button" data-dom="gc" aria-pressed="true">Glucocorticoid Damage</button>' +
          '<button type="button" data-dom="cv" aria-pressed="false">Accelerated Atherosclerosis</button>' +
          '<button type="button" data-dom="ca" aria-pressed="false">Malignancy Sites</button>' +
        '</div>' +
        '<div class="w-out" aria-live="polite" data-dom-out></div>' +
      '</div>';

    const modeBtns = Array.from(body.querySelectorAll('[data-t2tmode]'));
    const panes = {
      target: body.querySelector('[data-t2tpane="target"]'),
      damage: body.querySelector('[data-t2tpane="damage"]')
    };
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(modeBtns, btn);
        panes.target.hidden = btn.dataset.t2tmode !== 'target';
        panes.damage.hidden = btn.dataset.t2tmode !== 'damage';
      });
    });

    const focusBtns = Array.from(body.querySelectorAll('[data-focus]'));
    const t2tNote = body.querySelector('[data-t2t-note]');
    const rows = Array.from(body.querySelectorAll('tbody tr'));
    focusBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(focusBtns, btn);
        const f = btn.dataset.focus;
        rows.forEach((r) => {
          const id = r.dataset.row;
          r.classList.toggle('is-active', f !== 'both' && (id === 'act' || id === 'md'));
        });
        if (f === 'lldas') {
          t2tNote.innerHTML =
            '<span class="t2t-tag">LLDAS Focus</span>' +
            '<div class="meter"><i style="width:' + Math.max(0, Math.min(100, 80)) + '%"></i></div>' +
            '<p class="w-note" style="margin:0;">Attainable in up to <strong>80%</strong> of patients. Permits low SLEDAI-2K and low physician-assessed disease activity; sustained for 2 or more years (printed as “2 more years” in the book) is associated with significantly less overall damage.</p>';
        } else if (f === 'doris') {
          t2tNote.innerHTML =
            '<span class="t2t-tag">DORIS Remission Focus</span>' +
            '<p class="w-note" style="margin:6px 0 0;">Stricter endpoint requiring <strong>no disease activity</strong> on SLEDAI-2K and <strong>no evidence of disease activity</strong> by physician assessment, with minimal steroids and stable antimalarials, immunosuppressants, and/or biologics.</p>';
        } else {
          t2tNote.innerHTML =
            '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap;">' +
              '<span class="t2t-tag">LLDAS Benchmark</span>' +
              '<span style="font-family:var(--font-mono);font-size:12.5px;color:var(--ink);">Up to 80% attainable</span>' +
            '</div>' +
            '<div class="meter"><i style="width:' + Math.max(0, Math.min(100, 80)) + '%"></i></div>' +
            '<p class="w-note" style="margin:0;">Achievement of sustained LLDAS for <strong>2 or more years</strong> (printed as “2 more years” in the book) is associated with significantly less overall damage.</p>';
        }
      });
    });

    const domBtns = Array.from(body.querySelectorAll('[data-dom]'));
    const domOut = body.querySelector('[data-dom-out]');
    const renderDom = (key) => {
      const d = damageDomains[key];
      if (!d) return;
      domOut.innerHTML =
        '<div class="w-big">' + Site.esc(d.title) + '</div>' +
        '<p style="margin:0 0 6px;font-size:14.5px;color:var(--ink);">' + Site.esc(d.lead) + '</p>' +
        '<div class="t2t-pills">' +
          d.items.map((it) => '<span class="t2t-pill' + (it.cls ? ' ' + it.cls : '') + '">' + Site.esc(it.label) + '</span>').join('') +
        '</div>' +
        '<p class="w-note" style="margin-top:10px;">' + Site.esc(d.foot) + '</p>';
    };
    domBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setPressed(domBtns, btn);
        renderDom(btn.dataset.dom);
      });
    });
    renderDom('gc');
  })();
});
