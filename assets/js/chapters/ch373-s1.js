/* Slide Lab widgets for ch373-s1: Sjögren’s Disease
   1. #w-epithelitis-map     — Pathogenesis circuit explorer (SVG + selector buttons)
   2. #w-extraglandular-lab  — Table 373-1 prevalence bars & pathophysiologic class sorter
   3. #w-diagnostic-lab      — Figure 373-3 diagnostic algorithm interactive walkthrough
   4. #w-treatment-dose      — Manifestation-to-therapy selector & weight-based dosing tool
*/
Site.ready(() => {
  /* --------------------------------- 1. Autoimmune Epithelitis & B-Cell Axis */
  (() => {
    const root = document.querySelector('#w-epithelitis-map');
    if (!root) return;

    const DATA = {
      triggers: {
        kicker: 'Initiation',
        title: 'Triggers & Genetic Background',
        text: 'Endogenous triggers (intracellular stress, inappropriate overexpression of endogenous nucleic acids) and exogenous triggers (viruses, hormonal triggers, stressful life events) interact with a genetically determined hyperactive immune response.',
        sub: 'Established risk loci: HLA DQA1∗0501, interferon/BAFF axis (IRF5, STAT4, BAFF), B-cell function (EBF1, BLK), and combined genetic deficiencies in the classical complement pathway.'
      },
      'ifn-tlr': {
        kicker: 'Innate Signaling',
        title: 'TLRs 3, 7, 9 & Type I / II Interferons',
        text: 'Ductal and acinar epithelial cells express functional innate immunity receptors—particularly Toll-like receptors (TLRs) 3, 7, and 9—which may account for initiation of autoimmune reactivity. Stimulation with type I and II interferons induces epithelial BAFF production.',
        sub: 'Also implicated genetically via variations in IRF5, STAT4, and BAFF.'
      },
      epithelium: {
        kicker: 'Target & Driver',
        title: 'Ductal & Acinar Epithelial Cells (Roles 1–4)',
        text: '(1) Express costimulatory molecules plus intracellular Ro and La on their cell surfaces; (2) produce proinflammatory cytokines and lymphocyte-attracting chemokines supporting ectopic germinal centers; (3) express functional TLRs 3, 7, and 9; (4) display ICAM and CD40.',
        sub: 'Survival contrast: glandular epithelial cells show increased apoptotic death, unlike infiltrating B and T lymphocytes.'
      },
      lymphocytes: {
        kicker: 'Adaptive Hyperreactivity',
        title: 'Activated T Cells, B Cells & BAFF Axis',
        text: 'Activated T lymphocytes are the major infiltrating cells overall, while B-cell populations prevail in labial minor salivary gland tissues with extensive lymphocytic infiltrations. Hypergammaglobulinemia and serum autoantibodies target immunoglobulins (RFs) and Ro52, Ro60, and La.',
        sub: 'Elevated circulating BAFF—especially in patients with hypergammaglobulinemia and autoantibodies—probably exerts an antiapoptotic effect on B lymphocytes.'
      },
      macrophages: {
        kicker: 'Innate-to-Lymphoma Link',
        title: 'Dendritic Cells, Macrophages & Inflammasome',
        text: 'Additional cellular subsets detected in the labial minor salivary gland histopathologic lesion include follicular, myeloid, and plasmacytoid dendritic cells, as well as macrophages.',
        sub: 'Macrophages together with inflammasome activation have been associated with increased risk for lymphoma development.'
      }
    };

    const nodes = Array.from(root.querySelectorAll('.epi-node'));
    const btns = Array.from(root.querySelectorAll('[data-epi-btn]'));
    const kicker = root.querySelector('#epi-kicker');
    const title = root.querySelector('#epi-title');
    const text = root.querySelector('#epi-text');
    const sub = root.querySelector('#epi-sub');

    const select = (key) => {
      const info = DATA[key];
      if (!info) return;
      if (kicker) kicker.textContent = info.kicker;
      if (title) title.textContent = info.title;
      if (text) text.textContent = info.text;
      if (sub) sub.textContent = info.sub;

      nodes.forEach((g) => {
        const active = g.dataset.node === key;
        g.setAttribute('aria-pressed', String(active));
        const rect = g.querySelector('rect');
        if (rect) {
          rect.setAttribute('fill', active ? 'var(--accent-soft)' : 'var(--surface)');
          rect.setAttribute('stroke', active ? 'var(--accent)' : 'var(--line-strong)');
          rect.setAttribute('stroke-width', active ? '2.2' : '1.6');
        }
      });

      btns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.epiBtn === key));
      });
    };

    nodes.forEach((g) => {
      const key = g.dataset.node;
      g.addEventListener('click', () => select(key));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select(key);
        }
      });
    });

    btns.forEach((b) => {
      b.addEventListener('click', () => select(b.dataset.epiBtn));
    });

    select('triggers');
  })();

  /* --------------------------- 2. Extraglandular Table 373-1 Explorer/Sorter */
  (() => {
    const root = document.querySelector('#w-extraglandular-lab');
    if (!root) return;

    const ROWS = [
      { name: 'Arthralgias/arthritis', pct: 60, cls: 'nonspecific', clsLabel: 'Nonspecific', remark: 'Usually nonerosive, leading to Jaccoud’s arthropathy' },
      { name: 'Raynaud’s phenomenon', pct: 37, cls: 'nonspecific', clsLabel: 'Nonspecific', remark: 'In one-third of patients, precedes sicca manifestations' },
      { name: 'Fatigability/myalgias', pct: 25, cls: 'nonspecific', clsLabel: 'Nonspecific', remark: 'Fibromyalgia' },
      { name: 'Lung involvement', pct: 14, cls: 'periepithelial', clsLabel: 'Periepithelial', remark: 'Small airway disease/lymphocyte interstitial pneumonitis' },
      { name: 'Kidney involvement', pct: 9, cls: 'periepithelial', clsLabel: 'Periepithelial', remark: 'Interstitial kidney disease is usually asymptomatic' },
      { name: 'Small vessel vasculitis', pct: 9, cls: 'immune-complex', clsLabel: 'Immune complex–mediated', remark: 'Purpura, urticarial lesions' },
      { name: 'Liver involvement', pct: 6, cls: 'periepithelial', clsLabel: 'Periepithelial', remark: 'Primary biliary cirrhosis stage I (renamed primary biliary cholangitis, 2015)' },
      { name: 'Lymphoma', pct: 6, cls: 'lymphoma', clsLabel: 'Lymphoma', remark: 'Glandular MALT lymphoma is most common' },
      { name: 'Peripheral neuropathy', pct: 2, cls: 'immune-complex', clsLabel: 'Immune complex–mediated', remark: 'Polyneuropathy, either sensory or sensorimotor' },
      { name: 'Glomerulonephritis', pct: 2, cls: 'immune-complex', clsLabel: 'Immune complex–mediated', remark: 'Membranoproliferative' }
    ];

    const modeBtns = Array.from(root.querySelectorAll('[data-eg-mode]'));
    const filterBtns = Array.from(root.querySelectorAll('[data-eg-filter]'));
    const explorePane = root.querySelector('#eg-explore-pane');
    const sortPane = root.querySelector('#eg-sort-pane');
    const listEl = root.querySelector('#eg-list');

    const renderList = (filter) => {
      if (!listEl) return;
      const items = filter === 'all' ? ROWS : ROWS.filter((r) => r.cls === filter);
      listEl.innerHTML = items.map((r) => {
        const w = Math.max(0, Math.min(100, r.pct));
        return `<div class="eg-bar-row">
          <div class="eg-row-top">
            <span class="eg-name">${Site.esc(r.name)}</span>
            <span class="eg-tag">${Site.esc(r.clsLabel)}</span>
          </div>
          <div class="eg-track" role="img" aria-label="${Site.esc(r.name)}: ${r.pct}%">
            <span class="eg-fill" data-cls="${Site.esc(r.cls)}" style="--v:${w}%"></span>
          </div>
          <div class="eg-meta">
            <span>${Site.esc(r.remark)}</span>
            <span class="eg-pct">${r.pct}%</span>
          </div>
        </div>`;
      }).join('');
    };

    filterBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const f = b.dataset.egFilter || 'all';
        filterBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === b)));
        renderList(f);
      });
    });

    modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const mode = b.dataset.egMode || 'explore';
        modeBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === b)));
        if (explorePane) explorePane.hidden = mode !== 'explore';
        if (sortPane) sortPane.hidden = mode !== 'sort';
      });
    });

    /* Classify Practice mode */
    const SORT_ORDER = [
      'Small vessel vasculitis',
      'Kidney involvement',
      'Raynaud’s phenomenon',
      'Lymphoma',
      'Lung involvement',
      'Glomerulonephritis',
      'Arthralgias/arthritis',
      'Liver involvement',
      'Peripheral neuropathy',
      'Fatigability/myalgias'
    ];
    const itemsQuiz = SORT_ORDER.map((name) => ROWS.find((r) => r.name === name)).filter(Boolean);
    const qProgress = root.querySelector('#eg-q-progress');
    const qPrompt = root.querySelector('#eg-q-prompt');
    const qFb = root.querySelector('#eg-q-fb');
    const qScore = root.querySelector('#eg-q-score');
    const ansBtns = Array.from(root.querySelectorAll('[data-eg-ans]'));
    const nextBtn = root.querySelector('#eg-q-next');
    const resetBtn = root.querySelector('#eg-q-reset');

    let idx = 0;
    let right = 0;
    let tried = 0;
    let answered = false;

    const showItem = () => {
      if (!itemsQuiz.length) return;
      const cur = itemsQuiz[idx % itemsQuiz.length];
      answered = false;
      if (qProgress) qProgress.textContent = `Item ${(idx % itemsQuiz.length) + 1} of ${itemsQuiz.length}`;
      if (qPrompt) qPrompt.textContent = `${cur.name} — ${cur.remark} (${cur.pct}%)`;
      if (qFb) {
        qFb.hidden = true;
        qFb.className = 'w-feedback';
        qFb.textContent = '';
      }
      ansBtns.forEach((b) => {
        b.setAttribute('aria-pressed', 'false');
        b.disabled = false;
      });
      if (qScore) qScore.textContent = `Score: ${right} / ${tried}`;
    };

    ansBtns.forEach((b) => {
      b.addEventListener('click', () => {
        if (answered) return;
        const cur = itemsQuiz[idx % itemsQuiz.length];
        const pick = b.dataset.egAns;
        answered = true;
        tried += 1;
        ansBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === b)));
        if (pick === cur.cls) {
          right += 1;
          if (qFb) {
            qFb.className = 'w-feedback ok';
            qFb.textContent = `Correct: ${cur.name} is classified as ${cur.clsLabel} (${cur.pct}% in Table 373-1).`;
            qFb.hidden = false;
          }
        } else {
          if (qFb) {
            qFb.className = 'w-feedback no';
            qFb.textContent = `Not quite: ${cur.name} is classified as ${cur.clsLabel} (${cur.pct}% in Table 373-1). ${cur.remark}.`;
            qFb.hidden = false;
          }
        }
        if (qScore) qScore.textContent = `Score: ${right} / ${tried}`;
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx = (idx + 1) % itemsQuiz.length;
        showItem();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        idx = 0;
        right = 0;
        tried = 0;
        showItem();
      });
    }

    renderList('all');
    showItem();
  })();

  /* -------------------------- 3. Diagnostic Algorithm Walkthrough (Fig 373-3) */
  (() => {
    const root = document.querySelector('#w-diagnostic-lab');
    if (!root) return;

    const entryBoxes = Array.from(root.querySelectorAll('input[data-diag="entry"]'));
    const exclBoxes = Array.from(root.querySelectorAll('input[data-diag="excl"]'));
    const roBox = root.querySelector('#dg-ro');
    const biopsyBox = root.querySelector('#dg-biopsy');

    const flow = root.querySelector('#dg-flow');
    const schirmer = root.querySelector('#dg-schirmer');
    const oss = root.querySelector('#dg-oss');
    const vb = root.querySelector('#dg-vb');

    const flowOut = root.querySelector('#dg-flow-out');
    const schirmerOut = root.querySelector('#dg-schirmer-out');
    const ossOut = root.querySelector('#dg-oss-out');
    const vbOut = root.querySelector('#dg-vb-out');

    const gateEntry = root.querySelector('#dg-gate-entry');
    const gateLeft = root.querySelector('#dg-gate-left');
    const gateRight = root.querySelector('#dg-gate-right');
    const gateExcl = root.querySelector('#dg-gate-excl');
    const verdict = root.querySelector('#dg-verdict');

    const setGate = (el, state, text) => {
      if (!el) return;
      el.setAttribute('data-state', state);
      const val = el.querySelector('.g-val');
      if (val) val.textContent = text;
    };

    const update = () => {
      const fVal = Math.max(0, Number(flow ? flow.value : 0.15));
      const sVal = Math.max(0, Number(schirmer ? schirmer.value : 8));
      const oVal = Math.max(0, Number(oss ? oss.value : 2));
      const vVal = Math.max(0, Number(vb ? vb.value : 1));

      if (flowOut) flowOut.textContent = `${fVal.toFixed(2)} mL/min${fVal <= 0.1 ? ' (+)' : ''}`;
      if (schirmerOut) schirmerOut.textContent = `${sVal} mm${sVal <= 5 ? ' (+)' : ''}`;
      if (ossOut) ossOut.textContent = `${oVal}${oVal >= 5 ? ' (+)' : ''}`;
      if (vbOut) vbOut.textContent = `${vVal}${vVal >= 4 ? ' (+)' : ''}`;

      const hasEntry = entryBoxes.some((b) => b.checked);
      const exclCount = exclBoxes.filter((b) => b.checked).length;
      const leftHits = [];
      if (fVal <= 0.1) leftHits.push('saliva flow ≤0.1 mL/min');
      if (sVal <= 5) leftHits.push('Schirmer’s ≤5 mm/5 min');
      if (oVal >= 5 || vVal >= 4) leftHits.push('ocular staining ≥5 / van Bijsterveld ≥4');
      const hasLeft = leftHits.length > 0;

      const rightHits = [];
      if (roBox && roBox.checked) rightHits.push('anti-Ro');
      if (biopsyBox && biopsyBox.checked) rightHits.push('labial biopsy focus score ≥1/4 mm²');
      const hasRight = rightHits.length > 0;

      setGate(gateEntry, hasEntry ? 'pass' : 'wait', hasEntry ? 'Present' : 'Not met');
      setGate(gateLeft, hasLeft ? 'pass' : 'wait', hasLeft ? `${leftHits.length} positive` : '0 positive');
      setGate(gateRight, hasRight ? 'pass' : 'wait', hasRight ? `${rightHits.length} positive` : '0 positive');
      setGate(gateExcl, exclCount > 0 ? 'fail' : 'pass', exclCount > 0 ? `${exclCount} flagged` : 'None');

      if (!verdict) return;
      if (exclCount > 0) {
        verdict.className = 'w-feedback no';
        verdict.textContent = `Excluded by Figure 373-3: ${exclCount} exclusion condition(s) checked. Rule out these diagnoses before classifying as primary Sjögren’s disease.`;
      } else if (hasEntry && hasLeft && hasRight) {
        verdict.className = 'w-feedback ok';
        verdict.textContent = `Meets Figure 373-3 diagnostic algorithm for Sjögren’s disease: entry criteria met + left bracket (${leftHits.join('; ')}) + right bracket (${rightHits.join('; ')}) with no exclusions.`;
      } else {
        const missing = [];
        if (!hasEntry) missing.push('at least one entry question or systemic feature');
        if (!hasLeft) missing.push('at least one objective sicca test (left bracket)');
        if (!hasRight) missing.push('anti-Ro or positive minor salivary gland biopsy (right bracket)');
        verdict.className = 'w-feedback';
        verdict.textContent = `Incomplete algorithm: still needs ${missing.join(', ')}.`;
      }
    };

    const allChecks = [...entryBoxes, ...exclBoxes, roBox, biopsyBox].filter(Boolean);
    allChecks.forEach((b) => b.addEventListener('change', update));
    [flow, schirmer, oss, vb].filter(Boolean).forEach((el) => el.addEventListener('input', update));

    const clearAll = () => {
      allChecks.forEach((b) => { b.checked = false; });
      if (flow) flow.value = '0.15';
      if (schirmer) schirmer.value = '8';
      if (oss) oss.value = '2';
      if (vb) vb.value = '1';
      update();
    };

    const presetPos = root.querySelector('#dg-preset-pos');
    const presetExcl = root.querySelector('#dg-preset-excl');
    const reset = root.querySelector('#dg-reset');

    if (presetPos) {
      presetPos.addEventListener('click', () => {
        clearAll();
        if (entryBoxes[0]) entryBoxes[0].checked = true;
        if (entryBoxes[3]) entryBoxes[3].checked = true;
        if (flow) flow.value = '0.08';
        if (schirmer) schirmer.value = '4';
        if (roBox) roBox.checked = true;
        update();
      });
    }

    if (presetExcl) {
      presetExcl.addEventListener('click', () => {
        clearAll();
        if (entryBoxes[3]) entryBoxes[3].checked = true;
        if (flow) flow.value = '0.07';
        if (biopsyBox) biopsyBox.checked = true;
        if (exclBoxes[1]) exclBoxes[1].checked = true; // Active HCV
        update();
      });
    }

    if (reset) reset.addEventListener('click', clearAll);
    update();
  })();

  /* -------------------- 4. Therapy Selector & Weight-Based Dosing Calculator */
  (() => {
    const root = document.querySelector('#w-treatment-dose');
    if (!root) return;

    const TX = {
      ocular: {
        title: 'Dry Eyes & Corneal Ulcerations',
        summary: 'Replace deficient tears, protect ulcerated epithelium, and remove offending drugs.',
        items: [
          'Tear replacement preparations: hydroxypropyl methylcellulose; polyvinyl alcohol; 0.5% methylcellulose; Hypo Tears.',
          'If corneal ulcerations are present: the book lists eye patching, boric acid ointments, and cyclosporine eye drops. (See Correction above: patching is contraindicated in corneal ulcers.)',
          'Avoid drugs that decrease lacrimal and salivary secretions (diuretics, antihypertensive drugs, anticholinergics, antidepressants).'
        ]
      },
      sicca: {
        title: 'Xerostomia, Vaginal Dryness & Secretion Stimulation',
        summary: 'Substitute lost moisture and stimulate residual exocrine function when tolerated.',
        items: [
          'For xerostomia, the best replacement is water.',
          'For vaginal dryness: propionic acid gels may be used.',
          'Oral secretagogues: pilocarpine 5 mg thrice daily or cevimeline 30 mg thrice daily (both well tolerated).'
        ]
      },
      arthritis: {
        title: 'Arthralgias & Mild Arthritis',
        summary: 'Nonerosive articular symptoms respond to antimalarial or weight-based methotrexate therapy.',
        items: [
          'Hydroxychloroquine: 200 to 400 mg daily.',
          'And/or methotrexate: 0.2–0.3 mg/kg body weight/weekly (see calculator below).'
        ]
      },
      rta: {
        title: 'Renal Tubular Acidosis (RTA)',
        summary: 'Correct systemic acidosis to prevent complications such as nephrocalcinosis.',
        items: [
          'Oral sodium bicarbonate: 0.5–2 mmol/kg in four divided doses (see calculator below).'
        ]
      },
      systemic: {
        title: 'Systemic Disease (Purpura, Persistent Arthritis & Biologics)',
        summary: 'Escalate beyond symptomatic care for immune-complex or refractory systemic features.',
        items: [
          'Glucocorticoids and anti-CD20 monoclonal antibody (rituximab) appear effective, particularly for purpura and persistent arthritis.',
          'Promising novel strategies: monoclonal antibodies targeting CD40L/CD40 costimulation or the BAFF receptor, or sequential belimumab and rituximab.',
          'Data for a beneficial role of other conventional immunosuppressants are limited. Detailed guidelines are issued by EULAR and the British Society of Rheumatology.'
        ]
      },
      lymphoma: {
        title: 'Lymphoma in Sjögren’s Disease',
        summary: 'Coordinate hematology-oncology management using standard population protocols.',
        items: [
          'Treatment follows general guidelines for lymphoma management in the general population.',
          'Poor-survival flags: B symptoms, lymph node mass >7 cm in diameter, and high or intermediate histologic grade.'
        ]
      }
    };

    const txBtns = Array.from(root.querySelectorAll('[data-tx]'));
    const txTitle = root.querySelector('#tx-title');
    const txSummary = root.querySelector('#tx-summary');
    const txList = root.querySelector('#tx-list');

    const selectTx = (key) => {
      const info = TX[key];
      if (!info) return;
      if (txTitle) txTitle.textContent = info.title;
      if (txSummary) txSummary.textContent = info.summary;
      if (txList) {
        txList.innerHTML = info.items.map((it) => `<li>${Site.esc(it)}</li>`).join('');
      }
      txBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tx === key)));
    };

    txBtns.forEach((b) => {
      b.addEventListener('click', () => selectTx(b.dataset.tx));
    });

    /* Weight-based calculator */
    const wt = root.querySelector('#tx-wt');
    const wtOut = root.querySelector('#tx-wt-out');
    const mtxOut = root.querySelector('#tx-mtx');
    const bDayOut = root.querySelector('#tx-bicarb-day');
    const bDivOut = root.querySelector('#tx-bicarb-div');

    const calcDose = () => {
      const kg = Math.max(40, Math.min(120, Number(wt ? wt.value : 62) || 62));
      if (wtOut) wtOut.textContent = `${kg} kg`;
      const mtxLo = (0.2 * kg).toFixed(1);
      const mtxHi = (0.3 * kg).toFixed(1);
      const bLo = (0.5 * kg).toFixed(1);
      const bHi = (2.0 * kg).toFixed(1);
      const dLo = (0.5 * kg / 4).toFixed(1);
      const dHi = (2.0 * kg / 4).toFixed(1);
      if (mtxOut) mtxOut.textContent = `${mtxLo}–${mtxHi} mg/wk`;
      if (bDayOut) bDayOut.textContent = `${bLo}–${bHi} mmol/day`;
      if (bDivOut) bDivOut.textContent = `${dLo}–${dHi} mmol per dose (in four divided doses)`;
    };

    if (wt) wt.addEventListener('input', calcDose);

    /* Medication avoidance screen */
    const avoidBoxes = Array.from(root.querySelectorAll('input[data-avoid]'));
    const avoidMsg = root.querySelector('#tx-avoid-msg');

    const updateAvoid = () => {
      if (!avoidMsg) return;
      const picked = avoidBoxes.filter((b) => b.checked).map((b) => b.dataset.avoid);
      if (!picked.length) {
        avoidMsg.className = 'w-feedback';
        avoidMsg.textContent = 'No drying medication classes selected.';
      } else {
        avoidMsg.className = 'w-feedback no';
        avoidMsg.textContent = `Review for avoidance: ${picked.join(', ')}. These classes may decrease lacrimal and salivary secretions.`;
      }
    };

    avoidBoxes.forEach((b) => b.addEventListener('change', updateAvoid));

    selectTx('ocular');
    calcDose();
    updateAvoid();
  })();
});
