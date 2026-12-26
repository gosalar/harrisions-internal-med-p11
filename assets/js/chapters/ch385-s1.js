/* Widgets for ch385-s1 (Fibromyalgia — Harrison's 22e Ch 385)
   1. #w-criteria-calc : Interactive 2016 FM diagnostic criteria calculator (Fig. 385-1)
   2. #w-ddx-sorter    : Table 385-1 differential diagnosis classifier & filter
   3. #w-tx-selector   : Table 385-3 symptom-domain therapy matcher & 3 decision cases
*/
Site.ready(() => {
  'use strict';

  const makeSvg = (tag, attrs = {}) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };

  /* =========================================================================
     1. 2016 Fibromyalgia Diagnostic Criteria Calculator (#w-criteria-calc)
     ========================================================================= */
  const initCriteriaCalc = () => {
    const root = document.querySelector('#w-criteria-calc .w-body');
    if (!root) return;

    const sites = [
      // Region 1: Left upper (back view)
      { id: 'l-shoulder', label: 'Left shoulder', region: 1, excl: false, cx: 229, cy: 68 },
      { id: 'l-uarm', label: 'Left upper arm', region: 1, excl: false, cx: 221, cy: 96 },
      { id: 'l-larm', label: 'Left lower arm', region: 1, excl: false, cx: 214, cy: 128 },
      // Region 2: Right upper (front view)
      { id: 'r-shoulder', label: 'Right shoulder', region: 2, excl: false, cx: 61, cy: 68 },
      { id: 'r-uarm', label: 'Right upper arm', region: 2, excl: false, cx: 53, cy: 96 },
      { id: 'r-larm', label: 'Right lower arm', region: 2, excl: false, cx: 46, cy: 128 },
      // Region 3: Left lower (back view)
      { id: 'l-hip', label: 'Left hip / buttocks', region: 3, excl: false, cx: 244, cy: 138 },
      { id: 'l-uleg', label: 'Left upper leg', region: 3, excl: false, cx: 243, cy: 174 },
      { id: 'l-lleg', label: 'Left lower leg', region: 3, excl: false, cx: 243, cy: 214 },
      // Region 4: Right lower (front view)
      { id: 'r-hip', label: 'Right hip / buttocks', region: 4, excl: false, cx: 76, cy: 138 },
      { id: 'r-uleg', label: 'Right upper leg', region: 4, excl: false, cx: 75, cy: 174 },
      { id: 'r-lleg', label: 'Right lower leg', region: 4, excl: false, cx: 75, cy: 214 },
      // Region 5: Axial (back view)
      { id: 'neck', label: 'Neck', region: 5, excl: false, cx: 256, cy: 52 },
      { id: 'uback', label: 'Upper back', region: 5, excl: false, cx: 256, cy: 84 },
      { id: 'lback', label: 'Lower back', region: 5, excl: false, cx: 256, cy: 118 },
      // Excluded from generalized pain region count (jaws, chest, abdomen)
      { id: 'r-jaw', label: 'Right jaw', region: 0, excl: true, cx: 81, cy: 40 },
      { id: 'l-jaw', label: 'Left jaw', region: 0, excl: true, cx: 99, cy: 40 },
      { id: 'chest', label: 'Chest or breast', region: 0, excl: true, cx: 90, cy: 82 },
      { id: 'abdomen', label: 'Abdomen', region: 0, excl: true, cx: 90, cy: 114 }
    ];

    const groups = [
      { region: 1, title: 'Region 1 · Left Upper' },
      { region: 2, title: 'Region 2 · Right Upper' },
      { region: 3, title: 'Region 3 · Left Lower' },
      { region: 4, title: 'Region 4 · Right Lower' },
      { region: 5, title: 'Region 5 · Axial' },
      { region: 0, title: 'Excluded from Generalized Pain Count' }
    ];

    const sssWeek = [
      { id: 'fatigue', label: 'Fatigue' },
      { id: 'cognition', label: 'Trouble thinking or remembering' },
      { id: 'unrefresh', label: 'Waking up tired (unrefreshed)' }
    ];
    const sssScale = ['0 · None', '1 · Mild', '2 · Mod.', '3 · Severe'];
    const sssSix = [
      { id: 'abd', label: 'Pain or cramps in the abdomen' },
      { id: 'dep', label: 'Depression' },
      { id: 'ha', label: 'Headache' }
    ];

    const state = {
      selected: new Set(['l-shoulder', 'r-shoulder', 'l-uleg', 'r-uleg', 'neck', 'lback', 'r-hip']),
      week: { fatigue: 2, cognition: 2, unrefresh: 3 },
      six: { abd: true, dep: false, ha: true },
      duration3m: true
    };

    const presets = [
      {
        label: 'Typical FM',
        sites: ['l-shoulder', 'l-uarm', 'r-shoulder', 'r-uarm', 'l-hip', 'l-uleg', 'r-hip', 'r-uleg', 'neck', 'uback', 'lback'],
        week: { fatigue: 2, cognition: 2, unrefresh: 3 },
        six: { abd: true, dep: false, ha: true },
        dur: true
      },
      {
        label: 'Jaw / Chest Trap',
        sites: ['r-jaw', 'l-jaw', 'chest', 'abdomen', 'r-uleg', 'l-uleg'],
        week: { fatigue: 3, cognition: 2, unrefresh: 3 },
        six: { abd: true, dep: false, ha: true },
        dur: true
      },
      {
        label: 'WPI 4–6 + SSS ≥ 9',
        sites: ['l-shoulder', 'r-shoulder', 'l-uleg', 'lback', 'r-hip'],
        week: { fatigue: 3, cognition: 2, unrefresh: 3 },
        six: { abd: false, dep: true, ha: false },
        dur: true
      },
      {
        label: 'Clear All',
        sites: [],
        week: { fatigue: 0, cognition: 0, unrefresh: 0 },
        six: { abd: false, dep: false, ha: false },
        dur: false
      }
    ];

    root.textContent = '';

    // Presets toolbar
    const presetRow = Site.h('div', { class: 'crit-presets', role: 'group', 'aria-label': 'Load clinical example' });
    const presetBtns = presets.map((p) => {
      const btn = Site.h('button', { type: 'button', class: 'btn' }, p.label);
      btn.addEventListener('click', () => {
        state.selected = new Set(p.sites);
        state.week = { ...p.week };
        state.six = { ...p.six };
        state.duration3m = p.dur;
        sync();
      });
      presetRow.appendChild(btn);
      return btn;
    });
    root.appendChild(presetRow);

    const layout = Site.h('div', { class: 'crit-layout' });
    const leftPanel = Site.h('div', { class: 'crit-panel' });
    const rightPanel = Site.h('div', { class: 'crit-panel' });
    layout.appendChild(leftPanel);
    layout.appendChild(rightPanel);
    root.appendChild(layout);

    // Live SVG body schematic (mirrors Fig. 385-1 front/back layout)
    const mapWrap = Site.h('div', { class: 'body-map-wrap' });
    mapWrap.appendChild(Site.h('p', { class: 'body-map-cap' }, 'Live WPI & Region Map (Front · Back)'));

    const svg = makeSvg('svg', {
      class: 'bm-svg',
      viewBox: '0 0 340 258',
      'aria-hidden': 'true'
    });

    // Helper to draw a simple stylized body silhouette
    const addBody = (cx) => {
      svg.appendChild(makeSvg('circle', { class: 'bm-silhouette', cx, cy: 32, r: 16 }));
      svg.appendChild(makeSvg('rect', { class: 'bm-silhouette', x: cx - 8, y: 47, width: 16, height: 10, rx: 3 }));
      svg.appendChild(makeSvg('path', {
        class: 'bm-silhouette',
        d: `M${cx - 26} 58 H${cx + 26} L${cx + 23} 134 H${cx - 23} Z`
      }));
      // Arms
      svg.appendChild(makeSvg('path', {
        class: 'bm-silhouette',
        d: `M${cx - 26} 59 L${cx - 41} 98 L${cx - 48} 138 L${cx - 38} 141 L${cx - 28} 102 L${cx - 23} 74 Z`
      }));
      svg.appendChild(makeSvg('path', {
        class: 'bm-silhouette',
        d: `M${cx + 26} 59 L${cx + 41} 98 L${cx + 48} 138 L${cx + 38} 141 L${cx + 28} 102 L${cx + 23} 74 Z`
      }));
      // Legs
      svg.appendChild(makeSvg('path', {
        class: 'bm-silhouette',
        d: `M${cx - 21} 134 H${cx - 3} L${cx - 6} 232 H${cx - 20} Z`
      }));
      svg.appendChild(makeSvg('path', {
        class: 'bm-silhouette',
        d: `M${cx + 3} 134 H${cx + 21} L${cx + 20} 232 H${cx + 6} Z`
      }));
    };

    addBody(90);  // Front view (patient right is viewer left)
    addBody(256); // Back view (patient left is viewer left)

    svg.appendChild(Object.assign(makeSvg('text', { class: 'bm-label', x: 90, y: 249, 'text-anchor': 'middle' }), { textContent: 'FRONT (R-side on left)' }));
    svg.appendChild(Object.assign(makeSvg('text', { class: 'bm-label', x: 256, y: 249, 'text-anchor': 'middle' }), { textContent: 'BACK (L-side on left)' }));

    // Region halos (Regions 1–5)
    const haloDefs = {
      1: makeSvg('ellipse', { class: 'bm-region-halo', cx: 221, cy: 100, rx: 19, ry: 44, transform: 'rotate(12 221 100)' }),
      2: makeSvg('ellipse', { class: 'bm-region-halo', cx: 53, cy: 100, rx: 19, ry: 44, transform: 'rotate(12 53 100)' }),
      3: makeSvg('ellipse', { class: 'bm-region-halo', cx: 243, cy: 179, rx: 14, ry: 52 }),
      4: makeSvg('ellipse', { class: 'bm-region-halo', cx: 75, cy: 179, rx: 14, ry: 52 }),
      5: makeSvg('ellipse', { class: 'bm-region-halo', cx: 256, cy: 86, rx: 16, ry: 45 })
    };
    Object.entries(haloDefs).forEach(([, el]) => svg.appendChild(el));

    // Region labels on diagram
    const rLabels = [
      [196, 62, 'R1'],
      [28, 62, 'R2'],
      [220, 179, 'R3'],
      [51, 179, 'R4'],
      [283, 88, 'R5']
    ];
    rLabels.forEach(([x, y, txt]) => {
      const t = makeSvg('text', { class: 'bm-label', x, y, 'text-anchor': 'middle', 'font-weight': '600' });
      t.textContent = txt;
      svg.appendChild(t);
    });

    const dotMap = {};
    sites.forEach((s) => {
      const dot = makeSvg('circle', {
        class: `bm-dot${s.excl ? ' excl' : ''}`,
        cx: s.cx,
        cy: s.cy,
        r: s.excl ? 4.5 : 5
      });
      svg.appendChild(dot);
      dotMap[s.id] = dot;
    });
    mapWrap.appendChild(svg);

    const legend = Site.h('div', { class: 'bm-legend' },
      Site.h('span', {}, Site.h('i', { class: 'bm-swatch' }), 'Counts toward WPI & Region'),
      Site.h('span', {}, Site.h('i', { class: 'bm-swatch excl' }), 'WPI only (excluded from Regions)')
    );
    mapWrap.appendChild(legend);
    leftPanel.appendChild(mapWrap);

    // Live Verdict Card inside left panel on wide screens, clearly below map
    const verdict = Site.h('div', { class: 'crit-verdict', 'aria-live': 'polite' });
    const scoreGrid = Site.h('div', { class: 'crit-scores' });
    const wpiBox = Site.h('div', { class: 'crit-score-box' },
      Site.h('span', { class: 'cs-val', id: 'fm-wpi-val' }, '0 / 19'),
      Site.h('span', { class: 'cs-lbl' }, 'WPI Score')
    );
    const regBox = Site.h('div', { class: 'crit-score-box' },
      Site.h('span', { class: 'cs-val', id: 'fm-reg-val' }, '0 / 5'),
      Site.h('span', { class: 'cs-lbl' }, 'Gen. Pain')
    );
    const sssBox = Site.h('div', { class: 'crit-score-box' },
      Site.h('span', { class: 'cs-val', id: 'fm-sss-val' }, '0 / 12'),
      Site.h('span', { class: 'cs-lbl' }, 'SSS Score')
    );
    scoreGrid.append(wpiBox, regBox, sssBox);

    const verdictTitle = Site.h('div', { class: 'w-big', id: 'fm-verdict-title' }, '');
    const ruleList = Site.h('ul', { class: 'crit-rules' });
    const rule1Li = Site.h('li');
    const rule2Li = Site.h('li');
    const rule3Li = Site.h('li');
    ruleList.append(rule1Li, rule2Li, rule3Li);

    verdict.append(scoreGrid, verdictTitle, ruleList);
    leftPanel.appendChild(verdict);

    // Right panel: Step 1 — WPI site selector grouped by Region
    const siteBtns = {};
    const groupMetas = {};
    groups.forEach((g) => {
      const box = Site.h('div', { class: 'crit-group' });
      const meta = Site.h('span', { class: 'crit-group-meta' }, g.region === 0 ? 'Not counted in Regions' : 'Region inactive');
      groupMetas[g.region] = meta;
      box.appendChild(Site.h('div', { class: 'crit-group-head' },
        Site.h('span', { class: 'crit-group-title' }, g.title),
        meta
      ));
      const chips = Site.h('div', { class: 'wpi-chips' });
      sites.filter((s) => s.region === g.region).forEach((s) => {
        const btn = Site.h('button', {
          type: 'button',
          class: `wpi-chip${s.excl ? ' excl' : ''}`,
          'aria-pressed': String(state.selected.has(s.id))
        }, s.label);
        btn.addEventListener('click', () => {
          if (state.selected.has(s.id)) state.selected.delete(s.id);
          else state.selected.add(s.id);
          sync();
        });
        siteBtns[s.id] = btn;
        chips.appendChild(btn);
      });
      box.appendChild(chips);
      rightPanel.appendChild(box);
    });

    // Step 2 — SSS selector
    const sssBoxPanel = Site.h('div', { class: 'crit-group' });
    sssBoxPanel.appendChild(Site.h('div', { class: 'crit-group-head' },
      Site.h('span', { class: 'crit-group-title' }, 'Symptom Severity Score (SSS, 0–12)'),
      Site.h('span', { class: 'crit-group-meta' }, 'Past week + past 6 mo')
    ));
    sssBoxPanel.appendChild(Site.h('p', { class: 'w-note', style: 'margin:0 0 8px;font-size:0.8rem;' },
      'Past-week scale (Fig. 385-1): 0 = no problem · 1 = slight/mild (generally mild or intermittent) · 2 = moderate (considerable problems; often present and/or at a moderate level) · 3 = severe (continuous, life-disturbing).'
    ));

    const weekBtns = {};
    sssWeek.forEach((item) => {
      const row = Site.h('div', { class: 'sss-item' });
      row.appendChild(Site.h('span', { class: 'sss-label' }, `${item.label} (past week)`));
      const scale = Site.h('div', { class: 'sss-scale', role: 'group', 'aria-label': `${item.label} severity` });
      weekBtns[item.id] = sssScale.map((txt, idx) => {
        const b = Site.h('button', {
          type: 'button',
          class: 'sss-btn',
          'aria-pressed': String(state.week[item.id] === idx)
        }, txt);
        b.addEventListener('click', () => {
          state.week[item.id] = idx;
          sync();
        });
        scale.appendChild(b);
        return b;
      });
      row.appendChild(scale);
      sssBoxPanel.appendChild(row);
    });

    const sixWrap = Site.h('div', { class: 'sss-item' });
    sixWrap.appendChild(Site.h('span', { class: 'sss-label' }, 'During the past 6 months (+1 each if present)'));
    const somRow = Site.h('div', { class: 'somatic-row' });
    const sixInputs = {};
    sssSix.forEach((item) => {
      const inp = Site.h('input', { type: 'checkbox' });
      inp.checked = Boolean(state.six[item.id]);
      inp.addEventListener('change', () => {
        state.six[item.id] = inp.checked;
        sync();
      });
      sixInputs[item.id] = inp;
      somRow.appendChild(Site.h('label', { class: 'w-check' }, inp, item.label));
    });
    sixWrap.appendChild(somRow);
    sssBoxPanel.appendChild(sixWrap);

    // Step 3 — Duration toggle
    const durWrap = Site.h('div', { class: 'sss-item' });
    const durInput = Site.h('input', { type: 'checkbox' });
    durInput.checked = state.duration3m;
    durInput.addEventListener('change', () => {
      state.duration3m = durInput.checked;
      sync();
    });
    durWrap.appendChild(Site.h('label', { class: 'w-check' },
      durInput,
      'Symptoms in section 3 and pain present at a similar clinical level for at least 3 months'
    ));
    sssBoxPanel.appendChild(durWrap);
    rightPanel.appendChild(sssBoxPanel);

    const setRule = (li, met, text) => {
      li.textContent = '';
      li.appendChild(Site.h('span', { class: `rule-tag ${met ? 'met' : 'unmet'}` }, met ? 'MET' : 'UNMET'));
      li.appendChild(Site.h('span', {}, text));
    };

    const sync = () => {
      // Compute WPI & Regions
      const wpi = state.selected.size;
      const activeRegions = new Set();
      sites.forEach((s) => {
        const on = state.selected.has(s.id);
        siteBtns[s.id].setAttribute('aria-pressed', String(on));
        dotMap[s.id].classList.toggle('on', on);
        if (on && s.region > 0) activeRegions.add(s.region);
      });

      [1, 2, 3, 4, 5].forEach((r) => {
        const hit = activeRegions.has(r);
        haloDefs[r].classList.toggle('active', hit);
        groupMetas[r].textContent = hit ? 'Counted (1/5)' : 'Inactive';
        groupMetas[r].classList.toggle('hit', hit);
      });

      // Compute SSS
      const weekSum = sssWeek.reduce((acc, it) => {
        const v = Math.max(0, Math.min(3, Number(state.week[it.id]) || 0));
        weekBtns[it.id].forEach((btn, idx) => btn.setAttribute('aria-pressed', String(idx === v)));
        return acc + v;
      }, 0);
      const sixSum = sssSix.reduce((acc, it) => {
        sixInputs[it.id].checked = Boolean(state.six[it.id]);
        return acc + (state.six[it.id] ? 1 : 0);
      }, 0);
      const sss = weekSum + sixSum;
      const regCount = activeRegions.size;
      durInput.checked = state.duration3m;

      // Update numbers
      wpiBox.querySelector('.cs-val').textContent = `${wpi} / 19`;
      regBox.querySelector('.cs-val').textContent = `${regCount} / 5`;
      sssBox.querySelector('.cs-val').textContent = `${sss} / 12`;

      const c1 = (wpi >= 7 && sss >= 5) || (wpi >= 4 && wpi <= 6 && sss >= 9);
      const c2 = regCount >= 4;
      const c3 = Boolean(state.duration3m);
      const pass = c1 && c2 && c3;

      verdict.classList.toggle('pass', pass);
      verdict.classList.toggle('fail', !pass);
      verdictTitle.textContent = pass
        ? 'Fulfills all 2016 diagnostic criteria for FM'
        : 'Does not yet fulfill all 2016 FM criteria';

      setRule(rule1Li, c1, `Criterion 1: WPI ≥ 7 & SSS ≥ 5 OR WPI 4–6 & SSS ≥ 9 (currently WPI ${wpi}, SSS ${sss})`);
      setRule(rule2Li, c2, `Criterion 2: Generalized pain in ≥ 4/5 regions excluding jaws/chest/abdomen (${regCount}/5)`);
      setRule(rule3Li, c3, 'Criterion 3: Symptoms and pain at a similar level for ≥ 3 months');

      // Ensure no unused variable warning if presetBtns inspected later
      void presetBtns;
    };

    sync();
  };

  /* =========================================================================
     2. Differential Diagnosis Classifier & Filter (#w-ddx-sorter)
     ========================================================================= */
  const initDdxSorter = () => {
    const root = document.querySelector('#w-ddx-sorter .w-body');
    if (!root) return;

    const categories = [
      'Inflammatory',
      'Infectious',
      'Noninflammatory',
      'Endocrine',
      'Neurologic Diseases',
      'Psychiatric Disease',
      'Drugs'
    ];

    const items = [
      { name: 'Polymyalgia rheumatica', cat: 'Inflammatory' },
      { name: 'Inflammatory arthritis: rheumatoid arthritis, spondyloarthritides', cat: 'Inflammatory' },
      { name: 'Connective tissue diseases: systemic lupus erythematosus, Sjögren’s syndrome', cat: 'Inflammatory' },
      { name: 'Hepatitis C', cat: 'Infectious' },
      { name: 'HIV infection', cat: 'Infectious' },
      { name: 'Lyme disease', cat: 'Infectious' },
      { name: 'Parvovirus B19 infection', cat: 'Infectious' },
      { name: 'Epstein-Barr virus infection', cat: 'Infectious' },
      { name: 'Degenerative joint/spine/disk disease', cat: 'Noninflammatory' },
      { name: 'Myofascial pain syndromes', cat: 'Noninflammatory' },
      { name: 'Bursitis, tendinitis, repetitive strain injuries', cat: 'Noninflammatory' },
      { name: 'Hypo- or hyperthyroidism', cat: 'Endocrine' },
      { name: 'Hyperparathyroidism', cat: 'Endocrine' },
      { name: 'Multiple sclerosis', cat: 'Neurologic Diseases' },
      { name: 'Neuropathic pain syndromes', cat: 'Neurologic Diseases' },
      { name: 'Major depressive disorder', cat: 'Psychiatric Disease' },
      { name: 'Statins', cat: 'Drugs' },
      { name: 'Aromatase inhibitors', cat: 'Drugs' }
    ];

    // Note: Table 385-1 has 18 rows of individual conditions! Let's update description dynamically.
    let mode = 'sort';
    let idx = 0;
    let score = 0;
    let answered = false;
    let activeFilter = 'All';

    // Keep deterministic well-mixed order so learners cross categories immediately
    const order = [0, 16, 11, 5, 8, 13, 15, 17, 6, 1, 12, 9, 14, 3, 2, 10, 4, 7];

    root.textContent = '';

    const modeBar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Differential tool mode' });
    const sortModeBtn = Site.h('button', { type: 'button', 'aria-pressed': 'true' }, 'Classify Practice');
    const filterModeBtn = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, `Browse by Category (${items.length})`);
    modeBar.append(sortModeBtn, filterModeBtn);
    root.appendChild(modeBar);

    const panel = Site.h('div', { class: 'ddx-panel' });
    root.appendChild(panel);

    const renderSort = () => {
      panel.textContent = '';
      const total = order.length;
      if (idx >= total) {
        const pct = Math.max(0, Math.min(100, Math.round((score / total) * 100)));
        const done = Site.h('div', { class: 'ddx-prompt' },
          Site.h('div', { class: 'w-big' }, `Classified ${score} / ${total} (${pct}%)`),
          Site.h('div', { class: 'meter', style: 'margin:10px 0;' }, Site.h('i', { style: `width:${pct}%` })),
          Site.h('p', { class: 'w-note' }, 'All Table 385-1 conditions reviewed. Reset to practice again or switch to Browse by Category.')
        );
        const restart = Site.h('button', { type: 'button', class: 'btn primary', style: 'margin-top:8px;' }, 'Restart Deck');
        restart.addEventListener('click', () => {
          idx = 0;
          score = 0;
          answered = false;
          renderSort();
        });
        done.appendChild(restart);
        panel.appendChild(done);
        return;
      }

      const current = items[order[idx]];
      const prompt = Site.h('div', { class: 'ddx-prompt' });
      const prog = Site.h('div', { class: 'ddx-progress' },
        Site.h('span', {}, `Condition ${idx + 1} of ${total}`),
        Site.h('span', {}, `Score: ${score} / ${idx + (answered ? 1 : 0)}`)
      );
      prompt.append(prog, Site.h('p', { class: 'ddx-term' }, current.name));

      const catBtns = Site.h('div', { class: 'ddx-cats', role: 'group', 'aria-label': 'Choose Table 385-1 category' });
      const feedback = Site.h('div', { 'aria-live': 'polite' });
      const nextBtn = Site.h('button', { type: 'button', class: 'btn primary', style: 'margin-top:10px;display:none;' },
        idx + 1 < total ? 'Next Condition →' : 'See Summary'
      );

      const allBtns = categories.map((cat) => {
        const b = Site.h('button', { type: 'button', class: 'btn' }, cat);
        b.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const ok = cat === current.cat;
          if (ok) score += 1;
          allBtns.forEach((other) => {
            other.disabled = true;
            if (other.textContent === current.cat) other.classList.add('primary');
          });
          prog.lastChild.textContent = `Score: ${score} / ${idx + 1}`;
          feedback.className = `w-feedback ${ok ? 'ok' : 'no'}`;
          feedback.textContent = ok
            ? `Correct — listed under "${current.cat}" in Table 385-1.`
            : `Not quite — Table 385-1 groups "${current.name}" under "${current.cat}".`;
          nextBtn.style.display = 'inline-flex';
        });
        catBtns.appendChild(b);
        return b;
      });

      nextBtn.addEventListener('click', () => {
        idx += 1;
        answered = false;
        renderSort();
      });

      prompt.append(catBtns, feedback, nextBtn);
      panel.appendChild(prompt);
    };

    const renderFilter = () => {
      panel.textContent = '';
      const fBar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter Table 385-1 categories', style: 'margin-top:10px;' });
      ['All', ...categories].forEach((cat) => {
        const count = cat === 'All' ? items.length : items.filter((i) => i.cat === cat).length;
        const b = Site.h('button', { type: 'button', 'aria-pressed': String(activeFilter === cat) }, `${cat} (${count})`);
        b.addEventListener('click', () => {
          activeFilter = cat;
          renderFilter();
        });
        fBar.appendChild(b);
      });
      const shown = activeFilter === 'All' ? items : items.filter((i) => i.cat === activeFilter);
      const list = Site.h('ul', { class: 'ddx-list' });
      shown.forEach((it) => {
        list.appendChild(Site.h('li', { class: 'ddx-card' },
          Site.h('span', { class: 'dc-cat' }, it.cat),
          it.name
        ));
      });
      panel.append(fBar, list);
    };

    const setMode = (nextMode) => {
      mode = nextMode;
      sortModeBtn.setAttribute('aria-pressed', String(mode === 'sort'));
      filterModeBtn.setAttribute('aria-pressed', String(mode === 'filter'));
      if (mode === 'sort') renderSort();
      else renderFilter();
    };

    sortModeBtn.addEventListener('click', () => setMode('sort'));
    filterModeBtn.addEventListener('click', () => setMode('filter'));
    renderSort();
  };

  /* =========================================================================
     3. Symptom-Domain Therapy Matcher & Decisions (#w-tx-selector)
     ========================================================================= */
  const initTxSelector = () => {
    const root = document.querySelector('#w-tx-selector .w-body');
    if (!root) return;

    const profiles = {
      sleep: {
        title: 'Pain + Prominent Sleep Disturbance',
        summary: 'Use a single agent with both analgesic and sleep-promoting effects.',
        agents: [
          { tag: 'Muscle relaxant', name: 'Cyclobenzaprine', dose: '10–40 mg daily, at bedtime or in divided doses up to 4×/d', note: 'Table 385-3 (see Aug 2025 FDA update under table for sublingual formulation)' },
          { tag: 'Sedating antidepressant', name: 'Amitriptyline', dose: '10–50 mg/d; recommended to take at bedtime', note: 'Table 385-3 (printed “Amitryptiline”)' },
          { tag: 'Alpha-2-delta ligand · FDA-approved', name: 'Pregabalin', dose: '150–450 mg/d; begin at 75 mg bid for at least 1 week', note: 'Gabapentin is also named in chapter prose.' }
        ],
        titrate: null
      },
      mood: {
        title: 'Pain + Fatigue, Anxiety, or Depression',
        summary: 'Agents with both analgesic and antidepressant/anxiolytic effects may be the best first choice.',
        agents: [
          { tag: 'SNRI · FDA-approved', name: 'Duloxetine', dose: '60 mg/d; begin at 30 mg/d for 1 week', note: 'FDA-approved · Cochrane review (Hauser et al., 2013)' },
          { tag: 'SNRI · FDA-approved', name: 'Milnacipran', dose: '50 mg bid; titrate over 7 days', note: 'See 7-day titration schedule below.' }
        ],
        titrate: [
          { when: 'Day 1', dose: '12.5 mg once' },
          { when: 'Days 2–3', dose: '12.5 mg bid' },
          { when: 'Days 4–7', dose: '25 mg bid' },
          { when: 'After day 7', dose: '50 mg bid' }
        ]
      },
      trigger: {
        title: 'Comorbid Inflammatory Trigger (e.g., RA / SLE flare)',
        summary: 'Clearly separate treatment goals for each medication: anti-inflammatory agents treat the trigger, NOT FM symptoms.',
        agents: [
          { tag: 'Trigger-only · NOT FM pain', name: 'Glucocorticoids or NSAIDs', dose: 'Guided by the underlying inflammatory condition', note: 'Ineffective against FM-related central pain symptoms.', kind: 'trigger' },
          { tag: 'Central pain target', name: 'Pair with nonpharmacologic care + domain-matched FM agent', dose: 'Select sleep-promoting vs. SNRI option per dominant symptom cluster', note: 'Start low-level aerobic exercise once stabilized.' }
        ],
        titrate: null
      }
    };

    const cases = [
      {
        stem: 'Case 1: A 39-year-old sedentary patient with new FM has widespread pain, unrefreshing sleep, and mild stiffness (no mood symptoms). She wants to start lifting heavy weights immediately and asks for an anti-inflammatory steroid burst.',
        opts: [
          'Start oral prednisone for widespread pain and begin heavy resistance training now.',
          'Educate on function goals, start low-level supervised or water-based aerobic exercise first, and consider a sleep-promoting analgesic (e.g., bedtime cyclobenzaprine or amitriptyline, or pregabalin).',
          'Begin oxycodone nightly to improve sleep and wait for pain to resolve before exercising.',
          'Start milnacipran 50 mg bid immediately without titration.'
        ],
        ans: 1,
        explain: 'Glucocorticoids do not treat FM symptoms, strong opioids worsen symptoms and function, and milnacipran requires 7-day titration (and favors fatigue/mood). Inactive patients start best with low-level aerobic exercise before strength training.'
      },
      {
        stem: 'Case 2: A 48-year-old patient with RA in joint remission has diffuse pain beyond joints, profound fatigue, anxious worry, and anhedonia.',
        opts: [
          'Increase systemic glucocorticoids to eliminate remaining pain.',
          'Order repeat ANA, RF, anti-CCP, and a cervical-lumbar spine MRI.',
          'Screen for major depressive disorder and consider a dual analgesic/antidepressant option such as duloxetine (30 mg/d × 1 week → 60 mg/d) or milnacipran (7-day titration to 50 mg bid) with exercise pacing.',
          'Schedule weekly clinic visits to closely monitor pain intensity.'
        ],
        ans: 2,
        explain: 'Pain beyond joint boundaries plus fatigue/mood features points to comorbid FM. Screen for MDD (depressed mood and anhedonia), match a single dual-action SNRI to pain + fatigue/anxiety/depression, and discourage frequent illness-focused visits or unnecessary repeat imaging.'
      },
      {
        stem: 'Case 3: A 55-year-old patient on a strong opioid for chronic FM pain reports worsening fatigue, poor function, and unchanged widespread aching. He asks whether to increase the opioid or switch to scheduled tramadol/acetaminophen.',
        opts: [
          'Explain that strong opioids lack efficacy and worsen symptoms/function; generally discourage tramadol due to opioid-related adverse effects; shift to functional goals and non-opioid modalities (incl. exercise/TENS).',
          'Escalate the strong opioid slowly until pain reaches zero.',
          'Guarantee that tramadol/acetaminophen 4×/d is completely free of opioid adverse effects.',
          'Stop all nonpharmacologic care because pharmacotherapy is failing.'
        ],
        ans: 0,
        explain: 'Strong opioids should be avoided entirely in FM. Tramadol shows indication of efficacy in studies but is generally discouraged because of opioid-related adverse effects. Functional goals, aerobic exercise, and FDA-approved TENS (shown to reduce movement-evoked pain and fatigue) anchor management.'
      }
    ];

    let mode = 'match';
    let profileKey = 'sleep';
    let strongOpioid = false;
    let tramadolFlag = false;
    let caseIdx = 0;
    const caseChoice = {};

    root.textContent = '';

    const modeBar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Therapy lab mode' });
    const matchBtn = Site.h('button', { type: 'button', 'aria-pressed': 'true' }, 'Domain Matcher');
    const caseBtn = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, 'Next-Step Decisions (3)');
    modeBar.append(matchBtn, caseBtn);
    root.appendChild(modeBar);

    const panel = Site.h('div', { class: 'tx-panel' });
    root.appendChild(panel);

    const renderMatch = () => {
      panel.textContent = '';
      const pBar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Dominant symptom profile', style: 'margin-top:10px;' });
      [
        ['sleep', 'Pain + Sleep'],
        ['mood', 'Pain + Fatigue / Mood'],
        ['trigger', 'Inflammatory Trigger']
      ].forEach(([key, lbl]) => {
        const b = Site.h('button', { type: 'button', 'aria-pressed': String(profileKey === key) }, lbl);
        b.addEventListener('click', () => {
          profileKey = key;
          renderMatch();
        });
        pBar.appendChild(b);
      });

      const toggles = Site.h('div', { style: 'display:flex;flex-wrap:wrap;gap:14px;margin:10px 0;' });
      const opInp = Site.h('input', { type: 'checkbox' });
      opInp.checked = strongOpioid;
      opInp.addEventListener('change', () => { strongOpioid = opInp.checked; renderMatch(); });
      const trInp = Site.h('input', { type: 'checkbox' });
      trInp.checked = tramadolFlag;
      trInp.addEventListener('change', () => { tramadolFlag = trInp.checked; renderMatch(); });
      toggles.append(
        Site.h('label', { class: 'w-check' }, opInp, 'Evaluating strong opioid request'),
        Site.h('label', { class: 'w-check' }, trInp, 'Considering tramadol / acetaminophen')
      );

      const p = profiles[profileKey];
      const outHead = Site.h('div', { class: 'w-out', style: 'margin-top:6px;' },
        Site.h('div', { class: 'w-big' }, p.title),
        Site.h('p', { class: 'w-note' }, p.summary)
      );

      const cards = Site.h('div', { class: 'tx-cards' });
      p.agents.forEach((a) => {
        cards.appendChild(Site.h('div', { class: `tx-card${a.kind ? ' ' + a.kind : ''}` },
          Site.h('span', { class: 'tx-tag' }, a.tag),
          Site.h('h5', {}, a.name),
          Site.h('p', {}, Site.h('strong', {}, 'Dose: '), a.dose),
          Site.h('p', { class: 'w-note' }, a.note)
        ));
      });

      if (strongOpioid) {
        cards.appendChild(Site.h('div', { class: 'tx-card caution' },
          Site.h('span', { class: 'tx-tag' }, 'Avoid · Strong Opioids'),
          Site.h('h5', {}, 'Do Not Prescribe Strong Opioids'),
          Site.h('p', {}, 'No demonstrated efficacy in FM; adverse effects can worsen both symptoms and function.')
        ));
      }
      if (tramadolFlag) {
        cards.appendChild(Site.h('div', { class: 'tx-card caution' },
          Site.h('span', { class: 'tx-tag' }, 'Generally Discouraged'),
          Site.h('h5', {}, 'Tramadol + Acetaminophen'),
          Site.h('p', {}, '37.5 mg tramadol + 325 mg acetaminophen up to 4×/d (Table 385-3). Mild SNRI activity with indication of efficacy, but generally discouraged due to opioid-related adverse effects.')
        ));
      }

      panel.append(pBar, toggles, outHead, cards);

      if (p.titrate) {
        const tBox = Site.h('div', { class: 'tx-titrate' },
          Site.h('strong', {}, 'Milnacipran 7-day titration schedule (Table 385-3, footnote d)')
        );
        const grid = Site.h('div', { class: 'titrate-steps' });
        p.titrate.forEach((st) => {
          grid.appendChild(Site.h('div', { class: 'titrate-step' },
            Site.h('b', {}, st.when),
            st.dose
          ));
        });
        tBox.appendChild(grid);
        panel.appendChild(tBox);
      }
    };

    const renderCases = () => {
      panel.textContent = '';
      const nav = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select clinical case', style: 'margin-top:10px;' });
      cases.forEach((_, i) => {
        const b = Site.h('button', { type: 'button', 'aria-pressed': String(caseIdx === i) }, `Case ${i + 1}`);
        b.addEventListener('click', () => { caseIdx = i; renderCases(); });
        nav.appendChild(b);
      });

      const c = cases[caseIdx];
      const chosen = caseChoice[caseIdx];
      const box = Site.h('div', { class: 'case-box' },
        Site.h('p', { style: 'margin:0;font-weight:600;' }, c.stem)
      );
      const opts = Site.h('div', { class: 'case-opts' });
      c.opts.forEach((text, i) => {
        const isSel = chosen === i;
        const cls = isSel ? (i === c.ans ? 'case-opt is-right' : 'case-opt is-wrong') : 'case-opt';
        const b = Site.h('button', { type: 'button', class: cls, 'aria-pressed': String(isSel) }, text);
        b.addEventListener('click', () => {
          caseChoice[caseIdx] = i;
          renderCases();
        });
        opts.appendChild(b);
      });
      box.appendChild(opts);

      if (chosen !== undefined) {
        const ok = chosen === c.ans;
        box.appendChild(Site.h('div', {
          class: `w-feedback ${ok ? 'ok' : 'no'}`,
          'aria-live': 'polite'
        }, `${ok ? 'Best next step. ' : 'Reconsider. '}${c.explain}`));
      }

      panel.append(nav, box);
    };

    const setMode = (nextMode) => {
      mode = nextMode;
      matchBtn.setAttribute('aria-pressed', String(mode === 'match'));
      caseBtn.setAttribute('aria-pressed', String(mode === 'cases'));
      if (mode === 'match') renderMatch();
      else renderCases();
    };

    matchBtn.addEventListener('click', () => setMode('match'));
    caseBtn.addEventListener('click', () => setMode('cases'));
    renderMatch();
  };

  initCriteriaCalc();
  initDdxSorter();
  initTxSelector();
});
