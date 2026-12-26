/* Ch. 384 — Gout and Other Crystal-Associated Arthropathies
   Slide Lab widgets (all offline, CSS variables only, zero globals):
   1. #w-urate-lab        — MSU solubility threshold, IL-6 acute-flare dip & urate transporter map
   2. #w-gout-tx-planner  — Acute flare & ULT safety/dosing planner
   3. #w-cppd-workup      — CPPD bedside scenarios & <50 yr secondary metabolic panel check
   4. #w-crystal-atlas    — 4-crystal compensated polarized light simulator + unknown slide challenge
*/
Site.ready(() => {
  const esc = Site.esc || ((s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

  /* --------------------------------------------------------------------------
     1. #w-urate-lab — MSU Solubility, Acute-Flare Dip & Urate Transporters
     -------------------------------------------------------------------------- */
  const uLab = document.querySelector('#w-urate-lab');
  if (uLab) {
    const slider = uLab.querySelector('#ul-su');
    const out = uLab.querySelector('#ul-su-out');
    const flareChk = uLab.querySelector('#ul-flare');
    const markerRaw = uLab.querySelector('#ul-marker-raw');
    const markerMeas = uLab.querySelector('#ul-marker-meas');
    const verdict = uLab.querySelector('#ul-verdict');
    const note = uLab.querySelector('#ul-note');
    const txDetail = uLab.querySelector('#ul-tx-detail');
    const txParts = Array.from(uLab.querySelectorAll('.tx-part'));
    const txBtns = Array.from(uLab.querySelectorAll('[data-tx-btn]'));

    const txInfo = {
      urat1: {
        title: 'URAT1 & OAT10 (Renal apical membrane)',
        body: 'Sodium-driven uptake of certain anions promotes apical urate–anion exchange primarily through URAT1 and OAT10, driving urate reabsorption. This underlies the notable anti-uricosuric actions of pyrazinoate (PZA) and nicotinate.'
      },
      glut9: {
        title: 'GLUT9 (Renal basolateral membrane)',
        body: 'Following apical urate–anion exchange via URAT1 and OAT10, GLUT9 mediates exit of reabsorbed urate across the basolateral membrane back into the bloodstream (reabsorption; printed as "excreted" in Ch. 384 — see Correction note above). Together with apical exchangers, this contributes to net renal urate handling (~2/3 of daily elimination).'
      },
      'abcg2-renal': {
        title: 'ABCG2 (Renal proximal tubular epithelium)',
        body: 'A high-capacity urate efflux transporter encoded by the ABCG2 gene. Also expressed in the intestine, linking impaired efflux to elevated serum urate.'
      },
      'abcg2-gut': {
        title: 'ABCG2 (Intestinal efflux → bacterial uricolysis)',
        body: 'Facilitates urate entry into the intestinal tract, where gut bacteria degrade urate (intestinal uricolysis). Accounts for approximately one-third of daily uric acid elimination.'
      }
    };

    const pctFor = (mg) => Math.max(0, Math.min(100, ((mg - 3.0) / 8.0) * 100));

    const updateUrate = () => {
      const base = Math.max(3.0, Math.min(11.0, Number(slider.value) || 7.6));
      const flare = Boolean(flareChk && flareChk.checked);
      const measured = Math.max(1.0, Math.round((base - (flare ? 2.0 : 0)) * 10) / 10);
      // Approximate conversion consistent with Ch. 384 printed anchors (5.0 mg/dL ≈ 300 μmol/L; 6.0 mg/dL ≈ 360 μmol/L)
      const umolMeas = Math.round(measured * 59.48);

      out.textContent = `${base.toFixed(1)} mg/dL`;
      if (markerRaw) {
        markerRaw.style.left = `${pctFor(base)}%`;
        markerRaw.style.opacity = flare ? '0.85' : '0';
      }
      if (markerMeas) {
        markerMeas.style.left = `${pctFor(Math.max(3.0, measured))}%`;
      }

      let head = '';
      let msg = `Measured serum urate: ${measured.toFixed(1)} mg/dL (≈${umolMeas} μmol/L).`;

      if (measured > 6.85) {
        head = 'Supersaturated — crystallization zone';
        msg += ' Above ~6.85 mg/dL, MSU supersaturates and promotes crystal formation and tissue deposition (Fig. 384-1).';
      } else if (measured >= 6.0) {
        head = 'Borderline / above ULT target';
        msg += ' Below ~6.85 mg/dL saturation yet still at or above the typical ULT target (<5.0–6.0 mg/dL; <300–360 μmol/L).';
      } else {
        head = 'Subsaturation — dissolution range';
        msg += ' Meets the typical long-term ULT target (<5.0–6.0 mg/dL; <300–360 μmol/L) to prevent flares and dissolve tophi.';
      }

      if (flare && base > 6.85 && measured <= 6.85) {
        head = 'TRAP: Falsely reassuring acute-flare level';
        msg = `Baseline is ${base.toFixed(1)} mg/dL (supersaturated), but IL-6-mediated uricosuria (~2 mg/dL drop) pushes the measured acute-flare level down to ${measured.toFixed(1)} mg/dL (≈${umolMeas} μmol/L). Never exclude gout on a normal flare urate—check historical or postflare values!`;
      } else if (flare) {
        msg += ` Acute-flare IL-6 effect simulated (−2.0 mg/dL from baseline ${base.toFixed(1)} mg/dL).`;
      }

      verdict.textContent = head;
      note.textContent = msg;
    };

    const selectTx = (key) => {
      const info = txInfo[key];
      if (!info || !txDetail) return;
      txParts.forEach((n) => {
        const rect = n.querySelector('rect');
        const active = n.dataset.tx === key;
        if (rect) rect.setAttribute('stroke-width', active ? '3.5' : '1.5');
      });
      txBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.txBtn === key));
      });
      txDetail.innerHTML = `<strong>${esc(info.title)}:</strong> ${esc(info.body)}`;
    };

    slider.addEventListener('input', updateUrate);
    if (flareChk) flareChk.addEventListener('change', updateUrate);
    txBtns.forEach((b) => {
      b.addEventListener('click', () => selectTx(b.dataset.txBtn));
    });

    updateUrate();
    selectTx('urat1');
  }

  /* --------------------------------------------------------------------------
     2. #w-gout-tx-planner — Acute Flare & ULT Safety/Dosing Lab
     -------------------------------------------------------------------------- */
  const gLab = document.querySelector('#w-gout-tx-planner');
  if (gLab) {
    const f = {
      flare: gLab.querySelector('#gt-flare'),
      ckd: gLab.querySelector('#gt-ckd'),
      hlaPop: gLab.querySelector('#gt-hla-pop'),
      hlaPos: gLab.querySelector('#gt-hla-pos'),
      cyp: gLab.querySelector('#gt-cyp'),
      ind: gLab.querySelector('#gt-indication'),
      failed: gLab.querySelector('#gt-failed')
    };
    const out = gLab.querySelector('#gt-output');
    const presets = Array.from(gLab.querySelectorAll('[data-preset]'));

    const presetMap = {
      uncomplicated: { flare: true, ckd: false, hlaPop: false, hlaPos: false, cyp: false, ind: true, failed: false },
      'ckd-hla': { flare: false, ckd: true, hlaPop: true, hlaPos: false, cyp: false, ind: true, failed: false },
      macrolide: { flare: true, ckd: false, hlaPop: false, hlaPos: false, cyp: true, ind: true, failed: false },
      refractory: { flare: false, ckd: false, hlaPop: false, hlaPos: false, cyp: false, ind: true, failed: true }
    };

    const renderPlan = () => {
      if (!out) return;
      const isFlare = Boolean(f.flare.checked);
      const isCkd = Boolean(f.ckd.checked);
      const isHlaPop = Boolean(f.hlaPop.checked);
      const isHlaPos = Boolean(f.hlaPos.checked);
      const isCyp = Boolean(f.cyp.checked);
      const hasInd = Boolean(f.ind.checked);
      const hasFailed = Boolean(f.failed.checked);

      const acuteItems = [];
      if (isFlare) {
        acuteItems.push('Supportive: ice packs and joint rest; start therapy early at first sign.');
        if (!isCkd && !isCyp) {
          acuteItems.push('Colchicine low-dose: 1.2 mg initially, then 0.6 mg in 1 h (subsequent-day dosing per response).');
        } else {
          acuteItems.push('Colchicine caution: reduce dose (especially if prolonged) due to renal disease and/or P-gp/CYP3A4 inhibitor (clarithromycin, tacrolimus).');
        }
        if (!isCkd) {
          acuteItems.push('NSAIDs at full dose (e.g., indomethacin 25–50 mg tid, naproxen 500 mg bid, ibuprofen 800 mg tid, or celecoxib 800 mg → 400 mg at 12 h → 400 mg bid).');
        } else {
          acuteItems.push('NSAIDs: generally favored in patients without complicating comorbidities—use caution/avoid in CKD.');
        }
        acuteItems.push('Glucocorticoids: oral prednisone 30–50 mg/d tapered (or IM), or intraarticular injection for 1 to a few joints.');
        acuteItems.push('Refractory/contraindicated: IL-1β blockers (anakinra or canakinumab).');
      } else {
        acuteItems.push('No active flare selected. Provide established patients a ready supply of flare medication to abort future attacks early.');
      }

      const ultItems = [];
      let ultTone = 'good';
      if (!hasInd) {
        ultTone = '';
        ultItems.push('Address modifiable risk factors first (weight, diet, limit alcohol/fructose, avoid thiazide/loop diuretics). Revisit ULT if ≥2 flares/yr, severe flares, tophi, chronic arthritis, or uric acid stones.');
      } else if (isFlare) {
        ultTone = 'warn';
        ultItems.push('Timing caution: ULT is generally NOT initiated during an active ongoing flare (risk of worsening flare). Start during resolution phase or after flare resolves.');
      } else if (hasFailed) {
        ultItems.push('Refractory/intolerant: consider pegloticase (pegylated uricase), often paired with methotrexate to reduce immunogenicity, loss of efficacy, and infusion reactions.');
      } else if (isHlaPos) {
        ultTone = 'warn';
        ultItems.push('Do NOT start allopurinol (HLA-B*5801 positive → SCAR risk).');
        ultItems.push('Alternative XOI: febuxostat (hepatic metabolism; considered not to require dose adjustment in moderate-to-severe CKD).');
      } else {
        if (isHlaPop) {
          ultTone = 'warn';
          ultItems.push('Screen HLA-B*5801 BEFORE starting allopurinol (high carriage in Southeast Asian [except Japanese descendants], Pacific Islander/Native Hawaiian, and black patients).');
        }
        ultItems.push(isCkd
          ? 'First-line (if HLA-B*5801 negative): allopurinol starting 50 mg daily (eGFR <30 mL/min), titrated slowly up to 800 mg/d to target SU <5–6 mg/dL (<300–360 μmol/L).'
          : 'First-line (if HLA-B*5801 negative): allopurinol starting ≤100 mg daily in a single morning dose, titrated up to 800 mg/d to target SU <5–6 mg/dL (<300–360 μmol/L).');
        if (isCkd) {
          ultItems.push('Probenecid avoided: generally ineffective when serum creatinine >177 μmol/L (2 mg/dL). (Benzbromarone more effective in CKD; not available in US.)');
        } else {
          ultItems.push('Second-line option: probenecid 250 mg bid up to 3 g/d alone or combined with an XOI (good renal function).');
        }
      }

      const prophItems = [];
      if (hasInd && !isFlare) {
        if (isCyp || isCkd) {
          prophItems.push('Concomitant flare prophylaxis recommended when starting ULT; reduce colchicine dose (or avoid prolonged unadjusted colchicine) with CKD or CYP3A4/P-gp inhibitors.');
        } else {
          prophItems.push('Colchicine 0.6 mg 1–2× daily OR naproxen 250 mg twice daily during ULT initiation to blunt paradoxical crystal-shedding flares.');
        }
        prophItems.push('Duration: continue until normouricemic and flare-free for 3–6 months, or until tophi disappear.');
      } else if (hasInd && isFlare) {
        prophItems.push('Once flare resolves and ULT begins, add anti-inflammatory prophylaxis and continue until normouricemic and flare-free for 3–6 months (or tophi disappear).');
      } else {
        prophItems.push('Prophylaxis not needed unless initiating ULT.');
      }
      prophItems.push('Dual-benefit comorbidity drugs that also lower urate: losartan, amlodipine, fenofibrate, SGLT2 inhibitors.');

      const makeBox = (cls, kicker, title, items) =>
        `<div class="plan-box ${cls}"><span class="plan-kicker">${esc(kicker)}</span><h4>${esc(title)}</h4><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

      out.innerHTML =
        makeBox(isFlare ? 'bad' : '', 'Step 1 · Acute Control', isFlare ? 'Manage Active Flare' : 'Intercritical Readiness', acuteItems) +
        makeBox(ultTone, 'Step 2 · Crystal Dissolution', 'ULT Strategy (Target <5–6 mg/dL)', ultItems) +
        makeBox('', 'Step 3 · Prevention & Synergy', 'Prophylaxis & Comorbidities', prophItems);
    };

    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cfg = presetMap[btn.dataset.preset];
        if (!cfg) return;
        presets.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        f.flare.checked = cfg.flare;
        f.ckd.checked = cfg.ckd;
        f.hlaPop.checked = cfg.hlaPop;
        f.hlaPos.checked = cfg.hlaPos;
        f.cyp.checked = cfg.cyp;
        f.ind.checked = cfg.ind;
        f.failed.checked = cfg.failed;
        renderPlan();
      });
    });

    Object.values(f).forEach((el) => {
      if (!el) return;
      el.addEventListener('change', () => {
        if (el === f.hlaPos && f.hlaPos.checked) f.hlaPop.checked = true;
        presets.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        renderPlan();
      });
    });

    renderPlan();
  }

  /* --------------------------------------------------------------------------
     3. #w-cppd-workup — CPPD Scenarios & Young-Onset Metabolic Panel Check
     -------------------------------------------------------------------------- */
  const cLab = document.querySelector('#w-cppd-workup');
  if (cLab) {
    const caseBtns = Array.from(cLab.querySelectorAll('[data-cppd-case]'));
    const scenarioOut = cLab.querySelector('#cw-scenario');
    const checks = Array.from(cLab.querySelectorAll('#cw-checks input[type="checkbox"]'));
    const fb = cLab.querySelector('#cw-feedback');

    const cases = {
      young: {
        title: '44-year-old · MCP & wrist chondrocalcinosis',
        text: 'Atypical joint distribution (MCP/wrist) mimicking progressive OA (pseudoosteoarthritis) in a patient aged <50 years. Because CPPD prevalence normally doubles each decade after 60, onset <50 mandates inquiry for familial aggregation and evaluation for endocrine-metabolic causes (hyperparathyroidism, hemochromatosis, hypophosphatasia, hypomagnesemia, XLH rickets, FHH).'
      },
      pth: {
        title: 'Post-parathyroidectomy · Acute swollen knee',
        text: 'Classic surgical trigger: parathyroidectomy rapidly lowers serum calcium and magnesium levels, causing CPP crystal dissolution and shedding into the joint space. Confirm rhomboid weakly positively birefringent (or nonbirefringent) crystals and treat acute inflammation with aspiration/steroid injection, colchicine, NSAIDs, or systemic glucocorticoids (anakinra for severe polyarticular attacks).'
      },
      fever: {
        title: '81-year-old · 39.8°C fever & synovial WBC 65,000/μL',
        text: 'Up to 50% of CPPD attacks produce fever (up to 40°C / 104°F) and synovial WBC counts can reach 100,000/μL (mean ~24,000/μL). Because infection can coexist with—and trigger shedding of—any microcrystal, synovial fluid analysis with microbial cultures is essential to exclude septic arthritis.'
      }
    };

    const setCase = (key) => {
      const c = cases[key];
      if (!c || !scenarioOut) return;
      caseBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cppdCase === key)));
      scenarioOut.innerHTML = `<div class="w-big" style="font-size:1.05rem;">${esc(c.title)}</div><p class="w-note" style="margin:6px 0 0;">${esc(c.text)}</p>`;
    };

    const evalChecks = () => {
      if (!fb) return;
      const reqTotal = checks.filter((c) => c.dataset.req === '1').length;
      const reqPicked = checks.filter((c) => c.dataset.req === '1' && c.checked).length;
      const wrongPicked = checks.filter((c) => c.dataset.req === '0' && c.checked).length;

      if (reqPicked === 0 && wrongPicked === 0) {
        fb.className = 'w-feedback';
        fb.textContent = 'Select the history and laboratory items recommended in Ch. 384 for CPPD presenting before age 50.';
        return;
      }
      if (reqPicked === reqTotal && wrongPicked === 0) {
        fb.className = 'w-feedback ok';
        fb.textContent = `Exact match (${reqPicked}/${reqTotal}): familial aggregation inquiry plus serum calcium, phosphorus, alkaline phosphatase, magnesium, iron, and transferrin.`;
      } else if (wrongPicked > 0) {
        fb.className = 'w-feedback no';
        fb.textContent = `${reqPicked}/${reqTotal} recommended items selected, plus ${wrongPicked} unnecessary item(s): HLA-B*5801 is for allopurinol SCAR screening in gout, and routine electron microscopy is reserved for identifying individual apatite crystals.`;
      } else {
        fb.className = 'w-feedback';
        fb.textContent = `${reqPicked}/${reqTotal} recommended items selected so far—keep checking for the remaining Ch. 384 metabolic/familial screen elements.`;
      }
    };

    caseBtns.forEach((b) => b.addEventListener('click', () => setCase(b.dataset.cppdCase)));
    checks.forEach((c) => c.addEventListener('change', evalChecks));
    setCase('young');
    evalChecks();
  }

  /* --------------------------------------------------------------------------
     4. #w-crystal-atlas — Master 4-Crystal Polarized Microscopy & Challenge
     -------------------------------------------------------------------------- */
  const aLab = document.querySelector('#w-crystal-atlas');
  if (aLab) {
    const svg = aLab.querySelector('#ca-svg');
    const details = aLab.querySelector('#ca-details');
    const cBtns = Array.from(aLab.querySelectorAll('#ca-crystal-btns button'));
    const axisBtns = Array.from(aLab.querySelectorAll('[data-axis]'));
    const chBtn = aLab.querySelector('#ca-challenge-btn');
    const chPanel = aLab.querySelector('#ca-challenge-panel');
    const chPrompt = aLab.querySelector('#ca-ch-prompt');
    const chOpts = aLab.querySelector('#ca-ch-opts');
    const chFb = aLab.querySelector('#ca-ch-fb');

    let crystal = 'msu';
    let axis = 'parallel';
    let challengeActive = false;
    let challengeAnswer = 'msu';

    const data = {
      msu: {
        name: 'Monosodium urate (MSU)',
        shape: 'Needle- and rod-shaped (intra- & extracellular)',
        biref: 'Strongly negative (bright yellow ∥, blue ⊥)',
        wbc: '5000–75,000/μL',
        stain: 'Polarized light (not alizarin red S)',
        xray: 'Early: US double-contour, DECT. Late: sclerotic erosions, overhanging edges',
        sites: '1st MTP (70–90%), tarsal, ankle, knee; fingers/wrist/elbow in elderly',
        note: 'Exclude coexisting septic arthritis with Gram stain & culture.'
      },
      cpp: {
        name: 'Calcium pyrophosphate (CPP)',
        shape: 'Rhomboid, rectangular, rod-shaped',
        biref: 'Weakly positive or nonbirefringent (blue ∥, faint yellow ⊥)',
        wbc: 'Mean ~24,000/μL (several thousand to 100,000/μL; neutrophils)',
        stain: 'Polarized light (often in tissue fragments/fibrin/neutrophils)',
        xray: 'Linear/punctate chondrocalcinosis (fibrocartilage menisci/hyaline cartilage)',
        sites: 'Knee, wrist (1st MTP rare); atypical OA sites (MCP, shoulder, ankle)',
        note: 'Up to 50% present with fever (up to 40°C / 104°F); always culture.'
      },
      apatite: {
        name: 'Calcium apatite (BCP)',
        shape: 'Individual crystals submicroscopic (EM only); 1–20 μm clumps',
        biref: 'Nonbirefringent shiny globules/aggregates',
        wbc: 'Usually low (<2000/μL), mononuclear predominant',
        stain: 'Purplish (Wright’s stain); bright red (alizarin red S)',
        xray: 'Lobulated intra-/periarticular calcifications (vs. linear CPPD)',
        sites: 'Knees, shoulders (Milwaukee shoulder), hips, fingers',
        note: 'Present in 30–50% of OA synovial fluid; absolute ID via EM/diffraction/spectroscopy.'
      },
      caox: {
        name: 'Calcium oxalate (CaOx)',
        shape: 'Bipyramidal ("envelope") & small polymorphic forms',
        biref: 'Variable; classic bipyramidal form strongly birefringent',
        wbc: 'Usually noninflammatory (<2000/μL) or mildly inflammatory',
        stain: 'Alizarin red S (classic bipyramidal forms)',
        xray: 'Chondrocalcinosis or soft tissue calcifications',
        sites: 'Fingers, wrists, elbows, knees, ankles, feet (dialysis / primary oxalosis)',
        note: 'Classic renal-failure exception to presumptive CPPD chondrocalcinosis.'
      }
    };

    const drawSvg = (type, ax) => {
      if (!svg) return;
      // Magenta compensated polarized light ground using CSS-compatible styling
      const isApatite = type === 'apatite';
      const bgColor = isApatite ? '#e7e2ec' : '#8d3379';
      const strokeDark = '#1b1720';
      const slowArrow = ax === 'parallel'
        ? '<line x1="204" y1="202" x2="244" y2="162" stroke="#ffffff" stroke-width="2.5"/><polygon points="244,162 235,164 242,171" fill="#ffffff"/>'
        : '<line x1="244" y1="202" x2="204" y2="162" stroke="#ffffff" stroke-width="2.5"/><polygon points="204,162 206,171 213,164" fill="#ffffff"/>';

      let art = '';
      if (type === 'msu') {
        const c1 = ax === 'parallel' ? '#ffe44d' : '#2d7be5';
        const c2 = ax === 'parallel' ? '#2d7be5' : '#ffe44d';
        art = `
          <g transform="translate(115,102) rotate(-42)">
            <polygon points="-64,-4 60,-4 68,0 60,4 -64,4 -70,0" fill="${c1}" stroke="${strokeDark}" stroke-width="1"/>
          </g>
          <g transform="translate(108,136) rotate(-40)">
            <polygon points="-44,-3 40,-3 46,0 40,3 -44,3 -49,0" fill="${c1}" stroke="${strokeDark}" stroke-width="1"/>
          </g>
          <g transform="translate(145,86) rotate(48)">
            <polygon points="-40,-3 38,-3 43,0 38,3 -40,3 -45,0" fill="${c2}" stroke="${strokeDark}" stroke-width="1"/>
          </g>
          <circle cx="90" cy="86" r="24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.55)" stroke-dasharray="3 2"/>
        `;
      } else if (type === 'cpp') {
        const c1 = ax === 'parallel' ? '#3d8cf0' : '#f2da6b';
        const c2 = ax === 'parallel' ? '#f2da6b' : '#3d8cf0';
        art = `
          <g transform="translate(118,98) rotate(-42)">
            <rect x="-28" y="-11" width="56" height="22" rx="1" fill="${c1}" fill-opacity="0.88" stroke="${strokeDark}" stroke-width="1.2"/>
          </g>
          <g transform="translate(160,136) rotate(46)">
            <polygon points="-20,0 0,-12 20,0 0,12" fill="${c2}" fill-opacity="0.72" stroke="${strokeDark}" stroke-width="1.2"/>
          </g>
          <g transform="translate(76,144) rotate(-42)">
            <rect x="-18" y="-7" width="36" height="14" rx="1" fill="rgba(255,255,255,0.28)" stroke="${strokeDark}" stroke-width="1"/>
          </g>
        `;
      } else if (type === 'apatite') {
        art = `
          <circle cx="96" cy="96" r="18" fill="#d94444" fill-opacity="0.82" stroke="${strokeDark}" stroke-width="1.2"/>
          <circle cx="152" cy="118" r="12" fill="#d94444" fill-opacity="0.75" stroke="${strokeDark}" stroke-width="1.1"/>
          <circle cx="116" cy="144" r="9" fill="#82409c" fill-opacity="0.75" stroke="${strokeDark}" stroke-width="1"/>
          <circle cx="136" cy="76" r="7" fill="#d94444" fill-opacity="0.78" stroke="${strokeDark}" stroke-width="1"/>
          <text x="14" y="200" font-size="10" fill="#1b1720" font-weight="700">Nonbirefringent · Alizarin Red S / Wright view</text>
        `;
      } else {
        const c1 = ax === 'parallel' ? '#ffe44d' : '#2d7be5';
        const c2 = ax === 'parallel' ? '#2d7be5' : '#ffe44d';
        art = `
          <g transform="translate(106,96) rotate(-12)">
            <rect x="-24" y="-24" width="48" height="48" fill="${c1}" fill-opacity="0.9" stroke="${strokeDark}" stroke-width="1.4"/>
            <line x1="-24" y1="-24" x2="24" y2="24" stroke="${strokeDark}" stroke-width="1.2"/>
            <line x1="24" y1="-24" x2="-24" y2="24" stroke="${strokeDark}" stroke-width="1.2"/>
          </g>
          <g transform="translate(166,128) rotate(22)">
            <rect x="-15" y="-15" width="30" height="30" fill="${c2}" fill-opacity="0.88" stroke="${strokeDark}" stroke-width="1.2"/>
            <line x1="-15" y1="-15" x2="15" y2="15" stroke="${strokeDark}" stroke-width="1"/>
            <line x1="15" y1="-15" x2="-15" y2="15" stroke="${strokeDark}" stroke-width="1"/>
          </g>
          <ellipse cx="78" cy="146" rx="11" ry="6" fill="rgba(255,255,255,0.65)" stroke="${strokeDark}" stroke-width="1"/>
          <text x="12" y="206" font-size="9.5" fill="#ffffff" font-weight="600">Strongly birefringent (sign variable)</text>
        `;
      }

      svg.innerHTML = `
        <rect x="0" y="0" width="260" height="220" fill="${bgColor}"/>
        ${art}
        ${isApatite ? '' : `<text x="12" y="20" font-size="10.5" fill="#ffffff" font-weight="700">Compensated Polarized Light</text>`}
        ${isApatite ? '' : `<text x="190" y="152" font-size="9" fill="#ffffff" font-weight="700">Slow axis</text>${slowArrow}`}
      `;
    };

    const renderAtlas = () => {
      cBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.crystal === crystal)));
      axisBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.axis === axis)));
      drawSvg(crystal, axis);

      if (!details) return;
      if (challengeActive) {
        details.innerHTML = `<div class="w-out"><div class="w-big" style="font-size:1.05rem;">Unknown specimen loaded</div><p class="w-note">Rotate the compensator slow axis (Parallel ↔ Perpendicular) and inspect morphology, birefringence, and staining cue—then submit your identification below.</p></div>`;
        return;
      }

      const d = data[crystal];
      details.innerHTML = `
        <h4 style="margin:0 0 6px;">${esc(d.name)}</h4>
        <div class="spec-grid">
          <div class="spec-cell"><span class="sk">Morphology</span><span class="sv">${esc(d.shape)}</span></div>
          <div class="spec-cell"><span class="sk">Birefringence</span><span class="sv">${esc(d.biref)}</span></div>
          <div class="spec-cell"><span class="sk">Synovial WBC</span><span class="sv">${esc(d.wbc)}</span></div>
          <div class="spec-cell"><span class="sk">Key Stain / ID</span><span class="sv">${esc(d.stain)}</span></div>
          <div class="spec-cell"><span class="sk">Radiograph / Imaging</span><span class="sv">${esc(d.xray)}</span></div>
          <div class="spec-cell"><span class="sk">Classic Sites</span><span class="sv">${esc(d.sites)}</span></div>
        </div>
        <p class="w-note" style="margin:8px 0 0;"><strong>Bedside clue:</strong> ${esc(d.note)}</p>
      `;
    };

    const startChallenge = () => {
      const keys = Object.keys(data);
      const next = keys[Math.floor(Math.random() * keys.length)];
      challengeAnswer = next;
      crystal = next;
      challengeActive = true;
      if (chPanel) chPanel.hidden = false;
      if (chFb) { chFb.hidden = true; chFb.className = 'w-feedback'; }
      if (chPrompt) {
        const clue = data[next].wbc;
        chPrompt.textContent = `Unknown slide clue — Synovial fluid WBC: ${clue}. Which crystal is shown above?`;
      }
      if (chOpts) {
        chOpts.innerHTML = keys.map((k) => `<button type="button" data-guess="${k}" aria-pressed="false">${esc(k.toUpperCase())}</button>`).join('');
        Array.from(chOpts.querySelectorAll('[data-guess]')).forEach((btn) => {
          btn.addEventListener('click', () => {
            const ok = btn.dataset.guess === challengeAnswer;
            Array.from(chOpts.querySelectorAll('[data-guess]')).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            challengeActive = false;
            if (chFb) {
              chFb.hidden = false;
              chFb.className = `w-feedback ${ok ? 'ok' : 'no'}`;
              chFb.textContent = ok
                ? `Correct — ${data[challengeAnswer].name}: ${data[challengeAnswer].shape}.`
                : `Not quite — this is ${data[challengeAnswer].name} (${data[challengeAnswer].biref}).`;
            }
            renderAtlas();
          });
        });
      }
      renderAtlas();
    };

    cBtns.forEach((b) => {
      b.addEventListener('click', () => {
        challengeActive = false;
        if (chPanel) chPanel.hidden = true;
        crystal = b.dataset.crystal || 'msu';
        renderAtlas();
      });
    });
    axisBtns.forEach((b) => {
      b.addEventListener('click', () => {
        axis = b.dataset.axis || 'parallel';
        renderAtlas();
      });
    });
    if (chBtn) chBtn.addEventListener('click', startChallenge);
    renderAtlas();
  }
});
