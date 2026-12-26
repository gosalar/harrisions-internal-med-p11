/* Slide Lab widgets for ch365-s1: Desensitization (Harrison's 22e, Ch. 365) */

Site.ready(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, ...children) => {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') node.className = String(v);
        else if (k === 'text') node.textContent = String(v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? '' : String(v));
      });
    }
    children.flat().forEach((c) => {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  };

  const svgel = (tag, attrs, ...children) => {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === null || v === undefined) return;
        node.setAttribute(k, String(v));
      });
    }
    children.flat().forEach((c) => {
      if (c === null || c === undefined) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  };

  /* ========================================================================
     Slide Lab 01: Phenotype, Tryptase & DD Eligibility Classifier
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-phenotype-classifier .w-body');
    if (!root) return;

    const PRESETS = [
      {
        id: 'vanco',
        label: '1st-dose vancomycin',
        state: { timing: 'acute', severity: '3', exposure: 'first', type1: true, crr: false, benign4: false, contra: false, scars: false, acuteT: '18.2', baseT: '5.0', il6: false }
      },
      {
        id: 'carbo',
        label: 'Carboplatin (9th dose)',
        state: { timing: 'acute', severity: '3', exposure: 'repeat', type1: true, crr: false, benign4: false, contra: false, scars: false, acuteT: '52.0', baseT: '', il6: false }
      },
      {
        id: 'ritux',
        label: 'Rituximab mixed',
        state: { timing: 'acute', severity: '2', exposure: 'repeat', type1: true, crr: true, benign4: false, contra: false, scars: false, acuteT: '10.2', baseT: '6.1', il6: true }
      },
      {
        id: 'crr',
        label: 'Isolated CRR',
        state: { timing: 'acute', severity: '2', exposure: 'first', type1: false, crr: true, benign4: false, contra: false, scars: false, acuteT: '4.5', baseT: '4.2', il6: true }
      },
      {
        id: 'macpap',
        label: 'Benign rash',
        state: { timing: 'delayed', severity: '1', exposure: 'repeat', type1: false, crr: false, benign4: true, contra: false, scars: false, acuteT: '', baseT: '', il6: false }
      },
      {
        id: 'scars',
        label: 'SCARS / OIIT',
        state: { timing: 'delayed', severity: '3', exposure: 'repeat', type1: false, crr: false, benign4: false, contra: true, scars: true, acuteT: '', baseT: '', il6: false }
      },
      {
        id: 'hat',
        label: 'HαT baseline',
        state: { timing: 'acute', severity: '2', exposure: 'repeat', type1: true, crr: false, benign4: false, contra: false, scars: false, acuteT: '12.0', baseT: '8.2', il6: false }
      }
    ];

    const state = Object.assign({}, PRESETS[2].state);
    let activePreset = 'ritux';

    const presetRow = el('div', { class: 'lab-presets', role: 'group', 'aria-label': 'Example clinical scenarios' });
    const timingGroup = el('div', { class: 'w-choices', role: 'group', 'aria-label': 'Timing of onset' });
    const sevGroup = el('div', { class: 'w-choices', role: 'group', 'aria-label': 'Severity grade' });
    const expGroup = el('div', { class: 'w-choices', role: 'group', 'aria-label': 'Exposure history' });

    const mkCheck = (key, labelText) => {
      const input = el('input', { type: 'checkbox', id: 'pc-' + key });
      input.checked = Boolean(state[key]);
      input.addEventListener('change', () => {
        activePreset = '';
        state[key] = input.checked;
        render();
      });
      return el('label', { class: 'w-check', for: 'pc-' + key }, input, el('span', { text: labelText }));
    };

    const chkType1 = mkCheck('type1', 'Flushing, pruritus, hives, wheezing, throat tightness');
    const chkCrr = mkCheck('crr', 'Fever, chills, back/chest/pelvic pain, headache');
    const chkBenign4 = mkCheck('benign4', 'Benign maculopapular rash (no systemic symptoms)');
    const chkScars = mkCheck('scars', 'Blisters, mucosal lesions, fever + organ involvement (SCARS)');
    const chkContra = mkCheck('contra', 'Cytopenia, serum sickness, vasculitis, organ toxicity, Kounis/takotsubo');
    const chkIl6 = mkCheck('il6', 'Transient serum IL-6 elevated');

    const acuteInput = el('input', { class: 'w-input', id: 'pc-acute-t', type: 'number', inputmode: 'decimal', min: '0', max: '500', step: '0.1', placeholder: 'e.g. 10.2', value: state.acuteT });
    const baseInput = el('input', { class: 'w-input', id: 'pc-base-t', type: 'number', inputmode: 'decimal', min: '0', max: '100', step: '0.1', placeholder: 'e.g. 6.1', value: state.baseT });

    acuteInput.addEventListener('input', () => { activePreset = ''; state.acuteT = acuteInput.value; render(); });
    baseInput.addEventListener('input', () => { activePreset = ''; state.baseT = baseInput.value; render(); });

    const mkButtons = (container, key, options) => {
      options.forEach(([val, lbl]) => {
        const b = el('button', { type: 'button', 'data-val': val, 'aria-pressed': state[key] === val ? 'true' : 'false', text: lbl });
        b.addEventListener('click', () => {
          activePreset = '';
          state[key] = val;
          render();
        });
        container.appendChild(b);
      });
    };

    mkButtons(timingGroup, 'timing', [['acute', 'Acute (≤1–6 h)'], ['delayed', 'Delayed (>6 h–wks)']]);
    mkButtons(sevGroup, 'severity', [['1', 'Grade 1 (1 organ)'], ['2', 'Grade 2 (≥2 organs)'], ['3', 'Grade 3 (vitals)']]);
    mkButtons(expGroup, 'exposure', [['first', 'First exposure'], ['repeat', 'Repeated exposure']]);

    PRESETS.forEach((p) => {
      const b = el('button', { type: 'button', class: 'w-chip', 'data-preset': p.id, 'aria-pressed': activePreset === p.id ? 'true' : 'false', text: p.label });
      b.addEventListener('click', () => {
        Object.assign(state, p.state);
        activePreset = p.id;
        syncInputs();
        render();
      });
      presetRow.appendChild(b);
    });

    const syncInputs = () => {
      ['type1', 'crr', 'benign4', 'scars', 'contra', 'il6'].forEach((k) => {
        const inp = root.querySelector('#pc-' + k);
        if (inp) inp.checked = Boolean(state[k]);
      });
      acuteInput.value = state.acuteT;
      baseInput.value = state.baseT;
    };

    const controlsCol = el('div', {},
      el('fieldset', { class: 'lab-fieldset' },
        el('legend', { text: '1 · Timing, severity & exposure' }),
        timingGroup,
        el('div', { style: 'height:0.45rem' }),
        sevGroup,
        el('div', { style: 'height:0.45rem' }),
        expGroup
      ),
      el('fieldset', { class: 'lab-fieldset' },
        el('legend', { text: '2 · Clinical features' }),
        el('div', { class: 'lab-checks' }, chkType1, chkCrr, chkBenign4, chkScars, chkContra)
      ),
      el('fieldset', { class: 'lab-fieldset' },
        el('legend', { text: '3 · Biomarkers (acute drawn 30 min–4 h)' }),
        el('div', { class: 'lab-num-grid' },
          el('label', { for: 'pc-acute-t' }, 'Acute tryptase (ng/mL)', acuteInput),
          el('label', { for: 'pc-base-t' }, 'Baseline tryptase (ng/mL)', baseInput)
        ),
        el('div', { style: 'margin-top:0.5rem' }, chkIl6)
      )
    );

    const outCol = el('div', { class: 'w-out', 'aria-live': 'polite' });
    const grid = el('div', { class: 'w-grid' }, controlsCol, outCol);

    root.append(
      el('p', { class: 'w-note', text: 'Load a bedside preset or toggle findings and tryptase levels to classify phenotype, hereditary alpha tryptasemia (HαT) risk, and desensitization eligibility.' }),
      presetRow,
      grid
    );

    const parseNum = (str) => {
      if (str === '' || str === null || str === undefined) return null;
      const n = Number(str);
      return Number.isFinite(n) && n >= 0 ? Math.min(n, 500) : null;
    };

    const buildTryptaseSvg = (acuteVal, baseVal) => {
      const thresh16 = baseVal !== null ? baseVal * 1.6 : null;
      const maxVal = Math.max(20, acuteVal || 0, thresh16 || 0, 11.4 * 1.3);
      const scaleMax = Math.ceil(maxVal / 5) * 5;
      const padL = 12;
      const barW = 296;
      const toX = (v) => padL + Math.max(0, Math.min(barW, (v / scaleMax) * barW));

      const x11 = toX(11.4);
      const x16 = thresh16 !== null ? toX(thresh16) : null;
      const svg = svgel('svg', { class: 'w-svg', viewBox: '0 0 320 76', role: 'img', 'aria-label': 'Serum tryptase threshold chart comparing acute value to 11.4 ng/mL and 1.6 times baseline' },
        svgel('rect', { x: padL, y: 26, width: barW, height: 14, fill: 'var(--surface-2)', stroke: 'var(--line)' }),
        acuteVal !== null ? svgel('rect', {
          x: padL, y: 26,
          width: Math.max(2, toX(acuteVal) - padL),
          height: 14,
          fill: (acuteVal > 11.4 || (thresh16 !== null && acuteVal > thresh16)) ? 'var(--bad)' : 'var(--good)'
        }) : null,
        svgel('line', { x1: x11, y1: 18, x2: x11, y2: 47, stroke: 'var(--accent)', 'stroke-width': 2, 'stroke-dasharray': '3,2' }),
        svgel('text', { x: Math.min(226, Math.max(padL, x11 - 24)), y: 14, 'font-size': 10, fill: 'var(--accent)' }, '11.4 upper norm'),
        x16 !== null ? svgel('line', { x1: x16, y1: 20, x2: x16, y2: 50, stroke: 'var(--warn)', 'stroke-width': 2 }) : null,
        x16 !== null ? svgel('text', { x: x16 > 215 ? Math.min(308, x16 + 4) : Math.max(padL, x16 - 24), y: 63, 'text-anchor': x16 > 215 ? 'end' : 'start', 'font-size': 10, fill: 'var(--warn)' }, '1.6× base (' + thresh16.toFixed(1) + ')') : null,
        acuteVal !== null ? svgel('text', { x: padL, y: 73, 'font-size': 10, fill: 'var(--ink-soft)' }, 'Acute: ' + acuteVal.toFixed(1) + ' ng/mL') : svgel('text', { x: padL, y: 73, 'font-size': 10, fill: 'var(--muted)' }, 'Enter acute tryptase to plot (scale 0–' + scaleMax + ' ng/mL)')
      );
      return svg;
    };

    const render = () => {
      presetRow.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.preset === activePreset ? 'true' : 'false');
      });
      timingGroup.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.val === state.timing ? 'true' : 'false');
      });
      sevGroup.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.val === state.severity ? 'true' : 'false');
      });
      expGroup.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.val === state.exposure ? 'true' : 'false');
      });

      const acuteVal = parseNum(state.acuteT);
      const baseVal = parseNum(state.baseT);
      const overNorm = acuteVal !== null && acuteVal > 11.4;
      const thresh16 = baseVal !== null ? baseVal * 1.6 : null;
      const overBase16 = acuteVal !== null && thresh16 !== null && acuteVal > thresh16;
      const tryptasePos = overNorm || overBase16;
      const hatFlag = baseVal !== null && baseVal >= 7.5;

      let phenotype = 'Indeterminate / evaluate history';
      let ddStatus = 'Assess biomarkers & drug need';
      let ddKind = 'info';
      let reason = 'Select clinical features and biomarkers to match the phenotypes in Figure 365-1.';
      let nextAction = 'Check whether the culprit is first-line therapy and whether biomarkers (tryptase, IL-6, skin testing) support sensitization.';

      if (state.scars || state.contra) {
        phenotype = state.scars ? 'SCARS (SJS / TEN / DRESS / AGEP)' : 'Type II / III, vasculitis, organ toxicity, or Kounis/takotsubo';
        ddStatus = 'Contraindicated · Avoid culprit drug';
        ddKind = 'no';
        reason = 'Severe cutaneous reactions (SCARS), type II/III immune reactions, vasculitis, single-organ toxicity (e.g., OIIT), Kounis syndrome, and takotsubo cardiomyopathy preclude desensitization because minute amounts can trigger severe reactions.';
        nextAction = 'Do NOT desensitize. Stop and avoid the culprit drug permanently (consider LTT or HLA genotyping where relevant for SCARS).';
      } else if (state.timing === 'delayed') {
        if (state.benign4 && !state.type1 && !state.crr) {
          phenotype = 'Benign Delayed Type IV (maculopapular rash)';
          if (state.severity === '1') {
            ddStatus = 'Adjuvants or Multiday / 1-Day DD';
            ddKind = 'warn';
            reason = 'Skin-limited benign maculopapular rashes without systemic symptoms are eligible for DD; mild delayed reactions can also be managed with symptom-targeting adjuvant medications.';
            nextAction = 'Confirm absence of mucosal/organ involvement, eosinophilia, or fever. Consider patch testing (high specificity, low sensitivity) or multiday/1-day DD if first-line therapy is needed.';
          } else {
            ddStatus = 'DD Indicated (if non-SCARS confirmed)';
            ddKind = 'ok';
            reason = 'Nonsevere delayed type IV phenotypes without systemic symptoms are eligible for DD (e.g., trimethoprim-sulfamethoxazole or allopurinol protocols).';
            nextAction = 'Rule out SCARS carefully before offering multistep delayed-reaction DD protocols.';
          }
        } else {
          phenotype = 'Delayed reaction — clarify features';
          ddStatus = 'Verify absence of SCARS / systemic toxicity';
          ddKind = 'warn';
          reason = 'Delayed reactions (>6 h to weeks) include benign type IV rashes (DD-eligible) and contraindicated type II, III, or SCARS reactions.';
          nextAction = 'Check timing (AGEP 24–48 h, SJS–TEN 4–28 days, DRESS 2–8 weeks) and evaluate for mucosal or internal organ involvement.';
        }
      } else {
        const hasType1 = state.type1 || tryptasePos;
        const hasCrr = state.crr || state.il6;
        if (hasType1 && hasCrr) {
          phenotype = 'Mixed Reaction (Type I + CRR)';
          ddStatus = 'DD Indicated (3-bag or 4-bag)';
          ddKind = 'ok';
          reason = 'Combines type I (mast cell/basophil) and CRR (T cell/immune cell) features, accompanied by elevated tryptase and/or IL-6.';
          nextAction = state.severity === '3'
            ? 'Use a 4-bag 16-step protocol (1/1000 starting bag) or standard 3-bag 12-step per risk/comorbidities; tailor premedications and evaluate with ST.'
            : 'Evaluate with skin testing (and BAT if ST risk high); deliver via standard 3-bag 12-step protocol with symptom-tailored premedications.';
        } else if (hasType1) {
          phenotype = state.exposure === 'first' ? 'Type I Reaction (likely IgE-independent)' : 'Type I Reaction (likely IgE-dependent)';
          ddStatus = state.severity === '1' && !tryptasePos && !state.type1
            ? 'Controlled challenge if negative biomarkers'
            : 'DD Indicated (multibag doubling)';
          ddKind = 'ok';
          reason = state.exposure === 'first'
            ? 'First-exposure type I phenotypes occur through complement activation, COX-1 inhibition, or direct MRGPRX2 activation (quinolones, vancomycin, icatibant, THIQ general anesthetics, basic compounds).'
            : 'Repeated-exposure type I reactions typically indicate IgE sensitization (classic for antibiotics, chemotherapy, and some biologicals).';
          nextAction = state.severity === '3'
            ? 'Start with 4-bag 16-step protocol (1/1000 bag, 6.7 h) if severe initial reaction or comorbidities; consider omalizumab adjuvant for life-threatening IgE-mediated reactions. Avoid 1-bag protocols for type I.'
            : 'Use 3-bag 12-step protocol (5.7 h). If mild reaction and negative biomarkers/ST, consider a controlled drug challenge to assess tolerance.';
        } else if (hasCrr) {
          phenotype = 'Cytokine Release Reaction (CRR)';
          ddStatus = state.severity === '1' ? 'Adjuvant meds or Multistep DD' : 'DD Indicated (1-bag or multibag)';
          ddKind = 'ok';
          reason = 'Fever, chills, back/chest/pelvic pain, headache, or hypo-/hypertension with transient IL-6 elevation reflects T-cell/immune-cell activation; occurs at first or repeated exposure.';
          nextAction = state.severity === '1'
            ? 'Mild CRRs can often be addressed with symptom-targeting adjuvant medications; otherwise proceed with DD.'
            : 'CRRs have been successfully treated with multistep one-bag protocols (and standard 3-bag protocols if mixed features suspected).';
        }
      }

      const gradeLbl = state.severity === '1' ? 'Grade 1 · Mild (1 organ)' : state.severity === '2' ? 'Grade 2 · Moderate (≥2 organs)' : 'Grade 3 · Severe (vital signs)';

      let trypText = 'Not entered.';
      if (acuteVal !== null) {
        if (overNorm && overBase16) trypText = 'Positive: >11.4 ng/mL AND >1.6× baseline (' + thresh16.toFixed(1) + ' ng/mL).';
        else if (overNorm) trypText = 'Positive: >11.4 ng/mL upper normal range.';
        else if (overBase16) trypText = 'Positive: >1.6× baseline (' + thresh16.toFixed(1) + ' ng/mL), even though ≤11.4 ng/mL.';
        else trypText = 'Not elevated above 11.4 ng/mL' + (thresh16 !== null ? ' or 1.6× baseline (' + thresh16.toFixed(1) + ' ng/mL).' : '.');
      }

      outCol.innerHTML = '';
      outCol.append(
        el('div', { class: 'w-big', text: phenotype }),
        el('div', { class: 'lab-badge-row' },
          el('span', { class: 'lab-pill ' + ddKind, text: ddStatus }),
          el('span', { class: 'lab-pill info', text: gradeLbl }),
          hatFlag ? el('span', { class: 'lab-pill warn', text: 'HαT suspected (base ≥7.5)' }) : null
        ),
        el('p', { class: 'w-note', text: reason }),
        el('div', { class: 'lab-subhead', text: 'Tryptase check (draw 30 min–4 h)' }),
        buildTryptaseSvg(acuteVal, baseVal),
        el('p', { class: 'w-note', text: trypText + (hatFlag ? ' Baseline ≥7.5 ng/mL: consider TPSAB1 gene duplications on chromosome 16 (hereditary alpha tryptasemia, 4–6% of Caucasian populations).' : '') }),
        el('div', { class: 'lab-subhead', text: 'Recommended bedside action' }),
        el('p', { class: 'w-note', text: nextAction })
      );
    };

    render();
  })();

  /* ========================================================================
     Slide Lab 02: BWH Multibag, Multistep Protocol Simulator (Fig. 365-2A)
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-protocol-stepper .w-body');
    if (!root) return;

    const BAGS = [
      { idx: 0, label: 'Bag 1 · 1/1000', short: '1/1000', dilution: 0.001, steps: [[2.5, 0.25], [5, 0.25], [10, 0.25], [20, 0.25]] },
      { idx: 1, label: 'Bag 2 · 1/100', short: '1/100', dilution: 0.01, steps: [[2.5, 0.25], [5, 0.25], [10, 0.25], [20, 0.25]] },
      { idx: 2, label: 'Bag 3 · 1/10', short: '1/10', dilution: 0.1, steps: [[5, 0.25], [10, 0.25], [20, 0.25], [40, 0.25]] },
      { idx: 3, label: 'Bag 4 · Full dose', short: 'Full dose', dilution: 1.0, steps: [[10, 0.25], [20, 0.25], [40, 0.25], [80, 2.9]] }
    ];
    // Total volume of Bag 4 implied by printed rates × durations: 10*0.25 + 20*0.25 + 40*0.25 + 80*2.9 = 249.5 mL
    const BAG4_ML = 249.5;

    const PROTOCOLS = {
      '4bag': { label: '4-bag · 16-step', printedHours: '6.7 h (Fig. 365-2)', startBag: 0, note: 'Used for severe initial reactions and associated comorbidities (starts at 1/1000 dilution).' },
      '3bag': { label: '3-bag · 12-step', printedHours: '5.7 h (Fig. 365-2)', startBag: 1, note: 'First standardized and most used protocol (1/100, 1/10, and undiluted concentrations; adapted for IV, PO, SC, IM, IP, intraocular, intrathecal use).' },
      '2bag': { label: '2-bag · 8-step', printedHours: '4.65 h (sum of Fig. 365-2 rates)', startBag: 2, note: 'Bracketed in Figure 365-2A across the 1/10 and Full-dose bags (total duration computed from printed step durations).' },
      '1bag': { label: '1-bag · 4-step', printedHours: '3.65 h (sum of Fig. 365-2 rates)', startBag: 3, note: 'Caution: one-bag protocols for type I reactions have produced mixed outcomes, with increased epinephrine use during BTRs and inability to complete in highly sensitized patients. Multistep one-bag protocols have been successful for CRRs.' }
    };

    let protoKey = '3bag';
    let currentStep = 0;
    let targetMg = 300;

    const getSteps = () => {
      const p = PROTOCOLS[protoKey];
      const list = [];
      let cumMin = 0;
      let cumEqMl = 0;
      let num = 1;
      for (let b = p.startBag; b < BAGS.length; b++) {
        const bag = BAGS[b];
        bag.steps.forEach(([rate, durH]) => {
          const stepMin = durH * 60;
          const stepMl = rate * durH;
          const stepEqMl = stepMl * bag.dilution;
          cumMin += stepMin;
          cumEqMl += stepEqMl;
          list.push({
            num,
            bagIdx: bag.idx,
            bagShort: bag.short,
            dilution: bag.dilution,
            rate,
            durH,
            durLabel: durH === 0.25 ? '15 min' : durH + ' h',
            effRate: rate * bag.dilution, // full-dose-equivalent mL/h
            stepMl,
            stepEqMl,
            cumMin,
            cumEqMl
          });
          num++;
        });
      }
      return list;
    };

    const protoBtns = el('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select BWH protocol' });
    Object.entries(PROTOCOLS).forEach(([k, p]) => {
      const b = el('button', { type: 'button', 'data-proto': k, 'aria-pressed': k === protoKey ? 'true' : 'false', text: p.label });
      b.addEventListener('click', () => {
        protoKey = k;
        currentStep = 0;
        render();
      });
      protoBtns.appendChild(b);
    });

    const doseInput = el('input', {
      class: 'w-input',
      id: 'proto-target-mg',
      type: 'number',
      inputmode: 'decimal',
      min: '0.1',
      max: '10000',
      step: '10',
      value: String(targetMg)
    });
    doseInput.addEventListener('input', () => {
      const v = Number(doseInput.value);
      targetMg = Number.isFinite(v) && v > 0 ? Math.min(v, 10000) : 0;
      render();
    });

    const topBar = el('div', { class: 'proto-top' },
      el('div', {},
        el('div', { class: 'w-note', style: 'margin:0 0 0.35rem', text: 'Select protocol from Figure 365-2A:' }),
        protoBtns
      ),
      el('label', { class: 'proto-dose-label', for: 'proto-target-mg' }, 'Illustrative target dose (mg)', doseInput)
    );

    const prevBtn = el('button', { type: 'button', class: 'btn', text: '← Prev step' });
    const nextBtn = el('button', { type: 'button', class: 'btn primary', text: 'Next step →' });
    const resetBtn = el('button', { type: 'button', class: 'btn', text: 'Reset' });

    prevBtn.addEventListener('click', () => { if (currentStep > 0) { currentStep--; render(); } });
    nextBtn.addEventListener('click', () => {
      const steps = getSteps();
      if (currentStep < steps.length - 1) { currentStep++; render(); }
    });
    resetBtn.addEventListener('click', () => { currentStep = 0; render(); });

    const metrics = el('div', { class: 'proto-metrics', 'aria-live': 'polite' });
    const noteBox = el('div', { class: 'w-feedback ok', 'aria-live': 'polite' });
    const bagsGrid = el('div', { class: 'proto-bags' });
    const svgWrap = el('div', { class: 'proto-svg-wrap' });

    root.append(
      topBar,
      el('div', { class: 'proto-controls' }, prevBtn, nextBtn, resetBtn),
      metrics,
      noteBox,
      bagsGrid,
      svgWrap,
      el('p', { class: 'w-note', text: 'Dose preview scales proportionally to Figure 365-2A printed rates and durations (Bag 4 total = 249.5 mL; diluted bags add <0.8% extra equivalent volume). Exact clinical compounding follows institutional pharmacy protocols.' })
    );

    const fmtMg = (v) => {
      if (targetMg <= 0) return '—';
      if (v >= 10) return v.toFixed(1) + ' mg';
      if (v >= 0.1) return v.toFixed(2) + ' mg';
      if (v >= 0.001) return v.toFixed(4) + ' mg';
      return v.toExponential(1) + ' mg';
    };

    const fmtTime = (min) => {
      const h = Math.floor(min / 60);
      const m = Math.round(min % 60);
      if (h === 0) return m + ' min';
      return h + ' h ' + String(m).padStart(2, '0') + ' min';
    };

    const renderSvg = (steps) => {
      const W = 560;
      const H = 175;
      const padL = 48;
      const padR = 16;
      const padT = 18;
      const padB = 34;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const minLog = Math.log10(0.002);
      const maxLog = Math.log10(100);
      const yFor = (eff) => {
        const lv = Math.log10(Math.max(0.002, eff));
        return padT + plotH * (1 - (lv - minLog) / (maxLog - minLog));
      };
      const stepW = plotW / Math.max(1, steps.length);

      const gridTicks = [0.01, 0.1, 1, 10, 80];
      const gridEls = gridTicks.flatMap((t) => {
        const y = yFor(t);
        return [
          svgel('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: 'var(--line)', 'stroke-dasharray': '2,2' }),
          svgel('text', { x: padL - 6, y: y + 3, 'text-anchor': 'end', 'font-size': 9.5, fill: 'var(--muted)' }, String(t))
        ];
      });

      const barEls = steps.map((s, idx) => {
        const x = padL + idx * stepW + 2;
        const bw = Math.max(6, stepW - 4);
        const y = yFor(s.effRate);
        const bh = Math.max(3, padT + plotH - y);
        const fill = idx === currentStep ? 'var(--accent)' : idx < currentStep ? 'var(--good)' : 'var(--surface-2)';
        const stroke = idx === currentStep ? 'var(--accent)' : 'var(--line-strong)';
        const rect = svgel('rect', { x, y, width: bw, height: bh, fill, stroke, rx: 1 });
        rect.style.cursor = 'pointer';
        rect.addEventListener('click', () => { currentStep = idx; render(); });
        const lbl = svgel('text', { x: x + bw / 2, y: H - 18, 'text-anchor': 'middle', 'font-size': 9, fill: idx === currentStep ? 'var(--accent)' : 'var(--muted)', 'font-weight': idx === currentStep ? '700' : '400' }, String(s.num));
        return [rect, lbl];
      }).flat();

      return svgel('svg', { class: 'w-svg', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Log-scale chart of effective full-dose equivalent infusion rate (mL/h) across protocol steps' },
        svgel('text', { x: padL, y: 11, 'font-size': 9.5, fill: 'var(--muted)' }, 'Effective full-dose-equivalent rate (mL/h, log scale) — tap a bar to jump'),
        svgel('text', { x: padL + plotW / 2, y: H - 4, 'text-anchor': 'middle', 'font-size': 9.5, fill: 'var(--muted)' }, 'Step number'),
        ...gridEls,
        ...barEls
      );
    };

    const render = () => {
      const steps = getSteps();
      if (currentStep >= steps.length) currentStep = steps.length - 1;
      const s = steps[currentStep];
      const p = PROTOCOLS[protoKey];

      protoBtns.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.proto === protoKey ? 'true' : 'false');
      });

      prevBtn.disabled = currentStep === 0;
      nextBtn.disabled = currentStep >= steps.length - 1;

      const stepMg = targetMg * (s.stepEqMl / BAG4_ML);
      const cumMg = targetMg * (s.cumEqMl / BAG4_ML);
      const totalEq = steps[steps.length - 1].cumEqMl;
      const pctDone = Math.max(0, Math.min(100, (s.cumEqMl / totalEq) * 100));

      metrics.innerHTML = '';
      metrics.append(
        el('div', { class: 'proto-metric' }, el('span', { text: 'Active step' }), el('strong', { text: `${s.num} of ${steps.length} (${s.bagShort})` })),
        el('div', { class: 'proto-metric' }, el('span', { text: 'Pump rate × duration' }), el('strong', { text: `${s.rate} mL/h × ${s.durLabel}` })),
        el('div', { class: 'proto-metric' }, el('span', { text: 'Elapsed at step end' }), el('strong', { text: `${fmtTime(s.cumMin)} / ${p.printedHours.split(' ')[0]} h` })),
        el('div', { class: 'proto-metric' }, el('span', { text: 'Step / cumulative dose' }), el('strong', { text: targetMg > 0 ? `${fmtMg(stepMg)} · ${pctDone < 0.1 ? pctDone.toFixed(3) : pctDone.toFixed(1)}%` : `${pctDone < 0.1 ? pctDone.toFixed(3) : pctDone.toFixed(1)}%` }))
      );

      noteBox.className = 'w-feedback ' + (protoKey === '1bag' ? 'no' : 'ok');
      noteBox.textContent = p.note + (targetMg > 0 ? ` Cumulative delivered by end of step ${s.num}: ${fmtMg(cumMg)}.` : '');

      bagsGrid.innerHTML = '';
      BAGS.forEach((bag) => {
        const active = bag.idx >= p.startBag;
        const isCurrBag = s.bagIdx === bag.idx;
        const bagCard = el('div', { class: 'proto-bag' + (isCurrBag ? ' is-active' : '') + (!active ? ' is-inactive' : '') },
          el('div', { class: 'proto-bag-title', text: bag.label }),
          el('div', { class: 'proto-bag-steps' },
            active
              ? steps.filter((st) => st.bagIdx === bag.idx).map((st) => {
                  const idx = st.num - 1;
                  const cls = 'proto-step-dot' + (idx === currentStep ? ' is-current' : idx < currentStep ? ' is-done' : '');
                  const btn = el('button', { type: 'button', class: cls, 'aria-label': `Jump to step ${st.num}: ${st.bagShort}, ${st.rate} mL/h for ${st.durLabel}`, 'aria-pressed': idx === currentStep ? 'true' : 'false', text: String(st.num) });
                  btn.addEventListener('click', () => { currentStep = idx; render(); });
                  return btn;
                })
              : el('span', { class: 'w-note', style: 'margin:0;font-size:0.74rem', text: 'Not used' })
          )
        );
        bagsGrid.appendChild(bagCard);
      });

      svgWrap.innerHTML = '';
      svgWrap.appendChild(renderSvg(steps));
    };

    render();
  })();

  /* ========================================================================
     Slide Lab 03: Clinical Vignettes — Choose the Next Step (Fig. 365-2B/C)
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-btr-vignettes .w-body');
    if (!root) return;

    const CASES = [
      {
        id: 'ritux',
        label: 'Case 1 · Rituximab (Fig. 365-2B)',
        stem: '61-year-old man with marginal zone lymphoma reacts on his 8th lifetime rituximab exposure: immediate sweating, flushing, and chest pain. Infusion stopped and resumed after 10 min, symptoms recurred; treated with steroids and discontinued. Intradermal skin test (1 mg/mL) is positive. Labs: tryptase 10.2 ng/mL (baseline 6.1 ng/mL), IL-6 >3,000 pg/mL (normal <17.4 pg/mL; baseline <2.9 pg/mL).',
        steps: [
          {
            q: 'Step 1 · Classify this reaction phenotype and severity grade.',
            opts: [
              'Grade 1 isolated infusion reaction — manage with regular infusion',
              'Grade 2 mixed reaction (type I + CRR) — eligible for DD',
              'Type IV SCARS reaction — contraindicated for DD',
              'Isolated type I reaction (normal tryptase rules out mast cell activation)'
            ],
            ans: 1,
            ok: 'Correct. Both tryptase (10.2 ng/mL exceeds baseline 6.1 × 1.6 = 9.76 ng/mL) and IL-6 (>3,000 pg/mL) rose, with multi-organ involvement and no vital sign failure listed — a grade 2 mixed reaction eligible for DD.',
            no: 'Check the baseline tryptase threshold: 6.1 × 1.6 = 9.76 ng/mL, so 10.2 ng/mL is positive alongside IL-6 >3,000 pg/mL. Combined type I and CRR features define a grade 2 mixed reaction.'
          },
          {
            q: 'Step 2 · Which strategy allows him to receive first-line rituximab safely?',
            opts: [
              'Switch permanently to a second-line lymphoma regimen',
              'Premedicate with methylprednisolone alone and infuse at normal rate',
              '3-bag, 12-step DD protocol with tailored premedications (cetirizine 10 mg, famotidine 20 mg, montelukast 10 mg, aspirin 325 mg, methylprednisolone 40 mg, acetaminophen 650 mg)',
              '4-week oral rituximab desensitization'
            ],
            ans: 2,
            ok: 'Correct. Figure 365-2B documents allergy evaluation → positive ST → 3-bag, 12-step DD protocol with multi-agent symptom-tailored premedications. Steroids alone do not protect against anaphylaxis.',
            no: 'Avoid switching off first-line therapy unnecessarily, and remember steroids do not protect against anaphylaxis. Vignette 1 used a 3-bag, 12-step IV protocol with tailored premedications.'
          },
          {
            q: 'Step 3 · During Desens #1, step 12, he develops flushing, chills, restlessness, and a fever of 102.4°F. Next step?',
            opts: [
              'Stop permanently — BTR means desensitization failed',
              'Treat symptomatically (normal saline 250 mL/h, acetaminophen 650 mg, meperidine 25 mg IV, diphenhydramine 25 mg, famotidine 20 mg), then complete remaining steps',
              'Double the infusion rate immediately to finish the bag faster',
              'Order HLA genotyping before deciding whether to resume'
            ],
            ans: 1,
            ok: 'Correct. BTRs occur in 10–30% of DD protocols and do not preclude completion in 99%. Treating the mixed/febrile BTR symptomatically allowed completion of the remaining steps.',
            no: 'BTRs rarely require abandoning DD (99% completion rate). In Figure 365-2B, symptom-specific therapy (fluids, acetaminophen, meperidine, diphenhydramine, famotidine) enabled finishing the remaining steps.'
          }
        ]
      },
      {
        id: 'carbo',
        label: 'Case 2 · Carboplatin (Fig. 365-2C)',
        stem: '59-year-old woman with ovarian cancer achieves remission after 6 cycles of carboplatin/paclitaxel. Two years later (stage 4 recurrence, elevated CA125, abdominal mass), carboplatin is restarted. On the 8th lifetime exposure she gets itchy hands. On the 9th exposure she develops flushing, generalized pruritus, dyspnea, dizziness, hypotension, O₂ desaturation, and syncope. Tryptase is 52 ng/mL (normal 11.4 ng/mL).',
        steps: [
          {
            q: 'Step 1 · What is the severity grade, phenotype, and acute emergency treatment?',
            opts: [
              'Grade 3 type I anaphylaxis; treat acutely with IM epinephrine, fluids, antihistamines, and steroids',
              'Grade 1 mild CRR; give acetaminophen alone',
              'Grade 2 delayed type IV reaction; start topical corticosteroids',
              'Non-allergic infusion reaction; slow infusion rate only'
            ],
            ans: 0,
            ok: 'Correct. Vital-sign compromise (hypotension, O₂ desaturation, syncope) with tryptase 52 ng/mL defines grade 3 type I anaphylaxis requiring IM epinephrine, fluids, antihistamines, and steroids.',
            no: 'Hypotension, O₂ desaturation, and syncope mean grade 3 severity, and tryptase 52 ng/mL confirms mast cell activation (type I anaphylaxis). Immediate IM epinephrine is essential.'
          },
          {
            q: 'Step 2 · Skin testing to carboplatin returns positive. How should you plan the remainder of her treatment cycle?',
            opts: [
              'Attempt regular infusion with high-dose steroids alone',
              'Abandon carboplatin permanently for a less effective regimen',
              'Proceed with a 3-bag, 12-step carboplatin DD protocol',
              'Repeat skin testing every 2 hours until it becomes negative'
            ],
            ans: 2,
            ok: 'Correct. ST-positive patients carry high anaphylaxis risk on regular reexposure (7/7 reactors in the prospective cohort), whereas carboplatin DD (Fig. 365-2C) safely completes first-line therapy with noninferior/favorable 5-year ovarian cancer outcomes.',
            no: 'Reexposing an ST-positive patient without DD causes anaphylaxis, steroids do not prevent anaphylaxis, and switching away from first-line carboplatin compromises optimal therapy.'
          },
          {
            q: 'Step 3 · When she returns for the next cycle 3 weeks later, is DD still needed?',
            opts: [
              'No — one successful DD produces lifelong tolerance',
              'Yes — DD is temporary and must be repeated after a pause of ≥2 drug half-lives',
              'Only if IL-6 exceeds 3,000 pg/mL',
              'No — regular infusion is safe as long as diphenhydramine is given'
            ],
            ans: 1,
            ok: 'Correct. Desensitization is temporary and does not induce sustained tolerance; it must be repeated for each cycle after ≥2 half-lives.',
            no: 'Unlike continuously dosed antibiotics or daily aspirin, cyclic chemotherapy requires repeat DD on each exposure because protection fades after a pause of ≥2 drug half-lives.'
          }
        ]
      },
      {
        id: 'oxali',
        label: 'Case 3 · Oxaliplatin OIIT',
        stem: 'A patient receiving oxaliplatin previously reacted with flushing and hives (type I). During DD, they develop chills, back pain, fever, and elevated IL-6. On a subsequent cycle, they present with acute petechiae, bleeding, and severe thrombocytopenia.',
        steps: [
          {
            q: 'Step 1 · How is the mid-course change from type I to chills/fever with elevated IL-6 explained?',
            opts: [
              'Phenotype switching from type I to CRR/mixed reaction — a known feature of oxaliplatin',
              'A lab error because IL-6 never rises in platinum reactions',
              'Progression to SJS–TEN requiring immediate burn-unit transfer',
              'Complete loss of sensitization indicating regular infusions are now safe'
            ],
            ans: 0,
            ok: 'Correct. Oxaliplatin uniquely exhibits heterogeneous phenotypes and switches from type I to CRR and mixed reactions with elevated IL-6 during DD.',
            no: 'In the chapter’s 273-DD oxaliplatin study, patients switched from type I to CRR and mixed reactions with elevated IL-6 during DD.'
          },
          {
            q: 'Step 2 · Now that oxaliplatin-induced immune-mediated thrombocytopenia (OIIT) with bleeding has developed, what is the decision?',
            opts: [
              'Step down to a 4-bag, 16-step oxaliplatin protocol',
              'Add omalizumab and continue oxaliplatin DD',
              'Stop oxaliplatin DD permanently — OIIT with bleeding precludes further DD',
              'Switch to a 1-bag, 4-step protocol'
            ],
            ans: 2,
            ok: 'Correct. Immune-mediated cytopenias — specifically OIIT with bleeding — are contraindications that preclude further desensitization (Fig. 365-3).',
            no: 'Cytopenias such as OIIT (and hemolytic anemia) are type II / immune complications where DD is contraindicated regardless of protocol length or omalizumab.'
          }
        ]
      },
      {
        id: 'lowrisk',
        label: 'Case 4 · Mild Label / Challenge',
        stem: 'A patient reports a mild, self-limited reaction during prior drug therapy, with no vital sign changes, no mucosal/systemic features, and negative skin testing and acute biomarkers.',
        steps: [
          {
            q: 'Step 1 · What is the right evaluation pathway when mild reactions pair with negative biomarkers?',
            opts: [
              'Lifelong avoidance of the entire drug class',
              'Controlled drug challenge to assess tolerance',
              'Mandatory 4-bag, 16-step inpatient desensitization',
              'Start omalizumab before any diagnostic step'
            ],
            ans: 1,
            ok: 'Correct. In patients with mild reactions and negative biomarkers, controlled drug challenges are indicated to assess tolerance (and low-risk unconfirmed penicillin labels can be delabeled via single-dose oral challenge).',
            no: 'Reserve multibag DD for ST-positive or confirmed/high-risk phenotypes. Mild reactions with negative biomarkers warrant a controlled drug challenge to confirm tolerance.'
          },
          {
            q: 'Step 2 · What negative predictive value pearl supports ST-negative evaluation in penicillin and carboplatin?',
            opts: [
              'Anaphylaxis to penicillin or carboplatin has not been reported in ST-negative patients',
              'ST has 100% sensitivity for delayed SJS–TEN and DRESS',
              'Serum-specific IgE replaces ST with nearly 100% sensitivity',
              'Negative ST excludes CRR mediated solely by IL-6'
            ],
            ans: 0,
            ok: 'Correct. Positive and negative predictive values are drug specific, and anaphylaxis to penicillin or carboplatin has not been reported in ST-negative patients (keeping mediator depletion and elapsed-time caveats in mind).',
            no: 'Serum-specific IgE has low sensitivity, ST detects IgE-mediated (not delayed SCARS or IL-6 CRR) mechanisms, and penicillin/carboplatin are the two agents with no reported anaphylaxis in ST-negative patients.'
          }
        ]
      }
    ];

    let caseIdx = 0;
    let stepIdx = 0;
    const answers = {}; // `${caseId}-${stepIdx}` -> optionIdx

    const caseBar = el('div', { class: 'lab-case-bar', role: 'group', 'aria-label': 'Select patient vignette' });
    const stage = el('div', {});

    const render = () => {
      const c = CASES[caseIdx];
      const st = c.steps[stepIdx];
      const key = `${c.id}-${stepIdx}`;
      const chosen = answers[key];

      caseBar.innerHTML = '';
      CASES.forEach((cs, idx) => {
        const doneCount = cs.steps.filter((_, si) => answers[`${cs.id}-${si}`] !== undefined).length;
        const b = el('button', {
          type: 'button',
          class: 'w-chip',
          'aria-pressed': idx === caseIdx ? 'true' : 'false',
          text: `${cs.label} (${doneCount}/${cs.steps.length})`
        });
        b.addEventListener('click', () => { caseIdx = idx; stepIdx = 0; render(); });
        caseBar.appendChild(b);
      });

      const optsWrap = el('div', { class: 'case-opts', role: 'group', 'aria-label': st.q });
      st.opts.forEach((optText, oi) => {
        let cls = 'case-opt';
        if (chosen !== undefined) {
          if (oi === st.ans) cls += ' is-right';
          else if (oi === chosen) cls += ' is-wrong';
        }
        const btn = el('button', {
          type: 'button',
          class: cls,
          'aria-pressed': chosen === oi ? 'true' : 'false',
          text: optText
        });
        btn.addEventListener('click', () => {
          answers[key] = oi;
          render();
        });
        optsWrap.appendChild(btn);
      });

      const fb = chosen !== undefined
        ? el('div', { class: 'w-feedback ' + (chosen === st.ans ? 'ok' : 'no'), 'aria-live': 'polite', text: chosen === st.ans ? st.ok : st.no })
        : el('div', { class: 'w-note', text: 'Choose an option to check your reasoning against the chapter.' });

      const prevBtn = el('button', { type: 'button', class: 'btn', disabled: stepIdx === 0, text: '← Prev question' });
      prevBtn.addEventListener('click', () => { if (stepIdx > 0) { stepIdx--; render(); } });

      const nextBtn = el('button', { type: 'button', class: 'btn primary', disabled: stepIdx >= c.steps.length - 1, text: 'Next question →' });
      nextBtn.addEventListener('click', () => { if (stepIdx < c.steps.length - 1) { stepIdx++; render(); } });

      stage.innerHTML = '';
      stage.append(
        el('div', { class: 'case-stem' },
          el('p', { class: 'case-meta', text: c.label }),
          el('p', { style: 'margin:0', text: c.stem })
        ),
        el('div', { class: 'case-progress', text: `Decision ${stepIdx + 1} of ${c.steps.length}` }),
        el('p', { class: 'case-step-q', text: st.q }),
        optsWrap,
        fb,
        el('div', { class: 'case-nav' }, prevBtn, nextBtn)
      );
    };

    root.append(caseBar, stage);
    render();
  })();

  /* ========================================================================
     Slide Lab 04: Drug-Class Desensitization & BTR-Rate Explorer
     ======================================================================== */
  (() => {
    const root = document.querySelector('#w-drug-explorer .w-body');
    if (!root) return;

    const CHART_STUDIES = [
      { label: 'Doxorubicin (30 pts · 128 DDs)', pct: 16, cls: 'Chemotherapy', note: 'mild BTRs; 1 needed epinephrine' },
      { label: 'Taxanes early (138 pts · 940 DDs)', pct: 20, cls: 'Chemotherapy', note: '22% returned to standard infusions' },
      { label: 'Docetaxel review (25 studies)', pct: 20, cls: 'Chemotherapy', note: 'mild BTRs; 0 deaths' },
      { label: 'Carbo/cisplatin (370 pts · 2,177 DDs)', pct: 20, cls: 'Chemotherapy', note: 'mild BTRs; 5-yr ovarian advantage' },
      { label: '16-MoAb cohort (104 pts · 526 DDs)', pct: 23, cls: 'Monoclonals', note: 'mild BTRs; outpatient majority' },
      { label: '1st MoAb series (23 pts · 105 DDs)', pct: 29, cls: 'Monoclonals', note: 'mild BTRs; 3-bag 12-step' },
      { label: 'Paclitaxel review (25 studies)', pct: 32, cls: 'Chemotherapy', note: 'mild BTRs; 95–100% completion' }
    ];

    const DRUGS = [
      { cls: 'Antibiotics', name: 'β-Lactams (Penicillin & All Classes)', phens: ['Type I', 'Type IV'], protocol: 'Rapid PO / IV (historically 30-day oral WWII case)', stat: 'No anaphylaxis reported in penicillin ST-negative pts', detail: 'Indicated in endocarditis, pregnant syphilis (penicillin anaphylaxis + positive ST), and cystic fibrosis with low lung function.' },
      { cls: 'Antibiotics', name: 'Sulfonamides (TMP-SMX)', phens: ['Type IV'], protocol: 'Multiday (1990s HIV) → 1-day PO / IV multidose', stat: 'Up to 40% delayed rash if CD4 <100/μL (early 1990s)', detail: 'Reactions decreased since antiretroviral (book prints "retroviral") therapy; 1-day PO/IV protocols show safety & efficacy in non-HIV delayed reactions.' },
      { cls: 'Chemotherapy', name: 'Taxanes (Paclitaxel, Docetaxel)', phens: ['Type I', 'Mixed', 'Type IV'], protocol: 'Majority 3-bag 12-step', stat: '20% early BTRs; 32% paclitaxel / 20% docetaxel review; 0 deaths', detail: 'Excipients Cremophor & polysorbate 80 + cross-reactive IgE; acute rate cut from >40% to 1% with premedication; delayed rash can convert to anaphylaxis; 22% returned to standard infusions.' },
      { cls: 'Chemotherapy', name: 'Carboplatin & Cisplatin', phens: ['Type I'], protocol: '3-bag or 4-bag (mostly outpatient)', stat: '20% mild BTRs (2,177 DDs); ST >85% positive; 7/7 ST+ reacted', detail: 'Typically ≥6 exposures (fewer in BRCA carriers). 2016 study (370 pts: 212 carboplatin, 13 cisplatin): nonsuperior costs & 5-yr ovarian cancer life expectancy advantage.' },
      { cls: 'Chemotherapy', name: 'Oxaliplatin', phens: ['Type I', 'CRR', 'Mixed'], protocol: '3-bag 12-step', stat: '18/48 pts mild–moderate BTRs (200 DDs); 1 OIIT; 2 hemolytic anemia', detail: 'Phenotype switching (type I → CRR/mixed, IL-6 rise) in 273-DD study (+2 OIIT). OIIT with bleeding strictly precludes further DD.' },
      { cls: 'Chemotherapy', name: 'Doxorubicin & Other Chemo', phens: ['Type I'], protocol: 'Mostly 3-bag 12-step', stat: '16% mild BTRs (30 pts · 128 DDs); 1 required epinephrine', detail: 'Rare, first-exposure reactions. Similar DD safety for etoposide, cyclophosphamide, methotrexate, and gemcitabine.' },
      { cls: 'Monoclonals', name: 'Monoclonal Antibodies (incl. Cetuximab)', phens: ['Type I', 'CRR', 'Mixed', 'Type IV'], protocol: 'Mostly 3-bag 12-step (outpatient)', stat: '29% (1st series, 105 DDs) · 23% (16 MoAbs, 526 DDs) mild BTRs', detail: 'More frequent with chimeric MoAbs (also humanized/fully human; book prints "fully humanized"). Cetuximab anaphylaxis targets α-gal on Fab chain via tick-bite IgE. Tryptase rises in type I; IL-6 in CRR BTRs.' },
      { cls: 'Small Molecules', name: 'EGFR & TKIs (Imatinib, Osimertinib, Olaparib)', phens: ['Type I', 'Type IV'], protocol: 'Multiple oral doubling doses', stat: 'Supports continued long-term maintenance', detail: 'Effective oral doubling DD protocols allow patients to stay on targeted small-molecule therapy.' },
      { cls: 'NSAIDs', name: 'Aspirin / NSAIDs & AERD', phens: ['Type I'], protocol: 'Intranasal ketorolac or oral ASA; rapid doubling doses', stat: '>70% improved (>900 AERD pts, 14 series, 2020 AAAAI)', detail: 'AERD: universal COX-1 intolerance, COX-2 tolerated; daily ASA maintains cross-desensitization, improves asthma/smell/polyps & cuts steroids. Rapid doubling DD safe in cardiac/neurologic type I.' },
      { cls: 'Other', name: 'Progestogen, Iron, Allopurinol & Others', phens: ['Type I', 'CRR', 'Mixed', 'Type IV'], protocol: 'PO, vaginal, IV, or SC doubling multistep', stat: 'Viable pregnancies in PH after oral/vaginal DD', detail: 'PH causes cyclical reactions & miscarriage risk. Iron: all acute/delayed phenotypes. Allopurinol: delayed rash (PO/IV). Also corticosteroids, glatiramer acetate, and vaccines.' }
    ];

    const CLASSES = ['All', 'Antibiotics', 'Chemotherapy', 'Monoclonals', 'Small Molecules', 'NSAIDs', 'Other'];
    const PHENS = ['All', 'Type I', 'CRR', 'Mixed', 'Type IV'];

    let activeCls = 'All';
    let activePhen = 'All';

    const clsBar = el('div', { class: 'lab-filters', role: 'group', 'aria-label': 'Filter by drug class' });
    const phenBar = el('div', { class: 'lab-filters', role: 'group', 'aria-label': 'Filter by phenotype' });
    const chartWrap = el('div', { class: 'drug-svg-wrap' });
    const cardsWrap = el('div', { class: 'drug-cards', 'aria-live': 'polite' });

    const renderChart = (filteredCls) => {
      const rows = CHART_STUDIES.filter((r) => filteredCls === 'All' || r.cls === filteredCls);
      if (rows.length === 0) {
        return el('p', { class: 'w-note', style: 'margin:0', text: 'No % BTR bar plotted for this class — see study details in the cards below (overall DD BTR range across the chapter is 10–30%, completion 99%).' });
      }
      const W = 560;
      const padL = 228;
      const padR = 54;
      const rowH = 26;
      const padT = 30;
      const padB = 22;
      const H = padT + rows.length * rowH + padB;
      const plotW = W - padL - padR;
      const maxX = 40;
      const toX = (pct) => padL + Math.max(0, Math.min(plotW, (pct / maxX) * plotW));

      const bandX = toX(10);
      const bandW = Math.max(0, toX(30) - bandX);

      const ticks = [0, 10, 20, 30, 40].flatMap((t) => [
        svgel('line', { x1: toX(t), y1: padT - 4, x2: toX(t), y2: H - padB, stroke: 'var(--line)', 'stroke-dasharray': '2,2' }),
        svgel('text', { x: toX(t), y: H - 7, 'text-anchor': 'middle', 'font-size': 9.5, fill: 'var(--muted)' }, t + '%')
      ]);

      const bars = rows.flatMap((r, i) => {
        const y = padT + i * rowH + 4;
        const bw = Math.max(2, toX(r.pct) - padL);
        return [
          svgel('text', { x: padL - 8, y: y + 12, 'text-anchor': 'end', 'font-size': 10, fill: 'var(--ink)' }, r.label),
          svgel('rect', { x: padL, y: y + 2, width: bw, height: 13, fill: r.cls === 'Monoclonals' ? 'var(--info)' : 'var(--accent)', rx: 1 }),
          svgel('text', { x: padL + bw + 5, y: y + 12, 'font-size': 10, 'font-weight': '600', fill: 'var(--ink)' }, r.pct + '%')
        ];
      });

      return svgel('svg', { class: 'w-svg', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Reported breakthrough reaction percentages by chapter study compared to the overall 10 to 30 percent range' },
        svgel('rect', { x: bandX, y: padT - 4, width: bandW, height: rows.length * rowH + 4, fill: 'var(--accent-soft)' }),
        svgel('text', { x: bandX + bandW / 2, y: 16, 'text-anchor': 'middle', 'font-size': 9.5, fill: 'var(--accent)', 'font-weight': '600' }, 'Overall chapter BTR range: 10–30%'),
        ...ticks,
        ...bars
      );
    };

    const render = () => {
      clsBar.innerHTML = '';
      CLASSES.forEach((c) => {
        const b = el('button', { type: 'button', class: 'w-chip', 'aria-pressed': c === activeCls ? 'true' : 'false', text: c });
        b.addEventListener('click', () => { activeCls = c; render(); });
        clsBar.appendChild(b);
      });

      phenBar.innerHTML = '';
      PHENS.forEach((p) => {
        const b = el('button', { type: 'button', class: 'w-chip', 'aria-pressed': p === activePhen ? 'true' : 'false', text: p });
        b.addEventListener('click', () => { activePhen = p; render(); });
        phenBar.appendChild(b);
      });

      chartWrap.innerHTML = '';
      chartWrap.appendChild(renderChart(activeCls));

      const filtered = DRUGS.filter((d) =>
        (activeCls === 'All' || d.cls === activeCls) &&
        (activePhen === 'All' || d.phens.includes(activePhen))
      );

      cardsWrap.innerHTML = '';
      if (filtered.length === 0) {
        cardsWrap.appendChild(el('p', { class: 'drug-empty', text: 'No drug entries match both filters. Clear one filter to view protocols.' }));
        return;
      }

      filtered.forEach((d) => {
        cardsWrap.appendChild(el('div', { class: 'drug-card' },
          el('div', { style: 'display:flex;flex-wrap:wrap;gap:0.25rem;align-items:center' },
            el('span', { class: 'lab-pill', text: d.cls }),
            ...d.phens.map((ph) => el('span', { class: 'lab-pill', style: 'border-style:dashed', text: ph }))
          ),
          el('h5', { text: d.name }),
          el('p', {}, el('strong', { text: 'Protocol: ' }), d.protocol),
          el('p', { text: d.detail }),
          el('div', { class: 'drug-stat', text: d.stat })
        ));
      });
    };

    root.append(
      el('p', { class: 'drug-filter-label', text: 'Drug class' }),
      clsBar,
      el('p', { class: 'drug-filter-label', text: 'Reaction phenotype' }),
      phenBar,
      chartWrap,
      cardsWrap
    );
    render();
  })();
});
