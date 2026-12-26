/* Widgets for ch383-s2: Osteoarthritis — Treatment */
Site.ready(() => {
  'use strict';

  /* =====================================================================
     Slide Lab 1: OA Physical Modality & Joint Unloading Matcher
     Mount: #w-load-selector
     ===================================================================== */
  (function initLoadSelector() {
    const root = document.querySelector('#w-load-selector');
    if (!root) return;

    const jointBtns = Array.from(root.querySelectorAll('[data-joint]'));
    const slipEl = root.querySelector('#ls-slip');
    const skinEl = root.querySelector('#ls-skin');
    const habitEl = root.querySelector('#ls-habit');
    const refEl = root.querySelector('#ls-ref');
    const titleEl = root.querySelector('#ls-title');
    const barEl = root.querySelector('#ls-bar');
    const adhEl = root.querySelector('#ls-adherence');
    const detailsEl = root.querySelector('#ls-details');
    const svgEl = root.querySelector('#ls-svg');
    if (!titleEl || !barEl || !adhEl || !detailsEl || !svgEl) return;

    let activeJoint = 'varus';

    const PLANS = {
      varus: {
        title: 'Valgus-Stress Unloading Plan',
        load: 'Avoid painful overloading activities (e.g., long-distance running or hills). Use a contralateral cane for partial weight bearing with PT-fitted height.',
        device: 'Fitted realigning knee brace putting valgus stress across the varus knee—indicated for willing patients who can apply it properly and on whom it does not slip.',
        deviceSlip: 'Brace slippage / poor tolerance defeats realignment: pivot to shoes modified with rubber hemispheres on the sole (trial efficacy when worn briefly daily over months) or an easy-to-use neoprene knee sleeve (unclear mechanism, popular pain relief).',
        exercise: 'Individualized low-impact aerobic and/or less aggressive resistance training (e.g., aquatic aerobics/resistance, tai chi) targeting daily-activity muscles. Avoid impact loading, ROM-only, or isometric-only programs.',
        svg: () =>
          '<rect x="14" y="12" width="332" height="126" rx="2" fill="var(--surface)" stroke="var(--line)"/>' +
          '<text x="26" y="30" font-size="11" font-weight="600" class="svg-sub">FRONTAL PLANE · VARUS KNEE</text>' +
          '<line x1="128" y1="36" x2="108" y2="78" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>' +
          '<line x1="108" y1="84" x2="128" y2="126" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>' +
          '<circle cx="116" cy="81" r="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>' +
          '<line x1="68" y1="81" x2="98" y2="81" stroke="var(--accent)" stroke-width="3"/>' +
          '<polygon points="98,75 108,81 98,87" fill="var(--accent)"/>' +
          '<text x="26" y="77" font-size="10.5" font-weight="600">Valgus</text>' +
          '<text x="26" y="90" font-size="10.5" class="svg-sub">brace push</text>' +
          '<text x="152" y="64" font-size="11.5" font-weight="600">Medial overload ↓</text>' +
          '<text x="152" y="81" font-size="10.5" class="svg-sub">Option: valgus brace (if no slip)</text>' +
          '<text x="152" y="97" font-size="10.5" class="svg-sub">Alt: rubber-hemisphere shoes</text>' +
          '<text x="152" y="113" font-size="10.5" class="svg-sub">or neoprene knee sleeve</text>'
      },
      pf: {
        title: 'Patellofemoral Realignment Plan',
        load: 'Modify hill walking, deep stairs, or activities precipitating anterior knee pain; pair with weight loss if overweight and contralateral cane if severe.',
        device: 'Patellar brace to realign the patella, or tape pulling the patella back into the femoral trochlear sulcus / reducing lateral tilt.',
        deviceSlip: 'Both patellar braces and tape may struggle in practice: tape is hard to apply and causes common skin irritation, while braces may slip. A pull-on neoprene sleeve offers a popular, simpler option for pain.',
        exercise: 'Low-impact aerobic and less aggressive resistance training addressing age-related decline, disuse, gait change, and arthrogenous inhibition. Pair with calorie restriction if overweight.',
        svg: () =>
          '<rect x="14" y="12" width="332" height="126" rx="2" fill="var(--surface)" stroke="var(--line)"/>' +
          '<text x="26" y="30" font-size="11" font-weight="600" class="svg-sub">AXIAL VIEW · TROCHLEAR GROOVE</text>' +
          '<path d="M54 104 Q76 72 96 96 Q116 72 138 104" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
          '<rect x="106" y="62" width="36" height="16" rx="6" transform="rotate(14 124 70)" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>' +
          '<line x1="154" y1="68" x2="108" y2="68" stroke="var(--accent)" stroke-width="3"/>' +
          '<polygon points="110,62 98,68 110,74" fill="var(--accent)"/>' +
          '<text x="48" y="122" font-size="10.5" class="svg-sub">Trochlear sulcus</text>' +
          '<text x="172" y="62" font-size="11.5" font-weight="600">Correct lateral tilt</text>' +
          '<text x="172" y="80" font-size="10.5" class="svg-sub">Patellar brace or taping</text>' +
          '<text x="172" y="96" font-size="10.5" class="svg-sub">Caveat: tape skin irritation</text>' +
          '<text x="172" y="112" font-size="10.5" class="svg-sub">Alt: pull-on neoprene sleeve</text>'
      },
      'knee-obese': {
        title: 'Weight-Loss & Low-Impact Knee Plan',
        load: 'Weight loss is central: each pound lost has a multiplier effect unloading both knees and hips. Bariatric surgery and GLP1R agonists often reduce pain and may slow structural progression.',
        device: 'Contralateral cane (or crutch/walker) with PT-verified height; simple pull-on neoprene sleeve if patient finds it comfortable.',
        deviceSlip: 'Realigning braces often slip on obese legs and lose corrective effect; prioritize weight loss, contralateral cane unloading, and simple neoprene sleeves.',
        exercise: 'Combine exercise with calorie restriction and weight loss for superior pain relief. Start with low-impact water aerobics/resistance or tai chi; high-intensity strengthening adds no extra pain benefit.',
        svg: () =>
          '<rect x="14" y="12" width="332" height="126" rx="2" fill="var(--surface)" stroke="var(--line)"/>' +
          '<text x="26" y="30" font-size="11" font-weight="600" class="svg-sub">MULTIPLIER UNLOADING · KNEE OA</text>' +
          '<rect x="34" y="48" width="90" height="32" rx="2" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>' +
          '<text x="79" y="68" text-anchor="middle" font-size="11.5" font-weight="600">−1 lb weight</text>' +
          '<line x1="79" y1="80" x2="79" y2="96" stroke="var(--good)" stroke-width="2.5"/>' +
          '<polygon points="73,94 79,104 85,94" fill="var(--good)"/>' +
          '<text x="79" y="120" text-anchor="middle" font-size="10.5" class="svg-sub">Multiplier relief</text>' +
          '<text x="146" y="62" font-size="11.5" font-weight="600">Calorie restriction + exercise</text>' +
          '<text x="146" y="80" font-size="10.5" class="svg-sub">Aquatic / water resistance</text>' +
          '<text x="146" y="96" font-size="10.5" class="svg-sub">Tai chi may benefit knee OA</text>' +
          '<text x="146" y="112" font-size="10.5" class="svg-sub">GLP1R agonists / bariatric</text>'
      },
      hip: {
        title: 'Hip Unloading & Conditioning Plan',
        load: 'Hold a cane in the hand OPPOSITE the painful hip for partial weight bearing; ask PT to verify optimal cane height. Crutches or walkers serve a similar role. Weight loss unloads both hips.',
        device: 'Contralateral cane, crutch, or walker. (Knee braces, sleeves, and topical NSAIDs do not apply to deep hip joints.)',
        deviceSlip: 'Bracing is not applicable to the hip joint; keep focus on contralateral cane mechanics, activity routing away from hills, and weight reduction.',
        exercise: 'Trials strongly support aerobic and/or resistance training for hip OA to counteract disuse atrophy, altered gait, and poor aerobic capacity. Prefer low-impact aquatic options.',
        svg: () =>
          '<rect x="14" y="12" width="332" height="126" rx="2" fill="var(--surface)" stroke="var(--line)"/>' +
          '<text x="26" y="30" font-size="11" font-weight="600" class="svg-sub">CONTRALATERAL CANE · HIP OA</text>' +
          '<circle cx="94" cy="64" r="14" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>' +
          '<text x="94" y="68" text-anchor="middle" font-size="10" font-weight="600">R hip</text>' +
          '<line x1="94" y1="78" x2="94" y2="122" stroke="var(--ink)" stroke-width="4"/>' +
          '<line x1="142" y1="64" x2="142" y2="124" stroke="var(--accent)" stroke-width="4"/>' +
          '<path d="M132 64 Q142 54 152 64" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="142" y1="112" x2="142" y2="86" stroke="var(--good)" stroke-width="2"/>' +
          '<text x="172" y="62" font-size="11.5" font-weight="600">Cane in LEFT hand</text>' +
          '<text x="172" y="80" font-size="10.5" class="svg-sub">Opposite the painful joint</text>' +
          '<text x="172" y="96" font-size="10.5" class="svg-sub">PT confirms optimal height</text>' +
          '<text x="172" y="112" font-size="10.5" class="svg-sub">No topical NSAIDs for hip</text>'
      },
      hand: {
        title: 'Hand / Thumb-Base Immobilization Plan',
        load: 'Limit repetitive painful pinching or gripping motions that overload the affected hand joint, especially at the base of the thumb.',
        device: 'Splinting, by limiting motion, often minimizes pain for patients with involvement especially in the base of the thumb.',
        deviceSlip: 'Ensure splint fits comfortably and limits thumb-base motion without forcing skin breakdown; discuss intermittent topical NSAIDs or short-course flare management if needed.',
        exercise: 'Key exception: there is NO strong evidence that patients with hand OA benefit from therapeutic exercise (unlike knee and hip OA).',
        svg: () =>
          '<rect x="14" y="12" width="332" height="126" rx="2" fill="var(--surface)" stroke="var(--line)"/>' +
          '<text x="26" y="30" font-size="11" font-weight="600" class="svg-sub">THUMB-BASE SPLINT · HAND OA</text>' +
          '<rect x="64" y="54" width="48" height="62" rx="4" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="2"/>' +
          '<rect x="46" y="66" width="22" height="32" rx="4" transform="rotate(-24 57 82)" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' +
          '<circle cx="68" cy="92" r="7" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.8"/>' +
          '<text x="136" y="62" font-size="11.5" font-weight="600">Thumb-base splint</text>' +
          '<text x="136" y="80" font-size="10.5" class="svg-sub">Limits motion to ease pain</text>' +
          '<text x="136" y="96" font-size="10.5" class="svg-sub">Exercise: no strong evidence</text>' +
          '<text x="136" y="112" font-size="10.5" class="svg-sub">Topical NSAIDs penetrate hand</text>'
      }
    };

    function render() {
      const plan = PLANS[activeJoint] || PLANS.varus;
      const slip = !!(slipEl && slipEl.checked);
      const skin = !!(skinEl && skinEl.checked);
      const habit = !!(habitEl && habitEl.checked);
      const ref = !!(refEl && refEl.checked);

      jointBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.joint === activeJoint));
      });

      titleEl.textContent = plan.title;
      const pct = habit ? 76 : 42;
      barEl.style.width = Math.max(0, Math.min(100, pct)) + '%';

      adhEl.textContent = habit
        ? 'Adherence forecast: Improved odds — a previous personal history of successful exercise is the strongest predictor of continued exercise. Reinforce at each visit and consider mobile health / wearables.'
        : 'Adherence forecast: High drop-off risk — in knee OA trials, 1/3 to >1/2 stopped by 6 months and <50% continued at 1 year. Reinforce each visit, address barriers, set routine times, and consider wearables.';

      const rows = [
        ['Activity & Unloading', plan.load],
        ['Bracing / Splinting', (slip || (activeJoint === 'pf' && skin)) ? plan.deviceSlip : plan.device],
        ['Exercise Prescription', plan.exercise]
      ];
      if (ref) {
        rows.push([
          'Refractory Pain Adjuncts',
          'For knee OA, acupuncture gives modest pain relief vs placebo needles (high placebo effect likely). For refractory OA joint pain, radiofrequency ablation of innervating nerves provides prolonged relief, though long-term safety is unknown.'
        ]);
      }

      detailsEl.innerHTML = rows
        .map(([k, v]) => '<div><strong>' + Site.esc(k) + '</strong><span>' + Site.esc(v) + '</span></div>')
        .join('');

      svgEl.setAttribute('aria-label', plan.title + ' schematic');
      svgEl.innerHTML = plan.svg();
    }

    jointBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeJoint = btn.dataset.joint || 'varus';
        render();
      });
    });
    [slipEl, skinEl, habitEl, refEl].forEach((el) => {
      if (el) el.addEventListener('change', render);
    });
    render();
  })();

  /* =====================================================================
     Slide Lab 2: OA Pharmacotherapy Safety & Route Decision Lab
     Mount: #w-nsaid-selector
     ===================================================================== */
  (function initNsaidSelector() {
    const root = document.querySelector('#w-nsaid-selector');
    if (!root) return;

    const scBtns = Array.from(root.querySelectorAll('[data-sc]'));
    const age60 = root.querySelector('#rx-age60');
    const gi = root.querySelector('#rx-gi');
    const steroid = root.querySelector('#rx-steroid');
    const asa = root.querySelector('#rx-asa');
    const cv = root.querySelector('#rx-cv');
    const ckd = root.querySelector('#rx-ckd');
    const obese = root.querySelector('#rx-obese');
    const titleEl = root.querySelector('#rx-title');
    const doseEl = root.querySelector('#rx-dose');
    const summaryEl = root.querySelector('#rx-summary');
    const flagsEl = root.querySelector('#rx-flags');
    if (!titleEl || !doseEl || !summaryEl || !flagsEl) return;

    let scenario = 'mild-sup';

    function render() {
      scBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.sc === scenario));
      });

      const isAge60 = !!(age60 && age60.checked);
      const isGi = !!(gi && gi.checked);
      const isSteroid = !!(steroid && steroid.checked);
      const isAsa = !!(asa && asa.checked);
      const isCv = !!(cv && cv.checked);
      const isCkd = !!(ckd && ckd.checked);
      const isObese = !!(obese && obese.checked);
      const giHigh = isAge60 || isGi || isSteroid;

      let title = '';
      let dose = '';
      let summary = '';
      const flags = [];

      if (scenario === 'mild-sup') {
        title = 'Topical NSAID First-Line';
        dose = 'Diclofenac Na 1% gel · max 4 g qid (or Capsaicin 0.025–0.075% cream tid/qid)';
        summary = 'Mild superficial joint OA (hands/knees): start topical or intermittent as-needed dosing because side effects are less frequent. Plasma levels are an order of magnitude lower than oral dosing; local skin irritation is common (capsaicin can irritate mucous membranes).';
        if (isCkd) {
          flags.push(['bad', 'Renal Rule (CKD Stage 3–5)', 'Oral NSAIDs should NOT be used in stage 3, 4, or 5 renal disease. Topical agents have far lower systemic exposure; acetaminophen (up to 2 g/d, limited efficacy) or physical modalities remain key alternatives.']);
        }
      } else if (scenario === 'mod-sup') {
        if (isCkd) {
          title = 'Oral NSAIDs Should Not Be Used';
          dose = 'Trial topical diclofenac Na 1% gel (4 g qid), IA glucocorticoid flare rescue, or duloxetine';
          summary = 'Oral NSAIDs should NOT be used in stage 3, 4, or 5 renal disease. Because hands and knees are superficial joints, topical NSAIDs still penetrate synovium and cartilage with far lower plasma exposure.';
        } else if (isCv && giHigh) {
          title = 'Low-Dose Celecoxib or Naproxen + PPI';
          dose = 'Celecoxib 100–200 mg qd  OR  Naproxen 375–500 mg bid (+ PPI)';
          summary = 'Moderate–severe superficial OA with dual GI and CV risk: naproxen is CV-safe but GI-toxic (requires gastroprotection); low-dose celecoxib (≤200 mg/d) is safer to the stomach and not linked to elevated CV risk. Avoid diclofenac.';
        } else if (isCv) {
          title = 'Naproxen (CV-Safe) or Low-Dose Celecoxib';
          dose = 'Naproxen 375–500 mg bid  OR  Celecoxib 100–200 mg qd';
          summary = 'Avoid conventional NSAIDs like diclofenac (↑ CV events) and high-dose COX-2 regimens. Naproxen is CV-safe (monitor GI risk); celecoxib ≤200 mg/d is not associated with elevated CV risk.';
        } else if (giHigh) {
          title = 'Oral NSAID + Gastroprotection (or Celecoxib)';
          dose = 'Celecoxib 100–200 mg qd · Naproxen 375–500 mg bid · Ibuprofen 600–800 mg qid/tid · Salsalate 1500 mg bid (+ PPI)';
          summary = 'High GI risk requires gastroprotection (PPI preferred over misoprostol). Certain oral agents including celecoxib and nabumetone are safer to the stomach than others. Take with food; start intermittent as-needed before daily dosing.';
        } else {
          title = 'Oral NSAID (Anti-Inflammatory Dose)';
          dose = 'Naproxen 375–500 mg bid · Ibuprofen 600–800 mg qid/tid · Salsalate 1500 mg bid · Celecoxib 100–200 mg qd';
          summary = 'Oral NSAIDs give ~30% greater pain improvement than high-dose acetaminophen, though response varies widely across individuals. Take with food; start intermittent as-needed before daily dosing.';
        }
      } else if (scenario === 'hip') {
        if (isCkd) {
          title = 'Avoid Oral AND Ineffective Topical NSAIDs';
          dose = 'Physical unloading (contralateral cane, weight loss) · Acetaminophen up to 2 g/d · IA steroid flare · Duloxetine';
          summary = 'Two constraints collide: topical NSAIDs do NOT penetrate deep hip joints (superficial knees/hands only), and oral NSAIDs must NOT be used in stage 3, 4, or 5 renal disease.';
        } else {
          title = isCv ? 'Oral Naproxen / Low-Dose Celecoxib (Not Topical)' : 'Oral NSAID Preferred Over Topical';
          dose = isCv ? 'Naproxen 375–500 mg bid (+ PPI if GI risk) OR Celecoxib 100–200 mg qd' : 'Naproxen 375–500 mg bid · Ibuprofen 600–800 mg qid/tid · Celecoxib 100–200 mg qd';
          summary = 'Topical NSAIDs reach synovium and cartilage in superficial joints (knees, hands) but NOT hips. Combine systemic therapy cautiously with contralateral cane unloading and weight loss.';
        }
      } else if (scenario === 'flare') {
        title = 'Intraarticular Glucocorticoid Injection';
        dose = 'Various steroid preparations · relief up to 3 months (variable response)';
        summary = 'Effective for acute synovitis flares—synovitis abatement correlates with knee pain reduction. Repeated injections may cause minor cartilage loss without appearing to raise progression, pain, limitations, or surgery risk.';
        flags.push(['neutral', 'Hyaluronans, PRP & Stem Cells', 'Hyaluronic acid (3–5 weekly injections) shows little efficacy vs placebo in most evidence. Stem cell therapy and PRP lack rigorous studies and standardized composition.']);
      } else {
        title = 'Duloxetine (Avoid Chronic Opioids)';
        dose = 'Duloxetine (FDA approved for OA) · avoid long-term opioids';
        summary = 'If NSAIDs fail—especially when knee pain is part of widespread pain—duloxetine is an FDA-approved option' + (isCkd ? ' and avoids oral NSAID renal risk.' : '.') + ' Opioids are less efficacious than oral NSAIDs, lack long-term benefit, and carry addiction risk.';
      }

      if (isCkd && scenario !== 'mild-sup') {
        flags.unshift(['bad', 'Renal Contraindication (Stage 3–5 CKD)', 'Oral NSAIDs inhibit prostaglandin-mediated afferent glomerular blood flow, causing edema, reversible renal insufficiency, and modest BP rise. Do NOT use oral NSAIDs in stage 3, 4, or 5 renal disease.']);
      }
      if (giHigh && scenario !== 'flare' && scenario !== 'widespread') {
        const reasons = [isAge60 ? 'age ≥60 y' : '', isGi ? 'prior GI event' : '', isSteroid ? 'concurrent glucocorticoids' : ''].filter(Boolean).join(', ');
        flags.push(['warn', 'GI Prophylaxis Required (' + reasons + ')', 'Add a proton pump inhibitor or misoprostol (Table 383-1 footnote). PPIs are preferred because misoprostol causes high rates of diarrhea and cramping. Major GI ulcers/bleeds can occur without warning symptoms.']);
      }
      if (isAsa && scenario !== 'flare' && scenario !== 'widespread') {
        flags.push(['warn', 'Aspirin (Acetylsalicylic Acid) Interaction', 'Taking NSAIDs with aspirin increases GI side effects/bleeding. Remind the patient to take low-dose aspirin and ibuprofen or naproxen at DIFFERENT times during the day to avoid a drug interaction.']);
      }
      if (isCv && scenario !== 'flare' && scenario !== 'widespread') {
        flags.push(['warn', 'Cardiovascular Risk Guardrail', 'Diclofenac increases CV events and is poor for long-term use in older/high-risk patients. AHA identifies COX-2 inhibitors as high risk, though low-dose celecoxib (≤200 mg/d) is not linked to elevated risk. Naproxen is CV-safe but GI-toxic.']);
      }
      if (isObese) {
        flags.push(['info', 'Obesity Adjunct (Weight Loss)', 'Each pound lost multiplies unloading across knees and hips. Bariatric surgery and GLP1R agonists (reduced knee pain in a large RCT) often relieve pain and may slow structural progression.']);
      }
      if (scenario === 'mild-sup' && !isCkd) {
        flags.push(['good', 'Acetaminophen Option', 'Effect size is small and not clinically meaningful overall (Table 383-1: max up to 2 g/d), but it controls symptoms in a minority of patients and avoids NSAID toxicity.']);
      }
      flags.push(['neutral', 'Contextual Effect & Nutraceuticals', 'Placebo/contextual effects explain 50% or more of OA treatment response (stronger with injections than pills). Guidelines recommend AGAINST glucosamine and chondroitin; curcumin may alleviate pain.']);

      titleEl.textContent = title;
      doseEl.textContent = dose;
      summaryEl.textContent = summary;
      flagsEl.innerHTML = flags
        .map(([cls, heading, body]) => '<div class="rx-flag ' + cls + '"><strong>' + Site.esc(heading) + '</strong><span>' + Site.esc(body) + '</span></div>')
        .join('');
    }

    scBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        scenario = btn.dataset.sc || 'mild-sup';
        render();
      });
    });
    [age60, gi, steroid, asa, cv, ckd, obese].forEach((el) => {
      if (el) el.addEventListener('change', render);
    });
    render();
  })();

  /* =====================================================================
     Slide Lab 3: Surgical & Procedural Decision Triage (4 Cases)
     Mount: #w-surgery-triage
     ===================================================================== */
  (function initSurgeryTriage() {
    const root = document.querySelector('#w-surgery-triage');
    if (!root) return;

    const bar = root.querySelector('.case-bar');
    const stemEl = root.querySelector('#st-stem');
    const optsEl = root.querySelector('#st-opts');
    const fbEl = root.querySelector('#st-feedback');
    const progEl = root.querySelector('#st-progress');
    const scoreEl = root.querySelector('#st-score');
    if (!bar || !stemEl || !optsEl || !fbEl || !progEl || !scoreEl) return;

    const CASES = [
      {
        label: 'Case 1 · Meniscal Tear',
        stem: 'A 61-year-old man with knee OA has MRI showing a medial meniscal tear and complains of intermittent catching. He asks for arthroscopic meniscectomy and joint lavage.',
        options: [
          'Recommend arthroscopic debridement and lavage to slow progression',
          'Proceed with arthroscopic meniscectomy specifically to cure catching and locking',
          'Counsel against arthroscopy and optimize nonoperative physical + pharmacologic care',
          'Refer immediately for chondrocyte transplantation'
        ],
        correct: 2,
        explain: 'Randomized trials show arthroscopic debridement and lavage are no greater than sham surgery for pain or disability. Moreover, arthroscopic meniscectomies in knee OA do not relieve pain/function long-term, nor do they reduce catching or locking symptoms.'
      },
      {
        label: 'Case 2 · Isolated Medial OA',
        stem: 'A 54-year-old active patient has painful knee OA strictly isolated to the medial compartment, with a preserved lateral compartment and varus alignment, unresponsive to conservative care.',
        options: [
          'Perform arthroscopic lavage before considering osteotomy',
          'Evaluate for high tibial osteotomy or unicompartmental replacement with realignment',
          'Treat exclusively with glucosamine and chondroitin for 2 years',
          'Defer all surgical options until all three compartments collapse'
        ],
        correct: 1,
        explain: 'For knee OA isolated to the medial compartment, realignment operations—either high tibial osteotomy (breaking the tibia just below the tibial plateau to load the lateral, nondiseased compartment) or unicompartmental replacement with realignment—can deliver years of pain relief before total knee replacement is needed.'
      },
      {
        label: 'Case 3 · Arthroplasty Timing',
        stem: 'A 70-year-old patient with severe hip OA has failed physical and medical therapy with poor quality of life. She asks whether to wait until she loses nearly all walking ability—and asks how hip compares with knee replacement outcomes.',
        options: [
          'Refer before severe weakness limits recovery; almost all hip replacements eliminate pain (vs ~80% knee), ~1%/yr failure',
          'Wait until severe muscle weakness develops so the hip prosthesis outlasts normal mobility by decades',
          'Counsel that knee and hip replacements both eliminate pain in 100% of patients regardless of timing',
          'Explain obesity lowers loosening and infection risk, especially at smaller centers below 25 cases yearly'
        ],
        correct: 0,
        explain: 'Timing is critical: waiting for years until substantial functional decline and muscle weakness develop can prevent postoperative recovery to levels achieved by earlier operation. Pain elimination occurs in almost all hip replacements vs ~80% of knee replacements; failure (loosening/infection) is ~1%/year (higher in obesity), and success is higher at centers doing ≥25 operations yearly.'
      },
      {
        label: 'Case 4 · Cartilage & Biologics',
        stem: 'A 63-year-old woman with malaligned knee OA brings clinic brochures for chondrocyte transplantation, abrasion arthroplasty (chondroplasty), and unstandardized PRP injections to “regrow hyaline cartilage.”',
        options: [
          'Recommend chondrocyte transplantation as proven disease-modifying therapy for malaligned knee OA',
          'Confirm abrasion arthroplasty reliably regenerates normal hyaline cartilage in established disease',
          'Endorse PRP as strictly standardized in composition across randomized OA trials',
          'Explain none are proven here; abrasion forms fibrocartilage and biologics lack standardization'
        ],
        correct: 3,
        explain: 'Chondrocyte transplantation is not efficacious in OA (joint mechanics remain uncorrected); abrasion arthroplasty (chondroplasty) is not well studied and forms fibrocartilage rather than hyaline cartilage; both are more likely helpful only early before malalignment develops. PRP and stem cells lack rigorous trials and standardized composition.'
      }
    ];

    let idx = 0;
    const answers = new Array(CASES.length).fill(null);

    function drawBar() {
      bar.innerHTML = '';
      CASES.forEach((c, i) => {
        const done = answers[i] !== null;
        const right = done && answers[i] === c.correct;
        const tag = done ? (right ? ' ✓' : ' ×') : '';
        const b = Site.h('button', {
          type: 'button',
          class: 'w-chip',
          'aria-pressed': String(i === idx),
          onclick: () => { idx = i; draw(); }
        }, c.label + tag);
        bar.appendChild(b);
      });
    }

    function draw() {
      drawBar();
      const c = CASES[idx];
      const chosen = answers[idx];
      stemEl.innerHTML = '<small>' + Site.esc(c.label) + '</small>' + Site.esc(c.stem);
      optsEl.innerHTML = '';

      c.options.forEach((opt, i) => {
        const classes = [];
        if (chosen === i) classes.push(i === c.correct ? 'is-right' : 'is-wrong');
        const b = Site.h('button', {
          type: 'button',
          class: classes.join(' '),
          'aria-pressed': String(chosen === i),
          onclick: () => {
            answers[idx] = i;
            draw();
          }
        }, String.fromCharCode(65 + i) + '. ' + opt);
        optsEl.appendChild(b);
      });

      if (chosen === null) {
        fbEl.hidden = true;
        fbEl.className = 'w-feedback';
        fbEl.textContent = '';
      } else {
        const ok = chosen === c.correct;
        fbEl.hidden = false;
        fbEl.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fbEl.innerHTML = '<strong>' + (ok ? 'Best decision: ' : 'Not optimal — review rationale: ') + '</strong>' + Site.esc(c.explain);
      }

      const answeredCount = answers.filter((x) => x !== null).length;
      const rightCount = answers.filter((x, i) => x === CASES[i].correct).length;
      progEl.textContent = 'Case ' + (idx + 1) + ' of ' + CASES.length;
      scoreEl.textContent = 'Score: ' + rightCount + ' / ' + answeredCount;
    }

    draw();
  })();
});
