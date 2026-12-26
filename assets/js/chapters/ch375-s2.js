/* Widgets for ch375-s2 (see AUTHORING.md, "Page widgets"). */
Site.ready(() => {
  'use strict';

  /* ======================================================================
   * Widget 1: EGPA Phenotype, Echocardiography & Anti-IL-5 Trial Lab
   * ====================================================================== */
  const initEgpaLab = () => {
    const body = document.querySelector('#w-egpa-therapy .w-body');
    if (!body) return;

    const scenarios = {
      mild: {
        title: 'Glucocorticoids Alone (Monitor Asthma on Taper)',
        tone: 'ok',
        regimen: 'Initial systemic glucocorticoids appear effective in many patients without severe organ-threatening disease.',
        caveat: 'Dosage tapering is often limited by asthma, which frequently persists after clinical recovery from vasculitis.',
        il5: 'Not first-line in uncomplicated steroid-responsive disease; reserve anti-IL-5 if relapsing/resistant asthma or mild features persist.'
      },
      relapsing: {
        title: 'Mepolizumab 300 mg SC Monthly (or Benralizumab)',
        tone: 'ok',
        regimen: 'Add mepolizumab (anti-IL-5) 300 mg SC once monthly for relapsing/resistant steroid-requiring asthma, sinus disease, mild-to-moderate eosinophilic disease, or mild vasculitis.',
        caveat: 'Benralizumab (anti-IL-5Rα; printed in the book as “also inhibits IL-5”) showed noninferior remission rates vs mepolizumab in relapsing or refractory, non-life-threatening EGPA.',
        il5: 'Trial evidence: 28% vs 3% weeks in remission; 32% vs 3% proportion of patients in remission (placebo-controlled RCT).'
      },
      anca: {
        title: 'Consider Rituximab + Prednisone',
        tone: 'warn',
        regimen: 'Rituximab plus prednisone can be considered, particularly in ANCA-positive (~48%, usually anti-MPO) patients with glomerulonephritis or severe small-vessel vasculitis.',
        caveat: 'Renal disease is less common in EGPA than in GPA or MPA, so verify severity and exclude concurrent cardiac involvement.',
        il5: 'Do NOT use mepolizumab for severe or life-threatening disease (those patients were excluded from the trial).'
      },
      fulminant: {
        title: 'Daily Cyclophosphamide + Prednisone → AZA or MTX',
        tone: 'no',
        regimen: 'Treatment of choice for fulminant multisystem disease, particularly cardiac involvement (myocarditis, pericarditis, endocarditis, or coronary vasculitis).',
        caveat: 'Myocardial involvement causes 39% of mortality in EGPA—follow induction with azathioprine or methotrexate maintenance.',
        il5: 'Should not be used for severe disease: life-threatening EGPA was excluded from the mepolizumab trial.'
      }
    };

    const h = Site.h;
    const btnGroup = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'EGPA clinical presentation' },
      h('button', { type: 'button', 'data-key': 'mild', 'aria-pressed': 'true' }, 'Non-severe / Steroid-Responsive'),
      h('button', { type: 'button', 'data-key': 'relapsing', 'aria-pressed': 'false' }, 'Relapsing Asthma / Mild Vasculitis'),
      h('button', { type: 'button', 'data-key': 'anca', 'aria-pressed': 'false' }, 'ANCA+ Severe Small-Vessel / GN'),
      h('button', { type: 'button', 'data-key': 'fulminant', 'aria-pressed': 'false' }, 'Fulminant / Cardiac Involvement')
    );

    const echoCheck = h('input', { type: 'checkbox', id: 'egpa-echo-done' });
    const echoLabel = h('label', { class: 'w-check', for: 'egpa-echo-done' },
      echoCheck,
      h('span', {}, 'Baseline echocardiography completed (recommended in ALL newly diagnosed patients)')
    );

    const outBox = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const verdictEl = h('div', { class: 'w-big' });
    const fbEl = h('div', { class: 'w-feedback' });
    const detailEl = h('p', { class: 'w-note' });
    const echoWarn = h('p', { class: 'w-note' });
    outBox.append(verdictEl, fbEl, detailEl, echoWarn);

    const svgNS = 'http://www.w3.org/2000/svg';
    const mkSvg = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, String(v)));
      if (text !== undefined) el.textContent = text;
      return el;
    };

    const svg = mkSvg('svg', { class: 'w-svg', viewBox: '0 0 360 192', role: 'img', 'aria-label': 'Mepolizumab vs placebo remission trial comparison' });
    svg.append(
      mkSvg('text', { x: 14, y: 20, 'font-size': 11, 'font-weight': 600, fill: 'var(--ink)' }, 'Mepolizumab 300 mg SC vs Placebo (Non-Severe EGPA RCT)'),
      mkSvg('line', { x1: 14, y1: 138, x2: 346, y2: 138, stroke: 'var(--line-strong)', 'stroke-width': 1 }),
      mkSvg('text', { x: 96, y: 170, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--ink-soft)' }, 'Weeks in remission'),
      mkSvg('text', { x: 262, y: 170, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--ink-soft)' }, 'Patients in remission'),
      mkSvg('text', { x: 96, y: 184, 'text-anchor': 'middle', 'font-size': 10, fill: 'var(--muted)' }, '(28% vs 3%)'),
      mkSvg('text', { x: 262, y: 184, 'text-anchor': 'middle', 'font-size': 10, fill: 'var(--muted)' }, '(32% vs 3%)')
    );

    // Max scale = 40% -> bar height 96px (y from 42 to 138)
    const bars = [
      { x: 48, w: 38, val: 28, fill: 'var(--accent)', label: '28%', sub: 'Mepo' },
      { x: 102, w: 38, val: 3, fill: 'var(--line-strong)', label: '3%', sub: 'Pbo' },
      { x: 214, w: 38, val: 32, fill: 'var(--good)', label: '32%', sub: 'Mepo' },
      { x: 268, w: 38, val: 3, fill: 'var(--line-strong)', label: '3%', sub: 'Pbo' }
    ];
    bars.forEach((b) => {
      const hPx = Math.max(2, Math.round((b.val / 40) * 96));
      const y = 138 - hPx;
      svg.append(
        mkSvg('rect', { x: b.x, y, width: b.w, height: hPx, rx: 1, fill: b.fill }),
        mkSvg('text', { x: b.x + b.w / 2, y: Math.max(36, y - 5), 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: 'var(--ink)' }, b.label),
        mkSvg('text', { x: b.x + b.w / 2, y: 152, 'text-anchor': 'middle', 'font-size': 10, fill: 'var(--muted)' }, b.sub)
      );
    });

    const chartWrap = h('div', {},
      svg,
      h('p', { class: 'w-note' }, 'Mepo = mepolizumab; Pbo = placebo. Treated 78-mo actuarial survival (one study): 72% vs reported untreated 5-yr survival: 25%.')
    );

    let activeKey = 'mild';
    const render = () => {
      const s = scenarios[activeKey];
      btnGroup.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.key === activeKey ? 'true' : 'false');
      });
      verdictEl.textContent = s.title;
      fbEl.className = 'w-feedback ' + (s.tone === 'ok' ? 'ok' : s.tone === 'no' ? 'no' : '');
      fbEl.textContent = s.regimen;
      detailEl.textContent = s.caveat + ' ' + s.il5;
      echoWarn.textContent = echoCheck.checked
        ? 'Echo recorded: screen for myocarditis, pericarditis, endocarditis, or coronary vasculitis (~14% clinically recognizable; 39% of mortality).'
        : 'Action needed: perform echocardiography in all newly diagnosed patients—occult or overt cardiac involvement changes therapy.';
    };

    btnGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-key]');
      if (!btn) return;
      activeKey = btn.dataset.key;
      render();
    });
    echoCheck.addEventListener('change', render);

    const grid = h('div', { class: 'w-grid' },
      h('div', {}, btnGroup, echoLabel, outBox),
      chartWrap
    );
    body.replaceChildren(grid);
    render();
  };

  initEgpaLab();

  /* ======================================================================
   * Widget 2: PAN Organ-System Incidence Explorer (Table 375-6)
   * ====================================================================== */
  const initPanExplorer = () => {
    const body = document.querySelector('#w-pan-organ-explorer .w-body');
    if (!body) return;

    const organs = [
      { id: 'msk', name: 'Musculoskeletal', pct: 64, manifest: 'Arthritis, arthralgia, myalgia', action: 'Muscle biopsy combined with symptomatic nerve improves diagnostic yield when neuropathy coexists.' },
      { id: 'renal', name: 'Renal', pct: 60, manifest: 'Renal failure, hypertension', action: 'Arteritis WITHOUT glomerulonephritis (glomerulosclerosis may reflect severe hypertension). Microaneurysms can cause hemorrhage; catheter-directed dye arteriography detects renal aneurysms up to 1 cm.' },
      { id: 'pns', name: 'Peripheral nervous system', pct: 51, manifest: 'Peripheral neuropathy, mononeuritis multiplex', action: 'Nerve/muscle biopsy of a symptomatic distribution is one of the highest-yield tissue targets.' },
      { id: 'gi', name: 'Gastrointestinal tract', pct: 44, manifest: 'Abdominal pain, nausea and vomiting, bleeding, bowel infarction and perforation, cholecystitis, hepatic infarction, pancreatic infarction', action: 'Bowel infarction and perforation are leading causes of mortality in untreated PAN (5-yr survival 10–20%); evaluate urgently and screen for HBV/HCV.' },
      { id: 'skin', name: 'Skin', pct: 43, manifest: 'Rash, purpura, nodules, cutaneous infarcts, livedo reticularis, Raynaud’s phenomenon', action: 'Deep biopsy of symptomatic nodular skin lesions provides one of the highest diagnostic yields.' },
      { id: 'cardiac', name: 'Cardiac', pct: 36, manifest: 'Congestive heart failure, myocardial infarction, pericarditis', action: 'Cardiovascular events and intractable hypertension compound late morbidity and mortality; aggressive blood pressure control lessens vascular complications.' },
      { id: 'gu', name: 'Genitourinary', pct: 25, manifest: 'Testicular, ovarian, or epididymal pain', action: 'Biopsy of painful testes is a high-yield symptomatic site for confirming necrotizing arteritis.' },
      { id: 'cns', name: 'Central nervous system', pct: 23, manifest: 'Cerebral vascular accident, altered mental status, seizure', action: 'Intractable hypertension compounds CNS dysfunction; consider early-onset DADA2 if childhood stroke/PAN-like vasculitis occurs (TNF-inhibitor responsive).' }
    ];

    const h = Site.h;
    const listWrap = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select organ system from Table 375-6' });
    const outBox = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const big = h('div', { class: 'w-big' });
    const meterFill = h('i', { style: 'width:64%' });
    const meter = h('div', { class: 'meter' }, meterFill);
    const manP = h('p', { class: 'w-note' });
    const actP = h('div', { class: 'w-feedback ok' });
    outBox.append(big, meter, manP, actP);

    const sortBtn = h('button', { type: 'button', class: 'btn', 'aria-pressed': 'true' }, 'Order: Highest % first');
    let byPct = true;
    let activeId = 'renal';

    const renderList = () => {
      const items = byPct ? [...organs].sort((a, b) => b.pct - a.pct) : [
        organs[1], organs[0], organs[2], organs[3], organs[4], organs[5], organs[6], organs[7]
      ];
      listWrap.replaceChildren(...items.map((o) =>
        h('button', { type: 'button', 'data-id': o.id, 'aria-pressed': o.id === activeId ? 'true' : 'false' },
          o.name + ' (' + o.pct + '%)'
        )
      ));
      sortBtn.textContent = byPct ? 'Order: Highest % first (click for Table 375-6 order)' : 'Order: Table 375-6 order (click to sort by %)';
    };

    const renderDetail = () => {
      const o = organs.find((x) => x.id === activeId) || organs[0];
      listWrap.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.id === activeId ? 'true' : 'false');
      });
      big.textContent = o.name + ' — ' + o.pct + '% incidence';
      meterFill.style.width = Math.max(0, Math.min(100, o.pct)) + '%';
      manP.textContent = 'Table 375-6 manifestations: ' + o.manifest + '.';
      actP.textContent = 'Clinical & diagnostic pearl: ' + o.action;
    };

    listWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-id]');
      if (!btn) return;
      activeId = btn.dataset.id;
      renderDetail();
    });

    sortBtn.addEventListener('click', () => {
      byPct = !byPct;
      renderList();
      renderDetail();
    });

    body.replaceChildren(
      h('p', { class: 'w-note' }, 'Tap an organ system (Cupps & Fauci, Table 375-6) to inspect incidence, manifestations, and diagnostic biopsy/imaging guidance.'),
      h('div', { style: 'margin-bottom:8px;' }, sortBtn),
      h('div', { class: 'w-grid' }, listWrap, outBox)
    );
    renderList();
    renderDetail();
  };

  /* ======================================================================
   * Widget 3: MPA vs EGPA vs PAN Feature Sorter & Bedside Quiz
   * ====================================================================== */
  const initVasculitisSorter = () => {
    const body = document.querySelector('#w-vasculitis-sorter .w-body');
    if (!body) return;

    const features = [
      { id: 'venules', label: 'Capillaries & venules involved', match: ['MPA', 'EGPA'], note: 'Venule involvement is NOT seen in classic PAN; if present, it suggests microscopic polyangiitis (or EGPA).' },
      { id: 'gn', label: 'Pauci-immune glomerulonephritis', match: ['MPA', 'EGPA'], note: 'Very common in MPA (≥79%); less common in EGPA; absent in classic PAN (renal arteritis without GN).' },
      { id: 'granuloma', label: 'Extravascular granulomas + eosinophils', match: ['EGPA'], note: 'Characteristic of EGPA (absent in MPA—separating it from GPA—and absent in classic PAN).' },
      { id: 'asthma', label: 'Asthma + eosinophils >1000 cells/μL', match: ['EGPA'], note: 'Virtually universal hallmark in EGPA (>80% reach >1000/μL); eosinophilia is rare in PAN.' },
      { id: 'pulm_hem', label: 'Pulmonary capillaritis / alveolar hemorrhage', match: ['MPA'], note: 'Occurs in 12% of MPA patients; pulmonary arteries are spared in classic PAN.' },
      { id: 'aneurysm', label: 'Arterial aneurysms up to 1 cm (renal/visceral)', match: ['PAN'], note: 'Characteristic of classic PAN on catheter-directed dye arteriography (MR/CT lack resolution).' },
      { id: 'anca_mpo', label: 'Anti-MPO ANCA predominant', match: ['MPA', 'EGPA'], note: 'ANCA present in 75% of MPA and ~48% of EGPA (usually anti-MPO). ANCA are rarely found in PAN.' },
      { id: 'hbv', label: 'HBV / HCV or early-onset DADA2 mimic', match: ['PAN'], note: 'Screen all PAN patients for HBV/HCV; consider DADA2 (TNF-inhibitor responsive) in childhood/early-onset disease.' }
    ];

    const cases = [
      {
        stem: '61-year-old man: acute renal failure, hemoptysis, pauci-immune GN on biopsy, no sinus disease or lung nodules, no asthma, anti-MPO ANCA positive.',
        ans: 'MPA',
        why: 'MPA fits pauci-immune small-vessel vasculitis with GN (≥79%), alveolar hemorrhage (12%), anti-MPO ANCA (75%), and absent granulomas/upper airway lesions (which would favor GPA).'
      },
      {
        stem: '47-year-old woman: adult-onset asthma, allergic rhinitis, foot drop, palpable purpura, eosinophils 2,100 cells/μL, ANCA negative.',
        ans: 'EGPA',
        why: 'EGPA is defined by asthma, striking eosinophilia (>1000/μL in >80%), and vasculitis (mononeuritis multiplex up to 72%, skin ~51%). Only ~48% are ANCA positive—negative ANCA does not rule it out.'
      },
      {
        stem: '49-year-old man: severe abdominal pain, testicular tenderness, hypertension, normal chest imaging, eosinophils 120/μL, negative ANCA, 7 mm hepatic artery aneurysms on dye arteriogram.',
        ans: 'PAN',
        why: 'Classic PAN involves small/medium muscular arteries with aneurysms up to 1 cm, painful testes (high-yield biopsy), hypertension, and GI ischemia while sparing pulmonary arteries and lacking eosinophilia or ANCA.'
      },
      {
        stem: '55-year-old man: mononeuritis multiplex, livedo reticularis, renal insufficiency without active GN, negative ANCA, positive HBsAg.',
        ans: 'PAN',
        why: 'HBV-associated PAN-like vasculitis features immune-complex deposition of HBsAg/IgM/complement. Essential management adds antiviral therapy and withdraws immunosuppression once controlled.'
      },
      {
        stem: '44-year-old woman: asthma for 6 years, sinusitis, exertional dyspnea, troponin elevation, and pericardial effusion on echocardiography. Eosinophils 3,200/μL.',
        ans: 'EGPA',
        why: 'EGPA with myocardial involvement (responsible for 39% of mortality). Treat fulminant cardiac EGPA with daily cyclophosphamide + prednisone (not mepolizumab).'
      }
    ];

    const h = Site.h;
    const modeTabs = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Classifier mode' },
      h('button', { type: 'button', 'data-mode': 'matrix', 'aria-pressed': 'true' }, 'Feature Sorter'),
      h('button', { type: 'button', 'data-mode': 'quiz', 'aria-pressed': 'false' }, '5 Rapid Bedside Cases')
    );

    const panel = h('div', {});
    let mode = 'matrix';
    let selectedFeat = 'venules';
    let caseIdx = 0;
    let answered = null;

    const drawMatrix = () => {
      const f = features.find((x) => x.id === selectedFeat) || features[0];
      const fBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select clinical or pathologic feature' },
        ...features.map((item) =>
          h('button', { type: 'button', 'data-fid': item.id, 'aria-pressed': item.id === selectedFeat ? 'true' : 'false' }, item.label)
        )
      );
      fBtns.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-fid]');
        if (!b) return;
        selectedFeat = b.dataset.fid;
        drawMatrix();
      });

      const badgeRow = h('div', { class: 'cards', style: 'margin:10px 0;' },
        ...['MPA', 'EGPA', 'PAN'].map((dx) => {
          const hit = f.match.includes(dx);
          return h('div', {
            class: 'card',
            style: hit
              ? 'border-color:var(--good);background:var(--good-soft);'
              : 'border-style:dashed;opacity:0.75;'
          },
            h('span', { class: 'tag' }, hit ? 'MATCH ✓' : 'UNLIKELY / ABSENT'),
            h('h4', {}, dx === 'MPA' ? 'Microscopic Polyangiitis' : dx === 'EGPA' ? 'EGPA (Churg-Strauss)' : 'Polyarteritis Nodosa')
          );
        })
      );

      panel.replaceChildren(
        h('p', { class: 'w-note' }, 'Tap a finding to test whether it points to MPA, EGPA, or classic PAN:'),
        fBtns,
        badgeRow,
        h('div', { class: 'w-feedback ok' }, f.note)
      );
    };

    const drawQuiz = () => {
      const c = cases[caseIdx];
      const choices = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Choose diagnosis' },
        ...['MPA', 'EGPA', 'PAN'].map((opt) =>
          h('button', {
            type: 'button',
            'data-ans': opt,
            'aria-pressed': answered === opt ? 'true' : 'false'
          }, opt === 'MPA' ? 'MPA' : opt === 'EGPA' ? 'EGPA (Churg-Strauss)' : 'PAN')
        )
      );
      choices.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-ans]');
        if (!b) return;
        answered = b.dataset.ans;
        drawQuiz();
      });

      const prevBtn = h('button', { type: 'button', class: 'btn', id: 'vs-prev' }, 'Previous case');
      const nextBtn = h('button', { type: 'button', class: 'btn primary', id: 'vs-next' }, 'Next case');
      prevBtn.disabled = caseIdx === 0;
      nextBtn.disabled = caseIdx === cases.length - 1;
      const nav = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center;' },
        prevBtn,
        h('span', { class: 'w-note', style: 'margin:0;' }, 'Case ' + (caseIdx + 1) + ' of ' + cases.length),
        nextBtn
      );
      prevBtn.addEventListener('click', () => {
        if (caseIdx > 0) { caseIdx -= 1; answered = null; drawQuiz(); }
      });
      nextBtn.addEventListener('click', () => {
        if (caseIdx < cases.length - 1) { caseIdx += 1; answered = null; drawQuiz(); }
      });

      const nodes = [
        h('p', {}, h('strong', {}, 'Case ' + (caseIdx + 1) + ': '), c.stem),
        choices
      ];
      if (answered !== null) {
        const ok = answered === c.ans;
        nodes.push(h('div', { class: 'w-feedback ' + (ok ? 'ok' : 'no'), 'aria-live': 'polite' },
          (ok ? 'Correct (' + c.ans + '). ' : 'Not quite — best fit is ' + c.ans + '. ') + c.why
        ));
      }
      nodes.push(nav);
      panel.replaceChildren(...nodes);
    };

    modeTabs.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-mode]');
      if (!b) return;
      mode = b.dataset.mode;
      modeTabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.mode === mode ? 'true' : 'false'));
      if (mode === 'matrix') drawMatrix(); else drawQuiz();
    });

    body.replaceChildren(modeTabs, panel);
    drawMatrix();
  };

  /* ======================================================================
   * Widget 4: GCA & PMR Acute Pathway and IL-6 Monitoring Lab
   * ====================================================================== */
  const initGcaPmrLab = () => {
    const body = document.querySelector('#w-gca-pmr-decision .w-body');
    if (!body) return;

    const h = Site.h;
    const modeTabs = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'GCA/PMR Lab view' },
      h('button', { type: 'button', 'data-mode': 'monitor', 'aria-pressed': 'true' }, 'ESR / CRP Taper Interpreter'),
      h('button', { type: 'button', 'data-mode': 'cases', 'aria-pressed': 'false' }, '4 Bedside Scenarios')
    );
    const panel = h('div', {});

    let mode = 'monitor';
    let reg = 'pred';
    let state = 'minor';
    let caseIdx = 0;
    let choice = null;

    const matrix = {
      pred: {
        minor: {
          tone: '',
          head: 'Continue tapering with caution',
          body: 'Minor increases in ESR and/or CRP can occur during glucocorticoid tapering and do not necessarily reflect exacerbation of arteritis, particularly if the patient remains symptom-free. Reassess clinically and monitor closely.'
        },
        symptomatic: {
          tone: 'no',
          head: 'Evaluate for relapse AND infection',
          body: 'Symptom recurrence during prednisone tapering develops in 60–85% of GCA patients (and the majority of PMR patients), requiring a dosage increase. However, rising ESR/CRP can also occur for other reasons—including infection—so rule out infection before escalating steroids.'
        },
        normal: {
          tone: 'ok',
          head: 'Valid reassuring marker on prednisone alone',
          body: 'In patients treated with prednisone alone, ESR and/or CRP serve as useful indicators of inflammatory disease activity to guide tapering—provided clinical symptoms remain quiescent.'
        }
      },
      il6: {
        minor: {
          tone: 'no',
          head: 'Interpret cautiously — IL-6 blockade blunts markers',
          body: 'Tocilizumab and sarilumab block IL-6 signaling and prevent hepatic production of CRP and acute-phase proteins such as ESR. Even mild marker shifts warrant clinical evaluation for infection or active vasculitis.'
        },
        symptomatic: {
          tone: 'no',
          head: 'Treat clinically — do NOT wait for CRP/ESR rise',
          body: 'Normal or low CRP/ESR during IL-6 inhibitor therapy does NOT exclude GCA relapse or serious infection. Rely on cranial/visual/PMR symptoms, exam, and targeted imaging or microbiology.'
        },
        normal: {
          tone: 'no',
          head: 'Marker is BLINDED (cannot confirm remission or rule out infection)',
          body: 'Therapeutic IL-6 blockade normalizes CRP and ESR independently of disease activity, eliminating their utility for monitoring arteritis activity or infection assessment. Perform careful clinical follow-up at every visit.'
        }
      }
    };

    const gcaCases = [
      {
        stem: '72-year-old woman: new headache, jaw claudication, acute monocular visual blurring. Temporal artery biopsy cannot be performed for 5 days.',
        opts: [
          'Wait for the 5-day biopsy before giving steroids so histology stays interpretable',
          'Start prednisone 40–60 mg/d only; reserve IV steroids until biopsy proves arteritis',
          'Start urgent glucocorticoids (consider IV methylprednisolone 1000 mg daily for 3 days for ocular symptoms; arrange 3–5 cm TAB)',
          'Start infliximab + aspirin 81 mg daily'
        ],
        ans: 2,
        why: 'When ocular signs and symptoms occur, consider methylprednisolone 1000 mg daily for 3 days to protect remaining vision, and NEVER delay therapy for biopsy—TAB can remain positive even after ~14 days of glucocorticoids.'
      },
      {
        stem: '68-year-old man: bilateral shoulder/hip stiffness and pain, elevated ESR/CRP, no headache, no jaw claudication, no visual symptoms, normal serum CK, negative RF and anti-CCP.',
        opts: [
          'Isolated PMR — start prednisone 10–20 mg/d and monitor clinically for emerging GCA',
          'Classic GCA — start IV methylprednisolone 1000 mg daily for 3 days',
          'Start sarilumab 200 mg SC q2w as initial monotherapy',
          'Start methotrexate monotherapy because it eliminates prednisone side effects'
        ],
        ans: 0,
        why: 'Isolated PMR responds promptly to prednisone 10–20 mg/d. Check carefully at initial and follow-up visits because ~10–20% later develop GCA. Sarilumab is restricted to inadequate response/relapse on taper; methotrexate reduced prednisone by only ~1 mg on average without decreasing side effects.'
      },
      {
        stem: '66-year-old woman with GCA on prednisone taper who has developed significant glucocorticoid toxicity (35–65% risk). Which steroid-sparing agent has randomized-trial superiority for sustaining glucocorticoid-free remission?',
        opts: [
          'Infliximab (anti-TNF monoclonal antibody)',
          'Tocilizumab 162 mg SC weekly or every other week (+ 26-wk prednisone taper)',
          'Methotrexate as unequivocal first-line choice over IL-6 blockade',
          'Mepolizumab 300 mg SC monthly'
        ],
        ans: 1,
        why: 'Tocilizumab 162 mg SC q1w or q2w with a 26-week prednisone taper was superior to prednisone alone (PK studies also support 6 mg/kg IV q4w). Methotrexate trials were conflicting (reserved for patients unable to take tocilizumab), and infliximab showed no benefit in RCT.'
      },
      {
        stem: '70-year-old woman with isolated PMR who relapsed while tapering prednisone at 10 mg/d (≥7.5 mg/d threshold). No GCA symptoms. Which biologic demonstrated higher sustained remission in an RCT?',
        opts: [
          'Infliximab infusion',
          'Benralizumab SC',
          'Sarilumab 200 mg SC every 2 weeks + 14-week glucocorticoid taper',
          'Daily oral cyclophosphamide'
        ],
        ans: 2,
        why: 'In glucocorticoid-resistant PMR relapsing on prednisone ≥7.5 mg/d, sarilumab 200 mg SC q2w plus a 14-week glucocorticoid taper produced higher sustained remission rates vs glucocorticoids alone. Infliximab did not lessen relapse or glucocorticoid requirements.'
      }
    ];

    const drawMonitor = () => {
      const regBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Current regimen' },
        h('button', { type: 'button', 'data-reg': 'pred', 'aria-pressed': reg === 'pred' ? 'true' : 'false' }, 'Prednisone Alone'),
        h('button', { type: 'button', 'data-reg': 'il6', 'aria-pressed': reg === 'il6' ? 'true' : 'false' }, 'On IL-6 Inhibitor (Tocilizumab / Sarilumab)')
      );
      const stBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Clinical and marker status' },
        h('button', { type: 'button', 'data-st': 'normal', 'aria-pressed': state === 'normal' ? 'true' : 'false' }, 'Normal ESR / CRP'),
        h('button', { type: 'button', 'data-st': 'minor', 'aria-pressed': state === 'minor' ? 'true' : 'false' }, 'Minor Rise, Symptom-Free'),
        h('button', { type: 'button', 'data-st': 'symptomatic', 'aria-pressed': state === 'symptomatic' ? 'true' : 'false' }, 'New Symptoms or Fever')
      );
      regBtns.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-reg]');
        if (!b) return;
        reg = b.dataset.reg;
        drawMonitor();
      });
      stBtns.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-st]');
        if (!b) return;
        state = b.dataset.st;
        drawMonitor();
      });

      const res = matrix[reg][state];
      const out = h('div', { class: 'w-out', 'aria-live': 'polite' },
        h('div', { class: 'w-big' }, res.head),
        h('div', { class: 'w-feedback' + (res.tone ? ' ' + res.tone : '') }, res.body),
        h('p', { class: 'w-note' }, 'Long-term GCA surveillance reminder: patients are 18× more likely than the general population to develop thoracic aortic aneurysms.')
      );
      panel.replaceChildren(
        h('p', { class: 'w-note' }, 'Select the current therapy and lab/clinical status to check how Harrison’s interprets ESR/CRP during tapering:'),
        regBtns,
        stBtns,
        out
      );
    };

    const drawCases = () => {
      const c = gcaCases[caseIdx];
      const optWrap = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Management choice' },
        ...c.opts.map((txt, idx) =>
          h('button', { type: 'button', 'data-idx': String(idx), 'aria-pressed': choice === idx ? 'true' : 'false' }, txt)
        )
      );
      optWrap.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-idx]');
        if (!b) return;
        choice = Number(b.dataset.idx);
        drawCases();
      });

      const prevBtn = h('button', { type: 'button', class: 'btn' }, 'Previous');
      const nextBtn = h('button', { type: 'button', class: 'btn primary' }, 'Next');
      prevBtn.disabled = caseIdx === 0;
      nextBtn.disabled = caseIdx === gcaCases.length - 1;
      prevBtn.addEventListener('click', () => {
        if (caseIdx > 0) { caseIdx -= 1; choice = null; drawCases(); }
      });
      nextBtn.addEventListener('click', () => {
        if (caseIdx < gcaCases.length - 1) { caseIdx += 1; choice = null; drawCases(); }
      });

      const nodes = [
        h('p', {}, h('strong', {}, 'Scenario ' + (caseIdx + 1) + ': '), c.stem),
        optWrap
      ];
      if (choice !== null) {
        const ok = choice === c.ans;
        nodes.push(h('div', { class: 'w-feedback ' + (ok ? 'ok' : 'no'), 'aria-live': 'polite' },
          (ok ? 'Correct. ' : 'Not the best choice. ') + c.why
        ));
      }
      nodes.push(h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center;' },
        prevBtn,
        h('span', { class: 'w-note', style: 'margin:0;' }, 'Scenario ' + (caseIdx + 1) + ' of ' + gcaCases.length),
        nextBtn
      ));
      panel.replaceChildren(...nodes);
    };

    modeTabs.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-mode]');
      if (!b) return;
      mode = b.dataset.mode;
      modeTabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.mode === mode ? 'true' : 'false'));
      if (mode === 'monitor') drawMonitor(); else drawCases();
    });

    body.replaceChildren(modeTabs, panel);
    drawMonitor();
  };

  initPanExplorer();
  initVasculitisSorter();
  initGcaPmrLab();
});
