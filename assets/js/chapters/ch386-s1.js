/* Interactive Slide Labs for Ch 386 · Section 1
   Arthritis Associated with Systemic Disease, and Other Arthritides */

Site.ready(() => {
  'use strict';

  const setPressed = (group, activeBtn) => {
    group.querySelectorAll('button').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn === activeBtn ? 'true' : 'false');
    });
  };

  /* ------------------------------------------------------------------
     Widget 1: Hand & Joint OA Pattern Comparator
     (Acromegaly vs. Hemochromatosis vs. Primary OA)
  ------------------------------------------------------------------ */
  const initHandOA = () => {
    const body = document.querySelector('#w-hand-oa-distinguisher .w-body');
    if (!body) return;

    const data = {
      hemochromatosis: {
        title: 'Hemochromatosis Arthropathy',
        badge: 'Screen: Iron/TIBC & Ferritin',
        jointSpace: 'Narrowed with subchondral sclerosis, cysts, and juxtaarticular bone proliferation.',
        signature: '2nd & 3rd MCP dominance; hooklike MCP osteophytes (≤20%); general sparing of 1st CMC.',
        extra: 'CPPD deposition in ~50%; noninflammatory fluid; high transferrin saturation most sensitive early.',
        tx: 'Phlebotomy often has little effect on established arthritis; acetaminophen/NSAIDs, high-dose NSAID or short glucocorticoids for CPPD flares; colchicine may have efficacy in treating and limiting flares.',
        hot: ['mcp2', 'mcp3'],
        mild: ['pip', 'dip'],
        highlightNote: 'Solid fill: classic early/prominent target (2nd–3rd MCP). Dashed: typically not striking.',
        labelIds: { mcp2: '2nd MCP ★', mcp3: '3rd MCP ★', cmc1: '1st CMC', wrist: 'Wrist', pip: 'PIP/DIP', tufts: 'Tufts' }
      },
      acromegaly: {
        title: 'Acromegalic Arthropathy',
        badge: 'Pituitary GH / IGF-I Excess',
        jointSpace: 'Initially WIDENED (cartilage hypertrophy), later narrows as fissures & OA develop.',
        signature: 'Prominent wrist involvement (unusual in primary OA) plus thickened “spadelike” distal tufts.',
        extra: 'Knees, shoulders, hips, fingers; spine normal/widened disks mimicking DISH; CTS ~50%; heel pad & Raynaud’s ~1/3 each; CPPD may occur.',
        tx: 'Joint pains may persist after treatment of acromegaly. CK and EMG remain normal despite proximal muscle weakness.',
        hot: ['wrist', 'tufts'],
        mild: ['mcp2', 'mcp3', 'pip', 'dip'],
        highlightNote: 'Solid fill: distinguishing features (wrist OA + spadelike distal tufts).',
        labelIds: { mcp2: '2nd MCP', mcp3: '3rd MCP', cmc1: '1st CMC', wrist: 'Wrist ★', pip: 'PIP/DIP', tufts: 'Tufts ★' }
      },
      primary: {
        title: 'Routine Primary Osteoarthritis',
        badge: 'Reference Comparison',
        jointSpace: 'Progressive narrowing without prior GH-driven widening phase.',
        signature: 'PIP, DIP, and 1st CMC (proximal thumb) joints drive radiographic changes and disability.',
        extra: '2nd–3rd MCP and wrist are NOT predominantly involved; hooklike MCP osteophytes can still occur occasionally.',
        tx: 'Distinguished from hemochromatosis by older typical hand-pain onset and prominent 1st CMC involvement.',
        hot: ['cmc1', 'pip', 'dip'],
        mild: [],
        highlightNote: 'Solid fill: classic primary OA targets (PIP, DIP, and 1st CMC).',
        labelIds: { mcp2: '2nd MCP', mcp3: '3rd MCP', cmc1: '1st CMC ★', wrist: 'Wrist', pip: 'PIP/DIP ★', tufts: 'Tufts' }
      }
    };

    body.innerHTML = `
      <div class="w-choices" role="group" aria-label="Select arthropathy pattern">
        <button type="button" data-oa="hemochromatosis" aria-pressed="true">Hemochromatosis</button>
        <button type="button" data-oa="acromegaly" aria-pressed="false">Acromegaly</button>
        <button type="button" data-oa="primary" aria-pressed="false">Primary OA</button>
      </div>
      <div class="w-grid" style="margin-top:12px;">
        <div>
          <svg class="w-svg" viewBox="0 0 320 265" role="img" aria-label="Schematic dorsal hand showing wrist, first carpometacarpal joint, second and third metacarpophalangeal joints, proximal and distal interphalangeal joints, and distal phalangeal tufts">
            <!-- Palm & Wrist outline -->
            <rect x="108" y="202" width="84" height="36" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>
            <path d="M98 124 L196 124 L204 200 L102 200 Z" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
            <!-- Thumb -->
            <line x1="100" y1="184" x2="62" y2="146" stroke="var(--line-strong)" stroke-width="14" stroke-linecap="round"/>
            <line x1="62" y1="146" x2="46" y2="112" stroke="var(--line-strong)" stroke-width="12" stroke-linecap="round"/>
            <!-- Fingers 2-5 -->
            <line x1="118" y1="124" x2="112" y2="42" stroke="var(--line-strong)" stroke-width="13" stroke-linecap="round"/>
            <line x1="146" y1="124" x2="146" y2="28" stroke="var(--line-strong)" stroke-width="13" stroke-linecap="round"/>
            <line x1="173" y1="124" x2="177" y2="40" stroke="var(--line-strong)" stroke-width="12" stroke-linecap="round"/>
            <line x1="196" y1="126" x2="206" y2="68" stroke="var(--line-strong)" stroke-width="11" stroke-linecap="round"/>
            <!-- Joint zones -->
            <circle data-zone="wrist" cx="150" cy="218" r="14" stroke="var(--line-strong)" stroke-width="2" fill="var(--surface)"/>
            <circle data-zone="cmc1" cx="98" cy="184" r="11" stroke="var(--line-strong)" stroke-width="2" fill="var(--surface)"/>
            <circle data-zone="mcp2" cx="118" cy="126" r="10" stroke="var(--line-strong)" stroke-width="2" fill="var(--surface)"/>
            <circle data-zone="mcp3" cx="146" cy="124" r="10" stroke="var(--line-strong)" stroke-width="2" fill="var(--surface)"/>
            <circle data-zone="pip" cx="115" cy="84" r="7" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <circle data-zone="pip" cx="146" cy="78" r="7" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <circle data-zone="pip" cx="175" cy="84" r="7" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <circle data-zone="dip" cx="113" cy="58" r="6" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <circle data-zone="dip" cx="146" cy="48" r="6" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <circle data-zone="dip" cx="176" cy="58" r="6" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <ellipse data-zone="tufts" cx="112" cy="36" rx="7" ry="6" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <ellipse data-zone="tufts" cx="146" cy="23" rx="7" ry="6" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <ellipse data-zone="tufts" cx="177" cy="35" rx="7" ry="6" stroke="var(--line-strong)" stroke-width="1.8" fill="var(--surface)"/>
            <!-- Labels (non-overlapping right/left callouts) -->
            <text id="oa-lab-tufts" x="218" y="34" font-size="11" font-weight="600" fill="var(--ink)">Tufts</text>
            <text id="oa-lab-pip" x="218" y="68" font-size="11" font-weight="600" fill="var(--ink)">PIP / DIP</text>
            <text id="oa-lab-mcp3" x="218" y="128" font-size="11" font-weight="600" fill="var(--ink)">3rd MCP</text>
            <text id="oa-lab-mcp2" x="8" y="94" font-size="11" font-weight="600" fill="var(--ink)">2nd MCP</text>
            <text id="oa-lab-cmc1" x="6" y="196" font-size="11" font-weight="600" fill="var(--ink)">1st CMC</text>
            <text id="oa-lab-wrist" x="202" y="222" font-size="11" font-weight="600" fill="var(--ink)">Wrist</text>
            <line x1="184" y1="32" x2="214" y2="32" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="183" y1="68" x2="214" y2="66" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="156" y1="124" x2="214" y2="124" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="74" y1="92" x2="109" y2="121" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2,2"/>
            <line x1="68" y1="191" x2="87" y2="187" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2,2"/>
          </svg>
          <p class="w-note" id="oa-map-note"></p>
        </div>
        <div class="w-out" aria-live="polite">
          <div class="w-big" id="oa-title"></div>
          <p class="w-note" id="oa-badge" style="font-family:var(--font-mono);text-transform:uppercase;letter-spacing:.04em;color:var(--accent);margin-bottom:8px;"></p>
          <ul style="margin:0;padding-left:18px;font-size:.94rem;line-height:1.45;">
            <li><strong>Joint space:</strong> <span id="oa-space"></span></li>
            <li><strong>Signature pattern:</strong> <span id="oa-sig"></span></li>
            <li><strong>Clues &amp; associations:</strong> <span id="oa-extra"></span></li>
            <li><strong>Clinical takeaway:</strong> <span id="oa-tx"></span></li>
          </ul>
        </div>
      </div>
    `;

    const group = body.querySelector('.w-choices');
    const render = (key) => {
      const d = data[key];
      if (!d) return;
      body.querySelectorAll('[data-zone]').forEach((el) => {
        const z = el.getAttribute('data-zone');
        if (d.hot.includes(z)) {
          el.setAttribute('fill', 'var(--accent)');
          el.setAttribute('stroke', 'var(--accent)');
          el.setAttribute('stroke-dasharray', 'none');
        } else if (d.mild.includes(z)) {
          el.setAttribute('fill', 'var(--accent-soft)');
          el.setAttribute('stroke', 'var(--accent)');
          el.setAttribute('stroke-dasharray', '3,2');
        } else {
          el.setAttribute('fill', 'var(--surface)');
          el.setAttribute('stroke', 'var(--line-strong)');
          el.setAttribute('stroke-dasharray', 'none');
        }
      });
      Object.entries(d.labelIds).forEach(([id, txt]) => {
        const t = body.querySelector('#oa-lab-' + id);
        if (t) {
          t.textContent = txt;
          t.setAttribute('fill', d.hot.includes(id) ? 'var(--accent)' : 'var(--ink-soft)');
        }
      });
      body.querySelector('#oa-map-note').textContent = d.highlightNote;
      body.querySelector('#oa-title').textContent = d.title;
      body.querySelector('#oa-badge').textContent = d.badge;
      body.querySelector('#oa-space').textContent = d.jointSpace;
      body.querySelector('#oa-sig').textContent = d.signature;
      body.querySelector('#oa-extra').textContent = d.extra;
      body.querySelector('#oa-tx').textContent = d.tx;
    };

    group.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-oa]');
      if (!btn) return;
      setPressed(group, btn);
      render(btn.getAttribute('data-oa'));
    });
    render('hemochromatosis');
  };

  /* ------------------------------------------------------------------
     Widget 2: Acute Hemophilic Bleeding & Fever Decision Lab
  ------------------------------------------------------------------ */
  const initHemophiliaTriage = () => {
    const body = document.querySelector('#w-hemophilia-triage .w-body');
    if (!body) return;

    const cases = [
      {
        label: 'Case 1 · Fever + Knee',
        stem: 'A 19-year-old man with severe hemophilia A has a warm, tensely swollen knee and a temperature of 38.8°C (101.8°F). What is the safest immediate sequence?',
        options: [
          {
            id: 'a',
            text: 'Aspirate the knee immediately without waiting for clotting factor, then treat with a nonselective NSAID.',
            ok: false,
            msg: 'Unsafe. Clotting factor deficiency must be corrected before arthrocentesis to minimize traumatic bleeding. Nonselective NSAIDs also diminish platelet function and should be avoided if possible.'
          },
          {
            id: 'b',
            text: 'Assume low-grade fever from hemarthrosis alone; observe for 2 weeks.',
            ok: false,
            msg: 'Missed emergency. Although low-grade fever can accompany hemarthrosis, a temperature >38.3°C (101°F) raises concern for septic arthritis, which mimics acute hemarthrosis on exam.'
          },
          {
            id: 'c',
            text: 'Infuse factor VIII first, aspirate and culture the joint immediately, and start empiric broad-spectrum antibiotics covering Staphylococcus.',
            ok: true,
            msg: 'Correct. Correct factor deficiency prior to arthrocentesis, culture the fluid, and initiate empiric broad-spectrum antibiotics including Staphylococcus coverage until cultures return.'
          }
        ]
      },
      {
        label: 'Case 2 · Flexed Hip',
        stem: 'A patient with hemophilia B holds his right hip in flexion due to pain, with anterior thigh sensory loss. Passive hip rotation is preserved. What is happening, and how should you act?',
        options: [
          {
            id: 'a',
            text: 'Acute hip hemarthrosis; splint in flexion and arrange arthroscopic synovectomy.',
            ok: false,
            msg: 'Wrong site and splinting. Preserved hip rotation distinguishes iliopsoas bleeding from intraarticular hip hemarthrosis or synovitis. Joints with bleeding are splinted in gentle forced extension, not flexion.'
          },
          {
            id: 'b',
            text: 'Iliopsoas muscle hemorrhage compressing the femoral nerve; infuse factor IX immediately.',
            ok: true,
            msg: 'Correct. Iliopsoas bleeding causes painful hip flexion contracture with preserved rotation, and expansion can cause femoral neuropathy. Immediate factor IX infusion initiates treatment.'
          },
          {
            id: 'c',
            text: 'Intramuscular cyst requiring urgent needle aspiration to relieve femoral nerve pressure.',
            ok: false,
            msg: 'Contraindicated. Needle aspiration of a hemophilic muscle cyst is relatively contraindicated because it can induce further bleeding (drainage is reserved for secondary infection after factor repletion).'
          }
        ]
      },
      {
        label: 'Case 3 · Inhibitors',
        stem: 'A patient with hemophilia A who has developed factor VIII inhibitors presents with acute elbow bleeding and severe pain. Which regimen is appropriate?',
        options: [
          {
            id: 'a',
            text: 'Recombinant activated factor VII (or activated prothrombin complex concentrate) plus gentle extension splinting and analgesia avoiding nonselective NSAIDs.',
            ok: true,
            msg: 'Correct. Patients with factor inhibitors are at elevated risk for joint damage and may benefit from recombinant activated factor VII or activated prothrombin complex concentrate. Avoid nonselective NSAIDs; weigh CV/renal/GI risks if using a selective COX-2 inhibitor.'
          },
          {
            id: 'b',
            text: 'High-dose nonselective NSAIDs alone until bleeding resorbs over 1–2 weeks.',
            ok: false,
            msg: 'Incorrect. Nonselective NSAIDs impair platelet function and should be avoided if possible, and untreated joint hemorrhage needs immediate hemostatic therapy to prevent deforming arthropathy.'
          },
          {
            id: 'c',
            text: 'Immediate open surgical synovectomy before any hemostatic agent.',
            ok: false,
            msg: 'Dangerous. Hypertrophied synovium is highly vascular and prone to bleeding; synovectomy is reserved for chronic recurrent hemarthrosis with aggressive bleeding prophylaxis.'
          }
        ]
      }
    ];

    let activeIdx = 0;
    const render = () => {
      const c = cases[activeIdx];
      body.innerHTML = `
        <div class="w-choices" role="group" aria-label="Select hemophilia scenario">
          ${cases.map((cs, i) => `<button type="button" data-case="${i}" aria-pressed="${i === activeIdx ? 'true' : 'false'}">${Site.esc(cs.label)}</button>`).join('')}
        </div>
        <p style="margin:12px 0 10px;"><strong>Scenario:</strong> ${Site.esc(c.stem)}</p>
        <div class="w-choices" role="group" aria-label="Choose management action" style="flex-direction:column;align-items:stretch;">
          ${c.options.map((o) => `<button type="button" data-opt="${o.id}" aria-pressed="false" style="text-align:left;justify-content:flex-start;"><strong>${o.id.toUpperCase()}.</strong>&nbsp;${Site.esc(o.text)}</button>`).join('')}
        </div>
        <div class="w-feedback" id="ht-fb" hidden aria-live="polite" style="margin-top:10px;"></div>
      `;
      const tabGrp = body.querySelectorAll('.w-choices')[0];
      const optGrp = body.querySelectorAll('.w-choices')[1];
      const fb = body.querySelector('#ht-fb');

      tabGrp.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-case]');
        if (!b) return;
        activeIdx = Math.max(0, Math.min(cases.length - 1, Number(b.getAttribute('data-case')) || 0));
        render();
      });

      optGrp.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-opt]');
        if (!b) return;
        setPressed(optGrp, b);
        const picked = c.options.find((x) => x.id === b.getAttribute('data-opt'));
        if (!picked) return;
        fb.hidden = false;
        fb.className = 'w-feedback ' + (picked.ok ? 'ok' : 'no');
        fb.textContent = picked.msg;
      });
    };

    render();
  };

  /* ------------------------------------------------------------------
     Widget 3: Sickle Cell & Thalassemia Musculoskeletal Sorter
  ------------------------------------------------------------------ */
  const initHemoDiff = () => {
    const body = document.querySelector('#w-hemoglobinopathy-diff .w-body');
    if (!body) return;

    const cats = [
      { id: 'dactylitis', label: 'Sickle cell dactylitis' },
      { id: 'om', label: 'Osteomyelitis' },
      { id: 'septic', label: 'Septic arthritis' },
      { id: 'synovial', label: 'Synovial infarction' },
      { id: 'avn', label: 'Avascular necrosis' },
      { id: 'thal', label: 'β-Thalassemia arthropathy' }
    ];

    const items = [
      {
        clue: 'Child aged 2 years with diffuse warm, tender hands and feet lasting 2 weeks; periosteal elevation on radiographs resolves in months with no residual damage.',
        ans: 'dactylitis',
        why: 'Sickle cell dactylitis (hand-foot syndrome) occurs under age 5 from marrow and cortical infarction leading to periostitis and soft-tissue swelling; rarely seen after age 5.'
      },
      {
        clue: 'Long tubular bone pain with cortical disruption on X-ray; blood or bone culture grows Salmonella species in a patient with splenic dysfunction.',
        ans: 'om',
        why: 'Osteomyelitis in sickle cell disease commonly affects long tubular bones and is particularly associated with Salmonella; initially shows periosteal elevation, then cortical disruption.'
      },
      {
        clue: 'Multiple acutely infected joints caused by Staphylococcus aureus or Streptococcus from bacteremia or contiguous bone infection.',
        ans: 'septic',
        why: 'Septic arthritis in sickle cell disease is more commonly caused by S. aureus and Streptococcus than by Salmonella (which causes osteomyelitis more frequently).'
      },
      {
        clue: 'Warm knee effusion during crisis with high synovial fluid neutrophils, negative Gram stain/cultures, no crystals, and decreased adjacent marrow uptake on scintigraphy.',
        ans: 'synovial',
        why: 'Acute synovial infarction can cause a sterile joint effusion with a high neutrophil count, mimicking septic arthritis or gout.'
      },
      {
        clue: 'Chronic groin pain in a young adult (~5% of sickle cell patients); early disease best detected by MRI rather than plain X-ray before head collapse.',
        ans: 'avn',
        why: 'AVN of the femoral head occurs in ~5% of sickle cell patients; MRI is far more sensitive than radiography for early detection.'
      },
      {
        clue: '24-year-old with β-thalassemia major and dull weight-bearing bilateral ankle ache; radiographs show osteopenia, widened medullary spaces, thin cortices, and preserved joint space.',
        ans: 'thal',
        why: '~50% of β-thalassemia patients in one study developed symmetric ankle arthropathy in the 2nd–3rd decade secondary to marrow expansion, with noninflammatory fluid and preserved joint space.'
      }
    ];

    let idx = 0;
    let score = 0;
    const answered = new Array(items.length).fill(false);

    const render = () => {
      const it = items[idx];
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <span class="w-note" style="font-family:var(--font-mono);">CASE ${idx + 1} / ${items.length}</span>
          <span class="w-note" style="font-family:var(--font-mono);">CORRECT: ${score} / ${answered.filter(Boolean).length}</span>
        </div>
        <div class="w-out" style="margin-bottom:10px;">
          <p style="margin:0;">${Site.esc(it.clue)}</p>
        </div>
        <div class="w-choices" role="group" aria-label="Classify hemoglobinopathy complication">
          ${cats.map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="false">${Site.esc(c.label)}</button>`).join('')}
        </div>
        <div class="w-feedback" id="hd-fb" hidden aria-live="polite" style="margin-top:10px;"></div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <button type="button" class="btn" id="hd-prev"${idx === 0 ? ' disabled' : ''}>Previous</button>
          <button type="button" class="btn primary" id="hd-next"${idx === items.length - 1 ? ' disabled' : ''}>Next case</button>
        </div>
      `;

      const grp = body.querySelector('.w-choices');
      const fb = body.querySelector('#hd-fb');

      grp.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-cat]');
        if (!b) return;
        setPressed(grp, b);
        const pick = b.getAttribute('data-cat');
        const ok = pick === it.ans;
        if (!answered[idx]) {
          answered[idx] = true;
          if (ok) score += 1;
        }
        const label = (cats.find((c) => c.id === it.ans) || {}).label || '';
        fb.hidden = false;
        fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fb.textContent = (ok ? 'Correct — ' : 'Not quite (best match: ' + label + '). ') + it.why;
        const stat = body.querySelectorAll('.w-note')[1];
        if (stat) stat.textContent = `CORRECT: ${score} / ${answered.filter(Boolean).length}`;
      });

      const prevBtn = body.querySelector('#hd-prev');
      const nextBtn = body.querySelector('#hd-next');
      if (prevBtn) prevBtn.addEventListener('click', () => { idx = Math.max(0, idx - 1); render(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { idx = Math.min(items.length - 1, idx + 1); render(); });
    };

    render();
  };

  /* ------------------------------------------------------------------
     Widget 4: Charcot vs. Osteomyelitis Diagnostic Lab
  ------------------------------------------------------------------ */
  const initCharcotLab = () => {
    const body = document.querySelector('#w-charcot-om-lab .w-body');
    if (!body) return;

    const tests = {
      xray: {
        name: 'Plain Radiograph Margins',
        charcot: 'Distinct joint margins (early OA narrowing/sclerosis/osteophytes; later fragmentation, bony overgrowth, metatarsal tapering, Lisfranc fracture-dislocation).',
        om: 'Blurred joint margins; cortical disruption often hard to separate from Charcot in the diabetic foot.',
        verdict: 'Helpful clue — distinct favors Charcot; blurred raises concern for osteomyelitis.'
      },
      tc: {
        name: 'Technetium Bone Scan',
        charcot: 'Increased uptake.',
        om: 'Increased uptake.',
        verdict: 'Does NOT distinguish osteomyelitis from neuropathic arthritis.'
      },
      in111: {
        name: 'Indium-111–Labeled WBC Scan',
        charcot: 'Usually NO increased uptake.',
        om: 'May show increased uptake.',
        verdict: 'Occasionally useful to support osteomyelitis over uncomplicated Charcot.'
      },
      fluid: {
        name: 'Synovial Fluid & Crystals',
        charcot: 'Noninflammatory; may be xanthochromic or bloody, with fragments of synovium, cartilage, and bone.',
        om: 'Increased synovial neutrophils in the ABSENCE of calcium pyrophosphate dihydrate crystals suggests possible osteomyelitis.',
        verdict: 'Always inspect for CPPD crystals and neutrophils; tissue culture often needed to exclude OM.'
      },
      culture: {
        name: 'Joint Tissue Culture',
        charcot: 'Negative (sterile).',
        om: 'Confirms infectious pathogen.',
        verdict: 'Often required to definitively exclude osteomyelitis in equivocal cases.'
      }
    };

    const causes = {
      dm: { name: 'Diabetes mellitus', joints: 'Tarsal & tarsometatarsal (most common); next MTP & talotibial. ~0.5% incidence, usually ≥50 yr. Early treatment: prohibit weight bearing ≥8 weeks.' },
      tabes: { name: 'Tabes dorsalis', joints: 'Knees, hips, and ankles most commonly affected.' },
      syrinx: { name: 'Syringomyelia', joints: 'Glenohumeral joint, elbow, and wrist most commonly affected.' }
    };

    body.innerHTML = `
      <p class="w-note" style="margin-top:0;"><strong>1. Match underlying neuropathy to joint distribution:</strong></p>
      <div class="w-choices" role="group" aria-label="Underlying neurologic disorder" id="ch-cause-grp">
        <button type="button" data-cause="dm" aria-pressed="true">Diabetes mellitus</button>
        <button type="button" data-cause="tabes" aria-pressed="false">Tabes dorsalis</button>
        <button type="button" data-cause="syrinx" aria-pressed="false">Syringomyelia</button>
      </div>
      <div class="w-out" id="ch-cause-out" aria-live="polite" style="margin:8px 0 14px;"></div>

      <p class="w-note"><strong>2. Compare diagnostic tests (Charcot vs. Osteomyelitis):</strong></p>
      <div class="w-choices" role="group" aria-label="Select diagnostic study" id="ch-test-grp">
        <button type="button" data-test="xray" aria-pressed="true">X-ray margins</button>
        <button type="button" data-test="tc" aria-pressed="false">Technetium scan</button>
        <button type="button" data-test="in111" aria-pressed="false">Indium-111 WBC</button>
        <button type="button" data-test="fluid" aria-pressed="false">Synovial fluid</button>
        <button type="button" data-test="culture" aria-pressed="false">Tissue culture</button>
      </div>
      <div class="compare" style="margin-top:10px;" aria-live="polite">
        <div style="padding:10px 12px;border:1px solid var(--line);background:var(--surface);">
          <h4 style="margin:0 0 6px;font-size:.95rem;">Neuropathic Joint</h4>
          <p id="ch-t-charcot" style="margin:0;font-size:.92rem;"></p>
        </div>
        <div style="padding:10px 12px;border:1px solid var(--line);background:var(--surface);">
          <h4 style="margin:0 0 6px;font-size:.95rem;">Osteomyelitis</h4>
          <p id="ch-t-om" style="margin:0;font-size:.92rem;"></p>
        </div>
      </div>
      <div class="w-feedback" id="ch-t-verdict" aria-live="polite" style="margin-top:8px;"></div>
    `;

    const causeGrp = body.querySelector('#ch-cause-grp');
    const causeOut = body.querySelector('#ch-cause-out');
    const testGrp = body.querySelector('#ch-test-grp');
    const cEl = body.querySelector('#ch-t-charcot');
    const oEl = body.querySelector('#ch-t-om');
    const vEl = body.querySelector('#ch-t-verdict');

    const drawCause = (k) => {
      const d = causes[k];
      if (!d) return;
      causeOut.innerHTML = `<strong>${Site.esc(d.name)}:</strong> ${Site.esc(d.joints)}`;
    };

    const drawTest = (k) => {
      const d = tests[k];
      if (!d) return;
      cEl.textContent = d.charcot;
      oEl.textContent = d.om;
      vEl.className = 'w-feedback ' + (k === 'tc' ? 'no' : 'ok');
      vEl.textContent = d.name + ': ' + d.verdict;
    };

    causeGrp.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-cause]');
      if (!b) return;
      setPressed(causeGrp, b);
      drawCause(b.getAttribute('data-cause'));
    });

    testGrp.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-test]');
      if (!b) return;
      setPressed(testGrp, b);
      drawTest(b.getAttribute('data-test'));
    });

    drawCause('dm');
    drawTest('xray');
  };

  /* ------------------------------------------------------------------
     Widget 5: 10-Digit Clubbing Ratio Calculator & HOA Localizer
  ------------------------------------------------------------------ */
  const initClubbingLab = () => {
    const body = document.querySelector('#w-clubbing-hoa-lab .w-body');
    if (!body) return;

    const digitLabels = [
      'L Thumb', 'L Index', 'L Middle', 'L Ring', 'L Little',
      'R Thumb', 'R Index', 'R Middle', 'R Ring', 'R Little'
    ];

    const locData = {
      sym: {
        title: 'Bilateral Symmetric Clubbing / Full HOA',
        causes: [
          'Pulmonary: bronchogenic carcinoma and other intrathoracic neoplasms (HOA occurs in 5–10%; lung metastases infrequent), lung abscesses, empyema, bronchiectasis (HOA uncommon in pulmonary TB), chronic interstitial pneumonitis, cystic fibrosis (clubbing > full HOA), sarcoidosis.',
          'Gastrointestinal: inflammatory bowel disease (Crohn’s, ulcerative colitis), sprue, neoplasms of esophagus, liver, and small/large bowel.',
          'Cardiovascular: cyanotic congenital heart disease with right-to-left shunts (clubbing > full HOA), subacute bacterial endocarditis.',
          'Primary / Familial HOA: Touraine-Solente-Golé syndrome (autosomal dominant, 9:1 male, puberty onset, painless periostitis).'
        ]
      },
      uni: {
        title: 'Unilateral Involvement (Table 386-3ᵃ)',
        causes: [
          'Infected arterial graftsᵃ — note: periostitis without clubbing has also been observed in the affected limb.',
          'Aneurysm of major extremity arteryᵃ.',
          'Arteriovenous fistula of major extremity vesselᵃ (e.g., brachial vessels).'
        ]
      },
      toes: {
        title: 'Bilateral Lower-Extremity / Toes Only (Table 386-3ᵇ)',
        causes: [
          'Infected abdominal aortic aneurysmᵇ.',
          'Patent ductus arteriosusᵇ.',
          'Produces clubbing of the toes without involvement of the fingers.'
        ]
      },
      single: {
        title: 'Single-Digit Clubbing',
        causes: [
          'Trauma.',
          'Tophaceous gout.',
          'Sarcoidosis.'
        ]
      },
      thyroid: {
        title: 'Thyroid Acropachy (Graves’ Disease)',
        causes: [
          'Hyperthyroidism (Graves’ disease), treated or untreated.',
          'Clubbing and periostitis of hands and feet (midshaft/diaphyseal metacarpals and phalanges; long bones seldom affected).',
          'Elevated serum long-acting thyroid stimulator; hand pain may respond to successful thyroid therapy.'
        ]
      }
    };

    body.innerHTML = `
      <div class="w-choices" role="group" aria-label="Clubbing tool mode" id="cl-mode-grp">
        <button type="button" data-mode="calc" aria-pressed="true">10-Digit Ratio Calculator</button>
        <button type="button" data-mode="loc" aria-pressed="false">HOA Pattern Localizer</button>
      </div>

      <div id="cl-panel-calc" style="margin-top:12px;">
        <p class="w-note" style="margin-top:0;">Enter each digit’s ratio (diameter at <strong>base of nail</strong> ÷ diameter at <strong>DIP joint</strong>) across all 10 digits. Sum <strong>&gt; 10.00</strong> confirms clubbing.</p>
        <div class="w-choices" role="group" aria-label="Preset digit profiles" id="cl-preset-grp" style="margin-bottom:10px;">
          <button type="button" data-preset="0.92" aria-pressed="false">Normal (0.92 × 10)</button>
          <button type="button" data-preset="1.00" aria-pressed="false">Borderline (1.00 × 10)</button>
          <button type="button" data-preset="1.08" aria-pressed="true">Clubbed (1.08 × 10)</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:8px;margin-bottom:12px;" id="cl-digit-grid">
          ${digitLabels.map((lab, i) => `
            <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;color:var(--ink-soft);">
              <span>${Site.esc(lab)}</span>
              <input class="w-input" type="number" step="0.02" min="0.50" max="1.80" value="1.08" data-digit="${i}" aria-label="${Site.esc(lab)} nail-base to DIP ratio" style="min-width:0;width:100%;font-size:16px;font-family:var(--font-mono);">
            </label>
          `).join('')}
        </div>
        <div class="w-out" aria-live="polite">
          <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
            <span class="w-big" id="cl-sum">10.80</span>
            <span class="w-note" style="font-family:var(--font-mono);">Threshold: &gt; 10.00</span>
          </div>
          <div class="meter" style="margin:8px 0;"><i id="cl-meter" style="width:63%"></i></div>
          <div class="w-feedback ok" id="cl-verdict"></div>
        </div>
        <div style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px;">
          <label class="w-check"><input type="checkbox" id="cl-chk-space"><span>Opposing 4th-finger nail-base gap obliterated</span></label>
          <label class="w-check"><input type="checkbox" id="cl-chk-angle"><span>Loss of normal 15° proximal nail–cuticle angle</span></label>
          <label class="w-check"><input type="checkbox" id="cl-chk-spongy"><span>Spongy nail base / rocks on bed</span></label>
        </div>
        <p class="w-note" id="cl-bedside-note" style="margin-top:6px;"></p>
      </div>

      <div id="cl-panel-loc" hidden style="margin-top:12px;">
        <div class="w-choices" role="group" aria-label="Select HOA or clubbing distribution" id="cl-loc-grp">
          <button type="button" data-loc="sym" aria-pressed="true">Symmetric</button>
          <button type="button" data-loc="uni" aria-pressed="false">Unilateral (ᵃ)</button>
          <button type="button" data-loc="toes" aria-pressed="false">Toes only (ᵇ)</button>
          <button type="button" data-loc="single" aria-pressed="false">Single digit</button>
          <button type="button" data-loc="thyroid" aria-pressed="false">Thyroid acropachy</button>
        </div>
        <div class="w-out" id="cl-loc-out" aria-live="polite" style="margin-top:10px;"></div>
      </div>
    `;

    const modeGrp = body.querySelector('#cl-mode-grp');
    const panelCalc = body.querySelector('#cl-panel-calc');
    const panelLoc = body.querySelector('#cl-panel-loc');
    const presetGrp = body.querySelector('#cl-preset-grp');
    const inputs = Array.from(body.querySelectorAll('#cl-digit-grid input[data-digit]'));
    const sumEl = body.querySelector('#cl-sum');
    const meterEl = body.querySelector('#cl-meter');
    const verdictEl = body.querySelector('#cl-verdict');
    const bedsideNote = body.querySelector('#cl-bedside-note');
    const chks = [
      body.querySelector('#cl-chk-space'),
      body.querySelector('#cl-chk-angle'),
      body.querySelector('#cl-chk-spongy')
    ];

    const calc = () => {
      let sum = 0;
      let missing = 0;
      inputs.forEach((inp) => {
        if (inp.value.trim() === '') {
          missing += 1;
          return;
        }
        const raw = Number(inp.value);
        if (!Number.isFinite(raw)) {
          missing += 1;
          return;
        }
        const val = Math.max(0.5, Math.min(1.8, raw));
        sum += val;
      });
      if (missing > 0) {
        sumEl.textContent = '—';
        meterEl.style.width = '0%';
        verdictEl.className = 'w-feedback no';
        verdictEl.textContent = `Enter all 10 digit ratios (${10 - missing} / 10 filled) to evaluate the >10.00 clubbing threshold.`;
      } else {
        const fixed = sum.toFixed(2);
        sumEl.textContent = fixed;
        const pct = Math.max(0, Math.min(100, Math.round(((sum - 7) / 6) * 100)));
        meterEl.style.width = pct + '%';
        const isClubbed = sum > 10;
        verdictEl.className = 'w-feedback ' + (isClubbed ? 'ok' : 'no');
        verdictEl.textContent = isClubbed
          ? `Sum ${fixed} > 10.00 — meets objective criterion for digital clubbing. Isolated acquired clubbing carries the same clinical significance as clubbing with periostitis.`
          : `Sum ${fixed} ≤ 10.00 — does not exceed the >10 threshold for objective 10-digit clubbing.`;
      }
      const checked = chks.filter((c) => c && c.checked).length;
      bedsideNote.textContent = checked > 0
        ? `Bedside signs present: ${checked} / 3 supporting inspection features.`
        : 'Optional: tick supporting bedside inspection signs observed on physical exam.';
    };

    const drawLoc = (k) => {
      const d = locData[k];
      if (!d) return;
      const out = body.querySelector('#cl-loc-out');
      out.innerHTML = `<div class="w-big" style="font-size:1.05rem;margin-bottom:6px;">${Site.esc(d.title)}</div><ul style="margin:0;padding-left:18px;font-size:.93rem;line-height:1.45;">${d.causes.map((c) => `<li>${Site.esc(c)}</li>`).join('')}</ul>`;
    };

    modeGrp.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-mode]');
      if (!b) return;
      setPressed(modeGrp, b);
      const isCalc = b.getAttribute('data-mode') === 'calc';
      panelCalc.hidden = !isCalc;
      panelLoc.hidden = isCalc;
    });

    presetGrp.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-preset]');
      if (!b) return;
      setPressed(presetGrp, b);
      const v = b.getAttribute('data-preset');
      inputs.forEach((inp) => { inp.value = v; });
      calc();
    });

    inputs.forEach((inp) => inp.addEventListener('input', () => {
      presetGrp.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      calc();
    }));

    chks.forEach((c) => { if (c) c.addEventListener('change', calc); });

    const locGrp = body.querySelector('#cl-loc-grp');
    locGrp.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-loc]');
      if (!b) return;
      setPressed(locGrp, b);
      drawLoc(b.getAttribute('data-loc'));
    });

    calc();
    drawLoc('sym');
  };

  initHandOA();
  initHemophiliaTriage();
  initHemoDiff();
  initCharcotLab();
  initClubbingLab();
});
