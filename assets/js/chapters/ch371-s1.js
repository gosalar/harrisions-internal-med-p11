/* Widgets for ch371-s1: Acute Rheumatic Fever */

Site.ready(() => {
  const { h, $$ } = Site;

  /* ------------------------------------------------------------------------
     Slide Lab 1: Pathogenetic Cascade Explorer (#w-mimicry-lab)
     ------------------------------------------------------------------------ */
  (() => {
    const body = document.querySelector('#w-mimicry-lab .w-body');
    if (!body) return;

    const MODELS = {
      mimicry: {
        label: 'Molecular Mimicry (Widely Accepted)',
        steps: [
          {
            short: '1 · APC Presentation',
            title: 'Innate Antigen Presentation',
            detail: 'After throat (and possibly skin) group A streptococcal infection, antigen-processing cells of the innate immune system present streptococcal antigens—mainly on the M protein—to T cells.',
            tag: 'Throat / Skin GAS → APC → T cell',
          },
          {
            short: '2 · Dual Activation',
            title: 'Humoral & Cellular Immunity',
            detail: 'Activated T cells drive both humoral (cross-reactive antibody) and cellular immune responses targeting streptococcal antigens that share structural recognition with human tissues.',
            tag: 'B-cell + T-cell cross-reactivity',
          },
          {
            short: '3 · Valve Binding',
            title: 'Endothelial VCAM-1 & Complement Lysis',
            detail: 'Cross-reactive antibodies bind endothelial cells on the heart valve, activating the adhesion molecule VCAM-1. Activated lymphocytes are recruited and complement lyses endothelial cells.',
            tag: 'VCAM-1 ↑ · Lymphocytes · Complement lysis',
          },
          {
            short: '4 · Epitope Spreading',
            title: 'Self-Peptide Release & T-Cell Invasion',
            detail: 'Endothelial lysis releases laminin, keratin, and tropomyosin, activating cross-reactive T cells that invade the heart, amplifying damage through epitope spreading.',
            tag: 'Laminin · Keratin · Tropomyosin → Heart',
          },
        ],
      },
      collagen: {
        label: 'Type IV Collagen Hypothesis (Alternative)',
        steps: [
          {
            short: '1 · Epithelial Invasion',
            title: 'Direct Streptococcal Invasion',
            detail: 'Initial damage is proposed to begin with direct streptococcal invasion of epithelial surfaces, proposed as an alternative to molecular mimicry.',
            tag: 'Epithelial surface invasion',
          },
          {
            short: '2 · M-Protein Binding',
            title: 'Binding to Type IV Collagen',
            detail: 'Streptococcal M protein binds directly to type IV collagen.',
            tag: 'M protein + Type IV collagen complex',
          },
          {
            short: '3 · Immunogenic',
            title: 'Collagen Becomes Immunogenic',
            detail: 'Complexing with M protein renders type IV collagen immunogenic, initiating an immune reaction independent of molecular mimicry.',
            tag: 'Non-mimicry immunogenic trigger',
          },
        ],
      },
    };

    let modelKey = 'mimicry';
    let stepIdx = 0;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      return el;
    };

    const modeBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Pathogenesis hypothesis' });
    const btnMimic = h('button', { type: 'button', 'aria-pressed': 'true' }, 'Molecular Mimicry');
    const btnCollagen = h('button', { type: 'button', 'aria-pressed': 'false' }, 'Type IV Collagen');
    modeBar.append(btnMimic, btnCollagen);

    const svgWrap = h('div', { style: 'margin: 12px auto; max-width: 460px;' });
    const svg = svgEl('svg', {
      class: 'w-svg',
      viewBox: '0 0 320 192',
      role: 'img',
      'aria-label': 'Interactive pathogenesis cascade steps',
    });
    svgWrap.append(svg);

    const outBox = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const stepTag = h('span', { class: 'tag', style: 'display:inline-block;margin-bottom:6px;font-family:var(--font-mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.04em;color:var(--accent);' });
    const stepTitle = h('div', { class: 'w-big', style: 'font-size:1.08rem;margin-bottom:6px;' });
    const stepDetail = h('p', { class: 'w-note', style: 'margin:0;' });
    const navRow = h('div', { style: 'display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:center;' });
    const prevBtn = h('button', { type: 'button', class: 'btn' }, '← Previous Step');
    const nextBtn = h('button', { type: 'button', class: 'btn primary' }, 'Next Step →');
    const counter = h('span', { style: 'font-family:var(--font-mono);font-size:.78rem;color:var(--muted);margin-left:auto;' });
    navRow.append(prevBtn, nextBtn, counter);
    outBox.append(stepTag, stepTitle, stepDetail, navRow);

    body.innerHTML = '';
    body.append(modeBar, svgWrap, outBox);

    const render = () => {
      const m = MODELS[modelKey];
      stepIdx = Math.max(0, Math.min(m.steps.length - 1, stepIdx));
      btnMimic.setAttribute('aria-pressed', String(modelKey === 'mimicry'));
      btnCollagen.setAttribute('aria-pressed', String(modelKey === 'collagen'));

      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const count = m.steps.length;
      const boxW = 140;
      const boxH = 70;
      const coords = count === 4
        ? [{ x: 10, y: 12 }, { x: 170, y: 12 }, { x: 10, y: 110 }, { x: 170, y: 110 }]
        : [{ x: 10, y: 12 }, { x: 170, y: 12 }, { x: 90, y: 110 }];

      const drawArrow = (d, completed) => {
        svg.append(
          svgEl('path', {
            d,
            fill: 'none',
            stroke: completed ? 'var(--good)' : 'var(--line-strong)',
            'stroke-width': 1.8,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
          })
        );
      };

      drawArrow('M152 47 H168 M164 43 L168 47 L164 51', stepIdx > 0);
      if (count === 4) {
        drawArrow('M240 84 V96 H80 V108 M76 104 L80 108 L84 104', stepIdx > 1);
        drawArrow('M152 145 H168 M164 141 L168 145 L164 149', stepIdx > 2);
      } else {
        drawArrow('M240 84 V96 H160 V108 M156 104 L160 108 L164 104', stepIdx > 1);
      }

      m.steps.forEach((st, i) => {
        const { x, y } = coords[i];
        const active = i === stepIdx;
        const done = i < stepIdx;
        const g = svgEl('g', {
          role: 'button',
          tabindex: '0',
          'aria-pressed': String(active),
          'aria-label': st.short + ': ' + st.title,
          style: 'cursor:pointer;',
        });
        g.append(
          svgEl('rect', {
            x,
            y,
            width: boxW,
            height: boxH,
            rx: 2,
            fill: active ? 'var(--accent-soft)' : done ? 'var(--good-soft)' : 'var(--surface)',
            stroke: active ? 'var(--accent)' : done ? 'var(--good)' : 'var(--line-strong)',
            'stroke-width': active ? 2.4 : 1.4,
          })
        );
        g.append(
          svgEl(
            'text',
            {
              x: x + boxW / 2,
              y: y + 23,
              'text-anchor': 'middle',
              'font-size': 10.5,
              'font-weight': 600,
              fill: active ? 'var(--accent)' : done ? 'var(--good)' : 'var(--muted)',
              'font-family': 'var(--font-mono)',
            },
            'STEP 0' + (i + 1)
          )
        );
        const words = st.short.replace(/^\d+ · /, '').split(' ');
        const line1 = words[0] || '';
        const line2 = words.slice(1).join(' ');
        g.append(
          svgEl(
            'text',
            {
              x: x + boxW / 2,
              y: line2 ? y + 43 : y + 49,
              'text-anchor': 'middle',
              'font-size': 12.5,
              'font-weight': 600,
              fill: 'var(--ink)',
            },
            line1
          )
        );
        if (line2) {
          g.append(
            svgEl(
              'text',
              {
                x: x + boxW / 2,
                y: y + 59,
                'text-anchor': 'middle',
                'font-size': 12.5,
                'font-weight': 600,
                fill: 'var(--ink)',
              },
              line2
            )
          );
        }
        const select = () => {
          stepIdx = i;
          render();
        };
        g.addEventListener('click', select);
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            select();
          }
        });
        svg.append(g);
      });

      const cur = m.steps[stepIdx];
      stepTag.textContent = m.label + ' · ' + cur.tag;
      stepTitle.textContent = cur.title;
      stepDetail.textContent = cur.detail;
      prevBtn.disabled = stepIdx === 0;
      nextBtn.disabled = stepIdx === count - 1;
      counter.textContent = `Step ${stepIdx + 1} / ${count}`;
    };

    btnMimic.addEventListener('click', () => {
      modelKey = 'mimicry';
      stepIdx = 0;
      render();
    });
    btnCollagen.addEventListener('click', () => {
      modelKey = 'collagen';
      stepIdx = 0;
      render();
    });
    prevBtn.addEventListener('click', () => {
      stepIdx = Math.max(0, stepIdx - 1);
      render();
    });
    nextBtn.addEventListener('click', () => {
      stepIdx = Math.min(MODELS[modelKey].steps.length - 1, stepIdx + 1);
      render();
    });

    render();
  })();

  /* ------------------------------------------------------------------------
     Slide Lab 2: WHF 2023 Echocardiographic RHD Stager (#w-rhd-stager)
     ------------------------------------------------------------------------ */
  (() => {
    const body = document.querySelector('#w-rhd-stager .w-body');
    if (!body) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      return el;
    };

    const state = {
      excluded: true,
      otherDx: false,
      age: 14,
      mr: 'mild',
      ar: 'none',
      morph: 0,
      ms: false,
      as: false,
      phtn: false,
      lvLow: false,
      compSurgery: false,
      compHF: false,
      compArr: false,
      compStroke: false,
      compIE: false,
    };

    const makeChoiceRow = (label, opts, current, onPick) => {
      const wrap = h('div', { style: 'margin-bottom:10px;' });
      wrap.append(h('div', { style: 'font-size:.82rem;font-weight:600;color:var(--ink-soft);margin-bottom:5px;' }, label));
      const grp = h('div', { class: 'w-choices', role: 'group', 'aria-label': label });
      const btns = opts.map((o) => {
        const b = h('button', { type: 'button', 'aria-pressed': String(o.val === current) }, o.label);
        b.addEventListener('click', () => onPick(o.val));
        grp.append(b);
        return { val: o.val, el: b };
      });
      wrap.append(grp);
      return {
        el: wrap,
        sync: (val) => btns.forEach((b) => b.el.setAttribute('aria-pressed', String(b.val === val))),
      };
    };

    const presetBar = h('div', { style: 'margin-bottom:12px;padding-bottom:10px;border-bottom:1px dashed var(--line);' });
    presetBar.append(h('div', { style: 'font-family:var(--font-mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:6px;' }, 'Try Table 371-1 Cases'));
    const presetGrp = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Sample echocardiographic profiles' });
    const PRESETS = [
      { label: '14 yr · mild MR only', data: { excluded: true, otherDx: false, age: 14, mr: 'mild', ar: 'none', morph: 0, ms: false, as: false, phtn: false, lvLow: false, compSurgery: false, compHF: false, compArr: false, compStroke: false, compIE: false } },
      { label: '24 yr · mild MR + 1 morph', data: { excluded: true, otherDx: false, age: 24, mr: 'mild', ar: 'none', morph: 1, ms: false, as: false, phtn: false, lvLow: false, compSurgery: false, compHF: false, compArr: false, compStroke: false, compIE: false } },
      { label: '16 yr · mild MR + AR', data: { excluded: true, otherDx: false, age: 16, mr: 'mild', ar: 'mild', morph: 0, ms: false, as: false, phtn: false, lvLow: false, compSurgery: false, compHF: false, compArr: false, compStroke: false, compIE: false } },
      { label: '32 yr · MS + stroke', data: { excluded: true, otherDx: false, age: 32, mr: 'none', ar: 'none', morph: 2, ms: true, as: false, phtn: false, lvLow: false, compSurgery: false, compHF: false, compArr: false, compStroke: true, compIE: false } },
    ];

    const grid = h('div', { class: 'w-grid' });
    const left = h('div', { style: 'min-width:0;' });
    const right = h('div', { style: 'min-width:0;' });

    const exCb = h('input', { type: 'checkbox', checked: true });
    const exWrap = h('label', { class: 'w-check' }, exCb, h('span', {}, 'High-risk setting; other causes of valvular disease excluded (note a)'));
    const otherCb = h('input', { type: 'checkbox' });
    const otherWrap = h('label', { class: 'w-check' }, otherCb, h('span', {}, 'Alternative cardiac disease found (congenital, cardiomyopathy, pericardial effusion)'));

    const ageInput = h('input', { id: 'rhd-age', type: 'range', min: '5', max: '50', step: '1', value: String(state.age) });
    const ageOut = h('output', { id: 'rhd-age-out', for: 'rhd-age' }, state.age + ' yr');
    const ageRow = h('div', { class: 'w-row', style: 'margin:10px 0;' }, h('label', { for: 'rhd-age' }, 'Patient age (cutoff ≤20 vs >20 yr)'), ageOut, ageInput);

    const mrRow = makeChoiceRow('Mitral regurgitation (pathologic)', [
      { val: 'none', label: 'None' },
      { val: 'mild', label: 'Mild' },
      { val: 'modsev', label: 'Mod / Severe' },
    ], state.mr, (v) => { clearPreset(); state.mr = v; draw(); });

    const arRow = makeChoiceRow('Aortic regurgitation (pathologic)', [
      { val: 'none', label: 'None' },
      { val: 'mild', label: 'Mild' },
      { val: 'modsev', label: 'Mod / Severe' },
    ], state.ar, (v) => { clearPreset(); state.ar = v; draw(); });

    const morphRow = makeChoiceRow('Morphologic features count', [
      { val: 0, label: '0 features' },
      { val: 1, label: '1 feature' },
      { val: 2, label: '≥2 features' },
    ], state.morph, (v) => { clearPreset(); state.morph = v; draw(); });

    const advTitle = h('div', { style: 'font-size:.82rem;font-weight:600;color:var(--ink-soft);margin:10px 0 4px;' }, 'Additional advanced echo features');
    const mkChk = (key, text) => {
      const inp = h('input', { type: 'checkbox' });
      inp.addEventListener('change', () => { clearPreset(); state[key] = inp.checked; draw(); });
      return { inp, el: h('label', { class: 'w-check' }, inp, h('span', {}, text)) };
    };
    const advChecks = [
      mkChk('ms', 'Any mitral stenosis (MS)'),
      mkChk('as', 'Any rheumatic aortic stenosis (AS; exclude bicuspid/calcific)'),
      mkChk('phtn', 'Pulmonary hypertension'),
      mkChk('lvLow', 'Decreased LV systolic function'),
    ];

    const compTitle = h('div', { style: 'font-size:.82rem;font-weight:600;color:var(--ink-soft);margin:10px 0 4px;' }, 'Established clinical complications (Stage D)');
    const compChecks = [
      mkChk('compSurgery', 'Cardiac surgery'),
      mkChk('compHF', 'Heart failure'),
      mkChk('compArr', 'Arrhythmia'),
      mkChk('compStroke', 'Stroke'),
      mkChk('compIE', 'Infective endocarditis'),
    ];

    left.append(exWrap, otherWrap, ageRow, mrRow.el, arRow.el, morphRow.el, advTitle, ...advChecks.map((c) => c.el), compTitle, ...compChecks.map((c) => c.el));

    const outBox = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const stageKicker = h('div', { style: 'font-family:var(--font-mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:4px;' });
    const stageBig = h('div', { class: 'w-big', style: 'margin-bottom:8px;' });
    const ladder = svgEl('svg', { class: 'w-svg', viewBox: '0 0 360 76', role: 'img', 'aria-label': 'WHF 2023 RHD Stage ladder A through D' });
    const stageRisk = h('p', { style: 'margin:10px 0 6px;font-size:.93rem;' });
    const stageBasis = h('div', { class: 'w-feedback', style: 'margin-top:8px;' });
    const stageFoot = h('p', { class: 'w-note', style: 'margin-top:8px;margin-bottom:0;' });
    outBox.append(stageKicker, stageBig, ladder, stageRisk, stageBasis, stageFoot);

    const resetBtn = h('button', { type: 'button', class: 'btn', style: 'margin-top:10px;' }, 'Reset inputs');
    right.append(outBox, resetBtn);
    grid.append(left, right);

    let activePreset = 0;
    const presetBtns = [];
    PRESETS.forEach((p, idx) => {
      const b = h('button', { type: 'button', 'aria-pressed': String(idx === activePreset) }, p.label);
      b.addEventListener('click', () => {
        activePreset = idx;
        Object.assign(state, p.data);
        syncInputs();
        draw();
      });
      presetBtns.push(b);
      presetGrp.append(b);
    });
    const clearPreset = () => { activePreset = -1; };
    presetBar.append(presetGrp);

    body.innerHTML = '';
    body.append(h('p', { class: 'w-note', style: 'margin-top:0;' }, 'Applies 2023 World Heart Federation confirmatory criteria from Table 371-1 verbatim. Requires high-risk setting and exclusion of other valvular causes.'), presetBar, grid);

    const syncInputs = () => {
      exCb.checked = state.excluded;
      otherCb.checked = state.otherDx;
      ageInput.value = String(state.age);
      ageOut.textContent = state.age + ' yr';
      mrRow.sync(state.mr);
      arRow.sync(state.ar);
      morphRow.sync(state.morph);
      advChecks[0].inp.checked = state.ms;
      advChecks[1].inp.checked = state.as;
      advChecks[2].inp.checked = state.phtn;
      advChecks[3].inp.checked = state.lvLow;
      compChecks[0].inp.checked = state.compSurgery;
      compChecks[1].inp.checked = state.compHF;
      compChecks[2].inp.checked = state.compArr;
      compChecks[3].inp.checked = state.compStroke;
      compChecks[4].inp.checked = state.compIE;
    };

    exCb.addEventListener('change', () => { clearPreset(); state.excluded = exCb.checked; draw(); });
    otherCb.addEventListener('change', () => { clearPreset(); state.otherDx = otherCb.checked; draw(); });
    ageInput.addEventListener('input', () => {
      clearPreset();
      state.age = Math.max(5, Math.min(50, Number(ageInput.value) || 5));
      ageOut.textContent = state.age + ' yr';
      draw();
    });
    resetBtn.addEventListener('click', () => {
      clearPreset();
      Object.assign(state, { excluded: true, otherDx: false, age: 14, mr: 'none', ar: 'none', morph: 0, ms: false, as: false, phtn: false, lvLow: false, compSurgery: false, compHF: false, compArr: false, compStroke: false, compIE: false });
      syncInputs();
      draw();
    });

    const draw = () => {
      presetBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === activePreset)));
      mrRow.sync(state.mr);
      arRow.sync(state.ar);
      morphRow.sync(state.morph);

      const hasAdv = state.mr === 'modsev' || state.ar === 'modsev' || state.ms || state.as || state.phtn || state.lvLow;
      const hasComp = state.compSurgery || state.compHF || state.compArr || state.compStroke || state.compIE;
      const hasMildMR = state.mr === 'mild';
      const hasMildAR = state.ar === 'mild';
      const hasAnyMild = hasMildMR || hasMildAR;
      const le20 = state.age <= 20;

      let code = 'NORMAL';
      let title = 'Normal / Does not meet RHD criteria';
      let risk = 'Does not meet WHF Stage A–D echocardiographic criteria for RHD.';
      let basis = 'Select mild or greater pathologic regurgitation, morphologic features, or advanced findings to stage.';
      let tone = '';

      if (!state.excluded) {
        code = 'GATE';
        title = 'Prerequisite Not Confirmed';
        risk = 'Footnote a: WHF staging is to be applied in high-risk settings and requires other causes of valvular heart disease to have been excluded.';
        basis = 'Confirm exclusion of alternative valvular etiologies (including bicuspid aortic valve and degenerative calcific AS if AS is present) before assigning a rheumatic stage.';
        tone = 'no';
      } else if (state.otherDx) {
        code = 'OTHER';
        title = 'Category: “Other”';
        risk = 'Footnote b: Encompasses other diseases such as congenital heart disease, cardiomyopathies, and pericardial effusion.';
        basis = 'Assigned when confirmatory echocardiography identifies an alternative non-rheumatic cardiac diagnosis.';
        tone = '';
      } else if (hasAdv && hasComp) {
        code = 'D';
        title = 'Stage D: Advanced RHD with Clinical Complications';
        risk = 'Applies to any age. Established clinical complications include cardiac surgery, heart failure, arrhythmia, stroke, and infective endocarditis.';
        basis = 'Qualifies by advanced echo features (moderate/severe MR or AR, any MS or AS, pulmonary hypertension, or decreased LV systolic function) PLUS established clinical complication(s).';
        tone = 'no';
      } else if (hasAdv) {
        code = 'C';
        title = 'Stage C: Advanced RHD at Risk of Clinical Complications';
        risk = 'Applies to any age. At high risk of developing clinical complications that require medical or surgical intervention.';
        basis = 'Qualifies by moderate or severe MR/AR, any MS or AS, pulmonary hypertension, or decreased LV systolic function without established clinical complications.';
        tone = 'no';
      } else if ((hasMildMR && hasMildAR) || (hasAnyMild && ((le20 && state.morph >= 1) || (!le20 && state.morph >= 2)))) {
        code = 'B';
        title = 'Stage B: Mild RHD';
        risk = 'Applies to any age. At moderate or high risk of progression and at risk of developing symptoms of valvular heart disease.';
        basis = hasMildMR && hasMildAR
          ? 'Mild pathologic regurgitation in both mitral and aortic valves.'
          : le20
            ? `Age ≤20 yr (${state.age} yr): mild pathologic regurgitation plus ≥1 morphologic feature.`
            : `Age >20 yr (${state.age} yr): mild pathologic regurgitation plus ≥2 morphologic features (expert consensus cutoff, note d).`;
        tone = 'ok';
      } else if (hasAnyMild && le20 && state.morph === 0) {
        code = 'A';
        title = 'Stage A: Minimal Echocardiographic Criteria for RHD';
        risk = 'Applies only to individuals aged ≤20 years old. Might be at risk of valvular heart disease progression.';
        basis = `Age ${state.age} yr (≤20 yr) with mild pathologic ${hasMildMR ? 'MR' : 'AR'} and no morphologic features.`;
        tone = 'ok';
      } else if (hasAnyMild && !le20) {
        code = 'NORMAL';
        title = 'Does Not Meet Stage A or Stage B Criteria';
        risk = `At age ${state.age} yr (>20 yr), Stage A does NOT apply (restricted to ≤20 yr).`;
        basis = state.morph === 1
          ? 'Isolated mild regurgitation with only 1 morphologic feature falls short of Stage B at age >20 yr (which requires ≥2 morphologic features, or mild regurgitation in both mitral and aortic valves).'
          : 'Isolated mild regurgitation without morphologic features falls outside Stages A–D in individuals aged >20 years.';
        tone = '';
      } else if (hasComp && !hasAdv) {
        code = 'NORMAL';
        title = 'Clinical Complication Without Advanced Echo Features';
        risk = 'Stage D requires advanced echocardiographic features alongside established clinical complications.';
        basis = 'Verify whether moderate/severe MR or AR, any MS/AS, pulmonary hypertension, or decreased LV systolic function is present.';
        tone = '';
      }

      stageKicker.textContent = code === 'GATE' ? 'PREREQUISITE CHECK' : code === 'OTHER' ? 'DIAGNOSTIC CATEGORY' : code === 'NORMAL' ? 'WHF 2023 RESULT' : `WHF 2023 · STAGE ${code}`;
      stageBig.textContent = title;
      stageRisk.textContent = risk;
      stageBasis.textContent = basis;
      stageBasis.className = 'w-feedback' + (tone ? ' ' + tone : '');
      stageFoot.textContent = hasASNote();

      // Render SVG 4-stage ladder
      while (ladder.firstChild) ladder.removeChild(ladder.firstChild);
      const stages = [
        { id: 'A', label: 'Stage A', sub: 'Minimal (≤20 yr)' },
        { id: 'B', label: 'Stage B', sub: 'Mild RHD' },
        { id: 'C', label: 'Stage C', sub: 'Adv. Risk' },
        { id: 'D', label: 'Stage D', sub: 'Complicated' },
      ];
      const gap = 8;
      const boxW = Math.max(0, Math.floor((360 - gap * 3 - 4) / 4));
      stages.forEach((s, i) => {
        const x = 2 + i * (boxW + gap);
        const active = code === s.id;
        const fill = active
          ? (s.id === 'C' || s.id === 'D' ? 'var(--bad-soft)' : 'var(--accent-soft)')
          : 'var(--surface)';
        const stroke = active
          ? (s.id === 'C' || s.id === 'D' ? 'var(--bad)' : 'var(--accent)')
          : 'var(--line-strong)';
        ladder.append(svgEl('rect', {
          x,
          y: 12,
          width: boxW,
          height: 52,
          rx: 2,
          fill,
          stroke,
          'stroke-width': active ? 2.5 : 1.2,
          'stroke-dasharray': active ? 'none' : '4 2',
        }));
        ladder.append(svgEl('text', {
          x: x + boxW / 2,
          y: 34,
          'text-anchor': 'middle',
          'font-size': 12.5,
          'font-weight': 700,
          fill: active ? stroke : 'var(--ink-soft)',
          'font-family': 'var(--font-mono)',
        }, active ? `▸ ${s.label}` : s.label));
        ladder.append(svgEl('text', {
          x: x + boxW / 2,
          y: 51,
          'text-anchor': 'middle',
          'font-size': 10.5,
          fill: active ? 'var(--ink)' : 'var(--muted)',
        }, s.sub));
      });
    };

    const hasASNote = () => state.as
      ? 'Note e: Rheumatic AS requires exclusion of other causes, including bicuspid aortic valve and degenerative calcific AS.'
      : 'Replaces prior “definite,” “borderline,” and “latent” RHD categories with risk-based staging (Table 371-1).';

    syncInputs();
    draw();
  })();

  /* ------------------------------------------------------------------------
     Slide Lab 3: AHA 2015 Jones Criteria Diagnostic Lab (#w-jones-calc)
     ------------------------------------------------------------------------ */
  (() => {
    const body = document.querySelector('#w-jones-calc .w-body');
    if (!body) return;

    const state = {
      risk: 'high', // 'low' | 'high'
      episode: 'initial', // 'initial' | 'recurrent'
      gas: true,
      carditis: false,
      polyarthritis: false,
      monoarthritis: false,
      polyarthralgia: false,
      chorea: false,
      em: false,
      nodules: false,
      monoarthralgia: false,
      fever: 37.2,
      esr: 15,
      crp: 0.6,
      crpAboveUln: true,
      pr: false,
    };

    const mkGrp = (label, opts, key) => {
      const wrap = h('div', { style: 'margin-bottom:10px;' });
      wrap.append(h('div', { style: 'font-size:.82rem;font-weight:600;color:var(--ink-soft);margin-bottom:5px;' }, label));
      const grp = h('div', { class: 'w-choices', role: 'group', 'aria-label': label });
      const btns = opts.map((o) => {
        const b = h('button', { type: 'button', 'aria-pressed': String(state[key] === o.val) }, o.label);
        b.addEventListener('click', () => { activePreset = -1; state[key] = o.val; draw(); });
        grp.append(b);
        return { val: o.val, el: b };
      });
      wrap.append(grp);
      return { el: wrap, sync: () => btns.forEach((b) => b.el.setAttribute('aria-pressed', String(state[key] === b.val))) };
    };

    const mkChk = (key, label) => {
      const inp = h('input', { type: 'checkbox', checked: state[key] });
      inp.addEventListener('change', () => { state[key] = inp.checked; draw(); });
      const txt = h('span', {}, label);
      const el = h('label', { class: 'w-check' }, inp, txt);
      return { inp, txt, el, key };
    };

    const presetBar = h('div', { style: 'margin-bottom:12px;padding-bottom:10px;border-bottom:1px dashed var(--line);' });
    presetBar.append(h('div', { style: 'font-family:var(--font-mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:6px;' }, 'Try Clinical Scenarios'));
    const pGrp = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Jones criteria clinical scenarios' });
    const PRESETS = [
      {
        label: 'Low-risk: polyarthritis + CRP 3.4 + PR',
        data: { risk: 'low', episode: 'initial', gas: true, carditis: false, polyarthritis: true, monoarthritis: false, polyarthralgia: false, chorea: false, em: false, nodules: false, monoarthralgia: false, fever: 38.2, esr: 48, crp: 3.4, crpAboveUln: true, pr: true },
      },
      {
        label: 'High-risk: polyarthralgia + subclin MR',
        data: { risk: 'high', episode: 'initial', gas: true, carditis: true, polyarthritis: false, monoarthritis: false, polyarthralgia: true, chorea: false, em: false, nodules: false, monoarthralgia: false, fever: 38.2, esr: 35, crp: 1.8, crpAboveUln: true, pr: true },
      },
      {
        label: 'High-risk recurrent: 3 minor',
        data: { risk: 'high', episode: 'recurrent', gas: true, carditis: false, polyarthritis: false, monoarthritis: false, polyarthralgia: false, chorea: false, em: false, nodules: false, monoarthralgia: true, fever: 38.1, esr: 34, crp: 1.2, crpAboveUln: true, pr: false },
      },
      {
        label: 'Pure chorea (no GAS proof)',
        data: { risk: 'high', episode: 'initial', gas: false, carditis: false, polyarthritis: false, monoarthritis: false, polyarthralgia: false, chorea: true, em: false, nodules: false, monoarthralgia: false, fever: 37.0, esr: 12, crp: 0.4, crpAboveUln: false, pr: false },
      },
    ];

    const grid = h('div', { class: 'w-grid' });
    const left = h('div', { style: 'min-width:0;' });
    const right = h('div', { style: 'min-width:0;' });

    const riskGrp = mkGrp('Population risk (note a)', [
      { val: 'low', label: 'Low-risk (≤2/100k ARF)' },
      { val: 'high', label: 'Moderate / High-risk' },
    ], 'risk');
    const epGrp = mkGrp('Episode type', [
      { val: 'initial', label: 'Initial ARF' },
      { val: 'recurrent', label: 'Recurrent ARF' },
    ], 'episode');
    const gasGrp = mkGrp('Evidence of preceding GAS infection', [
      { val: true, label: 'Confirmed (ASO/ADB/swab)' },
      { val: false, label: 'Absent / Unknown' },
    ], 'gas');

    const majorHead = h('div', { style: 'font-size:.82rem;font-weight:600;color:var(--ink-soft);margin:10px 0 4px;' }, 'Clinical & Echocardiographic Manifestations');
    const cCarditis = mkChk('carditis', 'Carditis (clinical and/or subclinical echo valvulitis)');
    const cPolyArth = mkChk('polyarthritis', 'Polyarthritis');
    const cMonoArth = mkChk('monoarthritis', 'Monoarthritis (Major in mod/high-risk only)');
    const cPolyArthralgia = mkChk('polyarthralgia', 'Polyarthralgia (Major in mod/high-risk if other causes excluded; Minor in low-risk)');
    const cChorea = mkChk('chorea', 'Chorea (Sydenham’s)');
    const cEM = mkChk('em', 'Erythema marginatum');
    const cNod = mkChk('nodules', 'Subcutaneous nodules');
    const cMonoArthralgia = mkChk('monoarthralgia', 'Monoarthralgia (Minor in mod/high-risk only)');
    const cPR = mkChk('pr', 'Prolonged PR interval (after accounting for age variability)');

    const fIn = h('input', { id: 'jc-fever', type: 'range', min: '36.5', max: '40.5', step: '0.1', value: String(state.fever) });
    const fOut = h('output', { id: 'jc-fever-out', for: 'jc-fever' }, state.fever.toFixed(1) + ' °C');
    const fRow = h('div', { class: 'w-row', style: 'margin:8px 0;' }, h('label', { for: 'jc-fever' }, 'Temperature'), fOut, fIn);

    const eIn = h('input', { id: 'jc-esr', type: 'range', min: '0', max: '120', step: '1', value: String(state.esr) });
    const eOut = h('output', { id: 'jc-esr-out', for: 'jc-esr' }, state.esr + ' mm/h');
    const eRow = h('div', { class: 'w-row', style: 'margin:8px 0;' }, h('label', { for: 'jc-esr' }, 'Peak ESR'), eOut, eIn);

    const crpIn = h('input', { id: 'jc-crp', type: 'range', min: '0', max: '12', step: '0.1', value: String(state.crp) });
    const crpOut = h('output', { id: 'jc-crp-out', for: 'jc-crp' }, state.crp.toFixed(1) + ' mg/dL');
    const crpRow = h('div', { class: 'w-row', style: 'margin:8px 0;' }, h('label', { for: 'jc-crp' }, 'CRP (≥3.0 & >lab ULN)'), crpOut, crpIn);
    const cCrpUln = mkChk('crpAboveUln', 'CRP exceeds upper limit of normal for lab (note d)');

    left.append(
      riskGrp.el, epGrp.el, gasGrp.el,
      majorHead, cCarditis.el, cPolyArth.el, cMonoArth.el, cPolyArthralgia.el,
      cChorea.el, cEM.el, cNod.el, cMonoArthralgia.el, cPR.el,
      fRow, eRow, crpRow, cCrpUln.el
    );

    const outBox = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const verdictKicker = h('div', { style: 'font-family:var(--font-mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:4px;' });
    const verdictBig = h('div', { class: 'w-big', style: 'margin-bottom:8px;' });
    const countRow = h('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 10px;' });
    const majPill = h('div', { style: 'padding:6px 10px;border:1px solid var(--line-strong);background:var(--surface);font-family:var(--font-mono);font-size:.82rem;font-weight:600;' });
    const minPill = h('div', { style: 'padding:6px 10px;border:1px solid var(--line-strong);background:var(--surface);font-family:var(--font-mono);font-size:.82rem;font-weight:600;' });
    countRow.append(majPill, minPill);
    const feedback = h('div', { class: 'w-feedback', style: 'margin-bottom:10px;' });
    const ledger = h('div', { style: 'display:grid;gap:6px;' });
    const ruleFoot = h('p', { class: 'w-note', style: 'margin-top:10px;margin-bottom:0;' });
    outBox.append(verdictKicker, verdictBig, countRow, feedback, ledger, ruleFoot);

    const resetBtn = h('button', { type: 'button', class: 'btn', style: 'margin-top:10px;' }, 'Clear all findings');
    right.append(outBox, resetBtn);
    grid.append(left, right);

    let activePreset = -1;
    const presetBtns = [];
    PRESETS.forEach((p, idx) => {
      const b = h('button', { type: 'button', 'aria-pressed': 'false' }, p.label);
      b.addEventListener('click', () => {
        activePreset = idx;
        Object.assign(state, p.data);
        syncAll();
        draw();
      });
      presetBtns.push(b);
      pGrp.append(b);
    });
    presetBar.append(pGrp);

    body.innerHTML = '';
    body.append(h('p', { class: 'w-note', style: 'margin-top:0;' }, 'Applies the 2015 AHA Revised Jones Criteria (Table 371-2), automatically enforcing population thresholds and double-counting exclusions.'), presetBar, grid);

    const chks = [cCarditis, cPolyArth, cMonoArth, cPolyArthralgia, cChorea, cEM, cNod, cMonoArthralgia, cPR, cCrpUln];
    chks.forEach((c) => c.inp.addEventListener('change', () => { activePreset = -1; presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false')); }));
    const syncAll = () => {
      chks.forEach((c) => { c.inp.checked = Boolean(state[c.key]); });
      fIn.value = String(state.fever);
      eIn.value = String(state.esr);
      crpIn.value = String(state.crp);
    };

    fIn.addEventListener('input', () => { activePreset = -1; state.fever = Number(fIn.value) || 37.0; draw(); });
    eIn.addEventListener('input', () => { activePreset = -1; state.esr = Number(eIn.value) || 0; draw(); });
    crpIn.addEventListener('input', () => { activePreset = -1; state.crp = Number(crpIn.value) || 0; draw(); });
    resetBtn.addEventListener('click', () => {
      activePreset = -1;
      Object.assign(state, { risk: 'high', episode: 'initial', gas: true, carditis: false, polyarthritis: false, monoarthritis: false, polyarthralgia: false, chorea: false, em: false, nodules: false, monoarthralgia: false, fever: 37.0, esr: 12, crp: 0.4, crpAboveUln: false, pr: false });
      syncAll();
      draw();
    });

    const addLine = (badge, text, tone) => {
      const color = tone === 'major' ? 'var(--accent)' : tone === 'minor' ? 'var(--info)' : tone === 'blocked' ? 'var(--warn)' : 'var(--muted)';
      const bg = tone === 'major' ? 'var(--accent-soft)' : tone === 'minor' ? 'var(--info-soft)' : tone === 'blocked' ? 'var(--warn-soft)' : 'var(--surface)';
      ledger.append(
        h('div', { style: `display:flex;gap:8px;align-items:baseline;font-size:.86rem;padding:5px 8px;border:1px solid var(--line);background:${bg};` },
          h('span', { style: `font-family:var(--font-mono);font-size:.7rem;font-weight:700;color:${color};text-transform:uppercase;flex:none;letter-spacing:.04em;` }, badge),
          h('span', { style: 'min-width:0;' }, text)
        )
      );
    };

    const draw = () => {
      presetBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === activePreset)));
      riskGrp.sync();
      epGrp.sync();
      gasGrp.sync();
      fOut.textContent = state.fever.toFixed(1) + ' °C';
      eOut.textContent = state.esr + ' mm/h';
      crpOut.textContent = state.crp.toFixed(1) + ' mg/dL';

      const isHigh = state.risk === 'high';
      const feverCut = isHigh ? 38.0 : 38.5;
      const esrCut = isHigh ? 30 : 60;

      // Update dynamic helper labels
      cMonoArth.txt.textContent = isHigh ? 'Monoarthritis (Major in mod/high-risk)' : 'Monoarthritis (Not counted in low-risk)';
      cPolyArthralgia.txt.textContent = isHigh
        ? 'Polyarthralgia (Major if other causes excluded)'
        : 'Polyarthralgia (Minor in low-risk)';
      cMonoArthralgia.txt.textContent = isHigh ? 'Monoarthralgia (Minor in mod/high-risk)' : 'Monoarthralgia (Not counted in low-risk)';
      cPR.txt.textContent = state.carditis
        ? 'Prolonged PR interval (BLOCKED — carditis is Major, note e)'
        : 'Prolonged PR interval (after accounting for age variability)';

      while (ledger.firstChild) ledger.removeChild(ledger.firstChild);
      let major = 0;
      let minor = 0;
      const notes = [];

      // Major criteria evaluation
      if (state.carditis) { major++; addLine('MAJOR', 'Carditis (clinical and/or subclinical valvulitis)', 'major'); }

      let majorJoint = false;
      const majorJointNames = [];
      if (state.polyarthritis) majorJointNames.push('Polyarthritis');
      if (state.monoarthritis) {
        if (isHigh) majorJointNames.push('Monoarthritis');
        else addLine('SKIP', 'Monoarthritis does not count in low-risk populations (polyarthritis only).', 'skip');
      }
      if (state.polyarthralgia && isHigh) majorJointNames.push('Polyarthralgia (exclude other causes)');
      if (majorJointNames.length > 0) {
        majorJoint = true;
        major++;
        addLine('MAJOR', 'Joint: ' + majorJointNames[0] + (majorJointNames.length > 1 ? ' (1 joint criterion slot shared)' : ''), 'major');
        if (majorJointNames.length > 1) notes.push('Multiple joint entries share one major joint manifestation slot.');
      }

      if (state.chorea) { major++; addLine('MAJOR', 'Chorea (Sydenham’s)', 'major'); }
      if (state.em) { major++; addLine('MAJOR', 'Erythema marginatum', 'major'); }
      if (state.nodules) { major++; addLine('MAJOR', 'Subcutaneous nodules', 'major'); }

      // Minor criteria evaluation
      if (state.polyarthralgia && !isHigh) {
        if (majorJoint) {
          addLine('BLOCKED', 'Polyarthralgia blocked — joint already counted as Major (note c).', 'blocked');
          notes.push('Double-counting blocked: joint manifestations cannot count in both major and minor categories.');
        } else {
          minor++;
          addLine('MINOR', 'Polyarthralgia (low-risk minor criterion)', 'minor');
        }
      }
      if (state.monoarthralgia) {
        if (!isHigh) {
          addLine('SKIP', 'Monoarthralgia is not a criterion in low-risk populations.', 'skip');
        } else if (majorJoint) {
          addLine('BLOCKED', 'Monoarthralgia blocked — joint already counted as Major (note c).', 'blocked');
          notes.push('Double-counting blocked: joint manifestations cannot count in both major and minor categories.');
        } else {
          minor++;
          addLine('MINOR', 'Monoarthralgia (mod/high-risk minor criterion)', 'minor');
        }
      }

      if (state.fever >= feverCut) {
        minor++;
        addLine('MINOR', `Fever ${state.fever.toFixed(1)} °C (meets ≥${feverCut.toFixed(1)} °C)`, 'minor');
      } else {
        addLine('BELOW', `Fever ${state.fever.toFixed(1)} °C (needs ≥${feverCut.toFixed(1)} °C in ${isHigh ? 'mod/high' : 'low'}-risk)`, 'skip');
      }

      const esrOk = state.esr >= esrCut;
      const crpOk = state.crp >= 3.0 && state.crpAboveUln;
      if (esrOk || crpOk) {
        minor++;
        const parts = [];
        if (esrOk) parts.push(`peak ESR ${state.esr} mm/h (≥${esrCut})`);
        if (crpOk) parts.push(`CRP ${state.crp.toFixed(1)} mg/dL (≥3.0 & >ULN)`);
        addLine('MINOR', 'Inflammatory marker: ' + parts.join(' and '), 'minor');
      } else {
        addLine('BELOW', `ESR ${state.esr} mm/h (needs ≥${esrCut}) and CRP ${state.crp.toFixed(1)} mg/dL (needs ≥3.0 & >ULN)`, 'skip');
      }

      if (state.pr) {
        if (state.carditis) {
          addLine('BLOCKED', 'Prolonged PR interval blocked — carditis is counted as Major (note e).', 'blocked');
          notes.push('Double-counting blocked: prolonged PR interval counts only in the absence of carditis as a major criterion.');
        } else {
          minor++;
          addLine('MINOR', 'Prolonged PR interval (age-adjusted)', 'minor');
        }
      }

      const onlySkinMajor = major === 1 && (state.em || state.nodules);
      if (onlySkinMajor) {
        notes.push('Erythema marginatum and SC nodules are rarely “stand-alone” major criteria (note c).');
      }
      if (state.polyarthralgia && isHigh) {
        notes.push('Polyarthralgia counts as a major criterion in mod/high-risk populations only after exclusion of other causes.');
      }

      const meetsInitial = major >= 2 || (major >= 1 && minor >= 2);
      const meetsRecurrent = meetsInitial || minor >= 3;
      const meets = state.episode === 'initial' ? meetsInitial : meetsRecurrent;
      if (state.chorea && major === 1 && !meets) {
        notes.push('Note: Sydenham’s chorea commonly occurs in the absence of other manifestations and follows a prolonged latent period.');
      }

      majPill.textContent = `MAJOR: ${major}`;
      minPill.textContent = `MINOR: ${minor}`;

      let verdict = '';
      let tone = '';
      if (!state.gas) {
        if (state.chorea) {
          verdict = 'Exception Applies — Chorea Needs Echo Workup';
          tone = 'ok';
          verdictKicker.textContent = 'GAS EVIDENCE ABSENT · EXCEPTION';
          feedback.textContent = 'Sydenham’s chorea may follow a prolonged latent period (up to 6 months) and is an explicit exception to requiring preceding GAS evidence. Order echocardiography: >50% have concurrent carditis.';
        } else if (state.carditis) {
          verdict = 'Consider Indolent Carditis Exception';
          tone = 'ok';
          verdictKicker.textContent = 'GAS EVIDENCE ABSENT · EXCEPTION';
          feedback.textContent = 'If this represents indolent (low-grade) carditis, it may present many months after GAS infection without positive swabs or serology. Exclude alternative causes and perform full baseline evaluation.';
        } else {
          verdict = 'Preceding GAS Evidence Required';
          tone = 'no';
          verdictKicker.textContent = 'PREREQUISITE MISSING';
          feedback.textContent = `Clinical counts (${major} major, ${minor} minor) cannot confirm ARF without evidence of preceding group A streptococcal infection (ASO, anti-DNase B, culture, or rapid antigen test), except in chorea or low-grade carditis.`;
        }
      } else if (meets) {
        verdict = state.episode === 'initial' ? 'Meets Criteria: Initial ARF' : 'Meets Criteria: Recurrent ARF';
        tone = 'ok';
        verdictKicker.textContent = `${isHigh ? 'MODERATE/HIGH-RISK' : 'LOW-RISK'} · ${state.episode.toUpperCase()} ARF`;
        const rule = state.episode === 'initial'
          ? (major >= 2 ? '2 major manifestations' : '1 major + 2 minor manifestations')
          : (major >= 2 ? '2 major manifestations' : major >= 1 ? '1 major + 2 minor manifestations' : '3 minor manifestations');
        feedback.textContent = `Confirmed via ${rule} with preceding GAS evidence. Remember to exclude alternative diagnoses (Table 371-3) and perform echocardiography on all possible cases.`;
      } else {
        verdict = `Does Not Meet ${state.episode === 'initial' ? 'Initial' : 'Recurrent'} ARF Criteria`;
        tone = 'no';
        verdictKicker.textContent = `${isHigh ? 'MODERATE/HIGH-RISK' : 'LOW-RISK'} · THRESHOLD NOT MET`;
        feedback.textContent = state.episode === 'initial'
          ? 'Initial ARF requires 2 major OR 1 major + 2 minor manifestations.'
          : 'Recurrent ARF requires 2 major OR 1 major + 2 minor OR 3 minor manifestations.';
      }

      verdictBig.textContent = verdict;
      feedback.className = 'w-feedback' + (tone ? ' ' + tone : '');
      ruleFoot.textContent = notes.length ? notes.join(' ') : 'Low-risk definition: ARF incidence ≤2/100,000 school-age children or all-age RHD prevalence ≤1/1,000 per year (Table 371-2, note a).';
    };

    syncAll();
    draw();
  })();

  /* ------------------------------------------------------------------------
     Slide Lab 4: Acute ARF Bedside Decision Walkthrough (#w-management-sim)
     ------------------------------------------------------------------------ */
  (() => {
    const body = document.querySelector('#w-management-sim .w-body');
    if (!body) return;

    const CASES = [
      {
        tab: 'Case 1 · Rebound vs Recurrence',
        stem: 'A 14-year-old boy (48 kg) with confirmed initial ARF featuring migratory polyarthritis and fever (no carditis) becomes symptom-free after 2 weeks of naproxen (10–20 mg/kg/day), completes a 2-week taper, and stops. Twelve days after stopping, fever, right knee swelling, and elevated CRP return. What is your next step?',
        options: [
          {
            label: 'A. Diagnose a new ARF recurrence and repeat the full diagnostic workup.',
            ok: false,
            why: 'Symptoms and elevated acute-phase reactants returning within 3 weeks after stopping anti-inflammatory therapy represent symptomatic rebound—not a true recurrence.',
          },
          {
            label: 'B. Treat as symptomatic rebound by briefly restarting anti-inflammatory therapy (aspirin or naproxen).',
            ok: true,
            why: 'Correct. Fever, joint symptoms, and elevated acute-phase reactants may recur up to 3 weeks after stopping salicylates or NSAIDs. Briefly recommencing anti-inflammatory therapy resolves rebound. Ensure precipitating GAS eradication was given (1.2M units IM BPG or 10 d oral phenoxymethyl penicillin 500 mg BID / amoxicillin 50 mg/kg daily max 1 g).',
          },
          {
            label: 'C. Start prednisone 1–2 mg/kg/day to prevent progression to RHD.',
            ok: false,
            why: 'No acute ARF treatment—including glucocorticoids or NSAIDs—has been proven to alter the likelihood or severity of RHD. Glucocorticoids are reserved by some clinicians for severe carditis with heart failure or severe/refractory chorea.',
          },
          {
            label: 'D. Administer IVIg because joint rebound predicts severe valvular scarring.',
            ok: false,
            why: 'IVIg has shown no benefit in ARF without chorea and is not recommended except in severe chorea refractory to other treatments.',
          },
        ],
      },
      {
        tab: 'Case 2 · Severe Carditis & HF',
        stem: 'A 13-year-old girl is admitted with acute rheumatic fever causing severe mitral regurgitation and acute congestive heart failure. Which management plan matches Chapter 371?',
        options: [
          {
            label: 'A. Prescribe strict 3-month bed rest and high-dose aspirin alone to reverse valve regurgitation.',
            ok: false,
            why: 'Long-term bed rest is no longer widely practiced, and aspirin has no proven value in carditis (nor does it prevent RHD). Bed rest is only needed while arthritis/arthralgia or heart failure persist.',
          },
          {
            label: 'B. Add IVIg routinely to glucocorticoids for severe carditis.',
            ok: false,
            why: 'Small studies show no benefit of IVIg on short- or long-term outcomes of carditis in ARF without chorea.',
          },
          {
            label: 'C. Manage heart failure acutely (Chap. 265), consider prednisone/prednisolone 1–2 mg/kg/d (max 80 mg) up to 3 weeks weighing risks, and mobilize gradually once controlled.',
            ok: true,
            why: 'Correct. Heart-failure treatment can be lifesaving in severe carditis. Although two meta-analyses (>40 years ago) failed to prove glucocorticoid benefit, recent data suggest improved lab/radiologic/echo parameters, so many clinicians use prednisone/prednisolone 1–2 mg/kg/d (max 80 mg) for a few days up to 3 weeks in severe carditis with heart failure. Repeat echo at 1 month.',
          },
          {
            label: 'D. Withhold all anti-inflammatory therapy and discharge once afebrile; carditis resolves spontaneously.',
            ok: false,
            why: 'Up to 75% of patients with ARF progress to RHD; severe carditis with heart failure requires lifesaving heart-failure management, close inpatient/long-term echocardiographic monitoring, and discharge registry enrollment.',
          },
        ],
      },
      {
        tab: 'Case 3 · Severe Sydenham’s Chorea',
        stem: 'An 11-year-old girl presents with severe, disabling darting tongue movements and upper-limb chorea preventing her from eating or writing. A calm environment alone is insufficient. Which statement guides therapy and workup?',
        options: [
          {
            label: 'A. Start high-dose aspirin 80–100 mg/kg/day to shorten chorea duration.',
            ok: false,
            why: 'Salicylates and NSAIDs have no proven value in treating chorea, and symptomatic medications do not alter the ultimate duration or outcome of chorea.',
          },
          {
            label: 'B. Use haloperidol first-line and skip echocardiography if she is afebrile with no murmur.',
            ok: false,
            why: 'Carbamazepine or sodium valproate is preferred over haloperidol. Moreover, >50% of patients with chorea have carditis—even without fever or murmur—making echocardiography mandatory.',
          },
          {
            label: 'C. Order echocardiography, use carbamazepine or sodium valproate (allow 1–2 wk response; continue 1–2 wk after resolution), consider prednisone 0.5 mg/kg/d if severe/refractory, and reserve IVIg only for refractory severe chorea.',
            ok: true,
            why: 'Correct. Echocardiography is essential (>50% have carditis). Carbamazepine or sodium valproate is preferred to haloperidol; allow 1–2 weeks for response and continue 1–2 weeks after symptoms subside. Recent evidence supports corticosteroids (prednisone/prednisolone 0.5 mg/kg/d with early weaning, preferably after 1 week). IVIg is reserved solely for severe refractory chorea.',
          },
          {
            label: 'D. Prescribe prednisone 2 mg/kg/day for 3 months before attempting to taper.',
            ok: false,
            why: 'For severe or refractory chorea, prednisone/prednisolone starts at 0.5 mg/kg daily with weaning as early as possible—preferably after 1 week if symptoms improve (not 2 mg/kg for 3 months).',
          },
        ],
      },
    ];

    let active = 0;
    const answers = [null, null, null];

    const tabBar = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Acute management scenarios' });
    const scoreLine = h('div', { style: 'font-family:var(--font-mono);font-size:.76rem;color:var(--muted);margin:8px 0 10px;' });
    const card = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const stemEl = h('p', { style: 'font-weight:600;margin-top:0;margin-bottom:10px;color:var(--ink);' });
    const optList = h('div', { style: 'display:grid;gap:8px;' });
    const fb = h('div', { class: 'w-feedback', style: 'margin-top:12px;' });
    const navRow = h('div', { style: 'display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;' });
    const prevBtn = h('button', { type: 'button', class: 'btn' }, '← Previous Case');
    const nextBtn = h('button', { type: 'button', class: 'btn primary' }, 'Next Case →');
    const resetBtn = h('button', { type: 'button', class: 'btn', style: 'margin-left:auto;' }, 'Reset All');
    navRow.append(prevBtn, nextBtn, resetBtn);
    card.append(stemEl, optList, fb, navRow);

    const tabs = CASES.map((c, i) => {
      const b = h('button', { type: 'button', 'aria-pressed': String(i === 0) }, c.tab);
      b.addEventListener('click', () => { active = i; draw(); });
      tabBar.append(b);
      return b;
    });

    prevBtn.addEventListener('click', () => { active = Math.max(0, active - 1); draw(); });
    nextBtn.addEventListener('click', () => { active = Math.min(CASES.length - 1, active + 1); draw(); });
    resetBtn.addEventListener('click', () => { answers.fill(null); active = 0; draw(); });

    body.innerHTML = '';
    body.append(h('p', { class: 'w-note', style: 'margin-top:0;' }, 'Select the best evidence-aligned bedside decision for each acute ARF scenario.'), tabBar, scoreLine, card);

    const draw = () => {
      tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === active)));
      const doneCount = answers.filter((x) => x !== null).length;
      const rightCount = answers.filter((x, i) => x !== null && CASES[i].options[x].ok).length;
      scoreLine.textContent = `PROGRESS: ${doneCount} / ${CASES.length} DECIDED · ${rightCount} CORRECT`;

      const c = CASES[active];
      const chosen = answers[active];
      stemEl.textContent = c.stem;
      while (optList.firstChild) optList.removeChild(optList.firstChild);

      c.options.forEach((opt, i) => {
        const isPicked = chosen === i;
        const b = h('button', {
          type: 'button',
          class: 'btn',
          'aria-pressed': String(isPicked),
          style: 'text-align:left;justify-content:flex-start;line-height:1.38;height:auto;padding:10px 12px;white-space:normal;',
        }, opt.label);
        if (isPicked) {
          b.classList.add(opt.ok ? 'good' : 'bad');
        }
        b.addEventListener('click', () => {
          answers[active] = i;
          draw();
        });
        optList.append(b);
      });

      if (chosen === null) {
        fb.hidden = true;
        fb.textContent = '';
        fb.className = 'w-feedback';
      } else {
        const picked = c.options[chosen];
        fb.hidden = false;
        fb.className = 'w-feedback ' + (picked.ok ? 'ok' : 'no');
        fb.textContent = (picked.ok ? 'CORRECT · ' : 'RECONSIDER · ') + picked.why;
      }

      prevBtn.disabled = active === 0;
      nextBtn.disabled = active === CASES.length - 1;
    };

    draw();
  })();

  /* ------------------------------------------------------------------------
     Slide Lab 5: AHA Secondary Prophylaxis Calculator (#w-prophylaxis-calc)
     ------------------------------------------------------------------------ */
  (() => {
    const body = document.querySelector('#w-prophylaxis-calc .w-body');
    if (!body) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      return el;
    };

    const state = {
      age: 12,
      weight: 35,
      category: 'persistent', // 'none' | 'carditis_clear' | 'persistent'
      allergy: false,
      highRisk: false,
    };

    const mkGrp = (label, opts, key) => {
      const wrap = h('div', { style: 'margin-bottom:10px;' });
      wrap.append(h('div', { style: 'font-size:.82rem;font-weight:600;color:var(--ink-soft);margin-bottom:5px;' }, label));
      const grp = h('div', { class: 'w-choices', role: 'group', 'aria-label': label });
      const btns = opts.map((o) => {
        const b = h('button', { type: 'button', 'aria-pressed': String(state[key] === o.val) }, o.label);
        b.addEventListener('click', () => { state[key] = o.val; draw(); });
        grp.append(b);
        return { val: o.val, el: b };
      });
      wrap.append(grp);
      return { el: wrap, sync: () => btns.forEach((b) => b.el.setAttribute('aria-pressed', String(state[key] === b.val))) };
    };

    const grid = h('div', { class: 'w-grid' });
    const left = h('div', { style: 'min-width:0;' });
    const right = h('div', { style: 'min-width:0;' });

    const ageIn = h('input', { id: 'sp-age', type: 'range', min: '4', max: '50', step: '1', value: String(state.age) });
    const ageOut = h('output', { id: 'sp-age-out', for: 'sp-age' }, state.age + ' yr');
    const ageRow = h('div', { class: 'w-row', style: 'margin-bottom:10px;' }, h('label', { for: 'sp-age' }, 'Age at last ARF attack'), ageOut, ageIn);

    const wtIn = h('input', { id: 'sp-wt', type: 'range', min: '12', max: '85', step: '1', value: String(state.weight) });
    const wtOut = h('output', { id: 'sp-wt-out', for: 'sp-wt' }, state.weight + ' kg');
    const wtRow = h('div', { class: 'w-row', style: 'margin-bottom:10px;' }, h('label', { for: 'sp-wt' }, 'Body weight (cutoff ≤27 kg)'), wtOut, wtIn);

    const catGrp = mkGrp('AHA Category (Table 371-4)', [
      { val: 'none', label: 'No carditis' },
      { val: 'carditis_clear', label: 'Carditis, no residual valve disease' },
      { val: 'persistent', label: 'Persistent valvular disease (clinical/echo)' },
    ], 'category');

    const algGrp = mkGrp('Penicillin allergy status', [
      { val: false, label: 'No penicillin allergy' },
      { val: true, label: 'Penicillin-allergic' },
    ], 'allergy');

    const riskGrp = mkGrp('Recurrence risk tier (applies to IM BPG)', [
      { val: false, label: 'Standard (good q4w adherence)' },
      { val: true, label: 'Particularly high risk' },
    ], 'highRisk');

    left.append(ageRow, wtRow, catGrp.el, algGrp.el, riskGrp.el);

    const outBox = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const durKicker = h('div', { style: 'font-family:var(--font-mono);font-size:.74rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:4px;' }, 'AHA Minimum Duration (Table 371-4)');
    const durBig = h('div', { class: 'w-big', style: 'margin-bottom:6px;' });
    const durRule = h('p', { style: 'font-size:.9rem;margin:0 0 10px;color:var(--ink-soft);' });

    const svg = svgEl('svg', { class: 'w-svg', viewBox: '0 0 360 76', role: 'img', 'aria-label': 'Secondary prophylaxis timeline from attack age to minimum stop age' });

    const rxBox = h('div', { style: 'margin-top:10px;padding:10px;border:1px solid var(--line-strong);background:var(--surface);' });
    const rxTitle = h('div', { style: 'font-family:var(--font-mono);font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--accent);margin-bottom:4px;' });
    const rxMain = h('div', { style: 'font-weight:700;font-size:.98rem;margin-bottom:4px;' });
    const rxAlt = h('p', { class: 'w-note', style: 'margin:0;' });
    rxBox.append(rxTitle, rxMain, rxAlt);

    const footNote = h('p', { class: 'w-note', style: 'margin:10px 0 0;' });
    outBox.append(durKicker, durBig, durRule, svg, rxBox, footNote);
    right.append(outBox);
    grid.append(left, right);

    body.innerHTML = '';
    body.append(h('p', { class: 'w-note', style: 'margin-top:0;' }, 'Computes antibiotic choice, weight-based dose, dosing interval, and minimum AHA stop age from Chapter 371 and Table 371-4.'), grid);

    ageIn.addEventListener('input', () => { state.age = Math.max(4, Math.min(50, Number(ageIn.value) || 4)); draw(); });
    wtIn.addEventListener('input', () => { state.weight = Math.max(12, Math.min(85, Number(wtIn.value) || 12)); draw(); });

    const draw = () => {
      ageOut.textContent = state.age + ' yr';
      wtOut.textContent = state.weight + ' kg';
      catGrp.sync();
      algGrp.sync();
      riskGrp.sync();

      let addYears = 5;
      let floorAge = 21;
      let label = 'For 5 years after the last attack or 21 years of age (whichever is longer)';
      if (state.category === 'carditis_clear') {
        addYears = 10;
        floorAge = 21;
        label = 'For 10 years after the last attack, or 21 years of age (whichever is longer)';
      } else if (state.category === 'persistent') {
        addYears = 10;
        floorAge = 40;
        label = 'For 10 years after the last attack, or 40 years of age (whichever is longer); sometimes lifelong prophylaxis';
      }

      const byYears = state.age + addYears;
      const stopAge = Math.max(byYears, floorAge);
      const totalYears = Math.max(0, stopAge - state.age);
      const driver = byYears >= floorAge ? `${addYears}-year post-attack minimum` : `age ${floorAge} floor`;

      durBig.textContent = `Until age ${stopAge} (${totalYears} yr)`;
      durRule.textContent = `Driven by ${driver}. Rule: ${label}.`;

      // SVG timeline 0 -> 65 yr
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const maxAxis = Math.max(60, stopAge + 5);
      const leftPad = 14;
      const trackW = Math.max(0, 360 - leftPad * 2);
      const xAt = (yr) => leftPad + Math.max(0, Math.min(trackW, (yr / maxAxis) * trackW));

      svg.append(svgEl('rect', { x: leftPad, y: 26, width: trackW, height: 12, rx: 2, fill: 'var(--surface-2)', stroke: 'var(--line)' }));
      const sx = xAt(state.age);
      const ex = xAt(stopAge);
      svg.append(svgEl('rect', { x: sx, y: 26, width: Math.max(2, ex - sx), height: 12, rx: 2, fill: 'var(--accent)' }));

      // Markers
      svg.append(svgEl('line', { x1: sx, y1: 16, x2: sx, y2: 46, stroke: 'var(--ink)', 'stroke-width': 1.8 }));
      svg.append(svgEl('text', { x: Math.min(325, Math.max(leftPad, sx)), y: 12, 'text-anchor': sx > 280 ? 'end' : 'start', 'font-size': 10, 'font-weight': 600, fill: 'var(--ink)', 'font-family': 'var(--font-mono)' }, `Attack ${state.age}y`));

      svg.append(svgEl('line', { x1: ex, y1: 16, x2: ex, y2: 46, stroke: 'var(--accent)', 'stroke-width': 2 }));
      svg.append(svgEl('text', { x: Math.max(leftPad + 30, Math.min(346, ex)), y: 65, 'text-anchor': ex > 290 ? 'end' : 'middle', 'font-size': 10.5, 'font-weight': 700, fill: 'var(--accent)', 'font-family': 'var(--font-mono)' }, `Min stop: ${stopAge}y`));

      [0, 20, 40, 60].forEach((tick) => {
        if (tick <= maxAxis) {
          svg.append(svgEl('text', { x: xAt(tick), y: 50, 'text-anchor': 'middle', 'font-size': 9.5, fill: 'var(--muted)', 'font-family': 'var(--font-mono)' }, `${tick}`));
        }
      });

      // Drug regimen
      if (state.allergy) {
        rxTitle.textContent = 'Penicillin-Allergic Secondary Prophylaxis';
        rxMain.textContent = 'Oral erythromycin 250 mg twice daily';
        rxAlt.textContent = 'Enroll in a coordinated, register-based RHD control program to monitor adherence and catch defaulters early.';
      } else {
        const dose = state.weight <= 27 ? '600,000 units' : '1.2 million units';
        const interval = state.highRisk ? 'every 3 weeks, or even every 2 weeks (high-risk option)' : 'every 4 weeks';
        rxTitle.textContent = 'First-Line Regimen';
        rxMain.textContent = `IM benzathine penicillin G ${dose} (${state.weight <= 27 ? '≤27 kg' : '>27 kg'}) ${interval}`;
        rxAlt.textContent = (state.highRisk
          ? 'Note: With good compliance on q4w dosing, more frequent dosing is rarely needed. '
          : '') + 'Oral penicillin V 250 mg twice daily is less effective than IM BPG. Emerging subcutaneous BPG data show favorable pharmacokinetics but are not yet recommended in clinical guidelines.';
      }

      const extras = [];
      if (state.category === 'none') {
        const altStop = Math.max(state.age + 10, 21);
        extras.push(`Table 371-4 note a: Some organizations recommend ≥10 years after the last episode or age 21 (age ${altStop} here), regardless of carditis.`);
      }
      if (state.category === 'persistent') {
        extras.push('Severe RHD may warrant lifelong prophylaxis to avoid even a small recurrence risk.');
      }
      extras.push('Individualize duration by time since last attack, age, and RHD severity; deliver via an ARF/RHD registry.');
      footNote.textContent = extras.join(' ');
    };

    draw();
  })();
});

