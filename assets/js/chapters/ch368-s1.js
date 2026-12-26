/* Interactive Slide Lab widgets for ch368-s1: Systemic Lupus Erythematosus */
Site.ready(() => {
  /* -------------------------------- 1. Type 1 vs Type 2 & Trial-Entry Lab */
  const tc = document.querySelector('#w-type-classifier');
  if (tc) {
    const sorterEl = tc.querySelector('#tc-sorter');
    const items = [
      { id: 'nephritis', label: 'Lupus nephritis', type: '1', note: 'Immune-complex glomerular injury; classic Type 1 finding.' },
      { id: 'fatigue', label: 'Persistent fatigue', type: '2', note: 'Type 2 symptom; less responsive to standard immunosuppression.' },
      { id: 'arthritis', label: 'Inflammatory polyarthritis', type: '1', note: 'Immune-mediated synovitis; classic Type 1 finding.' },
      { id: 'brainfog', label: 'Brain fog / cognitive dysfunction', type: '2', note: 'Type 2 symptom; often persists despite immunosuppression.' },
      { id: 'vasculitis', label: 'Vasculitis', type: '1', note: 'Classic immune-dysregulation Type 1 finding.' },
      { id: 'sleep', label: 'Sleep disturbances & diffuse pain', type: '2', note: 'Type 2 symptoms; distinct from Type 1 organ inflammation.' },
      { id: 'mood', label: 'Depression & anxiety', type: '2', note: 'Grouped under Type 2 symptom burden.' }
    ];
    const answers = {};

    const renderSorter = () => {
      if (!sorterEl) return;
      sorterEl.innerHTML = '';
      let right = 0;
      let tried = 0;
      items.forEach((it) => {
        const chosen = answers[it.id];
        if (chosen) {
          tried += 1;
          if (chosen === it.type) right += 1;
        }
        const row = Site.h('div', { class: 'tc-item' },
          Site.h('div', { class: 'tc-label' }, it.label),
          Site.h('div', { class: 'tc-btns', role: 'group', 'aria-label': `Classify ${it.label}` },
            Site.h('button', {
              type: 'button',
              'aria-pressed': String(chosen === '1'),
              class: chosen === '1' ? (it.type === '1' ? 'is-ok' : 'is-no') : '',
              onclick: () => { answers[it.id] = '1'; renderSorter(); }
            }, 'Type 1'),
            Site.h('button', {
              type: 'button',
              'aria-pressed': String(chosen === '2'),
              class: chosen === '2' ? (it.type === '2' ? 'is-ok' : 'is-no') : '',
              onclick: () => { answers[it.id] = '2'; renderSorter(); }
            }, 'Type 2')
          )
        );
        if (chosen) {
          row.appendChild(Site.h('div', {
            style: 'flex:1 0 100%;font-size:12.5px;color:' + (chosen === it.type ? 'var(--good)' : 'var(--bad)')
          }, (chosen === it.type ? 'Match: ' : 'Re-check: ') + it.note));
        }
        sorterEl.appendChild(row);
      });
      sorterEl.appendChild(Site.h('div', { class: 'tc-summary' },
        `Classified ${tried}/${items.length} · ${right} accurate. Type 1 responds to immunosuppression; Type 2 is less responsive.`
      ));
    };
    renderSorter();

    const ana = tc.querySelector('#tc-ana');
    const biopsy = tc.querySelector('#tc-biopsy');
    const inc = tc.querySelector('#tc-incomplete');
    const pts = tc.querySelector('#tc-pts');
    const ptsOut = tc.querySelector('#tc-pts-out');
    const verdict = tc.querySelector('#tc-verdict');
    const bar = tc.querySelector('#tc-bar');
    const note = tc.querySelector('#tc-note');

    const evalEntry = () => {
      const score = Math.max(0, Math.min(20, Number(pts.value) || 0));
      ptsOut.textContent = String(score);
      const hasAna = Boolean(ana.checked);
      const hasBiopsy = Boolean(biopsy.checked);
      const isInc = Boolean(inc.checked);
      const effectivePts = hasBiopsy ? Math.max(10, score) : score;
      const pct = Math.max(0, Math.min(100, Math.round((effectivePts / 10) * 100)));
      bar.style.width = pct + '%';

      if (!hasAna) {
        verdict.textContent = 'Excluded by EULAR/ACR Gate';
        note.textContent = 'ANA ≥1:80 is required for 2019 EULAR/ACR trial entry. Clinical diagnosis may still be made (~5% of SLE patients are ANA negative and currently underserved in trials).';
      } else if (isInc && !hasBiopsy && score < 10) {
        verdict.textContent = 'Incomplete Lupus · Not Enrolled';
        note.textContent = 'Patients with features of SLE without an established diagnosis (incomplete lupus) are currently excluded from clinical trials; predictive biomarkers remain a research goal.';
      } else if (hasBiopsy) {
        verdict.textContent = 'Meets 2019 EULAR/ACR (≥10 pts)';
        note.textContent = 'With ANA ≥1:80, a renal biopsy showing class III or IV lupus nephritis is the sole single finding that reaches 10 points on its own.';
      } else if (score >= 10) {
        verdict.textContent = `Meets 2019 EULAR/ACR (${score} pts)`;
        note.textContent = 'ANA ≥1:80 plus ≥10 weighted domain points qualifies for trial enrollment. Remember: classification criteria are for trials, not bedside diagnosis.';
      } else {
        verdict.textContent = `Below Threshold (${score} / 10 pts)`;
        note.textContent = 'Needs at least 10 weighted points across clinical/immunologic domains (or class III/IV lupus nephritis on biopsy) alongside ANA ≥1:80.';
      }
    };

    [ana, biopsy, inc].forEach((el) => el && el.addEventListener('change', evalEntry));
    if (pts) pts.addEventListener('input', evalEntry);
    evalEntry();
  }

  /* -------------------------------------- 2. SLE Pathogenesis Cascade Map */
  const pm = document.querySelector('#w-pathogenesis-map');
  if (pm) {
    const stages = {
      genes: {
        title: '1. Genes & Environment',
        summary: 'Environmental triggers act on common susceptibility loci (>150 GWAS hits; 24% MZ vs 2% DZ twin concordance) and epigenetic changes.',
        bullets: [
          'Most common locus: MHC (antigen presentation class I/II, complement components, cytokines).',
          'IFN sensing/metabolism: TLR7, ADAR, IFIH1, SAMHD1, RNASEH2B, TREX1.',
          'Nucleic acid degradation: DNASE1, DNASE1L3; IFN response: IRF5, IRF7, IRF8, STAT4.',
          'Cell-specific: T cell (OX40L), B cell (BANK1, BACH2); monogenic complement: C1Q, C1r, C1s, C2, C4.',
          'Environment: UV light (DNA methylation, keratinocytes), EBV, low SES/toxins (mercury, pesticides, diet), gut microbiome translocation.'
        ]
      },
      debris: {
        title: '2. Debris Excess & Impaired Clearance',
        summary: 'Neutrophil turnover exceeds the capacity of macrophage and dendritic cell clearance pathways.',
        bullets: [
          'SLE neutrophils undergo higher turnover (NETosis/cell death), releasing abundant stimulatory nucleic acids and autoantigens.',
          'Macrophages and dendritic cells show dysregulated complement-mediated phagocytosis and nucleic acid digestion.',
          'Accumulating autoantigens persist long enough to break tolerance instead of being cleared silently.'
        ]
      },
      ifn: {
        title: '3. Plasmacytoid DC & Type 1 IFN Loop',
        summary: 'Nearly half of SLE GWAS loci map to type 1 IFN production or downstream signaling.',
        bullets: [
          'Endosomal nucleic acid sensors and TLRs in plasmacytoid dendritic cells trigger type 1 IFN expression.',
          'Type 1 IFN primes neutrophils for further turnover (self-amplifying loop).',
          'Type 1 IFN sensitizes adaptive T and B cells toward autoreactive responses.'
        ]
      },
      adaptive: {
        title: '4. Autoreactive T & B Cells (Loss of Tolerance)',
        summary: 'Helper T subsets drive expanded B-cell precursors into high-affinity autoantibody-secreting plasma cells while regulatory brakes fail.',
        bullets: [
          'Circulating age-associated B cells (ABCs) expand and mature into autoantibody-secreting plasma cells.',
          'T follicular helper and T peripheral helper cells promote high-affinity pathogenic B-cell differentiation.',
          'T regulatory cells meant to maintain tolerance in both T and B cells are defective in SLE.'
        ]
      },
      tissue: {
        title: '5. Immune Complexes & Monocyte Injury',
        summary: 'Nucleic acid–containing immune complexes deposit in organs and drive chronic inflammation and scarring.',
        bullets: [
          'Autoantibodies complexed with nucleic acid induce more type 1 IFN and inflammatory mediators.',
          'Classical monocytes infiltrate injured tissue following immune-complex deposition.',
          'Nonclassical monocytes patrol the vascular lumen; sustained activation causes inflammation, repair, and eventual fibrosis/scarring.'
        ]
      }
    };

    const svgNodes = Array.from(pm.querySelectorAll('[data-stage]'));
    const btns = Array.from(pm.querySelectorAll('[data-stage-btn]'));
    const titleEl = pm.querySelector('#pm-title');
    const sumEl = pm.querySelector('#pm-summary');
    const listEl = pm.querySelector('#pm-bullets');

    const selectStage = (key) => {
      const data = stages[key];
      if (!data) return;
      titleEl.textContent = data.title;
      sumEl.textContent = data.summary;
      listEl.innerHTML = '';
      data.bullets.forEach((b) => listEl.appendChild(Site.h('li', {}, b)));

      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stageBtn === key)));
      svgNodes.forEach((g) => {
        const active = g.dataset.stage === key;
        const rect = g.querySelector('rect');
        if (rect) {
          rect.setAttribute('fill', active ? 'var(--accent-soft)' : 'var(--surface)');
          rect.setAttribute('stroke', active ? 'var(--accent)' : 'var(--line-strong)');
          rect.setAttribute('stroke-width', active ? '2.6' : '1.8');
        }
      });
    };

    btns.forEach((b) => b.addEventListener('click', () => selectStage(b.dataset.stageBtn)));
    selectStage('genes');
  }

  /* ------------------------------ 3. ISN/RPS LN Class & Biopsy Trigger */
  const ln = document.querySelector('#w-ln-biopsy-explorer');
  if (ln) {
    const classes = {
      I: {
        title: 'Class I · Minimal Mesangial',
        desc: 'Mesangial immune deposits without mesangial cell hypercellularity or leukocyte infiltration (Fig. 368-3).',
        tx: 'Aggressive proliferative-class immunosuppression is generally reserved for class III, IV, or III/IV + V.',
        mes: true, subendo: false, subepi: false, leuk: false
      },
      II: {
        title: 'Class II · Mesangial Proliferative',
        desc: 'Mesangial immune deposits with mesangial cell hypercellularity; no leukocyte infiltration (Fig. 368-3).',
        tx: 'Not included in the aggressive therapy group reserved for class III, IV, or III/IV + V.',
        mes: true, subendo: false, subepi: false, leuk: false
      },
      III: {
        title: 'Class III · Focal Proliferative',
        desc: 'Subendothelial immune deposits visible by light microscopy with mesangial and capillary leukocyte infiltration.',
        tx: 'Aggressive therapy recommended (plus ACEi/ARB kidney protection). Solo class III or IV biopsy reaches 10 points in 2019 EULAR/ACR if ANA ≥1:80.',
        mes: true, subendo: true, subepi: false, leuk: true
      },
      IV: {
        title: 'Class IV · Diffuse Proliferative',
        desc: 'Subendothelial immune deposits with prominent mesangial and capillary leukocyte infiltration.',
        tx: 'Aggressive therapy recommended. In the US, ~20% of patients with class IV lupus nephritis die or develop ESRD within 10 years.',
        mes: true, subendo: true, subepi: false, leuk: true
      },
      V: {
        title: 'Class V · Membranous',
        desc: 'Subepithelial immune deposits along the outer capillary wall with no leukocyte infiltration; ~20% of lupus nephritis patients with significant proteinuria, often nephrotic syndrome.',
        tx: 'Better overall prognosis than class III or IV; pure class V is commonly treated in the setting of significant proteinuria, and all class V patients should be considered for ACEi/ARB.',
        mes: true, subendo: false, subepi: true, leuk: false
      },
      IIIV: {
        title: 'Class III/IV + V · Mixed',
        desc: 'Combines both subepithelial and subendothelial immune deposits with leukocyte infiltration (Fig. 368-3).',
        tx: 'Aggressive combination therapy per EULAR lupus nephritis recommendations, plus ACEi/ARB.',
        mes: true, subendo: true, subepi: true, leuk: true
      }
    };

    const classBtns = Array.from(ln.querySelectorAll('[data-ln]'));
    const titleEl = ln.querySelector('#ln-title');
    const descEl = ln.querySelector('#ln-desc');
    const txEl = ln.querySelector('#ln-tx');
    const gMes = ln.querySelector('#ln-dep-mesangial');
    const gEndo = ln.querySelector('#ln-dep-subendo');
    const gEpi = ln.querySelector('#ln-dep-subepi');
    const gLeuk = ln.querySelector('#ln-leukocytes');

    const drawClass = (key) => {
      const c = classes[key];
      if (!c) return;
      titleEl.textContent = c.title;
      descEl.textContent = c.desc;
      txEl.textContent = c.tx;
      if (gMes) gMes.style.opacity = c.mes ? '1' : '0.12';
      if (gEndo) gEndo.style.opacity = c.subendo ? '1' : '0.08';
      if (gEpi) gEpi.style.opacity = c.subepi ? '1' : '0.08';
      if (gLeuk) gLeuk.style.opacity = c.leuk ? '1' : '0.08';
      classBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ln === key)));
    };
    classBtns.forEach((b) => b.addEventListener('click', () => drawClass(b.dataset.ln)));
    drawClass('IV');

    const upcr = ln.querySelector('#ln-upcr');
    const upcrOut = ln.querySelector('#ln-upcr-out');
    const gfr = ln.querySelector('#ln-gfr');
    const fb = ln.querySelector('#ln-biopsy-fb');
    const drawBiopsy = () => {
      const val = Math.max(0, Number(upcr.value) || 0);
      upcrOut.textContent = val.toFixed(2);
      const decl = Boolean(gfr.checked);
      if (val > 0.5 || decl) {
        const why = (val > 0.5 && decl) ? 'UPCr >0.5 and declining kidney function'
          : val > 0.5 ? `UPCr ${val.toFixed(2)} exceeds 0.5 threshold`
          : 'declining kidney function';
        fb.className = 'w-feedback no';
        fb.textContent = `Biopsy generally prompted (${why}). Repeat biopsy may also be needed if a patient fails to respond to therapy, to evaluate for a change in class.`;
      } else {
        fb.className = 'w-feedback ok';
        fb.textContent = `Below >0.5 UPCr threshold with stable function. Continue screening every 3 months with random UPCr (or 24-h urine protein/Cr), anti-dsDNA, and C3/C4.`;
      }
    };
    upcr.addEventListener('input', drawBiopsy);
    gfr.addEventListener('change', drawBiopsy);
    drawBiopsy();
  }

  /* ------------------------------- 4. Autoantibody Table 368-2 Explorer */
  const si = document.querySelector('#w-serology-interpreter');
  if (si) {
    const abs = [
      { id: 'ana', name: 'ANA', prev: '95%', tags: ['criteria'], desc: 'Titers of 1:80 or higher are considered positive and are sensitive for SLE but not specific.', extra: 'Best screening test; repeated negative immunofluorescence makes SLE unlikely, though ~5% of SLE patients are ANA negative. Entry requirement (≥1:80) for 2019 EULAR/ACR criteria.' },
      { id: 'dsdna', name: 'Anti-dsDNA', prev: '70% (Table) / ~40–60% (text)', tags: ['criteria', 'activity'], desc: 'Higher titers are more specific for SLE. Levels correlate with disease activity and nephritis.', extra: 'Included in 2019 EULAR/ACR criteria (specificity 75–99% in text). Produced by rapidly turning-over short-lived B-cell plasmablasts; track serially with C3/C4.' },
      { id: 'sm', name: 'Anti-Sm', prev: '30%', tags: ['criteria'], desc: 'Most specific autoantibody for SLE and more common in Black and Asian patients. May correlate with CNS manifestations and incidence of nephritis.', extra: 'Most common anti-RBP; included in 2019 EULAR/ACR criteria (specificity 55–100% as printed in prose).' },
      { id: 'rnp', name: 'Anti-RNP', prev: '25%', tags: ['clot'], desc: 'Not SLE-specific. Associated with overlap syndromes and increased risk for pulmonary hypertension. Correlates with high interferon gene signature.', extra: 'Distinct row from Anti–U1-RNP in Table 368-2.' },
      { id: 'ro', name: 'Anti-Ro (SS-A)', prev: '30%', tags: ['skin'], desc: 'Not SLE-specific. Associated with sicca syndrome, neonatal lupus and congenital heart block, and subacute cutaneous lupus.', extra: 'Targets proteins complexed mainly to 60-kDa and 52-kDa RNAs; often seen in ANA-negative SLE.' },
      { id: 'la', name: 'Anti-La (SS-B)', prev: '20%', tags: ['skin'], desc: 'Associated with anti-Ro.', extra: 'Shares overlap with sicca syndrome and other systemic autoimmune diseases.' },
      { id: 'ribp', name: 'Antiribosomal P', prev: '15%', tags: ['activity'], desc: 'May be associated with CNS involvement. Specific for SLE but not sensitive.', extra: 'Low sensitivity limits its use as a screening test.' },
      { id: 'hist', name: 'Antihistone', prev: '70%', tags: ['skin'], desc: 'Associated with drug-induced lupus.', extra: 'See the “Drug-Induced Lupus” section for clinical context.' },
      { id: 'u1rnp', name: 'Anti–U1-RNP', prev: '13%', tags: ['clot'], desc: 'Associated with musculoskeletal and lung impairment.', extra: 'Listed separately from Anti-RNP in Table 368-2.' },
      { id: 'apl', name: 'Antiphospholipid', prev: '50%', tags: ['clot'], desc: 'Includes anticardiolipin, anti–β₂-glycoprotein, and lupus anticoagulant. Arterial or venous thrombosis, pregnancy morbidity and fetal loss, thrombocytopenia. Associated with CNS manifestations, Libman-Sacks endocarditis, hypertension, pulmonary hypertension.', extra: 'IgG/IgM/IgA anticardiolipin and anti-β₂GP-1 plus lupus anticoagulant (typically dRVVT); IgG, IgA, and lupus anticoagulant carry key thrombotic links.' }
    ];

    const modeBtns = Array.from(si.querySelectorAll('[data-si-mode]'));
    const abPane = si.querySelector('#si-ab-pane');
    const qPane = si.querySelector('#si-q-pane');
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.siMode;
        modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (abPane) abPane.hidden = mode !== 'ab';
        if (qPane) qPane.hidden = mode !== 'quarterly';
      });
    });

    const filterBtns = Array.from(si.querySelectorAll('[data-si-filter]'));
    const btnGrid = si.querySelector('#si-buttons');
    const prevEl = si.querySelector('#si-prev');
    const nameEl = si.querySelector('#si-name');
    const descEl = si.querySelector('#si-desc');
    const extraEl = si.querySelector('#si-extra');
    let activeFilter = 'all';
    let selectedId = 'dsdna';

    const showAb = (id) => {
      const a = abs.find((x) => x.id === id) || abs[0];
      selectedId = a.id;
      prevEl.textContent = `Prevalence: ${a.prev}`;
      nameEl.textContent = a.name;
      descEl.textContent = a.desc;
      extraEl.textContent = a.extra;
      Array.from(btnGrid.querySelectorAll('button')).forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.ab === selectedId));
      });
    };

    const renderGrid = () => {
      btnGrid.innerHTML = '';
      const list = activeFilter === 'all' ? abs : abs.filter((a) => a.tags.includes(activeFilter));
      if (!list.some((x) => x.id === selectedId) && list[0]) selectedId = list[0].id;
      list.forEach((a) => {
        const b = Site.h('button', {
          type: 'button',
          class: 'si-ab-btn',
          'data-ab': a.id,
          'aria-pressed': String(a.id === selectedId),
          onclick: () => showAb(a.id)
        }, a.name, Site.h('span', {}, a.prev.split(' ')[0]));
        btnGrid.appendChild(b);
      });
      showAb(selectedId);
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.siFilter || 'all';
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderGrid();
      });
    });
    renderGrid();

    const qChecks = Array.from(si.querySelectorAll('.si-q-chk'));
    const qCount = si.querySelector('#si-q-count');
    const qBar = si.querySelector('#si-q-bar');
    const qNote = si.querySelector('#si-q-note');
    const drawQ = () => {
      const coreTotal = qChecks.filter((c) => c.dataset.core === '1').length;
      const coreDone = qChecks.filter((c) => c.dataset.core === '1' && c.checked).length;
      const optDone = qChecks.some((c) => c.dataset.core === '0' && c.checked);
      if (qCount) qCount.textContent = `${coreDone} / ${coreTotal} core checks` + (optDone ? ' + biomarkers' : '');
      const pct = coreTotal ? Math.max(0, Math.min(100, Math.round((coreDone / coreTotal) * 100))) : 0;
      if (qBar) qBar.style.width = pct + '%';
      if (qNote) {
        qNote.textContent = coreDone === coreTotal
          ? 'Core quarterly panel complete. Screen every 3 months even when asymptomatic; consider renal biopsy for a new UPCr >0.5.' + (optDone ? ' Optional renal biomarkers (IL-16, CD163, type 1 IFN, TGF-β) included when commercially available.' : '')
          : 'Hematologic and renal manifestations can progress silently without symptoms. Include anti-dsDNA, C3/C4, cytopenia/hemolysis screen, and eGFR/creatinine/UPCr every 3 months.';
      }
    };
    qChecks.forEach((c) => c.addEventListener('change', drawQ));
    drawQ();
  }

  /* ------------------ 5. Management Matrix, HCQ Cap & LN Target Checker */
  const mg = document.querySelector('#w-mgmt-stepwise');
  if (mg) {
    const modeBtns = Array.from(mg.querySelectorAll('[data-mg-mode]'));
    const nrPane = mg.querySelector('#mg-nonrenal-pane');
    const rPane = mg.querySelector('#mg-renal-pane');

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mgMode;
        modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        nrPane.hidden = mode !== 'nonrenal';
        rPane.hidden = mode !== 'renal';
      });
    });

    const sevData = {
      mild: {
        title: 'Mild Nonrenal SLE',
        def: 'Constitutional symptoms; mild arthritis; rash ≤9% BSA; PLTs 50–100 × 10⁹/L; SLEDAI ≤6; BILAG C or ≤1 BILAG B manifestation.',
        pills: [
          ['HCQ (all, 1st/2nd)', 'good'],
          ['Short-term GC ≤5 mg/d taper', 'good'],
          ['2nd line: MTX / AZA / MMF', 'warn'],
          ['2nd line: BEL† / ANI†', 'accent']
        ],
        notes: [
          'General measures (sunscreen, no smoking, exercise, diet, vaccinations, BP/lipid/glucose control) + ASA or VKA if aPL+/APS.',
          'Assess adherence to treatment before escalating.',
          'Target: Remission (clinical SLEDAI = 0) or low disease activity (SLEDAI ≤4) on HCQ and GC ≤5 mg/day.'
        ]
      },
      moderate: {
        title: 'Moderate Nonrenal SLE',
        def: 'Moderate-to-severe arthritis ("RA-like"); rash 9–18% BSA; PLTs 20–50 × 10⁹/L; serositis; SLEDAI 7–12; ≥2 BILAG B manifestations.',
        pills: [
          ['HCQ + GC PO/IV', 'good'],
          ['1st line: MTX / AZA / MMF', 'warn'],
          ['1st line: BEL† / ANI† / CNI', 'accent'],
          ['2nd line: MMF / CNI / BEL† / ANI†', 'warn']
        ],
        notes: [
          'Top-to-bottom sequence in Fig. 368-4 does not imply order of preference (e.g., MTX, AZA, and MMF are equal options).',
          'NSAIDs may help arthritis/arthralgia, but watch aseptic meningitis, HTN, renal dysfunction, transaminases, and COX-2 MI risk.'
        ]
      },
      severe: {
        title: 'Severe Nonrenal SLE',
        def: 'Major organ-threatening disease (cerebritis, myelitis, pneumonitis, mesenteric vasculitis); PLTs <20 × 10⁹/L; TTP-like or hemophagocytic syndrome; rash >18% BSA; SLEDAI >12; ≥1 BILAG A manifestation.',
        pills: [
          ['HCQ + GC (consider IV MP pulse)', 'good'],
          ['1st line: MMF / CYC / RTX', 'bad'],
          ['1st line*: BEL† / ANI† (extensive nonmajor organ)', 'accent'],
          ['2nd line: CYC / RTX', 'bad']
        ],
        notes: [
          'IV methylprednisolone (usually 125–1000 mg daily for 1–3 days) is reserved for emergent organ-threatening flares.',
          '†BEL/ANI 1st-line in severe disease refers to extensive extrarenal nonmajor-organ disease (skin, joints); ANI add-on refers mainly to severe skin disease.'
        ]
      }
    };

    const sevBtns = Array.from(mg.querySelectorAll('[data-mg-sev]'));
    const npChk = mg.querySelector('#mg-np');
    const nrTitle = mg.querySelector('#mg-nr-title');
    const nrDef = mg.querySelector('#mg-nr-def');
    const nrTags = mg.querySelector('#mg-nr-tags');
    const nrNotes = mg.querySelector('#mg-nr-notes');
    let curSev = 'mild';

    const drawNonrenal = () => {
      const d = sevData[curSev];
      if (!d) return;
      nrTitle.textContent = d.title;
      nrDef.textContent = d.def;
      nrTags.innerHTML = '';
      d.pills.forEach(([txt, cls]) => {
        if (npChk.checked && txt.includes('BEL')) {
          nrTags.appendChild(Site.h('span', { class: 'mg-pill bad' }, 'BEL† / ANI† NOT recommended (severe NP)'));
          return;
        }
        nrTags.appendChild(Site.h('span', { class: 'mg-pill ' + cls }, txt));
      });
      nrNotes.innerHTML = '';
      d.notes.forEach((n) => nrNotes.appendChild(Site.h('li', {}, n)));
      if (npChk.checked) {
        nrNotes.appendChild(Site.h('li', {}, 'Severe neuropsychiatric disease caveat (Fig. 368-4): anifrolumab and belimumab are NOT recommended. Serious CNS/PNS presentations use MMF, cyclophosphamide, or rituximab plus corticosteroids.'));
      }
    };
    sevBtns.forEach((b) => {
      b.addEventListener('click', () => {
        curSev = b.dataset.mgSev || 'mild';
        sevBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        drawNonrenal();
      });
    });
    if (npChk) npChk.addEventListener('change', drawNonrenal);
    drawNonrenal();

    const wt = mg.querySelector('#mg-wt');
    const wtOut = mg.querySelector('#mg-wt-out');
    const hcqOut = mg.querySelector('#mg-hcq-out');
    const drawHcq = () => {
      const kg = Math.max(0, Number(wt.value) || 0);
      wtOut.textContent = `${kg} kg`;
      const maxMg = Math.round(kg * 5);
      hcqOut.textContent = `Current cap (up to 5 mg/kg/d actual body weight): ${maxMg} mg/day. Perform retinal exam at baseline and yearly; tobacco use may reduce antimalarial efficacy.`;
    };
    if (wt) {
      wt.addEventListener('input', drawHcq);
      drawHcq();
    }

    const moBtns = Array.from(mg.querySelectorAll('[data-mg-mo]'));
    const u0 = mg.querySelector('#mg-u0');
    const u1 = mg.querySelector('#mg-u1');
    const g0 = mg.querySelector('#mg-g0');
    const g1 = mg.querySelector('#mg-g1');
    const preg = mg.querySelector('#mg-preg');
    const cresc = mg.querySelector('#mg-cresc');
    const bh = mg.querySelector('#mg-bh');
    const rVerdict = mg.querySelector('#mg-r-verdict');
    const rBar = mg.querySelector('#mg-r-bar');
    const rMath = mg.querySelector('#mg-r-math');
    const rNotes = mg.querySelector('#mg-r-notes');
    let curMo = 3;

    const drawRenal = () => {
      const baseU = Math.max(0.1, Number(u0.value) || 0.1);
      const curU = Math.max(0, Number(u1.value) || 0);
      const baseG = Math.max(5, Number(g0.value) || 5);
      const curG = Math.max(0, Number(g1.value) || 0);

      const uDropPct = Math.round(((baseU - curU) / baseU) * 100);
      const gfrFloor = baseG * 0.9;
      const gfrOk = curG >= gfrFloor;

      let uOk = false;
      let goalTxt = '';
      if (curMo === 3) {
        uOk = uDropPct >= 25;
        goalTxt = '≥25% UPCr reduction';
      } else if (curMo === 6) {
        uOk = uDropPct >= 50 && curU < 3.0;
        goalTxt = '≥50% UPCr reduction to <3 g/d';
      } else {
        uOk = curU < 0.7;
        goalTxt = 'UPCr <0.5–0.7 g/d';
      }

      const met = uOk && gfrOk;
      rVerdict.textContent = met ? `Target Met (${curMo === 12 ? '12–24' : curMo} mo)` : `Target Not Yet Met (${curMo === 12 ? '12–24' : curMo} mo)`;
      const barPct = Math.max(0, Math.min(100, uDropPct));
      rBar.style.width = barPct + '%';
      const rangeNote = (curMo === 12 && curU >= 0.5 && curU < 0.7 && gfrOk)
        ? ' Meets upper bound (<0.7 g/d) of the <0.5–0.7 g/d range; strictest threshold is <0.5 g/d.'
        : '';
      rMath.textContent = `Goal: ${goalTxt} + eGFR within 10% of baseline (≥${gfrFloor.toFixed(0)}). Current: UPCr change ${uDropPct >= 0 ? '−' : '+'}${Math.abs(uDropPct)}% (to ${curU.toFixed(2)} g/g); eGFR ${curG.toFixed(0)} (${gfrOk ? 'within 10%' : '>10% drop'}).${rangeNote}`;

      rNotes.innerHTML = '';
      const list = [
        'Kidney protection adjuncts: ACEi/ARB for class III, IV, or V; consider SGLT2i if baseline decreased eGFR; VKA or heparin if biopsy shows APS nephropathy.',
        'Repeat biopsy may be warranted if a patient does not respond to therapy, to check for a change in class.',
        'Triple therapy options (avoiding high-dose steroids): voclosporin (2021) + MMF + GC, or belimumab (2020) + MMF/low-dose CYC + GC.'
      ];
      if (bh.checked) {
        list.unshift('Black or Hispanic patient: MMF 2–3 g/day is appropriate for induction given better response than cyclophosphamide in these groups.');
      }
      if (cresc.checked) {
        list.unshift('Crescentic / RPGN or poor prognostic features (reduced eGFR, cellular crescents, fibrinoid necrosis, severe interstitial inflammation): high-dose monthly CYC × 6 may be more appropriate; give a GnRH agonist before each CYC dose to reduce ovarian failure risk.');
      }
      if (preg.checked) {
        list.unshift('Pregnancy: azathioprine is preferred over MMF for lupus nephritis (screen homozygous TPMT deficiency first). HCQ and tacrolimus can also be used in pregnancy.');
      }
      if (curMo === 12 && curU < 0.5 && uOk && gfrOk) {
        list.push('KDIGO duration note: if complete renal response with no extrarenal activity, keep total immunosuppression (initial + maintenance) to not <36 months.');
      }
      list.forEach((n) => rNotes.appendChild(Site.h('li', {}, n)));
    };

    moBtns.forEach((b) => {
      b.addEventListener('click', () => {
        curMo = Number(b.dataset.mgMo) || 3;
        moBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        drawRenal();
      });
    });
    [u0, u1, g0, g1].forEach((el) => el && el.addEventListener('input', drawRenal));
    [preg, cresc, bh].forEach((el) => el && el.addEventListener('change', drawRenal));
    drawRenal();
  }
});
