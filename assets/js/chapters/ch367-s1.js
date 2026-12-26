/* Slide Lab interactive widgets for Chapter 367: Autoimmunity and Autoimmune Diseases */
Site.ready(() => {
  'use strict';
  const { h, esc, store } = Site;
  const clampPct = (n) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)));

  /* -------------------------------------------------------------------------
     1. Slide Lab: Organ-Specific vs. Systemic AD Explorer & Classifier
        Source: Table 367-1 (verbatim spellings)
     ------------------------------------------------------------------------- */
  (function initAdAtlas() {
    const body = document.querySelector('#w-ad-atlas .w-body');
    if (!body) return;

    const ORGAN = [
      'Hashimoto’s thyroiditis',
      'Graves’ disease',
      'Type 1 diabetes mellitus',
      'Addison’s disease',
      'Pernicious anemia',
      'Celiac disease',
      'Autoimmune hepatitis',
      'Primary biliary cholangitis',
      'Primary sclerosing cholangitis',
      'Vitiligo',
      'Pemphigus and other autoimmune bullous diseases',
      'Multiple sclerosis',
      'Myasthenia gravis',
      'Autoimmune polyglandular syndromes',
      'Autoimmune oophoritis',
      'Autoimmune orchitis',
      'Primary CNS angiitis',
      'Isolated aortitis',
      'Cutaneous arteritis',
      'Cutaneous leukocytoclastic angiitis',
      'Guillain-Barré syndrome',
      'Immune thrombocytopenic purpura',
      'Autoimmune hemolytic anemia',
      'Autoimmune pancreatitis',
      'Dermatitis herpetiformis',
      'Autoimmune autonomic ganglionopathy',
      'Autoimmune encephalitis',
      'Autoimmune inner ear disease',
      'Autoimmune myocarditis',
      'Autoimmune myelofibrosis',
      'Autoimmune retinopathy',
      'Autoimmune sudden sensorineural hearing loss',
      'Chronic inflammatory demyelinating polyneuropathy',
      'Cutaneous lupus'
    ];
    const SYSTEMIC = [
      'Systemic lupus erythematosus',
      'Rheumatoid arthritis',
      'Primary antiphospholipid syndrome',
      'Ankylosing spondylitis',
      'Idiopathic inflammatory myopathies',
      'Sjögren syndrome',
      'Progressive systemic sclerosis',
      'Mixed connective tissue disease',
      'Giant cell arteritis',
      'Takayasu arteritis',
      'Polyarteritis nodosa',
      'ANCA-associated vasculitis',
      'Anti glomerular basement membrane disease',
      'Cryoglobulinemic vasculitis',
      'IgA vasculitis (Henoch-Schönlein)',
      'Hypocomplementemic urticarial vasculitis',
      'Kawasaki disease',
      'Behcet’s disease',
      'Cogan’s syndrome',
      'Psoriasis/psoriatic arthritis',
      'Inflammatory bowel disease',
      'Rheumatic fever',
      'Sarcoidosis',
      'Undifferentiated connective tissue disease'
    ];
    const ALL = [
      ...ORGAN.map((name) => ({ name, cat: 'organ', label: 'Organ-specific' })),
      ...SYSTEMIC.map((name) => ({ name, cat: 'systemic', label: 'Systemic' }))
    ];
    const TRICKY_POOL = [
      'Cutaneous lupus',
      'Systemic lupus erythematosus',
      'Primary CNS angiitis',
      'ANCA-associated vasculitis',
      'Isolated aortitis',
      'Takayasu arteritis',
      'Cutaneous leukocytoclastic angiitis',
      'Rheumatic fever',
      'Sarcoidosis',
      'Cogan’s syndrome',
      'Anti glomerular basement membrane disease',
      'Behcet’s disease',
      'Autoimmune polyglandular syndromes',
      'Immune thrombocytopenic purpura',
      'Cryoglobulinemic vasculitis',
      'Dermatitis herpetiformis'
    ];

    let mode = 'browse';
    let filter = 'all';
    let query = '';
    const saved = store.get('ch367.atlasScore', { right: 0, total: 0 });
    let qIdx = 0;
    let qAnswered = false;
    let currentItem = null;

    const pickItem = () => {
      const name = TRICKY_POOL[qIdx % TRICKY_POOL.length];
      currentItem = ALL.find((d) => d.name === name) || ALL[0];
    };
    pickItem();

    const modeBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Explorer mode' });
    const stage = h('div');

    const renderModeBar = () => {
      modeBar.innerHTML = '';
      [
        ['browse', 'Browse & Filter (58)'],
        ['quiz', 'Classifier Practice']
      ].forEach(([id, label]) => {
        modeBar.append(h('button', {
          type: 'button',
          'aria-pressed': String(mode === id),
          onclick: () => {
            mode = id;
            renderModeBar();
            renderStage();
          }
        }, label));
      });
    };

    const renderBrowse = () => {
      const search = h('input', {
        type: 'search',
        class: 'w-input',
        placeholder: 'Filter Table 367-1 diseases (e.g., angiitis, lupus, thyroid)…',
        'aria-label': 'Filter Table 367-1 diseases',
        value: query,
        style: 'flex:1 1 220px; min-width:0;'
      });
      const chips = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Category filter' });
      const countNote = h('p', { class: 'w-note', 'aria-live': 'polite' });
      const list = h('div', { class: 'ad-list' });

      const paintList = () => {
        const q = query.trim().toLowerCase();
        const hits = ALL.filter((d) => (filter === 'all' || d.cat === filter) && (!q || d.name.toLowerCase().includes(q)));
        countNote.textContent = `Showing ${hits.length} of ${ALL.length} Table 367-1 diseases (${ORGAN.length} organ-specific, ${SYSTEMIC.length} systemic).`;
        list.innerHTML = '';
        if (!hits.length) {
          list.append(h('p', { class: 'w-note' }, 'No matching disease in Table 367-1. Clear your search filter to see all 58 entries.'));
          return;
        }
        hits.forEach((d) => {
          list.append(h('div', { class: 'ad-pill', 'data-cat': d.cat },
            h('span', {}, d.name),
            h('span', { class: 'ad-tag' }, d.cat === 'organ' ? 'Organ' : 'Systemic')
          ));
        });
      };

      const paintChips = () => {
        chips.innerHTML = '';
        [
          ['all', `All (${ALL.length})`],
          ['organ', `Organ-specific (${ORGAN.length})`],
          ['systemic', `Systemic (${SYSTEMIC.length})`]
        ].forEach(([id, label]) => {
          chips.append(h('button', {
            type: 'button',
            'aria-pressed': String(filter === id),
            onclick: () => {
              filter = id;
              paintChips();
              paintList();
            }
          }, label));
        });
      };

      search.addEventListener('input', () => {
        query = search.value;
        paintList();
      });

      paintChips();
      paintList();
      stage.append(h('div', { class: 'ad-toolbar' }, search), chips, countNote, list);
    };

    const renderQuiz = () => {
      const box = h('div', { class: 'quiz-stage' });
      const scoreText = h('p', { class: 'w-note', 'aria-live': 'polite' },
        `Practice score (saved): ${saved.right} / ${saved.total} (${saved.total ? clampPct((saved.right / saved.total) * 100) : 0}%) · Item ${(qIdx % TRICKY_POOL.length) + 1} of ${TRICKY_POOL.length}`);
      const prompt = h('div', { class: 'quiz-prompt' }, currentItem.name);
      const hint = h('p', { class: 'w-note' }, 'According to Table 367-1, how is this condition categorized?');
      const fb = h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
      const nextBtn = h('button', {
        type: 'button',
        class: 'btn',
        hidden: true,
        style: 'margin-top:10px;',
        onclick: () => {
          qIdx += 1;
          qAnswered = false;
          pickItem();
          renderStage();
        }
      }, 'Next disease →');

      const btns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Classify disease' });
      const answer = (choice) => {
        if (qAnswered) return;
        qAnswered = true;
        const ok = choice === currentItem.cat;
        saved.total += 1;
        if (ok) saved.right += 1;
        store.set('ch367.atlasScore', saved);
        fb.hidden = false;
        fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fb.textContent = (ok ? 'Correct — ' : 'Not quite — ') +
          `${currentItem.name} is listed under ${currentItem.label.toUpperCase()} AD in Table 367-1.`;
        scoreText.textContent = `Practice score (saved): ${saved.right} / ${saved.total} (${clampPct((saved.right / saved.total) * 100)}%) · Item ${(qIdx % TRICKY_POOL.length) + 1} of ${TRICKY_POOL.length}`;
        btns.querySelectorAll('button').forEach((b) => {
          b.setAttribute('aria-pressed', String(b.dataset.cat === choice));
          b.disabled = true;
        });
        nextBtn.hidden = false;
      };

      [
        ['organ', 'Organ-specific AD'],
        ['systemic', 'Systemic AD']
      ].forEach(([cat, label]) => {
        btns.append(h('button', {
          type: 'button',
          'data-cat': cat,
          'aria-pressed': 'false',
          onclick: () => answer(cat)
        }, label));
      });

      const resetBtn = h('button', {
        type: 'button',
        class: 'btn',
        style: 'margin-top:10px; margin-left:6px;',
        onclick: () => {
          saved.right = 0;
          saved.total = 0;
          store.set('ch367.atlasScore', saved);
          qIdx = 0;
          qAnswered = false;
          pickItem();
          renderStage();
        }
      }, 'Reset score');

      box.append(scoreText, prompt, hint, btns, fb, h('div', {}, nextBtn, resetBtn));
      stage.append(box);
    };

    const renderStage = () => {
      stage.innerHTML = '';
      if (mode === 'browse') renderBrowse();
      else renderQuiz();
    };

    body.innerHTML = '';
    body.append(modeBar, stage);
    renderModeBar();
    renderStage();
  })();

  /* -------------------------------------------------------------------------
     2. Slide Lab: Shared Risk-Gene Pleiotropy Explorer (Table 367-2)
     ------------------------------------------------------------------------- */
  (function initGeneMatrix() {
    const body = document.querySelector('#w-gene-matrix .w-body');
    if (!body) return;

    const ROWS = [
      { gene: 'HLA-DRB1', raw: 'MS, RA, T1DM, JIA, IIM, IBD, Graves’ disease, Hashimoto’s thyroiditis, Addison’s disease', tags: ['MS', 'RA', 'T1DM', 'JIA', 'IIM', 'IBD', 'Graves’ disease', 'Hashimoto’s thyroiditis', 'Addison’s disease'] },
      { gene: 'PTPN22', raw: 'SLE, RA, JIA, T1DM, vasculitides, autoimmune thyroid diseases, vitiligo', tags: ['SLE', 'RA', 'JIA', 'T1DM', 'vasculitides', 'autoimmune thyroid diseases', 'vitiligo'] },
      { gene: 'IL2/IL2R', raw: 'MS, RA, celiac disease, T1DM, psoriasis', tags: ['MS', 'RA', 'celiac disease', 'T1DM', 'psoriasis'] },
      { gene: 'IL10', raw: 'SLE, RA, MS, psoriasis', tags: ['SLE', 'RA', 'MS', 'psoriasis'] },
      { gene: 'IL6', raw: 'RA, SLE, vasculitis, JIA', tags: ['RA', 'SLE', 'vasculitis', 'JIA'] },
      { gene: 'IL17A', raw: 'SLE, RA, MS, spondyloarthropathies', tags: ['SLE', 'RA', 'MS', 'spondyloarthropathies'] },
      { gene: 'IL23A', raw: 'Graves’ disease, psoriasis, IBD, MS', tags: ['Graves’ disease', 'psoriasis', 'IBD', 'MS'] },
      { gene: 'TNF', raw: 'SLE, RA, ankylosing spondylitis', tags: ['SLE', 'RA', 'ankylosing spondylitis'] },
      { gene: 'IFNG', raw: 'SLE, RA, MS', tags: ['SLE', 'RA', 'MS'] },
      { gene: 'FOXP3', raw: 'T1DM, autoimmune thyroid disease, MS', tags: ['T1DM', 'autoimmune thyroid disease', 'MS'] },
      { gene: 'MIF', raw: 'RA, MS, SLE', tags: ['RA', 'MS', 'SLE'] },
      { gene: 'STAT4', raw: 'RA, SLE, primary Sjögren syndrome', tags: ['RA', 'SLE', 'primary Sjögren syndrome'] },
      { gene: 'IL33', raw: 'RA, ankylosing spondylitis,', tags: ['RA', 'ankylosing spondylitis'] },
      { gene: 'TLR7', raw: 'SLE', tags: ['SLE'] },
      { gene: 'HLA-B', raw: 'Ankylosing spondylitis', tags: ['ankylosing spondylitis'] },
      { gene: 'C4A', raw: 'SLE', tags: ['SLE'] }
    ];
    const MAX_COUNT = 9;
    const DISEASES = [
      'SLE', 'RA', 'MS', 'T1DM', 'JIA', 'IBD', 'psoriasis',
      'ankylosing spondylitis', 'Graves’ disease', 'primary Sjögren syndrome', 'vitiligo'
    ];

    let view = 'gene';
    let selectedGene = 'HLA-DRB1';
    let selectedDisease = 'SLE';

    const modeBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Lookup mode' });
    const chips = h('div', { class: 'gm-chips', role: 'group', 'aria-label': 'Select gene or disease' });
    const readout = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const barsWrap = h('div', { style: 'margin-top:12px;' });

    const renderMode = () => {
      modeBar.innerHTML = '';
      [
        ['gene', 'Filter by Gene (16)'],
        ['disease', 'Filter by Disease (11)']
      ].forEach(([id, label]) => {
        modeBar.append(h('button', {
          type: 'button',
          'aria-pressed': String(view === id),
          onclick: () => {
            view = id;
            renderAll();
          }
        }, label));
      });
    };

    const renderChips = () => {
      chips.innerHTML = '';
      if (view === 'gene') {
        ROWS.forEach((r) => {
          const btn = h('button', {
            type: 'button',
            class: 'gm-chip',
            'aria-pressed': String(selectedGene === r.gene),
            onclick: () => {
              selectedGene = r.gene;
              renderAll();
            }
          }, h('em', {}, r.gene));
          chips.append(btn);
        });
      } else {
        DISEASES.forEach((dis) => {
          const btn = h('button', {
            type: 'button',
            class: 'gm-chip',
            'aria-pressed': String(selectedDisease === dis),
            onclick: () => {
              selectedDisease = dis;
              renderAll();
            }
          }, dis);
          chips.append(btn);
        });
      }
    };

    const renderReadout = () => {
      readout.innerHTML = '';
      if (view === 'gene') {
        const row = ROWS.find((r) => r.gene === selectedGene) || ROWS[0];
        readout.append(
          h('div', { class: 'w-big', html: `<em>${esc(row.gene)}</em> · ${row.tags.length} ${row.tags.length === 1 ? 'association' : 'associations'}` }),
          h('p', { class: 'w-note' }, `Table 367-2 associations: ${row.raw}`),
          h('p', { class: 'w-note' }, 'Context: MZ twin concordance is 15–30% vs <5% in DZ twins (T1DM, RA, MS, SLE); environmental hits and epigenetics push susceptibility into overt AD.')
        );
      } else {
        const hitGenes = ROWS.filter((r) => r.tags.some((t) => t.toLowerCase() === selectedDisease.toLowerCase()));
        readout.append(
          h('div', { class: 'w-big' }, `${selectedDisease} · ${hitGenes.length} Table 367-2 ${hitGenes.length === 1 ? 'locus' : 'loci'}`),
          h('p', {
            class: 'w-note',
            html: hitGenes.length
              ? 'Associated genes: ' + hitGenes.map((g) => `<em>${esc(g.gene)}</em>`).join(', ')
              : 'No exact match.'
          }),
          h('p', { class: 'w-note' }, 'Note: Exact label wording follows Table 367-2 (e.g., “autoimmune thyroid disease(s)”, “vasculitis/vasculitides”, “spondyloarthropathies” are separate labels in the table).')
        );
      }
    };

    const renderBars = () => {
      barsWrap.innerHTML = '';
      barsWrap.append(h('p', { class: 'w-note', style: 'margin-bottom:6px; font-weight:600;' }, 'Number of listed disease associations per gene (Table 367-2, sorted high → low):'));
      ROWS.forEach((r) => {
        const isHit = view === 'gene'
          ? r.gene === selectedGene
          : r.tags.some((t) => t.toLowerCase() === selectedDisease.toLowerCase());
        const pct = clampPct((r.tags.length / MAX_COUNT) * 100);
        barsWrap.append(h('div', { class: 'gm-bar-row' + (isHit ? ' is-hit' : '') },
          h('span', { html: `<em>${esc(r.gene)}</em>` }),
          h('span', { class: 'gm-track', 'aria-hidden': 'true' },
            h('span', { class: 'gm-fill', style: `width:${pct}%` })
          ),
          h('span', { class: 'tnum', style: 'text-align:right;' }, String(r.tags.length))
        ));
      });
    };

    const renderAll = () => {
      renderMode();
      renderChips();
      renderReadout();
      renderBars();
    };

    body.innerHTML = '';
    body.append(modeBar, chips, readout, barsWrap);
    renderAll();
  })();

  /* -------------------------------------------------------------------------
     3. Slide Lab: Aberrant Cell Death → Nucleic Acid Sensing Circuit
     ------------------------------------------------------------------------- */
  (function initInnateCascade() {
    const body = document.querySelector('#w-innate-cascade .w-body');
    if (!body) return;

    const SCENARIOS = {
      steady: {
        label: 'Steady-State Containment',
        summary: 'Self-nucleic acids remain unstable, inhibitory DNA sequences dampen TLR signaling, and TLR-7–9 stay sequestered inside endosomes. Dying cells are engulfed cleanly without triggering overt autoimmunity.',
        states: ['normal', 'good', 'good', 'normal', 'normal']
      },
      comp: {
        label: 'Complement Deficiency',
        summary: 'Deficiencies of complement pathway components impair clearance of dying cells (linked to high SLE frequency). Prolonged exposure of modified intracellular autoAgs promotes secondary necrosis and IC-driven injury.',
        states: ['warn', 'bad', 'bad', 'warn', 'bad']
      },
      nuclease: {
        label: 'Delayed Phagocytosis / Nuclease Failure',
        summary: 'Genetic or acquired defects in apoptotic engulfment or intracellular/extracellular nucleases prolong self-DNA/RNA survival, causing secondary necrosis and cytosolic/endosomal sensor activation.',
        states: ['warn', 'bad', 'bad', 'bad', 'warn']
      },
      netosis: {
        label: 'NETosis Oxidation',
        summary: 'Dysregulated NETosis (implicated in SLE, AAV, IIM, primary APS, and RA) exposes modified nucleic acids and granule proteins. Oxidation by ROS or enzymes prolongs RNA/DNA half-life and blocks degradation.',
        states: ['bad', 'warn', 'bad', 'bad', 'bad']
      }
    };

    const NODES = [
      { id: 'n1', short: '1. Cell Death', title: '1. Insults & Dysregulated Cell Death', text: 'UV light, infections, and tissue injury increase cell death ("fueling the fire"). Beyond apoptosis, dysregulated pyroptosis, necroptosis, and NETosis externalize intracellular autoAgs.' },
      { id: 'n2', short: '2. Clearance', title: '2. Dead-Cell Clearance & Safeguards', text: 'Steady-state barriers include instability of self-nucleic acids, inhibitory DNA sequences, endosomal sequestration of TLRs, complement-assisted engulfment by phagocytes, and intracellular/extracellular nucleases.' },
      { id: 'n3', short: '3. Sensors', title: '3. Nucleic Acid Sensors (TLR-7–9 & Cytosolic)', text: 'Endosomal TLR-7 detects ssRNA and TLR-9 detects unmethylated CpG motifs. Cytosolic DNA/RNA sensors also detect self-nucleic acids including mitochondrial DNA (mtDNA).' },
      { id: 'n4', short: '4. Innate Drive', title: '4. Type I IFN, Inflammasome & Trained Immunity', text: 'Sensor activation triggers type I IFN synthesis (notably plasmacytoid DCs), inflammasome assembly, inflammatory monocyte/macrophage activation, LDGs/NETs, and chromatin-reprogrammed trained immunity.' },
      { id: 'n5', short: '5. Adaptive Break', title: '5. AutoAbs, Immune Complexes & Tissue Damage', text: 'Externalized, modified DNA/RNA and autoAgs drive adaptive loss of tolerance, autoAb production, and immune complex (IC) deposition that stimulates immune and stromal cells across target organs.' }
    ];

    let activeScen = 'steady';
    let activeNode = 1;

    const scenBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Pathway simulation scenario' });
    const nodeBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Inspect circuit stage', style: 'margin-top:8px;' });
    const svgWrap = h('div', { class: 'ic-svg-wrap' });
    const out = h('div', { class: 'w-out', 'aria-live': 'polite', style: 'margin-top:10px;' });

    const colorFor = (state) => {
      if (state === 'good') return { fill: 'var(--good-soft)', stroke: 'var(--good)' };
      if (state === 'bad') return { fill: 'var(--bad-soft)', stroke: 'var(--bad)' };
      if (state === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
      return { fill: 'var(--surface)', stroke: 'var(--line-strong)' };
    };

    const svgNS = 'http://www.w3.org/2000/svg';
    const makeEl = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    };

    const svg = makeEl('svg', {
      class: 'w-svg',
      viewBox: '0 0 650 132',
      role: 'img',
      'aria-label': 'Five-stage innate nucleic-acid sensing pathway'
    });
    const rectEls = [];
    const textLabelEls = [];

    NODES.forEach((n, i) => {
      const x = 10 + i * 128;
      if (i < NODES.length - 1) {
        svg.appendChild(makeEl('line', {
          x1: x + 114, y1: 66, x2: x + 128, y2: 66,
          stroke: 'var(--line-strong)', 'stroke-width': 2
        }));
        svg.appendChild(makeEl('polygon', {
          points: `${x + 123},61 ${x + 129},66 ${x + 123},71`,
          fill: 'var(--line-strong)'
        }));
      }
      const g = makeEl('g', {
        class: 'ic-node',
        role: 'button',
        tabindex: '0',
        'aria-label': n.title
      });
      const rect = makeEl('rect', {
        x, y: 20, width: 114, height: 92, rx: 2,
        fill: 'var(--surface)', stroke: 'var(--line-strong)', 'stroke-width': 2
      });
      const num = makeEl('text', {
        x: x + 57, y: 46, 'text-anchor': 'middle',
        'font-size': 11, 'font-family': 'var(--font-mono)', fill: 'var(--muted)'
      });
      num.textContent = `STAGE 0${i + 1}`;
      const label = makeEl('text', {
        x: x + 57, y: 70, 'text-anchor': 'middle',
        'font-size': 12.5, 'font-weight': 700, fill: 'var(--ink)'
      });
      label.textContent = n.short.replace(/^\d+\.\s*/, '');
      const stateTag = makeEl('text', {
        x: x + 57, y: 94, 'text-anchor': 'middle',
        'font-size': 10.5, 'font-family': 'var(--font-mono)', fill: 'var(--ink-soft)'
      });

      g.appendChild(rect);
      g.appendChild(num);
      g.appendChild(label);
      g.appendChild(stateTag);
      g.addEventListener('click', () => { activeNode = i; paint(); });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activeNode = i;
          paint();
        }
      });
      svg.appendChild(g);
      rectEls.push(rect);
      textLabelEls.push(stateTag);
    });
    svgWrap.append(svg);

    const paint = () => {
      const scen = SCENARIOS[activeScen];
      scenBar.innerHTML = '';
      Object.entries(SCENARIOS).forEach(([id, s]) => {
        scenBar.append(h('button', {
          type: 'button',
          'aria-pressed': String(activeScen === id),
          onclick: () => { activeScen = id; paint(); }
        }, s.label));
      });

      nodeBtns.innerHTML = '';
      NODES.forEach((n, i) => {
        nodeBtns.append(h('button', {
          type: 'button',
          'aria-pressed': String(activeNode === i),
          onclick: () => { activeNode = i; paint(); }
        }, n.short));
      });

      scen.states.forEach((st, i) => {
        const pal = colorFor(st);
        rectEls[i].setAttribute('fill', pal.fill);
        rectEls[i].setAttribute('stroke', activeNode === i ? 'var(--accent)' : pal.stroke);
        rectEls[i].setAttribute('stroke-width', activeNode === i ? '3.5' : '2');
        textLabelEls[i].textContent = st === 'good' ? 'CONTAINED' : st === 'bad' ? 'DISRUPTED' : st === 'warn' ? 'AMPLIFIED' : 'BASELINE';
      });

      const node = NODES[activeNode];
      out.innerHTML = '';
      out.append(
        h('div', { class: 'w-big' }, scen.label),
        h('p', { class: 'w-note' }, scen.summary),
        h('p', { style: 'margin:8px 0 0; font-size:0.93rem;' },
          h('strong', {}, node.title + ': '),
          node.text
        )
      );
    };

    body.innerHTML = '';
    body.append(scenBar, svgWrap, nodeBtns, out);
    paint();
  })();

  /* -------------------------------------------------------------------------
     4. Slide Lab: AutoAb Mechanism Matcher & Cytokine Target Filter
     ------------------------------------------------------------------------- */
  (function initAutoAbMatcher() {
    const body = document.querySelector('#w-autoab-matcher .w-body');
    if (!body) return;

    const DRILLS = [
      {
        ab: 'Anti-TSHR (Graves’ disease)',
        answer: 0,
        options: [
          'Targets TSHR on thyroid cells, leading to enhanced thyroid hormone synthesis',
          'Antagonizes postsynaptic receptor signaling, causing muscle weakness',
          'Crosses placenta to induce congenital heart block',
          'Triggers neutrophil NET formation and endothelial cell damage'
        ],
        explain: 'Table 367-3: Anti-TSHR Abs stimulate TSHR on thyroid cells, enhancing thyroid hormone synthesis (and Graves’ ophthalmopathy).'
      },
      {
        ab: 'Anti-acetylcholine receptor (Myasthenia gravis)',
        answer: 2,
        options: [
          'Stimulates hormone secretion from endocrine target cells',
          'Fixes complement to gastric parietal cells reducing intrinsic factor',
          'Antagonizes the acetylcholine receptor on postsynaptic muscle membranes',
          'Promotes basal membrane kidney and lung injury via anti-type IV collagen'
        ],
        explain: 'Table 367-3 & prose: Anti-AChR (along with MuSK and other postsynaptic receptors) disrupts/antagonizes receptor signaling, causing muscle weakness.'
      },
      {
        ab: 'IgG anti-Ro (Sjögren syndrome / SLE)',
        answer: 1,
        options: [
          'Marks statin-induced myositis in older adults',
          'Crosses the placenta and damages the fetal heart, inducing neonatal lupus and congenital heart block',
          'Precedes primary biliary cholangitis targeting pyruvate dehydrogenase complex',
          'Causes hyperthyroidism via cryptic MHC II–TSHR epitopes'
        ],
        explain: 'Table 367-3: IgG anti-Ro Abs cross the placenta from SLE or Sjögren mothers, causing neonatal lupus and congenital heart block.'
      },
      {
        ab: 'Anti-MPO / Anti-PR3 (ANCA-associated vasculitis)',
        answer: 3,
        options: [
          'Destroys pancreatic β cells producing insulin',
          'Neutralizes intrinsic factor in the stomach lumen',
          'Activates osteoclasts to cause RA bone erosions exclusively',
          'Induces NETs, activates neutrophils, and damages endothelial cells'
        ],
        explain: 'Table 367-3: Anti-myeloperoxidase and anti-proteinase 3 promote NET induction, neutrophil activation, and endothelial cell damage.'
      },
      {
        ab: 'Anti-type IV collagen Abs (Goodpasture’s disease)',
        answer: 0,
        options: [
          'Targets basement membrane to promote kidney and lung injury',
          'Induces type I IFNs via plasmacytoid DCs and RNP immune complexes',
          'Associates with inclusion body myositis',
          'Directly blocks acetylcholine release in Lambert-Eaton syndrome'
        ],
        explain: 'Table 367-3: Anti-type IV collagen Abs target the basal membrane and promote kidney and lung injury.'
      },
      {
        ab: 'Anti-TIF1γ (Adult IIM)',
        answer: 2,
        options: [
          'Statin-induced myositis',
          'Inclusion body myositis',
          'Myositis-associated cancer',
          'Neonatal lupus congenital heart block'
        ],
        explain: 'Ch 367 prose: In adult IIM, anti-TIF1γ is associated with myositis-associated cancer, anti-HMGCR with statin-induced myositis, and anti-cN1A with inclusion body myositis.'
      },
      {
        ab: 'Anti-HMGCR (Adult IIM)',
        answer: 1,
        options: [
          'Primary biliary cholangitis',
          'Statin-induced myositis',
          'Myositis-associated cancer',
          'Inclusion body myositis'
        ],
        explain: 'Ch 367 prose: Anti-HMGCR Abs are associated with statin-induced myositis.'
      },
      {
        ab: 'Anti-cN1A (Adult IIM)',
        answer: 3,
        options: [
          'Graves’ ophthalmopathy',
          'Pernicious anemia',
          'Statin-induced myositis',
          'Inclusion body myositis'
        ],
        explain: 'Ch 367 prose: Anti-cN1A Abs are associated with inclusion body myositis.'
      },
      {
        ab: 'ACPA (Rheumatoid arthritis — prose)',
        answer: 0,
        options: [
          'Detected up to a decade pre-diagnosis; activates macrophages, synovial fibroblasts, osteoclasts, and NETs',
          'Seen exclusively in drug-induced lupus and clears after stopping the drug',
          'Cross-reacts with group A Streptococcus M-protein to cause chorea',
          'Targets pyruvate dehydrogenase complex in bile ducts'
        ],
        explain: 'Ch 367 prose: ACPAs are highly specific for RA, appear up to a decade pre-diagnosis, and directly promote macrophage, synovial fibroblast, and osteoclast activation plus NET formation.'
      },
      {
        ab: 'Anti-parietal cell / H+/K+-ATPase (printed as H+/K+-ATP; Pernicious anemia)',
        answer: 1,
        options: [
          'Present in <20% of patients; increases acid secretion',
          'Present in 70–90% of patients; impairs intrinsic factor secretion causing B12 deficiency',
          'Targets cardiac myosin in acute viral myocarditis',
          'Induces ROS-driven lung fibrosis in systemic sclerosis'
        ],
        explain: 'Ch 367 prose & Table 367-3: 70–90% of pernicious anemia patients have autoAbs targeting gastric parietal cells (H+/K+-ATPase; printed as H+/K+-ATP in the book), impairing intrinsic factor secretion.'
      }
    ];

    const TARGETS = [
      { group: 'tnf', title: 'TNF blockade', detail: 'Highly effective in significant percentages of patients with RA, psoriasis, seronegative spondyloarthropathies, and IBD.' },
      { group: 'ifn', title: 'JAK inhibitors (downstream of type I IFNs)', detail: 'Used in RA, psoriatic arthritis, IBD, SLE, and primary Sjögren syndrome, plus organ-specific vitiligo and alopecia areata.' },
      { group: 'ifn', title: 'Anti–type I IFN receptor / anti–type I IFN', detail: 'Being used in the clinic or tested in clinical trials for type I IFN–driven autoimmunity.' },
      { group: 'tcell', title: 'IL-17, IL-23, IL-12/23, and IFN-γ blockade', detail: 'Target aberrant T-cell responses and their downstream effects; available for use or in development.' },
      { group: 'bcell', title: 'Anti-CD19, anti-CD20, and anti-BLys', detail: 'Target abnormal B-cell and plasma cell responses; approved for SLE, RA, and/or AAV or tested in clinical trials.' }
    ];

    let tab = 'drill';
    let idx = 0;
    let answered = false;
    let targetFilter = 'all';
    const saved = store.get('ch367.autoAbScore', { right: 0, total: 0 });

    const tabBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'AutoAb lab view' });
    const stage = h('div', { class: 'am-panel' });

    const paintTabs = () => {
      tabBar.innerHTML = '';
      [
        ['drill', 'AutoAb Mechanism Drill (10)'],
        ['targets', 'Cytokine & Cell Targets']
      ].forEach(([id, label]) => {
        tabBar.append(h('button', {
          type: 'button',
          'aria-pressed': String(tab === id),
          onclick: () => { tab = id; paintTabs(); paintStage(); }
        }, label));
      });
    };

    const paintDrill = () => {
      const item = DRILLS[idx % DRILLS.length];
      const card = h('div', { class: 'am-card' });
      const meta = h('p', { class: 'w-note', 'aria-live': 'polite' },
        `Case ${(idx % DRILLS.length) + 1} of ${DRILLS.length} · Score (saved): ${saved.right} / ${saved.total}`);
      const title = h('div', { class: 'w-big', style: 'margin:4px 0 10px;' }, item.ab);
      const opts = h('div', { style: 'display:grid; gap:7px;' });
      const fb = h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
      const nextBtn = h('button', {
        type: 'button',
        class: 'btn',
        hidden: true,
        style: 'margin-top:10px;',
        onclick: () => { idx += 1; answered = false; paintStage(); }
      }, 'Next autoantibody →');
      const resetBtn = h('button', {
        type: 'button',
        class: 'btn',
        style: 'margin-top:10px; margin-left:6px;',
        onclick: () => {
          saved.right = 0; saved.total = 0;
          store.set('ch367.autoAbScore', saved);
          idx = 0; answered = false; paintStage();
        }
      }, 'Reset score');

      item.options.forEach((opt, i) => {
        opts.append(h('button', {
          type: 'button',
          class: 'btn',
          style: 'text-align:left; justify-content:flex-start; white-space:normal;',
          'aria-pressed': 'false',
          onclick: () => {
            if (answered) return;
            answered = true;
            const ok = i === item.answer;
            saved.total += 1;
            if (ok) saved.right += 1;
            store.set('ch367.autoAbScore', saved);
            fb.hidden = false;
            fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
            fb.textContent = (ok ? 'Correct. ' : 'Review: ') + item.explain;
            meta.textContent = `Case ${(idx % DRILLS.length) + 1} of ${DRILLS.length} · Score (saved): ${saved.right} / ${saved.total}`;
            opts.querySelectorAll('button').forEach((b, bi) => {
              b.setAttribute('aria-pressed', String(bi === i));
              b.disabled = true;
            });
            nextBtn.hidden = false;
          }
        }, opt));
      });

      card.append(meta, title, opts, fb, h('div', {}, nextBtn, resetBtn));
      stage.append(card);
    };

    const paintTargets = () => {
      const filters = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter therapeutic axis' });
      const list = h('div', { class: 'am-list' });
      const paintList = () => {
        list.innerHTML = '';
        TARGETS.filter((t) => targetFilter === 'all' || t.group === targetFilter).forEach((t) => {
          list.append(h('div', { class: 'am-item' },
            h('strong', { style: 'display:block; margin-bottom:4px;' }, t.title),
            h('span', { class: 'w-note', style: 'display:block;' }, t.detail)
          ));
        });
      };
      [
        ['all', 'All Axes'],
        ['tnf', 'TNF'],
        ['ifn', 'Type I IFN / JAK'],
        ['tcell', 'T-Cell Cytokines'],
        ['bcell', 'B-Cell / Plasma Cell']
      ].forEach(([id, label]) => {
        filters.append(h('button', {
          type: 'button',
          'aria-pressed': String(targetFilter === id),
          onclick: () => {
            targetFilter = id;
            filters.querySelectorAll('button').forEach((b, bi) => b.setAttribute('aria-pressed', String(['all', 'tnf', 'ifn', 'tcell', 'bcell'][bi] === id)));
            paintList();
          }
        }, label));
      });
      paintList();
      stage.append(filters, list);
    };

    const paintStage = () => {
      stage.innerHTML = '';
      if (tab === 'drill') paintDrill();
      else paintTargets();
    };

    body.innerHTML = '';
    body.append(tabBar, stage);
    paintTabs();
    paintStage();
  })();

  /* -------------------------------------------------------------------------
     5. Slide Lab: Trigger Attribution & Iatrogenic Autoimmunity Walkthrough
     ------------------------------------------------------------------------- */
  (function initTriggerLab() {
    const body = document.querySelector('#w-trigger-lab .w-body');
    if (!body) return;

    const CASES = [
      {
        tab: 'Case 1 · Rheumatic Fever',
        tag: 'Infections · Two-Step Reasoning',
        steps: [
          {
            prompt: 'A teenager develops carditis, valvular inflammation, and Sydenham’s chorea after group A Streptococcus pharyngitis. Which initiating mechanism is classically established here?',
            options: [
              'Molecular mimicry: M-protein Abs cross-reacting with myosin, laminin, and neuronal Ags',
              'Microbial superAg activation bypassing Ag receptors completely',
              'Loss of testicular immune privilege exposing sperm autoAgs'
            ],
            answer: 0,
            explain: 'Rheumatic fever is Harrison’s established example of molecular mimicry: Abs to group A Streptococcus M-protein cross-react with cardiac myosin/laminin (carditis/valvular damage) and neuronal Ags (Sydenham’s chorea).'
          },
          {
            prompt: 'Over subsequent months, ongoing Ab deposition causes cell death and new autoAbs emerge against host cardiac epitopes unrelated to the initiating M-protein. Name this mechanism.',
            options: [
              'The hygiene hypothesis',
              'Epitope spreading',
              'Natural unmutated IgM homeostasis'
            ],
            answer: 1,
            explain: 'During epitope spreading, Ab-mediated tissue damage releases new self-Ags, broadening the autoimmune response to self-epitopes distinct from the initiating microbe-specific epitope.'
          }
        ]
      },
      {
        tab: 'Case 2 · Paraneoplastic Encephalitis',
        tag: 'Cancer & Autoimmunity',
        steps: [
          {
            prompt: 'A young woman presents with acute autoimmune encephalitis before any malignancy diagnosis. Which specific autoAb and underlying tumor example are highlighted in Chapter 367?',
            options: [
              'Anti-HMGCR Abs with melanoma',
              'Antihistone Abs with thyroid carcinoma',
              'Abs to N-methyl-D-aspartate glutamate receptor with ovarian cancer'
            ],
            answer: 2,
            explain: 'Chapter 367 specifies encephalitis via Abs to N-methyl-D-aspartate glutamate receptor in women with ovarian cancer. Paraneoplastic syndromes often precede malignancy diagnosis; common associated cancers overall include melanoma, thyroid cancer, and NSCLC.'
          }
        ]
      },
      {
        tab: 'Case 3 · ICI irAE vs. Drug-Induced Lupus',
        tag: 'Iatrogenic Autoimmunity',
        steps: [
          {
            prompt: 'Patient A receives an ICI for NSCLC and develops thyroiditis and colitis. Patient B starts an antiarrhythmic and develops lupus-like arthritis with positive antihistone Abs. Which statement correctly distinguishes their expected course?',
            options: [
              'Patient A’s irAE occurs in <5% of patients and shortens overall survival; Patient B requires lifelong biologic therapy',
              'Patient A’s irAE (seen in up to 85%) may persist after withholding the ICI and immunomodulators without altering overall survival; Patient B often improves on stopping the offending drug',
              'Both conditions are driven primarily by antihistone Abs and always resolve within 48 hours of drug withdrawal'
            ],
            answer: 1,
            explain: 'ICI irAEs affect up to 85% of treated patients (most mild: DM, arthritis, thyroiditis, colitis), can persist even after withholding therapy and using immunomodulators, and do not influence overall survival or time to malignancy progression. In classic drug-induced lupus (antihistone Abs), discontinuation often suffices to abrogate or decrease symptoms.'
          }
        ]
      }
    ];

    let caseIdx = 0;
    let stepIdx = 0;

    const caseBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select clinical case' });
    const stage = h('div');

    const paint = () => {
      caseIdx = Math.max(0, Math.min(CASES.length - 1, caseIdx));
      const cur = CASES[caseIdx];
      stepIdx = Math.max(0, Math.min(cur.steps.length - 1, stepIdx));
      const step = cur.steps[stepIdx];

      caseBar.innerHTML = '';
      CASES.forEach((c, i) => {
        caseBar.append(h('button', {
          type: 'button',
          'aria-pressed': String(caseIdx === i),
          onclick: () => { caseIdx = i; stepIdx = 0; paint(); }
        }, c.tab));
      });

      const box = h('div', { class: 'tl-case-box' },
        h('span', { class: 'tl-step-tag' }, `${cur.tag} · Step ${stepIdx + 1} of ${cur.steps.length}`),
        h('p', { style: 'margin:0; font-weight:600;' }, step.prompt)
      );
      const opts = h('div', { style: 'display:grid; gap:7px;' });
      const fb = h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
      const nextBtn = h('button', {
        type: 'button',
        class: 'btn primary',
        hidden: true,
        style: 'margin-top:10px;',
        onclick: () => {
          const active = CASES[caseIdx] || CASES[0];
          if (stepIdx < active.steps.length - 1) stepIdx += 1;
          else { caseIdx = (caseIdx + 1) % CASES.length; stepIdx = 0; }
          paint();
        }
      }, stepIdx < cur.steps.length - 1 ? 'Next step →' : 'Next case →');

      let locked = false;
      step.options.forEach((label, i) => {
        opts.append(h('button', {
          type: 'button',
          class: 'btn',
          style: 'text-align:left; justify-content:flex-start; white-space:normal;',
          'aria-pressed': 'false',
          onclick: () => {
            if (locked) return;
            locked = true;
            const ok = i === step.answer;
            fb.hidden = false;
            fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
            fb.textContent = (ok ? 'Correct — ' : 'Review — ') + step.explain;
            opts.querySelectorAll('button').forEach((b, bi) => {
              b.setAttribute('aria-pressed', String(bi === i));
              b.disabled = true;
            });
            nextBtn.hidden = false;
          }
        }, label));
      });

      stage.innerHTML = '';
      stage.append(box, opts, fb, nextBtn);
    };

    body.innerHTML = '';
    body.append(caseBar, stage);
    paint();
  })();
});
