/* Slide Lab widgets for ch376-s1 (Behçet Syndrome).
   1. #w-isg-checker         — ISG diagnostic criteria checklist + HLA B∗51 trap demo
   2. #w-niche-sorter        — Autoimmune vs. Behçet vs. Autoinflammatory classifier
   3. #w-manifestation-atlas — Systemic organ-domain & regional spectrum explorer
   4. #w-tx-walkthrough      — Organ-guided treatment decision walkthrough (5 scenarios)
*/
Site.ready(() => {
  /* ---------------------------------------- 1. ISG Diagnostic Criteria Checker */
  const isg = document.querySelector('#w-isg-checker');
  if (isg) {
    const oralBox = isg.querySelector('input[data-isg="oral"]');
    const minorBoxes = Array.from(isg.querySelectorAll('input[data-isg="minor"]'));
    const hlaBox = isg.querySelector('input[data-isg="hla"]');
    const statusEl = isg.querySelector('#isg-status');
    const tallyEl = isg.querySelector('#isg-tally');
    const barEl = isg.querySelector('#isg-bar');
    const fbEl = isg.querySelector('#isg-feedback');
    const resetBtn = isg.querySelector('#isg-reset');

    const updateIsg = () => {
      const hasOral = Boolean(oralBox && oralBox.checked);
      const minorCount = minorBoxes.reduce((sum, b) => sum + (b.checked ? 1 : 0), 0);
      const hasHla = Boolean(hlaBox && hlaBox.checked);
      const met = hasOral && minorCount >= 2;

      const rawPct = (hasOral ? 40 : 0) + Math.min(2, minorCount) * 30;
      const pct = Math.max(0, Math.min(100, rawPct));

      if (tallyEl) {
        tallyEl.textContent = `Oral ulcers: ${hasOral ? 'Yes' : 'No'} · Minor features: ${minorCount} / 4 (need ≥2)${hasHla ? ' · HLA B∗51: +0 pts' : ''}`;
      }
      if (barEl) {
        barEl.style.width = pct + '%';
      }

      if (met) {
        if (statusEl) statusEl.textContent = 'ISG Criteria Met';
        if (fbEl) {
          fbEl.className = 'w-feedback ok';
          fbEl.textContent = 'Meets International Study Group criteria (sensitivity ~95%, specificity ~96%) provided mimicking conditions have been ruled out.' + (hasHla ? ' Note: HLA B∗51 adds 0 diagnostic weight because ~20% of the normal population is positive.' : '');
        }
      } else {
        if (statusEl) statusEl.textContent = 'Criteria Not Met';
        if (fbEl) {
          fbEl.className = 'w-feedback' + (hasHla ? ' no' : '');
          let msg = '';
          if (!hasOral && minorCount >= 2) {
            msg = 'Missing mandatory criterion: recurrent oral ulcers (≥3 times in a 12-month period) are required under ISG criteria.';
          } else if (hasOral && minorCount < 2) {
            const need = 2 - minorCount;
            msg = `Need ${need} more of the 4 minor ISG features (genital ulcers, skin lesions, eye lesions, or positive pathergy test). Some patients take months to years to develop enough manifestations.`;
          } else {
            msg = 'Select recurrent oral ulcers plus at least 2 of the 4 additional ISG manifestations.';
          }
          if (hasHla) {
            msg += ' Checking HLA B∗51 does NOT satisfy a criterion: although up to 50–60% of patients are positive, it is also found in around 20% of the normal population.';
          }
          fbEl.textContent = msg;
        }
      }
    };

    if (oralBox) oralBox.addEventListener('change', updateIsg);
    minorBoxes.forEach((b) => b.addEventListener('change', updateIsg));
    if (hlaBox) hlaBox.addEventListener('change', updateIsg);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (oralBox) oralBox.checked = false;
        minorBoxes.forEach((b) => { b.checked = false; });
        if (hlaBox) hlaBox.checked = false;
        updateIsg();
      });
    }
    updateIsg();
  }

  /* ---------------------- 2. Autoimmune vs. Autoinflammatory Niche Sorter */
  const niche = document.querySelector('#w-niche-sorter');
  if (niche) {
    const progEl = niche.querySelector('#ns-progress');
    const itemEl = niche.querySelector('#ns-item');
    const fbEl = niche.querySelector('#ns-feedback');
    const prevBtn = niche.querySelector('#ns-prev');
    const nextBtn = niche.querySelector('#ns-next');
    const choiceBtns = Array.from(niche.querySelectorAll('button[data-niche]'));

    const items = [
      {
        text: 'Positive autoantibodies with sun hypersensitivity and serosal involvement',
        ans: 'autoimmune',
        explain: 'Points toward a typical autoimmune disease. Behçet syndrome is not typically associated with autoantibodies, sun hypersensitivity, or serosal involvement.'
      },
      {
        text: 'Known mutations associated with familial Mediterranean fever (Chap. 381)',
        ans: 'autoinflam',
        explain: 'Points toward a typical autoinflammatory condition. Absence of mutations associated with autoinflammatory diseases helps separate Behçet syndrome from FMF.'
      },
      {
        text: 'Neutrophil hyperreactivity (primary vs. cytokine-driven) and acne–arthritis–enthesitis clustering',
        ans: 'behcet',
        explain: 'Characteristic of Behçet syndrome, though it remains unclear whether neutrophil hyperreactivity is primary or secondary to cytokine-directed activation.'
      },
      {
        text: 'Raynaud’s phenomenon, Sjögren’s syndrome, thrombocytopenia, and hemolytic anemia',
        ans: 'autoimmune',
        explain: 'Typical autoimmune features that are not typically associated with Behçet syndrome.'
      },
      {
        text: 'Tendency to abate with time and higher prevalence than FMF',
        ans: 'behcet',
        explain: 'Both features help separate Behçet syndrome from typical autoinflammatory diseases such as familial Mediterranean fever (Chap. 381).'
      },
      {
        text: 'Lower prevalence and less tendency to abate with time than Behçet syndrome',
        ans: 'autoinflam',
        explain: 'Typical autoinflammatory diseases (e.g., familial Mediterranean fever, Chap. 381) have lower prevalence, carry disease-associated mutations, and contrast with Behçet syndrome’s tendency to abate with time.'
      }
    ];

    let idx = 0;
    const solved = new Set();

    const updateProg = () => {
      if (progEl) {
        progEl.textContent = `Item ${idx + 1} / ${items.length} · Correct: ${solved.size} / ${items.length}`;
      }
    };

    const render = (newIdx) => {
      idx = (newIdx + items.length) % items.length;
      const cur = items[idx];
      if (!cur || !itemEl || !fbEl) return;
      itemEl.textContent = cur.text;
      choiceBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      fbEl.hidden = true;
      fbEl.className = 'w-feedback';
      fbEl.textContent = '';
      updateProg();
    };

    choiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = items[idx];
        if (!cur || !fbEl) return;
        const picked = btn.dataset.niche;
        choiceBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        const ok = picked === cur.ans;
        fbEl.hidden = false;
        fbEl.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fbEl.textContent = (ok ? 'Correct. ' : 'Not quite. ') + cur.explain;
        if (ok) {
          solved.add(idx);
          updateProg();
        }
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => render(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => render(idx + 1));
    render(0);
  }

  /* ------------------------------------ 3. Organ-System & Regional Explorer */
  const atlas = document.querySelector('#w-manifestation-atlas');
  if (atlas) {
    const buttons = Array.from(atlas.querySelectorAll('[data-organ]'));
    const titleEl = atlas.querySelector('#oa-title');
    const barEl = atlas.querySelector('#oa-bar');
    const detailEl = atlas.querySelector('#oa-detail');
    const alertEl = atlas.querySelector('#oa-alert');

    const svgBars = {
      joints: atlas.querySelector('#oa-svg-joints'),
      eye: atlas.querySelector('#oa-svg-eye'),
      vascular: atlas.querySelector('#oa-svg-vascular'),
      cns: atlas.querySelector('#oa-svg-cns'),
      gi: atlas.querySelector('#oa-svg-gi')
    };

    const data = {
      joints: {
        title: 'Articular · Arthralgia / Arthritis (~50%)',
        pct: 50,
        detail: 'Usually a mono- or oligoarthritis in the lower extremities. Typically does not cause erosions or deformity. Retrospective cohorts note acne lesions are more commonly seen with arthritis and associated with enthesitis.',
        alert: 'Key trait: usually non-erosive and non-deforming.',
        risk: false
      },
      eye: {
        title: 'Ocular · Bilateral Panuveitis (~50% all / ~70% males)',
        pct: 70,
        detail: 'Most commonly bilateral panuveitis; hypopyon (~10% of patients with eye disease) reflects intense anterior-chamber inflammation and is quite specific. Usually develops within the first 2 years after criteria fulfillment and is worst in the first few years before tending to abate.',
        alert: 'Poor prognosis: male gender, posterior involvement, >3 attacks/year, strong vitreous opacity, macular edema.',
        risk: true
      },
      vascular: {
        title: 'Vascular · Thrombosis & Aneurysms (up to 40%)',
        pct: 40,
        detail: 'Intensive thrombosis running a relapsing course. Clustering venous associations: superficial and deep-vein thrombosis, Budd-Chiari syndrome, IVC syndrome, pulmonary artery involvement, intracardiac thrombosis, and cerebral venous sinus thrombosis.',
        alert: 'Critical alert: pulmonary artery aneurysms carry a 20–25% 5-year mortality rate.',
        risk: true
      },
      cns: {
        title: 'Neurologic · Parenchymal & CVST (~5%)',
        pct: 5,
        detail: 'About three-quarters present with parenchymal disease (telencephalic-diencephalic junction, brainstem, spinal cord: subacute severe headache, cranial nerve palsy, dysarthria, ataxia, hemiparesis); the remaining ~one-quarter present with cerebral venous sinus thrombosis.',
        alert: 'Clinical rule: parenchymal and CVST forms rarely occur together.',
        risk: true
      },
      gi: {
        title: 'Gastrointestinal · Regional Spectrum (rare to 50%)',
        pct: 50,
        detail: 'Rare in Turkey / Middle East, more common in Japan, ~30% in the United States, and up to 50% in the Far East. Ulcers tend to be single or <5, ileocecal, deep, round, and prone to perforate; perianal and rectal involvement are rare.',
        alert: 'Diagnostic challenge: mimics Crohn’s disease closely unless extraintestinal manifestations are present.',
        risk: false
      }
    };

    const selectOrgan = (key) => {
      const info = data[key];
      if (!info) return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.organ === key)));
      if (titleEl) titleEl.textContent = info.title;
      if (barEl) barEl.style.width = Math.max(0, Math.min(100, info.pct)) + '%';
      if (detailEl) detailEl.textContent = info.detail;
      if (alertEl) {
        alertEl.textContent = info.alert;
        alertEl.style.color = info.risk ? 'var(--bad)' : 'var(--accent)';
      }
      Object.entries(svgBars).forEach(([k, el]) => {
        if (!el) return;
        if (k === key) {
          el.setAttribute('fill', info.risk ? 'var(--bad)' : 'var(--accent)');
        } else {
          el.setAttribute('fill', 'var(--line-strong)');
        }
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => selectOrgan(btn.dataset.organ));
    });
    selectOrgan('joints');
  }

  /* ------------------------------- 4. Organ-Guided Treatment Walkthrough */
  const tx = document.querySelector('#w-tx-walkthrough');
  if (tx) {
    const caseBtns = Array.from(tx.querySelectorAll('[data-case]'));
    const stemEl = tx.querySelector('#tx-stem');
    const optsEl = tx.querySelector('#tx-options');
    const fbEl = tx.querySelector('#tx-feedback');
    const progEl = tx.querySelector('#tx-progress');

    const scenarios = [
      {
        stem: 'Scenario 1: A 28-year-old woman has frequent painful oral and genital ulcers that have failed topical glucocorticoids alone. What is the appropriate escalation?',
        options: [
          { label: 'A. Cyclophosphamide plus standard anticoagulation', ok: false, note: 'Cyclophosphamide is reserved for severe venous thrombotic events, and anticoagulation has no role in mucocutaneous ulcers.' },
          { label: 'B. Systemic therapy with colchicine, oral glucocorticoids, apremilast, azathioprine, or a TNF-α inhibitor such as infliximab', ok: true, note: 'Correct. Mild oral ulcers use topical glucocorticoids PRN, while resistant oral, genital, or mucocutaneous lesions may require colchicine, oral glucocorticoids, apremilast, azathioprine, or infliximab—sometimes in combination initially.' },
          { label: 'C. Observation only; never treat mucocutaneous ulcers systemically', ok: false, note: 'Oral ulcers recur unless treated, and lesions resistant to local measures require systemic therapy.' }
        ]
      },
      {
        stem: 'Scenario 2: A 22-year-old man presents with acute bilateral panuveitis and vitreous opacity 14 months after diagnosis. Which strategy best prevents long-term visual damage?',
        options: [
          { label: 'A. Early aggressive brief glucocorticoids plus longer-term azathioprine (and/or infliximab or adalimumab); keep immunosuppressant ≥2 years', ok: true, note: 'Correct. Eye involvement requires early aggressive brief glucocorticoids plus longer-term immunosuppression—azathioprine is usually preferred, and infliximab or adalimumab can be used as monotherapy or combined with glucocorticoids and azathioprine. Continue immunosuppressants ≥2 years before potential tapering.' },
          { label: 'B. Topical glucocorticoids PRN with reassessment in 12 months', ok: false, note: 'Insufficient. Posterior/panuveitis in a young male carries poor prognosis and demands early aggressive systemic therapy.' },
          { label: 'C. Stop all immunosuppression as soon as active inflammation quiets (4 weeks)', ok: false, note: 'Glucocorticoids can be tapered once active disease is controlled, but immunosuppressants are generally continued for at least 2 years.' }
        ]
      },
      {
        stem: 'Scenario 3: A 26-year-old man with Behçet syndrome develops an acute lower-extremity deep-vein thrombosis. What guides initial management?',
        options: [
          { label: 'A. Standard anticoagulation alone without systemic immunosuppression', ok: false, note: 'Venous thrombotic events are driven by systemic inflammation and are treated primarily with immunosuppression rather than anticoagulants.' },
          { label: 'B. Immunosuppression (azathioprine, or cyclophosphamide for severe cases); add anticoagulation only if bleeding risk is low and no pulmonary artery aneurysms coexist', ok: true, note: 'Correct. Controlling systemic inflammation with azathioprine (or cyclophosphamide in more severe cases) is primary. Standard anticoagulation can be given provided bleeding risk is low and pulmonary artery aneurysms are absent.' },
          { label: 'C. Empiric anticoagulation first, checking for pulmonary artery aneurysms only if hemoptysis occurs', ok: false, note: 'Pulmonary artery aneurysms carry a 20–25% 5-year mortality rate and must be excluded before giving anticoagulation.' }
        ]
      },
      {
        stem: 'Scenario 4: A patient from Japan with Behçet syndrome develops deep, round ileocecal ulcers causing gastrointestinal bleeding. Which regimen aligns with chapter guidance?',
        options: [
          { label: 'A. Topical glucocorticoids and colchicine monotherapy', ok: false, note: 'Local measures and colchicine alone are intended for mucocutaneous disease, not active GI involvement.' },
          { label: 'B. Anticoagulation with low bleeding-risk protocol', ok: false, note: 'Anticoagulation plays no role in Behçet gastrointestinal ulceration.' },
          { label: 'C. Glucocorticoids plus an immunosuppressant such as azathioprine alone or combined with infliximab', ok: true, note: 'Correct. Gastrointestinal involvement is treated with glucocorticoids plus an immunosuppressant such as azathioprine alone or in combination with infliximab.' }
        ]
      },
      {
        stem: 'Scenario 5: A 30-year-old patient develops subacute brainstem parenchymal neuro-Behçet (dysarthria, ataxia, cranial nerve palsy). What is usually the first-choice regimen?',
        options: [
          { label: 'A. Combination of azathioprine and a TNF inhibitor', ok: true, note: 'Correct. For central nervous system involvement, the combination of azathioprine and a TNF inhibitor is usually the first choice.' },
          { label: 'B. Apremilast monotherapy', ok: false, note: 'Apremilast is listed for resistant oral/mucocutaneous ulcers, not CNS involvement.' },
          { label: 'C. Observation only, since CNS disease usually abates without therapy', ok: false, note: 'While overall disease tends to diminish over years, severe organ involvement such as CNS disease requires active combination immunosuppression to prevent long-term damage.' }
        ]
      }
    ];

    const solved = new Set();
    let activeIdx = 0;

    const updateProgress = () => {
      if (progEl) {
        progEl.textContent = `Scenarios answered correctly: ${solved.size} / ${scenarios.length}`;
      }
    };

    const renderCase = (idx) => {
      const sc = scenarios[idx];
      if (!sc || !stemEl || !optsEl || !fbEl) return;
      activeIdx = idx;
      caseBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
      stemEl.textContent = sc.stem;
      optsEl.replaceChildren();
      fbEl.hidden = true;
      fbEl.className = 'w-feedback';
      fbEl.textContent = '';

      sc.options.forEach((opt) => {
        const btn = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, opt.label);
        btn.addEventListener('click', () => {
          Array.from(optsEl.querySelectorAll('button')).forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          fbEl.hidden = false;
          fbEl.className = 'w-feedback ' + (opt.ok ? 'ok' : 'no');
          fbEl.textContent = opt.note;
          if (opt.ok) {
            solved.add(activeIdx);
            updateProgress();
          }
        });
        optsEl.appendChild(btn);
      });
    };

    caseBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => renderCase(i));
    });
    renderCase(0);
    updateProgress();
  }
});
