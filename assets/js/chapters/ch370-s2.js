/* Slide Lab widgets for ch370-s2: Rheumatoid Arthritis — Pathology, Pathogenesis,
   2010 ACR-EULAR Criteria, Differential Mimics, Synovial Fluid & Joint Imaging. */
Site.ready(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Diarthrodial Joint & Pannus Architecture Explorer (#w-synovial-atlas)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-synovial-atlas');
    if (!root) return;
    const titleEl = root.querySelector('#sa-title');
    const descEl = root.querySelector('#sa-desc');
    const clinEl = root.querySelector('#sa-clinical');
    const buttons = Array.from(root.querySelectorAll('[data-part]'));
    const layers = Array.from(root.querySelectorAll('[data-svg-part]'));
    if (!titleEl || !descEl || !clinEl || !buttons.length) return;

    const DATA = {
      lining: {
        title: 'Normal Synovial Lining',
        desc: 'Thin connective tissue layer facing bone and cartilage and inserting at periosteal regions near the articular cartilage. Built from type A (macrophage-derived) and more abundant type B (fibroblast-derived) synoviocytes producing collagen, fibronectin, and laminin over a vascular sublining with sparse mononuclear cells.',
        clin: 'Synovial fluid diffuses across this membrane as an ultrafiltrate of blood rich in hyaluronan (viscosity) and lubricin.'
      },
      pannus: {
        title: 'RA Pannus & Lymphoid Infiltrate',
        desc: 'Chronic inflammation triggers synovial lining hyperplasia into pannus: multilayered fibroblast-like synoviocytes and granulation-reactive fibrovascular tissue that invades cartilage and bone. At least six cell types infiltrate (T cells 30–50%, B cells, plasma cells, dendritic cells, mast cells, and fewer granulocytes), organized diffusely or in lymphoid follicle/germinal center–like structures.',
        clin: 'Fibroblast- and macrophage-derived growth factors spur sublining angiogenesis to feed infiltrating leukocytes and expanding tissue.'
      },
      erosion: {
        title: 'Focal Bone Erosion (Osteoclast Pit)',
        desc: 'Multinucleated giant-cell osteoclasts at the pannus-bone interface excavate resorption lacunae in mineralized cartilage and subchondral bone where synovium inserts into periosteum near the cartilage rim and ligament/tendon sheath attachments.',
        clin: 'Explains why early RA erosions classically favor the radial sites of MCP joints juxtaposed to tendons, collateral ligaments, and synovium.'
      },
      marrow: {
        title: 'Periarticular Osteopenia & Marrow Lesion',
        desc: 'Active joint inflammation thins metaphyseal bony trabeculae via bone marrow cavity inflammation. On MRI scans, adjacent marrow shows water-rich, low-fat signal alterations representing highly vascularized inflammatory tissue behind a relatively thin cortical barrier.',
        clin: 'Often the forerunner of focal bone erosions and accompanied by an endosteal bone response (osteoblast accumulation and osteoid deposition).'
      },
      cartilage: {
        title: '4-Zone Articular Cartilage',
        desc: 'Avascular matrix of collagens, proteoglycans, and other proteins housing chondrocytes across superficial, middle, deep, and calcified cartilage zones. Inflammatory mediators and mechanical factors tip cartilage from anabolism toward catabolism.',
        clin: 'Initial degradation sits next to synovial pannus, with generalized proteoglycan loss most evident in the superficial zone next to synovial fluid (plus perichondrocytic and subchondral regions).'
      }
    };

    const selectPart = (key) => {
      const info = DATA[key];
      if (!info) return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === key)));
      layers.forEach((g) => {
        const hit = g.dataset.svgPart === key;
        g.classList.toggle('hi', hit);
        g.classList.toggle('dim', !hit);
      });
      titleEl.textContent = info.title;
      descEl.textContent = info.desc;
      clinEl.innerHTML = '<strong>Clinical anchor:</strong> ' + Site.esc(info.clin);
    };

    buttons.forEach((b) => b.addEventListener('click', () => selectPart(b.dataset.part)));
    layers.forEach((g) => {
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => selectPart(g.dataset.svgPart));
    });
    selectPart('lining');
  })();

  /* ------------------------------------------------------------------------
     2. Bone-Remodeling Balance Simulator (#w-pathogenesis-circuit)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-pathogenesis-circuit');
    if (!root) return;
    const buttons = Array.from(root.querySelectorAll('[data-state]'));
    const rBar = root.querySelector('#pc-resorb-bar');
    const fBar = root.querySelector('#pc-form-bar');
    const rLbl = root.querySelector('#pc-resorb-lbl');
    const fLbl = root.querySelector('#pc-form-lbl');
    const nodesEl = root.querySelector('#pc-nodes');
    const sumEl = root.querySelector('#pc-summary');
    if (!rBar || !fBar || !rLbl || !fLbl || !nodesEl || !sumEl || !buttons.length) return;

    const STATES = {
      ra: {
        resorbPct: 88,
        formPct: 18,
        resorbTxt: 'High (erosive)',
        formTxt: 'Suppressed',
        fbClass: 'no',
        summary: 'Net bone loss: TNF-α elevates RANKL (working alongside required M-CSF to mature preosteoclasts into cathepsin K–secreting osteoclasts) while increasing DKK-1 to block Wnt-driven osteoblast formation and Wnt-induced OPG.',
        nodes: [
          { cls: 'active-bad', tag: 'Cytokine Drive', text: 'TNF-α, IL-1, IL-6, and IL-17 raise intra-articular RANKL expression.' },
          { cls: 'active-bad', tag: 'RANKL / RANK', text: 'Stromal, fibroblast, and T-cell RANKL + M-CSF fuse monocytes into preosteoclasts → osteoclasts.' },
          { cls: 'active-bad', tag: 'Cathepsin K', text: 'Ruffled-membrane osteoclasts secrete cathepsin K, cleaving collagen.' },
          { cls: 'active-bad', tag: 'DKK-1 ↑', text: 'TNF-α upregulates DKK-1, inhibiting Wnt signaling (internalizing Wnt receptors on osteoblast precursors).' },
          { cls: 'active-info', tag: 'Wnt / OPG ↓', text: 'Reduced Wnt signal impairs osteoblastogenesis and lowers OPG induction.' }
        ]
      },
      opg: {
        resorbPct: 24,
        formPct: 82,
        resorbTxt: 'Restrained',
        formTxt: 'Active',
        fbClass: 'ok',
        summary: 'Balanced remodeling: OPG acts as a decoy receptor sequestering RANKL so preosteoclasts do not mature, while intact Wnt signaling promotes osteoblast differentiation and induces additional OPG to shut down bone resorption.',
        nodes: [
          { cls: 'active-good', tag: 'Cytokine Drive', text: 'Baseline TNF-α without excessive RANKL induction.' },
          { cls: 'active-good', tag: 'OPG Decoy ↑', text: 'OPG binds RANKL, blocking its interaction with RANK on progenitors.' },
          { cls: 'active-good', tag: 'Osteoclasts ↓', text: 'Fewer osteoclasts form; bone resorption lacunae are restrained.' },
          { cls: 'active-good', tag: 'DKK-1 Low', text: 'Wnt glycoproteins remain free to bind frizzled and LRP receptors.' },
          { cls: 'active-good', tag: 'Wnt / OPG ↑', text: 'Osteoblastogenesis proceeds and Wnt further induces OPG.' }
        ]
      },
      'dkk-block': {
        resorbPct: 36,
        formPct: 76,
        resorbTxt: 'Attenuated',
        formTxt: 'Protected (animal data)',
        fbClass: 'ok',
        summary: 'Animal model finding: inhibiting DKK-1 relieves Wnt suppression, restoring osteoblast-mediated bone formation and protecting against structural joint damage while Wnt-induced OPG helps curb resorption.',
        nodes: [
          { cls: 'active-info', tag: 'Cytokine Drive', text: 'Inflammatory TNF-α remains present, mimicking an arthritic joint.' },
          { cls: 'active-info', tag: 'DKK-1 Blocked', text: 'Inhibition prevents DKK-1 from suppressing Wnt receptor signaling.' },
          { cls: 'active-good', tag: 'Wnt Signaling ↑', text: 'Soluble Wnt activates osteoblast precursors for bone formation.' },
          { cls: 'active-good', tag: 'OPG Induction', text: 'Restored Wnt induces OPG expression to counterbalance RANKL.' },
          { cls: 'active-good', tag: 'Structural Result', text: 'Animal models show protection against structural joint damage.' }
        ]
      }
    };

    const draw = (key) => {
      const s = STATES[key];
      if (!s) return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.state === key)));
      rBar.style.width = Math.max(0, Math.min(100, s.resorbPct)) + '%';
      fBar.style.width = Math.max(0, Math.min(100, s.formPct)) + '%';
      rLbl.textContent = s.resorbTxt;
      fLbl.textContent = s.formTxt;
      nodesEl.innerHTML = '';
      s.nodes.forEach((n) => {
        const card = Site.h('div', { class: 'pc-node ' + n.cls },
          Site.h('b', {}, n.tag),
          document.createTextNode(n.text)
        );
        nodesEl.append(card);
      });
      sumEl.className = 'w-feedback ' + s.fbClass;
      sumEl.textContent = s.summary;
    };

    buttons.forEach((b) => b.addEventListener('click', () => draw(b.dataset.state)));
    draw('ra');
  })();

  /* ------------------------------------------------------------------------
     3. 2010 ACR-EULAR RA Classification Score Calculator (#w-acr-calculator)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-acr-calculator');
    if (!root) return;
    const gate = root.querySelector('#acr-synovitis');
    const totalEl = root.querySelector('#acr-total');
    const barEl = root.querySelector('#acr-bar');
    const breakEl = root.querySelector('#acr-breakdown');
    const verdictEl = root.querySelector('#acr-verdict');
    const domainGroups = Array.from(root.querySelectorAll('[data-domain]'));
    const presetBtns = Array.from(root.querySelectorAll('[data-preset]'));
    if (!gate || !totalEl || !barEl || !breakEl || !verdictEl) return;

    const state = { joint: 3, serology: 3, apr: 1, duration: 0 };
    const DOMAIN_NAMES = {
      joint: 'Joint involvement',
      serology: 'Serology',
      apr: 'Acute-phase reactants',
      duration: 'Duration of symptoms'
    };

    const PRESETS = {
      'early-ccp': { gate: true, joint: 3, serology: 3, apr: 1, duration: 0 },
      viral: { gate: true, joint: 3, serology: 2, apr: 0, duration: 0 },
      seroneg: { gate: true, joint: 5, serology: 0, apr: 1, duration: 1 }
    };

    const syncButtons = () => {
      domainGroups.forEach((grp) => {
        const d = grp.dataset.domain;
        grp.querySelectorAll('button[data-val]').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(Number(btn.dataset.val) === state[d]));
        });
      });
    };

    const render = () => {
      syncButtons();
      const total = Math.max(0, Math.min(10, state.joint + state.serology + state.apr + state.duration));
      totalEl.textContent = `${total} / 10`;
      barEl.style.width = `${Math.round((total / 10) * 100)}%`;

      breakEl.innerHTML = '';
      Object.keys(DOMAIN_NAMES).forEach((k) => {
        breakEl.append(
          Site.h('div', {},
            Site.h('span', {}, DOMAIN_NAMES[k]),
            Site.h('span', {}, `${state[k]} pt${state[k] === 1 ? '' : 's'}`)
          )
        );
      });

      if (!gate.checked) {
        barEl.className = 'unmet';
        verdictEl.className = 'w-feedback no';
        verdictEl.textContent = 'Prerequisite not met: Table 370-1 applies only to newly presenting patients with ≥1 joint of definite clinical synovitis not better explained by another disease.';
      } else if (total >= 6) {
        barEl.className = 'met';
        verdictEl.className = 'w-feedback ok';
        verdictEl.textContent = `Score ${total}/10 (≥6): Fulfills 2010 ACR-EULAR classification requirements for definite RA.`;
      } else {
        barEl.className = 'unmet';
        verdictEl.className = 'w-feedback no';
        verdictEl.textContent = `Score ${total}/10 (<6): Does not yet fulfill definite RA classification; reassess if synovitis persists or alternative diagnoses emerge.`;
      }
    };

    domainGroups.forEach((grp) => {
      const d = grp.dataset.domain;
      grp.querySelectorAll('button[data-val]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = Number(btn.dataset.val);
          if (!Number.isFinite(val)) return;
          state[d] = val;
          render();
        });
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        gate.checked = p.gate;
        state.joint = p.joint;
        state.serology = p.serology;
        state.apr = p.apr;
        state.duration = p.duration;
        render();
      });
    });

    gate.addEventListener('change', render);
    render();
  })();

  /* ------------------------------------------------------------------------
     4. Match the RA Mimic: Differential Vignettes (#w-ddx-case)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-ddx-case');
    if (!root) return;
    const navBtns = Array.from(root.querySelectorAll('[data-case]'));
    const stemEl = root.querySelector('#ddx-stem');
    const optEl = root.querySelector('#ddx-options');
    const fbEl = root.querySelector('#ddx-fb');
    if (!stemEl || !optEl || !fbEl || !navBtns.length) return;

    const CASES = [
      {
        stem: 'A 54-year-old woman presents with dry eyes, dry mouth, polyarthralgia, and mild symmetric MCP synovitis. RF is positive; ANA is positive and anti-Ro/SSA is detected.',
        options: ['Primary Sjögren’s syndrome', 'RS3PE', 'Chronic tophaceous gout', 'Polymyalgia rheumatica'],
        answer: 0,
        ok: 'Correct — 50% of patients with primary Sjögren’s syndrome are RF-positive and may mimic early RA, but most test ANA-positive and roughly two-thirds carry anti-Ro/SSA.',
        no: 'Check the sicca symptoms and serology: 50% of primary Sjögren’s patients test RF-positive, yet ANA plus anti-Ro/SSA (seen in ~2/3) points toward Sjögren’s rather than RA or the other mimics.'
      },
      {
        stem: 'A 74-year-old man develops symmetric hand and wrist synovitis accompanied by prominent pitting edema over both distal limbs. RF and anti-CCP are negative; low-dose prednisone gives prompt relief.',
        options: ['Hepatitis C–related arthropathy', 'Spondyloarthropathy', 'RS3PE', 'Primary Sjögren’s syndrome'],
        answer: 2,
        ok: 'Correct — prominent distal limb pitting edema is unusual in RA and marks remitting seronegative symmetrical synovitis with pitting edema (RS3PE), which responds promptly to low doses of prednisone.',
        no: 'Distal limb pitting edema plus seronegative symmetric synovitis rapidly responsive to low-dose prednisone points specifically to RS3PE (paraneoplastic syndromes should also be considered in the differential).'
      },
      {
        stem: 'A 48-year-old man with chronic hepatitis C develops small-joint hand arthritis. Serum RF is positive, whereas anti-CCP is negative.',
        options: ['Chronic tophaceous gout', 'Hepatitis C–related arthropathy', 'PMR', 'Psoriatic arthritis'],
        answer: 1,
        ok: 'Correct — hepatitis C–related arthropathy often involves small joints of the hands and is associated with positive RF in half of cases, but generally not ACPA (anti-CCP).',
        no: 'In the setting of chronic hepatitis C, small-joint hand involvement with RF+ / ACPA− fits hepatitis C–related arthropathy rather than gout (tophi mimic nodules) or spondyloarthropathy (sacroiliitis/enthesitis).'
      },
      {
        stem: 'A 71-year-old woman reports severe neck/shoulder girdle and lower back/hip girdle pain and stiffness without predominant wrist, hand, ankle, or foot synovitis; RF and anti-CCP are negative.',
        options: ['RS3PE', 'Chronic tophaceous gout', 'Hepatitis C–related arthropathy', 'Polymyalgia rheumatica (PMR)'],
        answer: 3,
        ok: 'Correct — in elderly patients, PMR features neck/shoulder and lower back/hip girdle pain and stiffness (occasionally with distal limb involvement), whereas RA predominantly targets wrists/hands and ankles/feet, especially at onset.',
        no: 'Look at the anatomic distribution: girdle-predominant pain and stiffness in an elderly seronegative patient favors PMR (Chap. 375) over distal-joint RA, RS3PE (distal pitting edema), or HCV arthropathy.'
      }
    ];

    let activeIdx = 0;

    const loadCase = (idx) => {
      const c = CASES[idx];
      if (!c) return;
      activeIdx = idx;
      navBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.case) === idx)));
      stemEl.textContent = c.stem;
      optEl.innerHTML = '';
      fbEl.hidden = true;
      fbEl.textContent = '';

      c.options.forEach((label, i) => {
        const btn = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, label);
        btn.addEventListener('click', () => {
          optEl.querySelectorAll('button').forEach((ob, j) => ob.setAttribute('aria-pressed', String(j === i)));
          const correct = i === c.answer;
          fbEl.hidden = false;
          fbEl.className = 'w-feedback ' + (correct ? 'ok' : 'no');
          fbEl.textContent = correct ? c.ok : c.no;
        });
        optEl.append(btn);
      });
    };

    navBtns.forEach((b) => b.addEventListener('click', () => loadCase(Number(b.dataset.case) || 0)));
    loadCase(activeIdx);
  })();

  /* ------------------------------------------------------------------------
     5. Synovial Fluid WBC Classifier & Imaging Picker (#w-sf-imaging)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-sf-imaging');
    if (!root) return;

    const tabBtns = Array.from(root.querySelectorAll('[data-sf-tab]'));
    const panels = Array.from(root.querySelectorAll('[data-sf-panel]'));
    tabBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const target = b.dataset.sfTab;
        tabBtns.forEach((tb) => tb.setAttribute('aria-pressed', String(tb.dataset.sfTab === target)));
        panels.forEach((p) => { p.hidden = p.dataset.sfPanel !== target; });
      });
    });

    /* Synovial fluid WBC slider */
    const slider = root.querySelector('#sf-wbc');
    const out = root.querySelector('#sf-wbc-out');
    const clsEl = root.querySelector('#sf-class');
    const barEl = root.querySelector('#sf-bar');
    const noteEl = root.querySelector('#sf-note');
    if (slider && out && clsEl && barEl && noteEl) {
      const updateWbc = () => {
        const val = Math.max(200, Math.min(60000, Number(slider.value) || 0));
        out.textContent = val.toLocaleString('en-US') + ' WBC/μL';
        const pct = Math.max(0, Math.min(100, Math.round((val / 60000) * 100)));
        barEl.style.width = pct + '%';

        if (val < 2000) {
          clsEl.textContent = 'Noninflammatory (<2,000 WBC/μL)';
          noteEl.textContent = 'Matches noninflammatory conditions such as osteoarthritis rather than active RA. Still interpret clinically.';
        } else if (val < 5000) {
          clsEl.textContent = 'Between Book Anchors (2,000–4,999 WBC/μL)';
          noteEl.textContent = 'Lies between the book’s typical noninflammatory benchmark (<2,000) and usual RA inflammatory range (5,000–50,000 WBC/μL). Always exclude infection or crystals (Chap. 384).';
        } else if (val <= 50000) {
          clsEl.textContent = 'Inflammatory · RA-Compatible (5,000–50,000 WBC/μL)';
          noteEl.textContent = 'Typical RA synovial fluid range, overwhelmingly dominated by neutrophils (contrasting with T-cell–rich synovial tissue). Always exclude infection and crystal-induced arthritis (gout, pseudogout; Chap. 384).';
        } else {
          clsEl.textContent = 'Above Typical RA Range (>50,000 WBC/μL)';
          noteEl.textContent = 'Exceeds the usual RA range (5,000–50,000 WBC/μL) reported in this chapter—prioritize ruling out infection and crystal-induced arthritis (Chap. 384).';
        }
      };
      slider.addEventListener('input', updateWbc);
      updateWbc();
    }

    /* Imaging modality scenario picker */
    const imgBtns = Array.from(root.querySelectorAll('[data-img-q]'));
    const imgCards = Array.from(root.querySelectorAll('[data-img-card]'));
    const imgFb = root.querySelector('#sf-img-fb');
    if (imgBtns.length && imgCards.length && imgFb) {
      const SCENARIOS = {
        monitor: {
          card: 'xray',
          text: 'Plain radiography is the most common modality for routine diagnosis and tracking joint damage, showing soft tissue swelling, symmetric joint space loss, juxtaarticular/subchondral erosions (hands, wrists, lateral 5th MTP), and advanced subluxation/collapse (Fig. 370-5).'
        },
        marrow: {
          card: 'mri',
          text: 'MRI offers the greatest sensitivity for synovitis, effusions, and early bone/marrow changes—specifically bone marrow edema predicting subsequent erosions on both MRI and x-ray. Cost and availability limit routine use.'
        },
        bedside: {
          card: 'us',
          text: 'Ultrasound with power color Doppler reliably detects synovitis (including increased vascularity) and more erosions than plain x-ray in accessible joints—portable, radiation-free, and less costly than MRI, though operator-dependent (Fig. 370-6).'
        }
      };
      const pickImg = (key) => {
        const s = SCENARIOS[key];
        if (!s) return;
        imgBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.imgQ === key)));
        imgCards.forEach((c) => c.classList.toggle('picked', c.dataset.imgCard === s.card));
        imgFb.textContent = s.text;
      };
      imgBtns.forEach((b) => b.addEventListener('click', () => pickImg(b.dataset.imgQ)));
      pickImg('monitor');
    }
  })();
});
