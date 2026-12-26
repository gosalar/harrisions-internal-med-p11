/* Slide Lab widgets for ch375-s3 (Takayasu Arteritis & Other Vasculitides).
 * Every threshold, dose, percentage, and clinical rule comes directly from section.md. */
(() => {
  'use strict';

  /* Shared helper to wire aria-pressed groups cleanly */
  const setPressed = (buttons, activeBtn) => {
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', b === activeBtn ? 'true' : 'false');
    });
  };

  /* ----------------------------------------------------------------------
   * 1. Takayasu Arteritis: Timing Revascularization & Escalation Lab
   * -------------------------------------------------------------------- */
  const initTakayasuLab = () => {
    const body = document.querySelector('#w-takayasu-case .w-body');
    if (!body) return;

    const scenarios = [
      {
        id: 'active',
        label: 'A · Active + stable stenosis',
        stem: 'A 25-year-old woman has chronic hypertension from ostial renal artery stenosis, markedly elevated ESR and CRP, and ongoing night sweats. No imminent organ infarction is present.',
        options: [
          { id: 'now', text: 'Schedule elective angioplasty this week' },
          { id: 'control', text: 'Control inflammation first (prednisone 40–60 mg/d tapered), then consider repair' },
          { id: 'biopsy', text: 'Biopsy the aortic arch before starting any imaging or steroids' }
        ],
        correct: 'control',
        stateLabel: 'Active Panarteritis · Defer Elective Repair',
        vesselNote: 'Inflamed ostial wall (active panarteritis) — stabilize medically before elective intervention.',
        okMsg: 'Correct. Unless urgently required, surgical or arterioplastic correction of stenosed arteries should be undertaken only when vascular inflammation is well controlled medically (prednisone 40–60 mg/d followed by a taper).',
        noMsg: 'Not optimal. Elective intervention on actively inflamed arteries is deferred until inflammation is controlled medically; large-vessel biopsy is rarely necessary or available and is obtained only if surgery is needed.'
      },
      {
        id: 'urgent',
        label: 'B · Urgent ischemic threat',
        stem: 'A 22-year-old woman with confirmed aortic arch-branch Takayasu arteritis develops critical progressive cerebral ischemia despite ongoing glucocorticoid induction.',
        options: [
          { id: 'urgent-op', text: 'Proceed with urgent surgical/arterioplastic correction alongside glucocorticoid therapy' },
          { id: 'wait-only', text: 'Hold all intervention until ESR stays normal for 2 years' },
          { id: 'abatacept', text: 'Switch to abatacept monotherapy—proven superior in RCTs' }
        ],
        correct: 'urgent-op',
        stateLabel: 'Urgent Indication · Combined Med + Surgical',
        vesselNote: 'Critical ischemic stenosis — urgent revascularization is combined with acute glucocorticoid therapy.',
        okMsg: 'Correct. Combining glucocorticoids for acute signs and symptoms with aggressive surgical and/or arterioplastic repair for stenosed vessels lowers stroke risk and improves ischemic perfusion; urgency overrides waiting for complete quiescence.',
        noMsg: 'Reconsider. Elective surgery waits for inflammatory control, but urgent threats require timely revascularization alongside medical therapy. Abatacept showed no added efficacy over glucocorticoids alone in its randomized trial.'
      },
      {
        id: 'refractory',
        label: 'C · Unable to taper steroids',
        stem: 'A 29-year-old woman relapses every time prednisone drops below 20 mg/d, with recurrent constitutional symptoms and rising CRP.',
        options: [
          { id: 'mtx', text: 'Add methotrexate (up to 25 mg/week); consider biologic trial nuances if needed' },
          { id: 'toci-first', text: 'Cite tocilizumab as having met its primary efficacy endpoint in RCT' },
          { id: 'stop-all', text: 'Stop all glucocorticoids abruptly because survival benefit is unproved' }
        ],
        correct: 'mtx',
        stateLabel: 'Chronic Relapsing · Steroid-Sparing Needed',
        vesselNote: 'Chronic relapsing course — add steroid-sparing therapy to sustain remission off high-dose prednisone.',
        okMsg: 'Correct. Methotrexate up to 25 mg per week has shown positive results when patients are refractory to or unable to taper glucocorticoids. Anti-TNF series are retrospective; tocilizumab missed its primary RCT endpoint but had GC-sparing and well-being benefits.',
        noMsg: 'Check the trial evidence. Tocilizumab did NOT reach its primary efficacy endpoint in its randomized trial (though it showed glucocorticoid-sparing effects and well-being gains). Stopping steroids abruptly leaves severe symptomatic morbidity untreated.'
      }
    ];

    const drugs = [
      { id: 'gc', name: 'Prednisone', dose: '40–60 mg/d, tapered', tier: '● SYMPTOM RELIEF · NO SURVIVAL RCT', evidence: 'Alleviates symptoms; no convincing studies show it increases survival.', tone: 'info' },
      { id: 'mtx', name: 'Methotrexate', dose: 'Up to 25 mg/week', tier: '✓ POSITIVE · NON-RCT / REFRACTORY', evidence: 'Positive results in patients refractory to or unable to taper glucocorticoids.', tone: 'good' },
      { id: 'tnf', name: 'Anti-TNF', dose: 'Retrospective series', tier: '⚠ RETROSPECTIVE ONLY · NO RCT', evidence: 'Benefit in retrospective series; not studied in randomized trials to determine efficacy.', tone: 'warn' },
      { id: 'toci', name: 'Tocilizumab', dose: 'Randomized trial', tier: '⚠ RCT ENDPOINT MISSED · GC-SPARING', evidence: 'Did not reach primary efficacy endpoint in RCT, but associated with GC-sparing effects and improved well-being; utility remains an active question.', tone: 'warn' },
      { id: 'aba', name: 'Abatacept', dose: 'Randomized trial', tier: '✗ RCT: NO ADDED EFFICACY', evidence: 'Examined in a randomized trial; did not demonstrate efficacy beyond glucocorticoids alone.', tone: 'bad' }
    ];

    let activeScen = scenarios[0];
    let picked = null;
    let activeDrug = drugs[0];

    const scenWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Takayasu clinical scenario' });
    const stemEl = Site.h('p', { style: 'margin:0.65rem 0 0.5rem;' });
    const optWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Management options', style: 'flex-direction:column;align-items:stretch;' });
    const fbEl = Site.h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });

    const outBox = Site.h('div', { class: 'w-out', 'aria-live': 'polite' });
    const stateBig = Site.h('div', { class: 'w-big', style: 'font-size:1.05rem;' });
    const svgNS = 'http://www.w3.org/2000/svg';
    const mk = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    };
    const svg = mk('svg', { class: 'w-svg', viewBox: '0 0 360 112', role: 'img', 'aria-label': 'Aortic arch ostial stenosis schematic' });
    const archPath = mk('path', { d: 'M30 98 C30 46, 130 34, 180 34 C240 34, 330 46, 330 98', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 12, 'stroke-linecap': 'round' });
    const branch1 = mk('path', { d: 'M122 39 L106 8', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 7, 'stroke-linecap': 'round' });
    const branch2 = mk('path', { d: 'M176 34 L176 6', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 5, 'stroke-linecap': 'round' });
    const branch3 = mk('path', { d: 'M234 39 L252 8', fill: 'none', stroke: 'var(--bad)', 'stroke-width': 4, 'stroke-linecap': 'round' });
    const ostialRing = mk('circle', { cx: 234, cy: 39, r: 9, fill: 'none', stroke: 'var(--bad)', 'stroke-width': 2.5, 'stroke-dasharray': '3 2' });
    const lblLeft = mk('text', { x: 84, y: 21, 'text-anchor': 'end', 'font-size': 11, fill: 'var(--ink-soft)' });
    lblLeft.textContent = 'Arch origins';
    const lblRight = mk('text', { x: 262, y: 23, 'font-size': 11, fill: 'var(--ink-soft)' });
    lblRight.textContent = 'Ostial stenosis';
    const lblBottom = mk('text', { x: 180, y: 92, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--muted)' });
    lblBottom.textContent = 'Aortic arch panarteritis — proximal > distal';
    svg.append(archPath, branch1, branch2, branch3, ostialRing, lblLeft, lblRight, lblBottom);
    const vesselNote = Site.h('p', { class: 'w-note', style: 'margin:0.45rem 0 0;' });

    /* Evidence matrix strip */
    const drugHeading = Site.h('p', { class: 'w-note', style: 'margin:0.85rem 0 0.35rem;font-weight:600;color:var(--ink-soft);' }, 'Evidence check — tap a therapy:');
    const drugBtnsWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Takayasu therapies' });
    const drugOut = Site.h('div', { class: 'w-out', style: 'margin-top:0.45rem;', 'aria-live': 'polite' });
    const drugTitle = Site.h('div', { class: 'w-big', style: 'font-size:1rem;' });
    const drugTier = Site.h('div', { style: 'display:inline-block;margin-top:0.35rem;padding:0.22rem 0.5rem;font-family:var(--font-mono);font-size:0.75rem;font-weight:600;letter-spacing:0.04em;border-radius:var(--radius);' });
    const drugNote = Site.h('p', { class: 'w-note', style: 'margin:0.4rem 0 0;' });
    drugOut.append(drugTitle, drugTier, drugNote);

    const scenBtns = scenarios.map((s) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': s === activeScen ? 'true' : 'false' }, s.label);
      b.addEventListener('click', () => {
        activeScen = s;
        picked = null;
        setPressed(scenBtns, b);
        renderScen();
      });
      return b;
    });
    scenWrap.append(...scenBtns);

    const drugBtns = drugs.map((d) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': d === activeDrug ? 'true' : 'false' }, d.name);
      b.addEventListener('click', () => {
        activeDrug = d;
        setPressed(drugBtns, b);
        renderDrug();
      });
      return b;
    });
    drugBtnsWrap.append(...drugBtns);

    const renderScen = () => {
      stemEl.textContent = activeScen.stem;
      stateBig.textContent = activeScen.stateLabel;
      vesselNote.textContent = activeScen.vesselNote;
      const col = activeScen.id === 'urgent' ? 'var(--bad)' : activeScen.id === 'refractory' ? 'var(--warn)' : 'var(--accent)';
      branch3.setAttribute('stroke', col);
      ostialRing.setAttribute('stroke', col);

      optWrap.textContent = '';
      const oBtns = activeScen.options.map((opt) => {
        const b = Site.h('button', {
          type: 'button',
          'aria-pressed': picked === opt.id ? 'true' : 'false',
          style: 'text-align:left;justify-content:flex-start;'
        }, opt.text);
        b.addEventListener('click', () => {
          picked = opt.id;
          setPressed(oBtns, b);
          const ok = opt.id === activeScen.correct;
          fbEl.hidden = false;
          fbEl.className = 'w-feedback ' + (ok ? 'ok' : 'no');
          fbEl.textContent = (ok ? '✓ ' : '✗ ') + (ok ? activeScen.okMsg : activeScen.noMsg);
        });
        return b;
      });
      optWrap.append(...oBtns);
      fbEl.hidden = true;
      fbEl.textContent = '';
    };

    const renderDrug = () => {
      drugTitle.textContent = activeDrug.name + ' · ' + activeDrug.dose;
      drugTier.textContent = activeDrug.tier;
      const styles = {
        good: { bg: 'var(--good-soft)', fg: 'var(--good)', bd: '1.5px solid var(--good)' },
        bad: { bg: 'var(--bad-soft)', fg: 'var(--bad)', bd: '1.5px dashed var(--bad)' },
        warn: { bg: 'var(--warn-soft)', fg: 'var(--warn)', bd: '1.5px dashed var(--warn)' },
        info: { bg: 'var(--info-soft)', fg: 'var(--info)', bd: '1.5px solid var(--info)' }
      };
      const st = styles[activeDrug.tone] || styles.info;
      drugTier.style.background = st.bg;
      drugTier.style.color = st.fg;
      drugTier.style.border = st.bd;
      drugNote.textContent = activeDrug.evidence;
    };

    outBox.append(stateBig, svg, vesselNote);
    const leftCol = Site.h('div', { style: 'min-width:0;' }, scenWrap, stemEl, optWrap, fbEl);
    const rightCol = Site.h('div', { style: 'min-width:0;' }, outBox, drugHeading, drugBtnsWrap, drugOut);
    body.textContent = '';
    body.append(Site.h('div', { class: 'w-grid' }, leftCol, rightCol));

    renderScen();
    renderDrug();
  };

  /* ----------------------------------------------------------------------
   * 2. Palpable Purpura Differential Matcher
   * -------------------------------------------------------------------- */
  const initPurpuraMatcher = () => {
    const body = document.querySelector('#w-purpura-classifier .w-body');
    if (!body) return;

    const categories = [
      { id: 'iga', label: 'IgA Vasculitis' },
      { id: 'cryo', label: 'Cryoglobulinemic' },
      { id: 'cut', label: 'Idiopathic Cutaneous' },
      { id: 'drug', label: 'Drug-Induced ANCA' }
    ];

    const cases = [
      {
        clue: '6-year-old in spring after a URI: palpable purpura on buttocks and legs, colicky abdominal pain with bloody mucus stools, normal platelets, normal complement, elevated IgA.',
        answer: 'iga',
        why: 'Classic pediatric IgA vasculitis (ages 4–7, spring peak, GI in ~70%, normal platelets/complement, IgA elevated in ~50%). Skin biopsy shows leukocytoclastic vasculitis with IgA and C3 by immunofluorescence.'
      },
      {
        clue: '55-year-old with arthralgias, peripheral neuropathy, strongly positive rheumatoid factor, and low complement (hypocomplementemia); initial cryoglobulin screen pending.',
        answer: 'cryo',
        why: 'Cryoglobulinemic vasculitis causes hypocomplementemia in 90% and nearly always features RF (a key clue even when cryoglobulins are missed). Always test HCV antibodies and HCV RNA.'
      },
      {
        clue: 'Bedridden patient with painful burning purpura over the sacrum. Biopsy shows acute postcapillary venular leukocytoclasis; mild leukocytosis/eosinophilia, no systemic organ disease or trigger found.',
        answer: 'cut',
        why: 'Idiopathic cutaneous vasculitis (~30% of cutaneous vasculitis cases) involves dermal postcapillary venules, pools dependently (sacrum when bedridden), and lacks specific diagnostic labs. Cyclophosphamide should almost never be used.'
      },
      {
        clue: 'Patient on propylthiouracil develops purpura, hematuria with RBC casts, pulmonary hemorrhage, and positive ANCA.',
        answer: 'drug',
        why: 'Propylthiouracil (and hydralazine) have the best evidence of causality for ANCA-positive drug-induced vasculitis. Stop the drug; treat life-threatening disease with glucocorticoids + cyclophosphamide, considering a more rapid taper once improved.'
      },
      {
        clue: 'Adult with chronic hepatitis C develops membranoproliferative glomerulonephritis (80% of renal lesions in this condition) and palpable purpura.',
        answer: 'cryo',
        why: 'Roughly 5% of chronic HCV patients develop cryoglobulinemic vasculitis, driven by HCV antigen–polyclonal IgG–monoclonal IgM RF complexes; MPGN represents 80% of renal lesions. Antiviral therapy is first-line.'
      },
      {
        clue: 'Adult presenting primarily with skin and joint symptoms, microscopic hematuria with RBC casts, and normal serum complement; skin immunofluorescence shows IgA and C3.',
        answer: 'iga',
        why: 'In adult IgA vasculitis, skin and joint complaints predominate initially while gut symptoms are less common; renal disease can be more insidious, requiring close follow-up. Normal complement helps separate it from cryoglobulinemia.'
      }
    ];

    let idx = 0;
    let answered = {};
    let score = 0;

    const progress = Site.h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem;' });
    const countEl = Site.h('span', { class: 'w-note', style: 'font-weight:600;color:var(--ink-soft);margin:0;' });
    const scoreEl = Site.h('span', { class: 'w-note', style: 'font-family:var(--font-mono);margin:0;' });
    progress.append(countEl, scoreEl);

    const meter = Site.h('div', { class: 'meter', style: 'margin-bottom:0.75rem;' });
    const meterFill = Site.h('i', { style: 'width:0%' });
    meter.append(meterFill);

    const clueBox = Site.h('div', { class: 'w-out', style: 'margin-bottom:0.75rem;' });
    const clueKicker = Site.h('span', { class: 'w-note', style: 'display:block;text-transform:uppercase;letter-spacing:0.06em;font-family:var(--font-mono);margin:0 0 0.25rem;' }, 'Bedside profile');
    const clueText = Site.h('p', { style: 'margin:0;color:var(--ink);font-size:1rem;' });
    clueBox.append(clueKicker, clueText);

    const choices = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Classify palpable purpura profile' });
    const fb = Site.h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite', style: 'margin-top:0.65rem;' });

    const navRow = Site.h('div', { style: 'display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;' });
    const prevBtn = Site.h('button', { type: 'button', class: 'btn' }, '← Previous');
    const nextBtn = Site.h('button', { type: 'button', class: 'btn primary' }, 'Next profile →');
    const resetBtn = Site.h('button', { type: 'button', class: 'btn' }, 'Reset');
    navRow.append(prevBtn, nextBtn, resetBtn);

    const catBtns = categories.map((cat) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, cat.label);
      b.addEventListener('click', () => {
        if (answered[idx] !== undefined) return;
        answered[idx] = cat.id;
        if (cat.id === cases[idx].answer) score += 1;
        updateView();
      });
      return { id: cat.id, el: b };
    });
    choices.append(...catBtns.map((x) => x.el));

    const updateView = () => {
      const c = cases[idx];
      const totalDone = Object.keys(answered).length;
      const pick = answered[idx];
      countEl.textContent = 'Profile ' + (idx + 1) + ' of ' + cases.length;
      scoreEl.textContent = 'Score: ' + score + ' / ' + cases.length;
      meterFill.style.width = Math.max(0, Math.min(100, Math.round((totalDone / cases.length) * 100))) + '%';
      clueText.textContent = c.clue;

      catBtns.forEach(({ id, el }) => {
        el.setAttribute('aria-pressed', pick === id ? 'true' : 'false');
        if (pick !== undefined && pick !== id) {
          el.setAttribute('aria-disabled', 'true');
          el.style.opacity = '0.58';
        } else {
          el.removeAttribute('aria-disabled');
          el.style.opacity = '';
        }
      });

      if (pick === undefined) {
        fb.hidden = true;
        fb.textContent = '';
      } else {
        const ok = pick === c.answer;
        const rightLabel = (categories.find((x) => x.id === c.answer) || {}).label || c.answer;
        fb.hidden = false;
        fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fb.textContent = (ok ? '✓ Match — ' + rightLabel + '. ' : '✗ Best fit: ' + rightLabel + '. ') + c.why;
      }

      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === cases.length - 1;
    };

    prevBtn.addEventListener('click', () => { if (idx > 0) { idx -= 1; updateView(); } });
    nextBtn.addEventListener('click', () => { if (idx < cases.length - 1) { idx += 1; updateView(); } });
    resetBtn.addEventListener('click', () => { idx = 0; answered = {}; score = 0; updateView(); });

    body.textContent = '';
    body.append(progress, meter, clueBox, choices, fb, navRow);
    updateView();
  };

  /* ----------------------------------------------------------------------
   * 3. Primary CNS Vasculitis: Biopsy Gate & Maintenance Switch Explorer
   * -------------------------------------------------------------------- */
  const initCnsLab = () => {
    const body = document.querySelector('#w-cns-mimic-lab .w-body');
    if (!body) return;

    const profiles = [
      {
        id: 'rcvs',
        label: 'Thunderclap + reversible',
        verdict: 'Do NOT assume primary CNS vasculitis',
        tone: 'warn',
        detail: 'Reversible cerebral vasoconstrictive syndrome (RCVS) classically presents with “thunderclap” headache and reversible arteriographic abnormalities that mimic primary CNS vasculitis.',
        action: 'Pause before labeling granulomatous vasculitis; confirm clinical course and avoid misinterpreting reversible vasoconstriction as biopsy-proven vasculitis.'
      },
      {
        id: 'pcnsv',
        label: 'Subacute focal deficits',
        verdict: 'Biopsy required to confirm diagnosis',
        tone: 'info',
        detail: 'Headaches, altered mental function, and focal neurologic defects without systemic symptoms, paired with abnormal MRI, abnormal LP, or arteriographic beading (Fig. 375-4), suggest primary CNS vasculitis.',
        action: 'Confirm with biopsy of brain parenchyma and leptomeninges (mononuclear infiltrates ± granuloma formation). Exclude mimics before finalizing.'
      },
      {
        id: 'mimic',
        label: 'Systemic clues present',
        verdict: 'Evaluate secondary mimics first',
        tone: 'bad',
        detail: 'Systemic symptoms are generally absent in primary CNS vasculitis. Arteriographic narrowing can stem from infection, atherosclerosis, emboli, connective tissue disease, sarcoidosis, malignancy, or drug-associated causes.',
        action: 'Target infectious, vascular, autoimmune, and neoplastic evaluation rather than attributing systemic disease to isolated primary CNS vasculitis.'
      }
    ];

    const phases = [
      {
        id: 'induct',
        label: '1 · Induction',
        title: 'Glucocorticoids ± Cyclophosphamide',
        note: 'Granulomatous primary CNS vasculitis carries a poor prognosis; reports indicate glucocorticoids alone or with cyclophosphamide can induce clinical remissions.'
      },
      {
        id: 'remit',
        label: '2 · Remission Gate',
        title: 'Confirm clinical remission',
        note: 'Once remission is achieved, transition off cyclophosphamide rather than continuing indefinite exposure.'
      },
      {
        id: 'maint',
        label: '3 · Maintenance Switch',
        title: 'Azathioprine or Mycophenolate Mofetil',
        note: 'Switch cyclophosphamide to azathioprine or mycophenolate mofetil because both agents have good penetration into the CNS.'
      }
    ];

    let activeTab = 'gate';
    let activeProf = profiles[0];
    let activePhase = phases[0];

    const modeWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Explorer mode', style: 'margin-bottom:0.75rem;' });
    const btnGate = Site.h('button', { type: 'button', 'aria-pressed': 'true' }, 'Biopsy Gate & Mimics');
    const btnSwitch = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, 'Remission Switch Stepper');
    modeWrap.append(btnGate, btnSwitch);

    const svgNS = 'http://www.w3.org/2000/svg';
    const mk = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    };

    /* Panel 1: Biopsy Gate (built once so keyboard focus never drops) */
    const gatePanel = Site.h('div', { style: 'min-width:0;' });
    const pWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Angiographic presentation' });
    const gateBig = Site.h('div', { class: 'w-big', style: 'font-size:1.05rem;' });
    const gateDetail = Site.h('p', { style: 'margin:0.35rem 0;color:var(--ink);' });
    const gateFb = Site.h('div', { class: 'w-feedback', style: 'margin-top:0.5rem;' });
    const gateOut = Site.h('div', { class: 'w-out', style: 'margin-top:0.65rem;', 'aria-live': 'polite' }, gateBig, gateDetail, gateFb);

    const pBtns = profiles.map((p) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': p === activeProf ? 'true' : 'false' }, p.label);
      b.addEventListener('click', () => {
        activeProf = p;
        setPressed(pBtns, b);
        updateGate();
      });
      return b;
    });
    pWrap.append(...pBtns);
    gatePanel.append(pWrap, gateOut);

    const updateGate = () => {
      const prefix = activeProf.tone === 'warn' ? '⚠ Caution — ' : activeProf.tone === 'bad' ? '✗ Mimic Alert — ' : '● Biopsy Required — ';
      gateBig.textContent = prefix + activeProf.verdict;
      gateDetail.textContent = activeProf.detail;
      gateFb.className = 'w-feedback ' + (activeProf.tone === 'bad' ? 'no' : activeProf.tone === 'info' ? 'ok' : '');
      gateFb.style.background = activeProf.tone === 'warn' ? 'var(--warn-soft)' : '';
      gateFb.style.color = activeProf.tone === 'warn' ? 'var(--warn)' : '';
      gateFb.style.borderLeft = activeProf.tone === 'warn' ? '3px solid var(--warn)' : '';
      gateFb.textContent = activeProf.action;
    };

    /* Panel 2: Remission Switch Stepper (built once so keyboard focus never drops) */
    const switchPanel = Site.h('div', { style: 'min-width:0;', hidden: true });
    const sWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Treatment phase' });
    const tlSvg = mk('svg', { class: 'w-svg', viewBox: '0 0 360 72', role: 'img', 'aria-label': 'Primary CNS vasculitis treatment transition timeline', style: 'margin-top:0.65rem;' });
    tlSvg.append(mk('line', { x1: 58, y1: 30, x2: 302, y2: 30, stroke: 'var(--line-strong)', 'stroke-width': 2.5 }));
    const coords = [58, 180, 302];
    const names = ['Induction', 'Remission', 'CNS Switch'];
    const nodes = phases.map((ph, i) => {
      const circ = mk('circle', { cx: coords[i], cy: 30, r: 9, fill: 'var(--surface)', stroke: 'var(--line-strong)', 'stroke-width': 2 });
      const num = mk('text', { x: coords[i], y: 34, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: 'var(--ink)' });
      num.textContent = String(i + 1);
      const lbl = mk('text', { x: coords[i], y: 58, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--ink-soft)' });
      lbl.textContent = names[i];
      tlSvg.append(circ, num, lbl);
      return { id: ph.id, circ, num, lbl };
    });
    const swTitle = Site.h('div', { class: 'w-big', style: 'font-size:1.05rem;' });
    const swNote = Site.h('p', { style: 'margin:0.35rem 0 0;color:var(--ink);' });
    const swOut = Site.h('div', { class: 'w-out', style: 'margin-top:0.5rem;', 'aria-live': 'polite' }, swTitle, swNote);

    const sBtns = phases.map((ph) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': ph === activePhase ? 'true' : 'false' }, ph.label);
      b.addEventListener('click', () => {
        activePhase = ph;
        setPressed(sBtns, b);
        updateSwitch();
      });
      return b;
    });
    sWrap.append(...sBtns);
    switchPanel.append(sWrap, tlSvg, swOut);

    const updateSwitch = () => {
      nodes.forEach((n) => {
        const on = n.id === activePhase.id;
        n.circ.setAttribute('r', on ? '13' : '9');
        n.circ.setAttribute('fill', on ? 'var(--accent)' : 'var(--surface)');
        n.circ.setAttribute('stroke', on ? 'var(--accent)' : 'var(--line-strong)');
        n.num.setAttribute('fill', on ? 'var(--on-accent)' : 'var(--ink)');
        n.lbl.setAttribute('fill', on ? 'var(--accent)' : 'var(--ink-soft)');
        n.lbl.setAttribute('font-weight', on ? '600' : '400');
      });
      swTitle.textContent = activePhase.title;
      swNote.textContent = activePhase.note;
    };

    const syncMode = () => {
      gatePanel.hidden = activeTab !== 'gate';
      switchPanel.hidden = activeTab !== 'switch';
    };

    btnGate.addEventListener('click', () => {
      activeTab = 'gate';
      setPressed([btnGate, btnSwitch], btnGate);
      syncMode();
    });
    btnSwitch.addEventListener('click', () => {
      activeTab = 'switch';
      setPressed([btnGate, btnSwitch], btnSwitch);
      syncMode();
    });

    body.textContent = '';
    body.append(modeWrap, gatePanel, switchPanel);
    updateGate();
    updateSwitch();
    syncMode();
  };

  /* ----------------------------------------------------------------------
   * 4. Kawasaki's Disease Weight-Based Therapy & MIS-C Check
   * -------------------------------------------------------------------- */
  const initKawasakiDose = () => {
    const body = document.querySelector('#w-kawasaki-dose .w-body');
    if (!body) return;

    const wtInput = Site.h('input', { id: 'kw-wt', type: 'range', min: 4, max: 40, step: 0.5, value: 12 });
    const wtOut = Site.h('output', { id: 'kw-wt-out', for: 'kw-wt' }, '12.0 kg');
    const row = Site.h('div', { class: 'w-row' },
      Site.h('label', { for: 'kw-wt' }, 'Patient weight (kg)'),
      wtOut,
      wtInput
    );

    const flags = [
      'Gastrointestinal symptoms',
      'Myocarditis',
      'Neurocognitive symptoms',
      'Shock'
    ];
    const flagInputs = flags.map((txt) => {
      const inp = Site.h('input', { type: 'checkbox' });
      const lbl = Site.h('label', { class: 'w-check' }, inp, Site.h('span', {}, txt));
      return { inp, lbl };
    });

    const checkHead = Site.h('p', { class: 'w-note', style: 'margin:0.75rem 0 0.25rem;font-weight:600;color:var(--ink-soft);' }, 'MIS-C atypical feature screen (Chap. 205):');
    const checkWrap = Site.h('div', {}, ...flagInputs.map((f) => f.lbl));

    const ivigLine = Site.h('div', { class: 'w-big', style: 'font-size:1.1rem;' });
    const asaInit = Site.h('p', { style: 'margin:0.3rem 0;color:var(--ink);font-family:var(--font-mono);font-size:0.9rem;' });
    const asaMaint = Site.h('p', { style: 'margin:0.2rem 0 0.55rem;color:var(--ink);font-family:var(--font-mono);font-size:0.9rem;' });
    const miscFb = Site.h('div', { class: 'w-feedback', 'aria-live': 'polite' });

    /* Weeks 1–4 timeline SVG */
    const svgNS = 'http://www.w3.org/2000/svg';
    const mk = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    };
    const svg = mk('svg', { class: 'w-svg', viewBox: '0 0 380 78', role: 'img', 'aria-label': 'Kawasaki disease early therapy vs weeks 3 to 4 aneurysm window', style: 'margin-top:0.65rem;' });
    const base = mk('rect', { x: 10, y: 20, width: 174, height: 22, rx: 2, fill: 'var(--good-soft)', stroke: 'var(--good)', 'stroke-width': 1.5 });
    const peak = mk('rect', { x: 196, y: 20, width: 174, height: 22, rx: 2, fill: 'var(--bad-soft)', stroke: 'var(--bad)', 'stroke-width': 1.5 });
    const t1 = mk('text', { x: 97, y: 35, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: 'var(--ink)' });
    t1.textContent = 'Early IVIG + aspirin';
    const t2 = mk('text', { x: 283, y: 35, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: 'var(--ink)' });
    t2.textContent = 'Wks 3–4: ~25% aneurysms';
    const t3 = mk('text', { x: 97, y: 60, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--muted)' });
    t3.textContent = '80% <5 yr (peak ≤2 yr)';
    const t4 = mk('text', { x: 283, y: 60, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--muted)' });
    t4.textContent = 'Overall fatal: 0.5–2.8%';
    svg.append(base, peak, t1, t2, t3, t4);

    const outBox = Site.h('div', { class: 'w-out', 'aria-live': 'polite' },
      ivigLine,
      asaInit,
      asaMaint,
      miscFb,
      svg
    );

    const draw = () => {
      const kg = Math.max(4, Math.min(40, Number(wtInput.value) || 12));
      wtOut.textContent = kg.toFixed(1) + ' kg';
      const ivigG = kg * 2;
      const ivigRate = ivigG / 10;
      const asaHigh = Math.round(kg * 100);
      const asaLowMin = Math.round(kg * 3);
      const asaLowMax = Math.round(kg * 5);

      ivigLine.textContent = 'IV γ-globulin: ' + ivigG.toFixed(1) + ' g over 10 h (' + ivigRate.toFixed(2) + ' g/h)';
      asaInit.textContent = 'Aspirin initial (14 d): ' + asaHigh.toLocaleString('en-US') + ' mg/d  (100 mg/kg/d)';
      asaMaint.textContent = 'Aspirin follow-up: ' + asaLowMin + '–' + asaLowMax + ' mg/d  (3–5 mg/kg/d, several wk)';

      const checkedCount = flagInputs.filter((f) => f.inp.checked).length;
      if (checkedCount > 0) {
        miscFb.className = 'w-feedback no';
        miscFb.textContent = '⚠ ' + checkedCount + ' atypical MIS-C feature' + (checkedCount > 1 ? 's' : '') + ' present — test for SARS-CoV-2 immediately to evaluate for MIS-C and guide management.';
      } else {
        miscFb.className = 'w-feedback ok';
        miscFb.textContent = 'Per book guidance, test ANY patient with a clinical picture suggestive of Kawasaki’s disease for SARS-CoV-2 to evaluate for MIS-C.';
      }
    };

    wtInput.addEventListener('input', draw);
    flagInputs.forEach((f) => f.inp.addEventListener('change', draw));

    const leftCol = Site.h('div', { style: 'min-width:0;' }, row, checkHead, checkWrap);
    const rightCol = Site.h('div', { style: 'min-width:0;' }, outBox);
    body.textContent = '';
    body.append(Site.h('div', { class: 'w-grid' }, leftCol, rightCol));
    draw();
  };

  Site.ready(() => {
    initTakayasuLab();
    initPurpuraMatcher();
    initCnsLab();
    initKawasakiDose();
  });
})();
