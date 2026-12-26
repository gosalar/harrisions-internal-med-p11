/* Interactive Slide Lab widgets for ch363-s1 (Urticaria, Angioedema, and Allergic Rhinitis). */

Site.ready(() => {
  /* ========================================================================
     Slide Lab 1: FcεRI Signaling & Exocytosis Explorer
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-fceri-cascade');
    if (!root) return;

    const stages = [
      {
        title: '1. Sensitization (FcεRI αβγ₂)',
        detail:
          'High-affinity FcεRI has 1 α chain (IgE binding), 1 β chain, and 2 disulfide-linked γ chains (signal transduction), crossing the membrane 7 times together. IgE binding stabilizes the α chain at the plasma membrane, raising FcεRI surface density in proportion to serum IgE. Cross-linking by polymeric antigen initiates activation.'
      },
      {
        title: '2. Lyn & ITAM Phosphorylation',
        detail:
          'Src family–related tyrosine kinase Lyn sits constitutively on the β chain. Upon receptor aggregation, Lyn transphosphorylates the canonical ITAM motifs of the β and γ chains—creating phosphotyrosine docking sites that recruit more active Lyn (to β) and Syk tyrosine kinase (via its tandem SH2 domains).'
      },
      {
        title: '3. Syk & Fyn–Gab2 Dual Arms',
        detail:
          'Syk activates PLCγ (bound to LAT at the plasma membrane) and PI3K, generating PIP₃ to recruit Tec-family kinase Btk for activation by Lyn. Separately, Fyn phosphorylates Gab2 to enhance PI3K activation—an essential input for mast cell activation that Lyn can partially inhibit.'
      },
      {
        title: '4. IP₃ / Ca²⁺ Surge & 1,2-DAG / PKC',
        detail:
          'PLCγ cleaves membrane phospholipids into IP₃ (mobilizes intracellular Ca²⁺) and 1,2-DAG (activates PKC). Calcium-regulated activated channels sustain elevated intracellular Ca²⁺. Ca²⁺-dependent phospholipases also generate lysophospholipids, which (like 1,2-DAG) facilitate perigranular-to-plasma membrane fusion.'
      },
      {
        title: '5. MAP Kinases & 4 Bioactive Outputs',
        detail:
          'Sustained Ca²⁺ recruits MAP kinases ERK, JNK, and p38 (serine/threonine kinases) to permit arachidonic acid release and nuclear translocation of cytokine transcription factors. Outcomes: (1) preformed crystalline granule exocytosis (within 1 min), (2) lipid mediators, (3) cytokines (TNF-α, IL-1, IL-4, IL-5, IL-6, IL-13, GM-CSF), and (4) chemokines (CCL3, CCL4, CCL8, CXCL8).'
      }
    ];

    const buttons = Array.from(root.querySelectorAll('[data-stage]')).filter((el) => el.tagName === 'BUTTON');
    const nodes = Array.from(root.querySelectorAll('.fc-node'));
    const titleEl = root.querySelector('#fc-title');
    const detailEl = root.querySelector('#fc-detail');
    const lynBtn = root.querySelector('#fc-lyn-toggle');
    const lynOut = root.querySelector('#fc-lyn-out');

    if (!titleEl || !detailEl) return;

    let current = 0;
    let lynActive = false;

    const render = () => {
      const s = stages[Math.max(0, Math.min(stages.length - 1, current))];
      titleEl.textContent = s.title;
      detailEl.textContent = s.detail;
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', Number(btn.dataset.stage) === current ? 'true' : 'false');
      });
      nodes.forEach((node) => {
        const idx = Number(node.dataset.stage);
        node.classList.toggle('is-active', idx === current);
        node.classList.toggle('is-muted', idx !== current);
      });
      if (lynBtn && lynOut) {
        lynBtn.setAttribute('aria-pressed', lynActive ? 'true' : 'false');
        lynOut.hidden = !lynActive;
        if (lynActive) {
          lynOut.className = 'w-feedback ok';
          lynOut.innerHTML =
            '<strong>Src-family interplay:</strong> Lyn initiates β/γ ITAM phosphorylation <em>and</em> activates Btk at the membrane, yet partially inhibits the essential <strong>Fyn → Gab2 → PI3K</strong> arm—so total mast cell activation reflects a balance between Lyn and Fyn.';
        }
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        current = Number(btn.dataset.stage) || 0;
        render();
      });
    });
    nodes.forEach((node) => {
      const pick = () => {
        current = Number(node.dataset.stage) || 0;
        render();
      };
      node.addEventListener('click', pick);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });
    if (lynBtn) {
      lynBtn.addEventListener('click', () => {
        lynActive = !lynActive;
        render();
      });
    }
    render();
  })();

  /* ========================================================================
     Slide Lab 2: Arachidonic Acid Lipid Mediator & Receptor Router
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-lipid-router');
    if (!root) return;
    const panel = root.querySelector('#lr-panel');
    const modeBtns = Array.from(root.querySelectorAll('[data-mode]'));
    if (!panel) return;

    const mediators = [
      {
        name: 'PGD₂',
        pathway: 'COX',
        enzyme: 'PGHS-1/2 (COX-1/2) → PGG₂/PGH₂ → glutathione-dependent hematopoietic PGD₂ synthase',
        receptor: 'DP₁ & DP₂',
        action: 'Predominant mast cell prostanoid. Alters venular permeability and drives leukocyte adhesion/chemotaxis. DP₁: platelets, NK cells, DCs, epithelium. DP₂: Tᴴ2 cells, ILC2s, eosinophils, basophils (tissue recruitment/activation).'
      },
      {
        name: 'TXA₂',
        pathway: 'COX',
        enzyme: 'Cyclooxygenase pathway (short-lived mediator)',
        receptor: 'TP (T prostanoid receptor)',
        action: 'Powerful, short-lived mediator inducing bronchoconstriction and platelet activation.'
      },
      {
        name: 'LTB₄',
        pathway: '5-LO',
        enzyme: '5-LO / FLAP → 5-HPETE → LTA₄ → cytosolic LTA₄ hydrolase → specific export',
        receptor: 'BLT₁ & BLT₂',
        action: 'Dihydroxy leukotriene mediating leukocyte–endothelial adhesion and chemotaxis of human neutrophils.'
      },
      {
        name: 'LTC₄',
        pathway: '5-LO',
        enzyme: '5-LO / FLAP → LTA₄ + reduced glutathione via LTC₄ synthase (FLAP homologue) → carrier export',
        receptor: 'CysLT₂ (equally responsive to LTC₄ and LTD₄)',
        action: 'Parent cysteinyl leukotriene exported for extracellular cleavage of glutamic acid (to LTD₄) and glycine (to LTE₄). Alters venular permeability.'
      },
      {
        name: 'LTD₄',
        pathway: '5-LO',
        enzyme: 'Extracellular γ-glutamyl transpeptidase removes glutamic acid from LTC₄',
        receptor: 'CysLT₁ (preferred, antagonist-blocked) & CysLT₂ (unblocked)',
        action: 'Most potent known bronchoconstrictor via CysLT₁; CysLT₂ is unaffected by clinical CysLT₁ antagonists and negatively regulates CysLT₁.'
      },
      {
        name: 'LTE₄',
        pathway: '5-LO',
        enzyme: 'Extracellular dipeptidase removes glycine from LTD₄',
        receptor: 'GPR99 (also α-ketoglutarate receptor)',
        action: 'Induces vascular leak, recruits eosinophils to bronchial mucosa, and expands mucosal tuft/brush cells.'
      },
      {
        name: 'PAF',
        pathway: 'PAF',
        enzyme: 'Acetylation of lysophospholipid from 1-O-alkyl-2-acyl-sn-glyceryl-3-phosphorylcholine',
        receptor: 'PAF pathway (degraded by PAF acetyl hydrolase)',
        action: 'Alters venular permeability. Serum PAF correlated positively with peanut anaphylaxis severity, while PAF acetyl hydrolase correlated inversely.'
      }
    ];

    const quizItems = [
      {
        prompt: 'Which receptor is the preferred target of LTD₄, mediates potent bronchoconstriction, and is blocked by antagonists in clinical use?',
        options: ['CysLT₁', 'CysLT₂', 'DP₂', 'BLT₁'],
        ans: 0,
        why: 'CysLT₁ prefers LTD₄, mediates potent bronchoconstriction, and is blocked by clinical receptor antagonists. CysLT₂ is unaffected by those drugs and negatively regulates CysLT₁.'
      },
      {
        prompt: 'Which receptor responds equally to LTC₄ and LTD₄, escapes clinical CysLT₁ blockade, and negatively regulates CysLT₁?',
        options: ['TP', 'GPR99', 'CysLT₂', 'DP₁'],
        ans: 2,
        why: 'CysLT₂ is equally responsive to LTC₄ and LTD₄, is unaffected by clinical CysLT₁ antagonists, and acts as a negative regulator of CysLT₁ function.'
      },
      {
        prompt: 'Which receptor, originally known as an α-ketoglutarate receptor, was identified as an LTE₄ receptor?',
        options: ['BLT₂', 'GPR99', 'DP₂', 'CysLT₁'],
        ans: 1,
        why: 'GPR99 was initially identified as an α-ketoglutarate receptor and later identified as an LTE₄ receptor.'
      },
      {
        prompt: 'Which PGD₂ receptor is expressed on Tᴴ2 cells, ILC2s, eosinophils, and basophils to promote their tissue recruitment?',
        options: ['DP₁', 'TP', 'BLT₁', 'DP₂'],
        ans: 3,
        why: 'DP₂ sits on Tᴴ2 lymphocytes, ILC2s, eosinophils, and basophils; DP₁ is on platelets, NK cells, dendritic cells, and epithelial cells.'
      },
      {
        prompt: 'Which receptors mediate neutrophil chemotaxis downstream of LTA₄ hydrolase?',
        options: ['BLT₁ and BLT₂', 'CysLT₁ and CysLT₂', 'DP₁ and DP₂', 'TP and GPR99'],
        ans: 0,
        why: 'Cytosolic LTA₄ hydrolase generates LTB₄, which binds BLT₁ and BLT₂ to mediate human neutrophil chemotaxis.'
      },
      {
        prompt: 'Which receptor mediates bronchoconstriction and platelet activation in response to short-lived TXA₂?',
        options: ['DP₁', 'CysLT₂', 'TP', 'BLT₂'],
        ans: 2,
        why: 'Thromboxane A₂ (TXA₂) induces bronchoconstriction and platelet activation through the T prostanoid (TP) receptor.'
      }
    ];

    let mode = 'explore';
    let filter = 'ALL';
    let qIdx = 0;
    let picked = null;
    let score = 0;

    const cleanSub = (txt) => txt.replace(/Tᴴ2/g, 'T<sub>H</sub>2');

    const renderExplore = () => {
      const list = filter === 'ALL' ? mediators : mediators.filter((m) => m.pathway === filter);
      panel.innerHTML = '';
      const fbar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter lipid pathway' });
      [
        ['ALL', 'All (7)'],
        ['COX', 'COX / Prostanoids (2)'],
        ['5-LO', '5-LO / Leukotrienes (4)'],
        ['PAF', 'PAF (1)']
      ].forEach(([key, label]) => {
        const b = Site.h('button', { type: 'button', 'aria-pressed': filter === key ? 'true' : 'false' }, label);
        b.addEventListener('click', () => {
          filter = key;
          renderExplore();
        });
        fbar.appendChild(b);
      });
      panel.appendChild(fbar);

      const grid = Site.h('div', { class: 'lr-cards' });
      list.forEach((m) => {
        const card = Site.h('div', { class: 'lr-card' });
        card.innerHTML =
          `<span class="lr-tag">${Site.esc(m.pathway)} Pathway</span>` +
          `<h5>${Site.esc(m.name)} → ${Site.esc(m.receptor)}</h5>` +
          `<p class="w-note"><strong>Synthesis:</strong> ${Site.esc(m.enzyme)}</p>` +
          `<p class="w-note" style="margin-top:4px;">${cleanSub(Site.esc(m.action))}</p>`;
        grid.appendChild(card);
      });
      panel.appendChild(grid);
    };

    const renderQuiz = () => {
      const item = quizItems[qIdx];
      panel.innerHTML = '';
      const header = Site.h(
        'p',
        { class: 'w-note' },
        `Question ${qIdx + 1} of ${quizItems.length} · Score: ${score}/${quizItems.length}`
      );
      const qEl = Site.h('p', { style: 'font-weight:600;margin-bottom:8px;' });
      qEl.innerHTML = cleanSub(Site.esc(item.prompt));
      const opts = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Receptor choices' });
      item.options.forEach((opt, i) => {
        const b = Site.h(
          'button',
          { type: 'button', 'aria-pressed': picked === i ? 'true' : 'false' },
          opt
        );
        b.addEventListener('click', () => {
          if (picked === null && i === item.ans) score += 1;
          picked = i;
          renderQuiz();
        });
        opts.appendChild(b);
      });
      panel.append(header, qEl, opts);

      if (picked !== null) {
        const ok = picked === item.ans;
        const fb = Site.h('div', { class: `w-feedback ${ok ? 'ok' : 'no'}`, 'aria-live': 'polite' });
        fb.innerHTML = `<strong>${ok ? 'Correct:' : 'Review:'}</strong> ${cleanSub(Site.esc(item.why))}`;
        panel.appendChild(fb);

        const nav = Site.h('div', { style: 'margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;' });
        if (qIdx < quizItems.length - 1) {
          const next = Site.h('button', { type: 'button', class: 'btn primary' }, 'Next mediator');
          next.addEventListener('click', () => {
            qIdx += 1;
            picked = null;
            renderQuiz();
          });
          nav.appendChild(next);
        } else {
          const reset = Site.h('button', { type: 'button', class: 'btn' }, 'Restart router quiz');
          reset.addEventListener('click', () => {
            qIdx = 0;
            picked = null;
            score = 0;
            renderQuiz();
          });
          nav.appendChild(reset);
        }
        panel.appendChild(nav);
      }
    };

    const draw = () => {
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'));
      if (mode === 'explore') renderExplore();
      else renderQuiz();
    };

    modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        draw();
      });
    });
    draw();
  })();

  /* ========================================================================
     Slide Lab 3: Urticaria Duration & Trigger Triage Lab
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-urticaria-classifier');
    if (!root) return;
    const panel = root.querySelector('#uc-panel');
    const modeBtns = Array.from(root.querySelectorAll('[data-mode]'));
    if (!panel) return;

    const entries = [
      { name: 'Drug, food, vaccine, insect, scombroid, infection', cat: 'acute', tag: 'Acute (<6 wk)', info: 'Often self-limited (>2/3 of new-onset cases). Drugs include antimicrobials, NSAIDs, radiocontrast media, opioids, ACE inhibitors, DPP-4 inhibitors.' },
      { name: 'Spontaneous / idiopathic', cat: 'chronic', tag: 'Chronic (>6 wk)', info: 'No identifiable trigger; peaks in 3rd–5th decades; most show no laboratory abnormality.' },
      { name: 'Autoimmune chronic urticaria', cat: 'chronic', tag: 'Chronic (>6 wk)', info: 'Up to 45% of chronic urticaria; autoantibodies to IgE or FcεRI α chain (CD63/CD203, autologous serum test). Associated with anti-thyroid antibodies.' },
      { name: 'Dermatographism', cat: 'inducible', tag: 'Inducible (<2 h)', info: '2–5% prevalence, peaks 2nd–3rd decades, generally lasts <5 yr, not influenced by atopy. Linear wheal after brisk stroke.' },
      { name: 'Cholinergic urticaria', cat: 'inducible', tag: 'Inducible (<2 h)', info: 'Small (1–2 mm) pruritic wheals + wide erythema from rising core temp (fever, hot bath/shower, exercise).' },
      { name: 'Cold urticaria', cat: 'inducible', tag: 'Inducible (<2 h)', info: 'Local cold exposure; immersion (swimming) risks vascular collapse. Cryoglobulins/cold agglutinins in up to 5%. Ice-cube test positive.' },
      { name: 'Pressure urticaria', cat: 'inducible', tag: 'Inducible', info: 'Sustained stimulus (shoulder strap, belt, running/feet, manual labor/hands); often accompanies chronic spontaneous urticaria.' },
      { name: 'Exercise-induced anaphylaxis', cat: 'inducible', tag: 'Inducible', info: 'Conventional-size wheals; NOT induced by passive heating. May require prior food (wheat/α-5 gliadin IgE); risks angioedema/collapse.' },
      { name: 'Vibratory / Solar / Aquagenic / Contact', cat: 'inducible', tag: 'Inducible', info: 'Vibratory (ADGRE2 if familial), Solar (6 light-spectrum groups), Aquagenic (water of any temp; sometimes polycythemia vera), Contact (e.g., latex).' },
      { name: 'Urticarial vasculitis (small vessel)', cat: 'danger', tag: 'Red Flag (>36 h)', info: 'Painful (not pruritic), lasts >36 h, leaves scarring. Biopsy: cellular infiltration, nuclear debris, fibrinoid necrosis of venules.' },
      { name: 'Mastocytosis & systemic syndromes', cat: 'danger', tag: 'Systemic / Hereditary', info: 'Flushing + hyperpigmented papules that urticate with stroking (mastocytosis). Also HAE, C3b inhibitor deficiency, CIAS1/NLRP3 periodic fever, HES, Schnitzler’s, Gleich’s.' }
    ];

    const scenarios = [
      {
        stem: 'A swimmer collapses in cold lake water after years of localized hives on his hands when holding iced drinks; an ice cube placed on his forearm produces a wheal within minutes.',
        opts: ['Cold urticaria', 'Familial vibratory urticaria', 'Aquagenic urticaria', 'Urticarial vasculitis'],
        ans: 0,
        why: 'Cold urticaria can progress to vascular collapse during cold-water immersion (swimming), tests positive with an ice cube on the volar forearm, and shows cryoglobulins/cold agglutinins in up to 5%.'
      },
      {
        stem: 'A medical student gets 1–2 mm pruritic wheals with wide erythematous flares during hot showers and brisk jogging.',
        opts: ['Exercise-induced anaphylaxis', 'Cholinergic urticaria', 'Pressure urticaria', 'Dermatographism'],
        ans: 1,
        why: 'Tiny 1–2 mm wheals with wide erythema triggered by passive heating (hot shower, fever) or exercise define cholinergic urticaria.'
      },
      {
        stem: 'A patient develops conventional-size wheals and throat tightness while jogging 1 hour after eating pasta—but never in a hot bath.',
        opts: ['Cholinergic urticaria', 'Local heat urticaria', 'Exercise-induced anaphylaxis (α-5 gliadin)', 'Solar urticaria'],
        ans: 2,
        why: 'Exercise-induced anaphylaxis can be food-dependent (wheat α-5 gliadin IgE), causes conventional-size wheals, and is not induced by passive heating.'
      },
      {
        stem: 'A carpenter develops localized swelling and itching after holding a power sander for years; rare familial forms involve ADGRE2.',
        opts: ['Dermatographism', 'Cold urticaria', 'Schnitzler’s syndrome', 'Vibratory urticaria / angioedema'],
        ans: 3,
        why: 'Vibratory urticaria/angioedema follows occupational exposure or is idiopathic; rare familial vibratory urticaria links to the mast cell mechanoreceptor ADGRE2.'
      },
      {
        stem: 'A patient presents with painful, nonpruritic plaques lasting 48 h that fade with scarring.',
        opts: ['Urticarial vasculitis (biopsy indicated)', 'Simple acute spontaneous urticaria', 'Dermatographism', 'Cholinergic urticaria'],
        ans: 0,
        why: 'Individual lesions >36 h that are painful (not pruritic) and scar warrant skin biopsy to evaluate for urticarial vasculitis.'
      }
    ];

    let mode = 'filter';
    let cat = 'all';
    let sIdx = 0;
    let picked = null;
    let score = 0;

    const renderFilter = () => {
      const shown = cat === 'all' ? entries : entries.filter((e) => e.cat === cat);
      panel.innerHTML = '';

      const fbar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter urticaria category' });
      [
        ['all', 'All'],
        ['acute', 'Acute (<6 wk)'],
        ['chronic', 'Chronic (>6 wk)'],
        ['inducible', 'Inducible'],
        ['danger', 'Red Flags / Systemic']
      ].forEach(([k, label]) => {
        const b = Site.h('button', { type: 'button', 'aria-pressed': cat === k ? 'true' : 'false' }, label);
        b.addEventListener('click', () => {
          cat = k;
          renderFilter();
        });
        fbar.appendChild(b);
      });
      panel.appendChild(fbar);

      const timeline = Site.h('div', { class: 'uc-timeline', 'aria-label': 'Individual lesion duration visual guide' });
      timeline.innerHTML =
        '<p class="w-note" style="margin-bottom:6px;"><strong>Individual lesion clock (48-hour scale):</strong></p>' +
        `<div class="uc-trow"><span>Most inducible (&lt;2 h)</span><span class="uc-track"><span class="uc-fill ind" style="width:${Math.max(4, Math.round((2 / 48) * 100))}%"></span></span></div>` +
        `<div class="uc-trow"><span>Typical wheal (&lt;24 h)</span><span class="uc-track"><span class="uc-fill" style="width:${Math.round((24 / 48) * 100)}%"></span></span></div>` +
        `<div class="uc-trow"><span>Crops (12–36 h)</span><span class="uc-track"><span class="uc-fill" style="width:${Math.round((36 / 48) * 100)}%"></span></span></div>` +
        `<div class="uc-trow"><span>Vasculitis alert (&gt;36 h)</span><span class="uc-track"><span class="uc-fill vasc" style="width:100%"></span></span></div>`;
      panel.appendChild(timeline);

      const list = Site.h('div', { class: 'uc-list' });
      shown.forEach((item) => {
        const el = Site.h('div', { class: 'uc-item' });
        el.innerHTML =
          `<span class="uc-tag ${Site.esc(item.cat)}">${Site.esc(item.tag)}</span>` +
          `<h5>${Site.esc(item.name)}</h5>` +
          `<p class="w-note">${Site.esc(item.info)}</p>`;
        list.appendChild(el);
      });
      panel.appendChild(list);
    };

    const renderTriage = () => {
      const s = scenarios[sIdx];
      panel.innerHTML = '';
      panel.appendChild(
        Site.h('p', { class: 'w-note' }, `Case ${sIdx + 1} of ${scenarios.length} · Score: ${score}/${scenarios.length}`)
      );
      panel.appendChild(Site.h('p', { style: 'font-weight:600;margin-bottom:8px;' }, s.stem));

      const opts = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select matching urticaria syndrome' });
      s.opts.forEach((opt, i) => {
        const b = Site.h('button', { type: 'button', 'aria-pressed': picked === i ? 'true' : 'false' }, opt);
        b.addEventListener('click', () => {
          if (picked === null && i === s.ans) score += 1;
          picked = i;
          renderTriage();
        });
        opts.appendChild(b);
      });
      panel.appendChild(opts);

      if (picked !== null) {
        const ok = picked === s.ans;
        const fb = Site.h('div', { class: `w-feedback ${ok ? 'ok' : 'no'}`, 'aria-live': 'polite' });
        fb.innerHTML = `<strong>${ok ? 'Match:' : 'Revisit:'}</strong> ${Site.esc(s.why)}`;
        panel.appendChild(fb);

        const nav = Site.h('div', { style: 'margin-top:10px;' });
        if (sIdx < scenarios.length - 1) {
          const next = Site.h('button', { type: 'button', class: 'btn primary' }, 'Next case');
          next.addEventListener('click', () => {
            sIdx += 1;
            picked = null;
            renderTriage();
          });
          nav.appendChild(next);
        } else {
          const reset = Site.h('button', { type: 'button', class: 'btn' }, 'Restart triage quiz');
          reset.addEventListener('click', () => {
            sIdx = 0;
            picked = null;
            score = 0;
            renderTriage();
          });
          nav.appendChild(reset);
        }
        panel.appendChild(nav);
      }
    };

    const draw = () => {
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'));
      if (mode === 'filter') renderFilter();
      else renderTriage();
    };

    modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        draw();
      });
    });
    draw();
  })();

  /* ========================================================================
     Slide Lab 4: Isolated Angioedema & Complement Diagnostic Bench
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-angioedema-lab');
    if (!root) return;
    const ctrl = root.querySelector('#ae-controls');
    const out = root.querySelector('#ae-output');
    const presetBtns = Array.from(root.querySelectorAll('[data-preset]'));
    if (!ctrl || !out) return;

    const presets = {
      hae1: { fam: true, hives: false, acei: false, h1: false, attack: false, c1ag: 'low', c1fn: 'low', c4c2: 'low', c1q: 'norm' },
      hae2: { fam: true, hives: false, acei: false, h1: false, attack: false, c1ag: 'norm', c1fn: 'low', c4c2: 'low', c1q: 'norm' },
      acquired: { fam: false, hives: false, acei: false, h1: false, attack: false, c1ag: 'low', c1fn: 'low', c4c2: 'low', c1q: 'low' },
      hae3: { fam: true, hives: false, acei: false, h1: false, attack: false, c1ag: 'norm', c1fn: 'norm', c4c2: 'norm', c1q: 'norm' },
      acei: { fam: false, hives: false, acei: true, h1: false, attack: true, c1ag: 'norm', c1fn: 'norm', c4c2: 'norm', c1q: 'norm' },
      histamine: { fam: false, hives: true, acei: false, h1: true, attack: true, c1ag: 'norm', c1fn: 'norm', c4c2: 'norm', c1q: 'norm' }
    };

    const state = { ...presets.hae1 };
    let activePreset = 'hae1';

    const evaluate = () => {
      if (state.hives || state.h1) {
        return {
          title: 'Histaminergic / Mast-Cell–Mediated',
          cls: 'ok',
          mediator: 'Histamine & mast cell mediators',
          note: 'Concomitant urticaria/pruritus and responsiveness to H₁ antagonists favor a mast-cell–mediated process rather than C1INH deficiency or ACE inhibitor bradykinin excess.'
        };
      }
      if (state.c1ag === 'low' && state.c1fn === 'low' && state.c4c2 === 'low' && state.c1q === 'low') {
        return {
          title: 'Acquired C1INH Deficiency',
          cls: 'no',
          mediator: 'Bradykinin (sporadic consumption / autoantibody)',
          note: 'Lack of family history plus reduced C1q protein and C1 function alongside low C1INH, C4, and C2 separates acquired C1INH deficiency (lymphoproliferative/autoimmune context) from HAE types 1 and 2.'
        };
      }
      if (state.c1ag === 'low' && state.c1fn === 'low' && state.c4c2 === 'low' && state.c1q === 'norm') {
        return {
          title: 'HAE Type 1 (~85% of SERPING1 HAE)',
          cls: 'no',
          mediator: 'Bradykinin (C1INH antigen deficiency)',
          note: 'Autosomal dominant SERPING1 mutation (1:30,000–80,000). Low C1INH antigen and catalytic function with normal C1q; C4 and C2 are chronically low and drop further during attacks.'
        };
      }
      if (state.c1ag === 'norm' && state.c1fn === 'low' && state.c4c2 === 'low' && state.c1q === 'norm') {
        return {
          title: 'HAE Type 2 (remainder, ~15%)',
          cls: 'no',
          mediator: 'Bradykinin (dysfunctional C1INH protein)',
          note: 'Normal/present C1INH antigen fails the catalytic inhibition assay (low function). C1q remains normal; C4 and C2 are depleted and fall further during acute attacks.'
        };
      }
      if (state.acei && state.c1ag === 'norm' && state.c1fn === 'norm' && state.c4c2 === 'norm' && state.c1q === 'norm') {
        return {
          title: 'ACE Inhibitor–Related Angioedema',
          cls: 'no',
          mediator: 'Bradykinin (delayed degradation)',
          note: 'Occurs in 0.2–0.7% of exposed patients with normal complement levels. Risk factors: Black race, organ transplant, female gender, smoking, increasing age. Expect >24 h duration, no hives/itch, and possible GI involvement.'
        };
      }
      if (state.fam && state.c1ag === 'norm' && state.c1fn === 'norm' && state.c4c2 === 'norm' && state.c1q === 'norm') {
        return {
          title: 'HAE Type 3 (Normal C1INH)',
          cls: 'ok',
          mediator: 'Bradykinin (e.g., mutant factor XII)',
          note: 'Normal complement proteins and C1INH function with family history of nonpruritic, H₁-unresponsive angioedema—often tied to an identifiable genetic mutation such as factor XII.'
        };
      }
      return {
        title: 'Mixed / Unclassified Profile',
        cls: 'ok',
        mediator: 'Check clinical history & repeat assay',
        note: 'This exact combination does not match a single classic Harrison’s pattern. Try one of the phenotype presets or check whether family history, C1q, and C1INH catalytic function align.'
      };
    };

    const drawControls = (focusKey) => {
      ctrl.innerHTML = '';
      const addCheck = (key, label) => {
        const lbl = Site.h('label', { class: 'w-check' });
        const inp = Site.h('input', { type: 'checkbox', 'data-ae-key': key });
        inp.checked = Boolean(state[key]);
        inp.addEventListener('change', () => {
          state[key] = inp.checked;
          activePreset = '';
          drawAll(key);
        });
        lbl.append(inp, Site.h('span', {}, label));
        ctrl.appendChild(lbl);
      };

      addCheck('fam', 'Family history / childhood–adolescent onset');
      addCheck('hives', 'Concomitant urticaria or pruritus');
      addCheck('acei', 'Current ACE inhibitor exposure');
      addCheck('h1', 'Responds to H₁ antagonists');
      addCheck('attack', 'Simulate acute attack state (C4/C2 fall further)');

      const labLabel = Site.h('p', { class: 'w-note', style: 'margin:10px 0 4px;font-weight:600;' }, 'Tap lab markers to toggle Normal / Low:');
      ctrl.appendChild(labLabel);

      const labGroup = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Laboratory marker toggles' });
      [
        ['c1ag', 'C1INH Ag'],
        ['c1fn', 'C1INH Func'],
        ['c4c2', 'C4 & C2'],
        ['c1q', 'C1q / C1']
      ].forEach(([key, title]) => {
        const isLow = state[key] === 'low';
        const btn = Site.h(
          'button',
          { type: 'button', 'data-ae-key': key, 'aria-pressed': isLow ? 'true' : 'false' },
          `${title}: ${isLow ? 'LOW ↓' : 'Normal'}`
        );
        btn.addEventListener('click', () => {
          state[key] = isLow ? 'norm' : 'low';
          activePreset = '';
          drawAll(key);
        });
        labGroup.appendChild(btn);
      });
      ctrl.appendChild(labGroup);

      if (focusKey) {
        const target = ctrl.querySelector(`[data-ae-key="${focusKey}"]`);
        if (target) target.focus();
      }
    };

    const drawOutput = () => {
      const res = evaluate();
      const c4Label = state.c4c2 === 'low' ? (state.attack ? 'FALLING ↓↓' : 'LOW ↓') : 'Normal';
      const bkHigh = !state.hives && !state.h1 && (state.c1fn === 'low' || state.acei || state.fam);
      out.innerHTML =
        `<div class="w-big">${Site.esc(res.title)}</div>` +
        `<p class="w-note" style="margin-top:2px;"><strong>Primary mediator:</strong> ${Site.esc(res.mediator)}</p>` +
        `<div class="ae-marker-grid">` +
        `<div class="ae-tile ${state.c1ag === 'low' ? 'low' : 'norm'}"><span class="ae-k">C1INH Ag</span><span class="ae-v">${state.c1ag === 'low' ? 'LOW ↓' : 'Normal'}</span></div>` +
        `<div class="ae-tile ${state.c1fn === 'low' ? 'low' : 'norm'}"><span class="ae-k">C1INH Func</span><span class="ae-v">${state.c1fn === 'low' ? 'LOW ↓' : 'Normal'}</span></div>` +
        `<div class="ae-tile ${state.c4c2 === 'low' ? 'low' : 'norm'}"><span class="ae-k">C4 / C2</span><span class="ae-v">${c4Label}</span></div>` +
        `<div class="ae-tile ${state.c1q === 'low' ? 'low' : 'norm'}"><span class="ae-k">C1q / C1</span><span class="ae-v">${state.c1q === 'low' ? 'LOW ↓' : 'Normal'}</span></div>` +
        `</div>` +
        `<div class="w-feedback ${res.cls}">${Site.esc(res.note)}${state.attack && state.c4c2 === 'low' ? ' <strong>Attack note:</strong> During attacks, additional C1 activation drives C4 and C2 even lower.' : ''}${bkHigh && state.attack ? ' Bradykinin activity rises.' : ''}</div>`;
    };

    const drawAll = (focusKey) => {
      presetBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.preset === activePreset ? 'true' : 'false'));
      drawControls(focusKey);
      drawOutput();
    };

    presetBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const p = presets[b.dataset.preset];
        if (!p) return;
        Object.assign(state, p);
        activePreset = b.dataset.preset;
        drawAll();
      });
    });

    drawAll();
  })();
});
