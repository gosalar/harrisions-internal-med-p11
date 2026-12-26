/* Interactive Slide Lab widgets for ch374-s2 (Spondyloarthritis: Treatment & Subtypes).
   1. #w-axspa-step    — axSpA Treatment Escalation & Biologic Selector (Table 374-5)
   2. #w-caspar-calc   — CASPAR Classification Criteria Calculator (Table 374-6)
   3. #w-psa-selector  — PsA Domain & Comorbidity Therapy Matcher (Table 374-7)
   4. #w-asas-pspa     — ASAS pSpA Criteria Checker (Table 374-8) & 5-Case Entity Sorter
*/
Site.ready(() => {
  'use strict';

  /* ------------------------------------------------ 1. axSpA Escalation Lab */
  const axRoot = document.querySelector('#w-axspa-step .w-body');
  if (axRoot) {
    const state = {
      status: 'active-failed', // 'stable' | 'active-naive' | 'active-failed'
      subtype: 'as',           // 'as' | 'nr'
      domain: 'axial',         // 'axial' | 'both'
      comorb: 'none',          // 'none' | 'uveitis' | 'ibd'
      prior: 'naive',          // 'naive' | 'tnfi-1' | 'tnfi-2' | 'il17-1' | 'il17-2'
      jakiRisk: false
    };

    const mkBtnGroup = (label, key, options) => {
      const grp = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': label });
      options.forEach(([val, text]) => {
        const b = Site.h('button', {
          type: 'button',
          'data-key': key,
          'data-val': val,
          'aria-pressed': String(state[key] === val)
        }, text);
        b.addEventListener('click', () => {
          state[key] = val;
          grp.querySelectorAll('button').forEach((el) => {
            el.setAttribute('aria-pressed', String(el.dataset.val === val));
          });
          render();
        });
        grp.appendChild(b);
      });
      return Site.h('div', { class: 'w-grp' },
        Site.h('div', { class: 'w-sub-label' }, label),
        grp
      );
    };

    const riskBox = Site.h('input', { type: 'checkbox', id: 'ax-jaki-risk' });
    riskBox.addEventListener('change', () => {
      state.jakiRisk = Boolean(riskBox.checked);
      render();
    });
    const riskWrap = Site.h('label', { class: 'w-check', for: 'ax-jaki-risk' },
      riskBox,
      Site.h('span', {}, 'JAKi risk factor: age ≥65, current/past smoking, CVD, or malignancy')
    );

    const outWrap = Site.h('div', { class: 'w-out', 'aria-live': 'polite' });
    const controls = Site.h('div', { class: 'w-controls' },
      mkBtnGroup('Disease status', 'status', [
        ['stable', 'Stable'],
        ['active-naive', 'Active (NSAID not tried)'],
        ['active-failed', 'Active (failed 4-wk NSAID)']
      ]),
      mkBtnGroup('Radiographic subtype', 'subtype', [
        ['as', 'AS (r-axSpA)'],
        ['nr', 'nr-axSpA']
      ]),
      mkBtnGroup('Joint involvement', 'domain', [
        ['axial', 'Pure axial'],
        ['both', 'Axial + peripheral / entheses']
      ]),
      mkBtnGroup('Concomitant manifestation', 'comorb', [
        ['none', 'None'],
        ['uveitis', 'Uveitis'],
        ['ibd', 'IBD']
      ]),
      mkBtnGroup('Prior biologic exposure', 'prior', [
        ['naive', 'Biologic-naïve'],
        ['tnfi-1', 'TNFi primary failure'],
        ['tnfi-2', 'TNFi secondary failure'],
        ['il17-1', 'IL-17Ai primary failure'],
        ['il17-2', 'IL-17Ai secondary failure']
      ]),
      riskWrap
    );

    const grid = Site.h('div', { class: 'w-grid' }, controls, outWrap);
    axRoot.textContent = '';
    axRoot.appendChild(grid);

    const pillSvg = (activeStep) => {
      const box = (x, label, sub, idx) => {
        const on = activeStep === idx;
        const fill = on ? 'var(--accent-soft)' : 'var(--surface)';
        const stroke = on ? 'var(--accent)' : 'var(--line-strong)';
        const sw = on ? '2' : '1';
        const tc = on ? 'var(--accent)' : 'var(--ink)';
        return `<rect x="${x}" y="8" width="96" height="46" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
          + `<text x="${x + 48}" y="27" text-anchor="middle" font-size="11" font-weight="650" fill="${tc}">${label}</text>`
          + `<text x="${x + 48}" y="43" text-anchor="middle" font-size="9.5" fill="var(--muted)">${sub}</text>`;
      };
      return `<svg class="w-svg" viewBox="0 0 340 62" role="img" aria-label="axSpA treatment escalation pathway">`
        + box(2, 'Step 1', 'PT + NSAID', 1)
        + `<path d="M100 31 H118" stroke="var(--line-strong)" stroke-width="1.5"/>`
        + `<polygon points="116,27 122,31 116,35" fill="var(--line-strong)"/>`
        + box(122, 'Step 2', 'TNFi / IL-17i', 2)
        + `<path d="M220 31 H238" stroke="var(--line-strong)" stroke-width="1.5"/>`
        + `<polygon points="236,27 242,31 236,35" fill="var(--line-strong)"/>`
        + box(242, 'Step 3', 'Switch / JAKi', 3)
        + `</svg>`;
    };

    const render = () => {
      let stepNum = 1;
      let headline = '';
      let recs = [];
      let avoid = ['Systemic glucocorticoids (no efficacy in axSpA)', 'Glucocorticoid injections around lower limb weight-bearing entheses (rupture risk)'];
      let screen = false;
      let dosing = [];

      if (state.status === 'stable') {
        stepNum = 1;
        headline = 'Maintain PT, exercise & PRN NSAIDs';
        recs.push('Self-directed & active physical therapy (land or aquatic) plus smoking cessation.');
        recs.push('NSAIDs on an as-needed basis (no single NSAID preferred); monitor gastric ulcer, HTN, renal insufficiency, and CVD.');
      } else if (state.status === 'active-naive') {
        stepNum = 1;
        headline = '4-week continuous full-dose NSAID trial';
        recs.push('Active physical therapy (land or aquatic) plus smoking cessation.');
        recs.push('NSAIDs at highest tolerable doses continuously for 4 weeks before escalating to a biologic.');
      } else {
        screen = true;
        if (state.prior === 'naive') {
          stepNum = 2;
          if (state.comorb === 'ibd') {
            headline = 'Start a TNF monoclonal antibody (avoid IL-17i)';
            recs.push('TNF monoclonal antibodies are preferred over etanercept in concomitant IBD.');
            avoid.push('IL-17 inhibitors (may cause development or worsening of IBD)');
            dosing.push('Adalimumab 40 mg SC q2wk; Certolizumab pegol 200 mg SC 2×/mo or 400 mg SC monthly; Golimumab 50 mg SC monthly or 2 mg/kg IV wk 0, 4, then q8wk; Infliximab 5 mg/kg IV wk 0, 2, 6, then q6wk.');
          } else if (state.comorb === 'uveitis') {
            headline = 'Start a TNF monoclonal antibody';
            recs.push('TNF monoclonal antibodies are preferred over the soluble receptor (etanercept) in concomitant uveitis.');
            dosing.push('Adalimumab 40 mg SC q2wk; Certolizumab pegol 200 mg SC 2×/mo or 400 mg SC monthly; Golimumab 50 mg SC monthly or 2 mg/kg IV wk 0, 4, then q8wk; Infliximab 5 mg/kg IV wk 0, 2, 6, then q6wk.');
          } else {
            headline = 'Escalate to TNFi or IL-17i';
            recs.push('Either a TNFi or an IL-17i class biologic is recommended after an inadequate 4-week full-dose NSAID trial.');
            dosing.push('TNFi (AS: all 5 approved; nr-axSpA: selective TNFis by country): Etanercept 50 mg SC weekly (soluble receptor), Adalimumab 40 mg SC q2wk, Certolizumab pegol 200 mg SC 2×/mo or 400 mg monthly, Golimumab 50 mg SC monthly or 2 mg/kg IV wk 0, 4, q8wk, Infliximab 5 mg/kg IV wk 0, 2, 6, q6wk.');
            dosing.push('IL-17Ai (AS & nr-axSpA): Secukinumab 150 mg SC wk 0–4 then 150 or 300 mg q4wk; Ixekizumab 160 mg SC once then 80 mg q4wk. Dual IL-17A/F (certain regions): Bimekizumab 160 mg SC q4wk.');
          }
          if (state.subtype === 'nr') {
            recs.push('Note: all 5 TNFis are approved for AS; selective TNFis are approved for nr-axSpA in various countries.');
          }
        } else if (state.prior === 'tnfi-1') {
          stepNum = 3;
          if (state.comorb === 'ibd') {
            headline = 'Primary TNFi failure + IBD: consider JAKi (IL-17i avoided)';
            recs.push('Primary TNFi failure normally switches to IL-17i or JAKi, but IL-17i should be avoided in IBD (worsening/new onset risk).');
            avoid.push('IL-17 inhibitors in active/concomitant IBD');
            dosing.push(state.subtype === 'as'
              ? 'JAKi (post-TNFi): Tofacitinib 5 mg PO twice daily (AS only) or Upadacitinib 15 mg daily (AS & nr-axSpA).'
              : 'JAKi (post-TNFi, nr-axSpA): Upadacitinib 15 mg daily. (Tofacitinib is approved for AS only.)');
          } else {
            headline = 'Switch mechanism: IL-17i or JAKi';
            recs.push('After primary failure (no initial response) to TNFi, switch to an IL-17i or a JAKi.');
            dosing.push('IL-17Ai: Secukinumab 150 mg SC wk 0–4 then 150/300 mg q4wk; Ixekizumab 160 mg SC once then 80 mg q4wk. (Bimekizumab 160 mg SC q4wk where approved.)');
            dosing.push(state.subtype === 'as'
              ? 'JAKi: Tofacitinib 5 mg PO twice daily (AS only) or Upadacitinib 15 mg daily (AS & nr-axSpA).'
              : 'JAKi: Upadacitinib 15 mg daily (approved for nr-axSpA & AS; tofacitinib is AS only).');
          }
        } else if (state.prior === 'tnfi-2') {
          stepNum = 3;
          headline = 'Secondary TNFi failure: alternative TNFi';
          recs.push('Because the patient initially benefited before losing response, switching to an alternative TNFi can be used.');
          if (state.comorb === 'uveitis' || state.comorb === 'ibd') {
            recs.push('Keep the replacement within the TNF monoclonal antibody subgroup (not etanercept).');
          }
          dosing.push('Options include switching among adalimumab, certolizumab pegol, golimumab, infliximab (or etanercept if no uveitis/IBD).');
        } else if (state.prior === 'il17-1') {
          stepNum = 3;
          headline = 'Primary IL-17Ai failure: switch to TNFi or JAKi';
          recs.push('For primary failure of IL-17Ai, switch mechanism to TNFi or JAKi.');
          if (state.comorb === 'uveitis' || state.comorb === 'ibd') {
            recs.push('Prefer a TNF monoclonal antibody over etanercept because of concomitant uveitis/IBD.');
          }
          dosing.push('Note: FDA suggests reserving JAKis for patients with inadequate response or intolerance to ≥1 TNFi.');
        } else {
          stepNum = 3;
          headline = 'Secondary IL-17Ai failure: alternative IL-17i';
          recs.push('After losing response following initial benefit on an IL-17Ai, an alternative IL-17i can be used.');
          if (state.comorb === 'ibd') {
            avoid.push('IL-17i can provoke or worsen IBD — reassess class choice if bowel disease is active.');
          }
          dosing.push('Secukinumab 150 mg SC wk 0–4 then 150/300 mg q4wk; Ixekizumab 160 mg SC once then 80 mg q4wk; Bimekizumab 160 mg SC q4wk where approved.');
        }
      }

      if (state.domain === 'both') {
        recs.push('Peripheral joints/entheses: csDMARDs (sulfasalazine up to 3 g/d or methotrexate up to 25 mg/wk) help peripheral/entheseal disease, NOT axial disease. Local glucocorticoid injections are appropriate for peripheral joints or upper extremity enthesitis.');
      } else {
        avoid.push('csDMARDs (sulfasalazine, methotrexate) have NO efficacy for pure axial disease.');
      }

      if (state.jakiRisk) {
        avoid.push('JAKi caution (FDA): elevated risk of major CV adverse events & cancers (lymphoma, lung cancer) in age ≥65, current/past smoking, CVD, or malignancy. Reserve after ≥1 TNFi failure/intolerance.');
      }

      outWrap.innerHTML = pillSvg(stepNum)
        + `<div class="w-big">${Site.esc(headline)}</div>`
        + `<div class="w-sec-block"><div class="w-sub-label">Recommended action</div><ul class="w-list">${recs.map((x) => `<li>${Site.esc(x)}</li>`).join('')}</ul></div>`
        + (dosing.length ? `<div class="w-sec-block"><div class="w-sub-label">Table 374-5 dosing &amp; notes</div><ul class="w-list">${dosing.map((x) => `<li>${Site.esc(x)}</li>`).join('')}</ul></div>` : '')
        + (screen ? `<div class="w-feedback ok"><strong>Pre-initiation screening:</strong> Check latent tuberculosis, hepatitis B, and hepatitis C before starting biologics or JAKis. Watch for TB reactivation (TNFi), mucosal/skin <em>Candida</em> (IL-17i), and herpes zoster (JAKi).</div>` : '')
        + `<div class="w-sec-block"><div class="w-sub-label">Avoid / cautions</div><ul class="w-list w-list-warn">${avoid.map((x) => `<li>${Site.esc(x)}</li>`).join('')}</ul></div>`;
    };

    render();
  }

  /* -------------------------------------------- 2. CASPAR Criteria Slide Lab */
  const casparRoot = document.querySelector('#w-caspar-calc .w-body');
  if (casparRoot) {
    const st = {
      gate: true,
      psoriasis: 2, // 0 | 2 (current) | 1-hx | 1-fam
      psoriasisKey: 'current',
      nail: false,
      rfNeg: true,
      dact: false,
      xray: false
    };

    const gateIn = Site.h('input', { type: 'checkbox', id: 'cs-gate', checked: true });
    gateIn.addEventListener('change', () => { st.gate = gateIn.checked; render(); });
    const gateLbl = Site.h('label', { class: 'w-check w-gate', for: 'cs-gate' },
      gateIn,
      Site.h('span', {}, Site.h('strong', {}, 'Prerequisite: '), 'Inflammatory articular disease (joint, spine, or entheseal)')
    );

    const psoGrp = Site.h('div', { class: 'w-choices', role: 'radiogroup', 'aria-label': 'Psoriasis (choose only one)' });
    const psoOpts = [
      ['none', 'None (0)', 0],
      ['fam', 'Family hx, 1st/2nd° (+1)', 1],
      ['hx', 'Personal hx (+1)', 1],
      ['current', 'Current psoriasis (+2)', 2]
    ];
    psoOpts.forEach(([k, lbl, pts]) => {
      const b = Site.h('button', {
        type: 'button',
        role: 'radio',
        'aria-checked': String(st.psoriasisKey === k),
        'aria-pressed': String(st.psoriasisKey === k),
        'data-k': k
      }, lbl);
      b.addEventListener('click', () => {
        st.psoriasisKey = k;
        st.psoriasis = pts;
        psoGrp.querySelectorAll('button').forEach((el) => {
          const on = el.dataset.k === k;
          el.setAttribute('aria-checked', String(on));
          el.setAttribute('aria-pressed', String(on));
        });
        render();
      });
      psoGrp.appendChild(b);
    });

    const mkChk = (id, key, text, pts) => {
      const inp = Site.h('input', { type: 'checkbox', id, checked: st[key] });
      inp.addEventListener('change', () => { st[key] = inp.checked; render(); });
      return Site.h('label', { class: 'w-check', for: id },
        inp,
        Site.h('span', {}, text, ' ', Site.h('strong', { class: 'w-pts' }, `(+${pts})`))
      );
    };

    const resetBtn = Site.h('button', { type: 'button', class: 'btn' }, 'Reset items');
    resetBtn.addEventListener('click', () => {
      st.gate = true; gateIn.checked = true;
      st.psoriasisKey = 'none'; st.psoriasis = 0;
      psoGrp.querySelectorAll('button').forEach((el) => {
        const on = el.dataset.k === 'none';
        el.setAttribute('aria-checked', String(on));
        el.setAttribute('aria-pressed', String(on));
      });
      ['nail', 'rfNeg', 'dact', 'xray'].forEach((k) => { st[k] = false; });
      ['cs-nail', 'cs-rf', 'cs-dact', 'cs-xray'].forEach((id) => {
        const el = casparRoot.querySelector('#' + id);
        if (el) el.checked = false;
      });
      render();
    });

    const controls = Site.h('div', { class: 'w-controls' },
      gateLbl,
      Site.h('div', { class: 'w-grp' },
        Site.h('div', { class: 'w-sub-label' }, 'Psoriasis (only ONE descriptor counts)'),
        psoGrp
      ),
      mkChk('cs-nail', 'nail', 'Typical psoriatic nail dystrophy (onycholysis, pitting, hyperkeratosis)', 1),
      mkChk('cs-rf', 'rfNeg', 'Rheumatoid factor negative', 1),
      mkChk('cs-dact', 'dact', 'Dactylitis (current or recorded history by rheumatologist)', 1),
      mkChk('cs-xray', 'xray', 'Radiographic juxtaarticular new bone on hand/foot (not osteophytes)', 1),
      resetBtn
    );

    const outWrap = Site.h('div', { class: 'w-out', 'aria-live': 'polite' });
    casparRoot.textContent = '';
    casparRoot.appendChild(Site.h('div', { class: 'w-grid' }, controls, outWrap));

    const render = () => {
      const score = st.psoriasis + (st.nail ? 1 : 0) + (st.rfNeg ? 1 : 0) + (st.dact ? 1 : 0) + (st.xray ? 1 : 0);
      const pct = Math.max(0, Math.min(100, Math.round((score / 6) * 100)));
      const met = st.gate && score >= 3;

      const parts = [];
      if (st.psoriasisKey === 'current') parts.push('Current psoriasis (+2)');
      else if (st.psoriasisKey === 'hx') parts.push('Personal history of psoriasis (+1)');
      else if (st.psoriasisKey === 'fam') parts.push('Family history of psoriasis (+1)');
      if (st.nail) parts.push('Nail dystrophy (+1)');
      if (st.rfNeg) parts.push('RF negative (+1)');
      if (st.dact) parts.push('Dactylitis (+1)');
      if (st.xray) parts.push('Juxtaarticular new bone (+1)');

      const verdictCls = !st.gate ? 'no' : met ? 'ok' : 'no';
      const verdictTxt = !st.gate
        ? 'Prerequisite not met'
        : met
          ? `Meets CASPAR criteria (${score} ≥ 3 pts)`
          : `Below CASPAR threshold (${score} / 3 pts needed)`;
      const detail = !st.gate
        ? 'CASPAR requires established inflammatory articular disease (joint, spine, or entheseal) before counting points.'
        : met
          ? 'At ≥3 points plus inflammatory articular disease, CASPAR carries 91.4% sensitivity and 98.7% specificity for PsA.'
          : 'Continue evaluating hidden psoriasis sites, nails, feet for dactylitis/enthesitis, RF status, and hand/foot radiographs.';

      outWrap.innerHTML = `<div class="w-big">${score} / 6 pts</div>`
        + `<div class="meter" aria-hidden="true"><i style="width:${pct}%"></i></div>`
        + `<p class="w-note">Threshold: <strong>≥3 points</strong> (maximum 6 points; psoriasis yields at most 2).</p>`
        + `<div class="w-feedback ${verdictCls}"><strong>${Site.esc(verdictTxt)}:</strong> ${Site.esc(detail)}</div>`
        + `<p class="w-note"><strong>Counted items:</strong> ${parts.length ? Site.esc(parts.join(' · ')) : 'None selected.'}</p>`;
    };

    render();
  }

  /* -------------------------------------------- 3. PsA Domain Therapy Matcher */
  const psaRoot = document.querySelector('#w-psa-selector .w-body');
  if (psaRoot) {
    const st = {
      domain: 'periph',  // 'periph' | 'axial' | 'skin' | 'severe' | 'skin-only'
      comorb: 'none',    // 'none' | 'ibd-active' | 'ibd-hx' | 'uveitis' | 'cv' | 'remission'
      filter: 'all'      // 'all' | 'rad-yes' | 'rad-no'
    };

    const classMatrix = [
      { cls: 'TNFi (mAbs / etanercept)', rad: true, note: 'Comparable MSK efficacy to IL-17i/JAKi. For IBD or uveitis, prefer TNF mAbs (not etanercept). Biosimilars acceptable.' },
      { cls: 'IL-12/23i (ustekinumab)', rad: true, note: 'Superior skin clearing vs TNFi; preferred in comorbid IBD alongside TNF mAbs/IL-23i/JAKi.' },
      { cls: 'IL-17i (secukinumab, ixekizumab, bimekizumab)', rad: true, note: 'Superior skin clearing vs TNFi; avoid in active IBD (may be used in history of IBD per Table 374-7).' },
      { cls: 'IL-23i (guselkumab, risankizumab)', rad: true, note: 'Superior skin clearing vs TNFi; preferred option in comorbid IBD.' },
      { cls: 'JAKi (tofacitinib, upadacitinib; baricitinib*)', rad: true, note: 'Comparable MSK efficacy to TNFi; reserve after TNFi failure per CV black-box warning. Consider CV/metabolic comorbidities. *Baricitinib is listed in the book but is not FDA-approved for PsA (see Correction).' },
      { cls: 'Abatacept', rad: false, note: 'No efficacy in skin, nail, or axial domains; modest peripheral arthritis efficacy only.' },
      { cls: 'csDMARDs (MTX, SSZ, LEF)', rad: false, note: 'Early use in peripheral/enthesitis/dactylitis (MTX preferred if psoriasis). Avoid in predominant axial disease. No radiographic halt.' },
      { cls: 'PDE4i (apremilast) / TYK2i (deucravacitinib)', rad: false, note: 'Initial alternative to csDMARD for active MSK (not axial) or skin. Perceived safer than TNFi; no radiographic halt.' }
    ];

    const mkGrp = (label, key, opts) => {
      const grp = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': label });
      opts.forEach(([val, txt]) => {
        const b = Site.h('button', {
          type: 'button',
          'data-val': val,
          'aria-pressed': String(st[key] === val)
        }, txt);
        b.addEventListener('click', () => {
          st[key] = val;
          grp.querySelectorAll('button').forEach((el) => {
            el.setAttribute('aria-pressed', String(el.dataset.val === val));
          });
          render();
        });
        grp.appendChild(b);
      });
      return Site.h('div', { class: 'w-grp' }, Site.h('div', { class: 'w-sub-label' }, label), grp);
    };

    const controls = Site.h('div', { class: 'w-controls' },
      mkGrp('Predominant PsA domain', 'domain', [
        ['periph', 'Peripheral / enthesitis / dactylitis'],
        ['axial', 'Predominant axial'],
        ['skin', 'Predominant skin + MSK'],
        ['severe', 'Very active / structural damage'],
        ['skin-only', 'Skin / nail only']
      ]),
      mkGrp('Comorbidity / clinical state', 'comorb', [
        ['none', 'None'],
        ['ibd-active', 'Active IBD'],
        ['ibd-hx', 'History of IBD'],
        ['uveitis', 'Uveitis'],
        ['cv', 'Metabolic syndrome / CV risk'],
        ['remission', 'Long-term remission / MDA']
      ]),
      mkGrp('Filter drug-class overview', 'filter', [
        ['all', 'All classes'],
        ['rad-yes', 'Reduces x-ray progression'],
        ['rad-no', 'Not shown to halt x-ray']
      ])
    );

    const outWrap = Site.h('div', { class: 'w-out', 'aria-live': 'polite' });
    psaRoot.textContent = '';
    psaRoot.appendChild(Site.h('div', { class: 'w-grid' }, controls, outWrap));

    const render = () => {
      let head = '';
      let prefer = [];
      let caution = [];
      let refs = [];

      if (st.domain === 'periph') {
        head = 'Early csDMARD (or PDE4i / TYK2i), then bDMARD';
        prefer.push('MTX (preferred if clinically relevant psoriasis), sulfasalazine, or leflunomide (short-term NSAIDs or local steroid injections for symptom relief).');
        prefer.push('Alternative initial oral option: PDE4 inhibitor or TYK2 inhibitor instead of csDMARD.');
        refs.push('Items 4, 5, 7, 8, 11');
      } else if (st.domain === 'axial') {
        head = 'Avoid csDMARDs → NSAIDs, then bDMARD or JAKi';
        prefer.push('Use NSAIDs initially; if inadequate, escalate to bDMARD or JAKi.');
        caution.push('Avoid csDMARDs (ineffective in axial disease), PDE4i/TYK2i (not for axial), and abatacept (no axial efficacy).');
        refs.push('Items 4, 9, 17');
      } else if (st.domain === 'skin') {
        head = 'Prefer IL-12/23i, IL-17i, or IL-23i over TNFi';
        prefer.push('Head-to-head studies show superior skin psoriasis clearing with IL-17i, IL-12/23i, and IL-23i compared with TNFi.');
        caution.push('Abatacept has no skin or nail efficacy.');
        refs.push('Items 12, 17');
      } else if (st.domain === 'severe') {
        head = 'bDMARD may be started before csDMARD';
        prefer.push('In very active MSK disease (multiple swollen joints, structural damage with active inflammation, or clinically relevant IBD/uveitis) or extensive skin disease, bDMARDs can start first.');
        refs.push('Items 10, 11');
      } else {
        head = 'Skin/nail-targeted agents';
        prefer.push('Topical glucocorticoids (e.g., clobetasol), retinoic acid derivatives, PUVA, and cyclosporin treat skin/nail involvement effectively (minimal MSK effect).');
        refs.push('Item 18');
      }

      if (st.comorb === 'ibd-active') {
        prefer.push('IBD override: TNF monoclonal antibodies, IL-12/23i, IL-23i, or JAKi (post-TNFi per regulatory warning).');
        caution.push('AVOID IL-17 inhibitors in active IBD.');
        refs.push('Item 13');
      } else if (st.comorb === 'ibd-hx') {
        prefer.push('IBD history: TNF mAbs, IL-12/23i, IL-23i, or JAKi preferred. Per Table 374-7, IL-17i can be used in patients with a history of IBD (unlike active IBD).');
        refs.push('Item 13');
      } else if (st.comorb === 'uveitis') {
        prefer.push('Uveitis override: Monoclonal antibodies against TNF are preferred.');
        refs.push('Item 14');
      } else if (st.comorb === 'cv') {
        caution.push('CV / metabolic warning: Reserve JAKis for after TNFi failure per black-box warning based on CV risk; weigh metabolic syndrome and CVD before starting.');
        refs.push('Item 15');
      } else if (st.comorb === 'remission') {
        prefer.push('Shared decision-making: cautious DMARD tapering may be considered in long-term MDA or remission.');
        caution.push('Do NOT stop DMARD therapy completely (high risk of flare). Combining MTX with bDMARD has not shown added efficacy over bDMARD alone.');
        refs.push('Items 16, 20');
      }

      caution.push('Universal rules: avoid systemic glucocorticoids (lowest dose/shortest time only in rare acute flares) and avoid injections at lower-extremity weight-bearing entheses.');
      const filtered = classMatrix.filter((c) => st.filter === 'all' ? true : st.filter === 'rad-yes' ? c.rad : !c.rad);

      outWrap.innerHTML = `<div class="w-big">${Site.esc(head)}</div>`
        + `<p class="w-note"><strong>Table 374-7 references:</strong> ${Site.esc(refs.join(' · '))} · Biosimilars may replace originals (Item 19).</p>`
        + `<ul class="w-list">${prefer.map((x) => `<li>${Site.esc(x)}</li>`).join('')}</ul>`
        + `<div class="w-feedback no">${caution.map((x) => Site.esc(x)).join(' ')}</div>`
        + `<div class="w-sec-block"><div class="w-sub-label">Class radiographic summary (${filtered.length} shown)</div>`
        + filtered.map((c) => `<div class="w-mini-row"><strong>${Site.esc(c.cls)}</strong> <span class="w-tag ${c.rad ? 'tag-good' : 'tag-warn'}">${c.rad ? 'X-ray halt: YES' : 'X-ray halt: NO'}</span><br><span class="w-note">${Site.esc(c.note)}</span></div>`).join('')
        + `</div>`;
    };

    render();
  }

  /* ------------------------------------ 4. ASAS pSpA & Entity Sorter Lab */
  const pspaRoot = document.querySelector('#w-asas-pspa .w-body');
  if (pspaRoot) {
    const modeRow = Site.h('div', { class: 'w-choices', role: 'tablist', 'aria-label': 'Slide Lab mode' });
    const btnA = Site.h('button', { type: 'button', role: 'tab', 'aria-selected': 'true', 'aria-pressed': 'true' }, 'ASAS pSpA Checker (Table 374-8)');
    const btnB = Site.h('button', { type: 'button', role: 'tab', 'aria-selected': 'false', 'aria-pressed': 'false' }, '5-Case Entity Sorter');
    modeRow.appendChild(btnA);
    modeRow.appendChild(btnB);

    const panelA = Site.h('div', { class: 'w-pane' });
    const panelB = Site.h('div', { class: 'w-pane', hidden: true });

    const setMode = (which) => {
      const isA = which === 'a';
      btnA.setAttribute('aria-selected', String(isA));
      btnA.setAttribute('aria-pressed', String(isA));
      btnB.setAttribute('aria-selected', String(!isA));
      btnB.setAttribute('aria-pressed', String(!isA));
      panelA.hidden = !isA;
      panelB.hidden = isA;
    };
    btnA.addEventListener('click', () => setMode('a'));
    btnB.addEventListener('click', () => setMode('b'));

    /* Mode A: ASAS pSpA Checker */
    const st = { entry: 'arthritis', col1: new Set(), col2: new Set() };
    const col1Items = ['Psoriasis', 'Inflammatory bowel disease', 'Preceding infection', 'HLA-B27', 'Uveitis', 'Sacroiliitis on imaging (radiographs or MRI)'];
    const col2Items = [
      ['arthritis', 'Arthritis'],
      ['enthesitis', 'Enthesitis'],
      ['dactylitis', 'Dactylitis'],
      ['ibp', 'IBP in the past'],
      ['fhx', 'Positive family history for SpA']
    ];

    const entryGrp = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Entry feature' });
    [['none', 'None'], ['arthritis', 'Arthritis'], ['enthesitis', 'Enthesitis'], ['dactylitis', 'Dactylitis']].forEach(([k, lbl]) => {
      const b = Site.h('button', { type: 'button', 'data-k': k, 'aria-pressed': String(st.entry === k) }, lbl);
      b.addEventListener('click', () => {
        st.entry = k;
        st.col2.delete(k);
        entryGrp.querySelectorAll('button').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.k === k)));
        syncCol2();
        renderA();
      });
      entryGrp.appendChild(b);
    });

    const col1Box = Site.h('div', { class: 'w-sub-grp' }, Site.h('div', { class: 'w-sub-label' }, 'Plus ≥1 of:'));
    col1Items.forEach((txt, i) => {
      const id = 'asas-c1-' + i;
      const inp = Site.h('input', { type: 'checkbox', id });
      inp.addEventListener('change', () => {
        if (inp.checked) st.col1.add(txt); else st.col1.delete(txt);
        renderA();
      });
      col1Box.appendChild(Site.h('label', { class: 'w-check', for: id }, inp, Site.h('span', {}, txt)));
    });

    const col2Box = Site.h('div', { class: 'w-sub-grp' }, Site.h('div', { class: 'w-sub-label' }, 'Plus ≥2 of the remaining:'));
    const col2Els = {};
    col2Items.forEach(([k, txt]) => {
      const id = 'asas-c2-' + k;
      const inp = Site.h('input', { type: 'checkbox', id });
      inp.addEventListener('change', () => {
        if (inp.checked) st.col2.add(k); else st.col2.delete(k);
        renderA();
      });
      const lbl = Site.h('label', { class: 'w-check', for: id }, inp, Site.h('span', {}, txt));
      col2Els[k] = { inp, lbl };
      col2Box.appendChild(lbl);
    });

    const syncCol2 = () => {
      Object.keys(col2Els).forEach((k) => {
        const disabled = k === st.entry;
        col2Els[k].inp.disabled = disabled;
        if (disabled) col2Els[k].inp.checked = false;
        col2Els[k].lbl.classList.toggle('is-disabled', disabled);
      });
    };

    const outA = Site.h('div', { class: 'w-out', 'aria-live': 'polite' });
    panelA.appendChild(Site.h('div', { class: 'w-grid' },
      Site.h('div', { class: 'w-controls' },
        Site.h('div', { class: 'w-grp' }, Site.h('div', { class: 'w-sub-label' }, 'Entry feature (arthritis, enthesitis, or dactylitis)'), entryGrp),
        col1Box,
        col2Box
      ),
      outA
    ));

    const renderA = () => {
      const hasEntry = st.entry !== 'none';
      const c1 = st.col1.size;
      const c2 = st.col2.size;
      const pass = hasEntry && (c1 >= 1 || c2 >= 2);
      const path1 = hasEntry && c1 >= 1;
      const path2 = hasEntry && c2 >= 2;

      outA.innerHTML = `<div class="w-big">${pass ? 'Meets ASAS pSpA' : 'Criteria not yet met'}</div>`
        + `<div class="w-mini-row">Entry feature: <strong>${hasEntry ? Site.esc(st.entry) : 'None'}</strong></div>`
        + `<div class="w-mini-row">Arm 1 (≥1 major feature): <strong>${c1}</strong> ${path1 ? '<span class="w-tag tag-good">MET</span>' : '<span class="w-tag tag-warn">Need ≥1</span>'}</div>`
        + `<div class="w-mini-row">Arm 2 (≥2 remaining features): <strong>${c2}</strong> ${path2 ? '<span class="w-tag tag-good">MET</span>' : '<span class="w-tag tag-warn">Need ≥2</span>'}</div>`
        + `<div class="w-feedback ${pass ? 'ok' : 'no'}">${Site.esc(pass
          ? 'Classified as peripheral SpA under 2011 ASAS criteria (note: permits enthesitis or dactylitis alone without peripheral arthritis). Individualize treatment by predominant manifestation.'
          : 'Requires arthritis, enthesitis, or dactylitis PLUS either ≥1 feature from Column 1 OR ≥2 of the remaining features from Column 2 (entry feature cannot be double-counted).')}</div>`;
    };
    syncCol2();
    renderA();

    /* Mode B: 5-Case Entity Sorter */
    const cases = [
      {
        stem: 'A 24-year-old man presents with right knee effusion, Achilles enthesitis, and circinate balanitis 12 days after dysuria. Joint culture is negative; HLA-B27 is positive.',
        ans: 'rea',
        explain: 'Classic reactive arthritis: 1 d–4 wk post-urogenital trigger (screen for Chlamydia trachomatis), SpA pattern, HLA-B27 positive.'
      },
      {
        stem: 'A 31-year-old woman develops transient symmetric wrist and MCP polyarthritis 2 weeks after beta-hemolytic streptococcal pharyngitis. HLA-B27 is negative; no enthesitis or sacroiliitis.',
        ans: 'postinf',
        explain: 'Postinfectious (infection-related) arthritis, NOT reactive arthritis—outside the SpA construct and unrelated to HLA-B27.'
      },
      {
        stem: 'A 37-year-old man with ulcerative colitis achieves bowel remission on vedolizumab, then develops new asymmetric ankle arthritis and MRI sacroiliitis.',
        ans: 'ibd',
        explain: 'IBD-associated SpA triggered by gut-selective integrin blockade (vedolizumab flares or triggers SpA in up to 15%).'
      },
      {
        stem: 'A 44-year-old woman has painful swelling of the right sternoclavicular and costochondral joints, bilateral palmoplantar pustules identical to psoriasis, and severe cystic acne.',
        ans: 'sapho',
        explain: 'SAPHO syndrome: anterior chest wall arthritis, sacroiliitis/hyperostosis, acne conglobate, palmoplantar pustulosis (adult counterpart of CRMO).'
      },
      {
        stem: 'A 69-year-old man with scalp psoriasis has MCP joint pain with wrist TFCC chondrocalcinosis and hook-like osteophytes, without erosions or fluffy new bone.',
        ans: 'cppd',
        explain: 'CPPD mimicking PsA: skin psoriasis can coexist in the elderly, but chondrocalcinosis and hook-like osteophytes without erosions point to CPPD.'
      }
    ];
    const cats = [
      ['rea', 'Reactive Arthritis'],
      ['postinf', 'Postinfectious (NOT ReA)'],
      ['ibd', 'IBD-Assoc. SpA'],
      ['sapho', 'SAPHO'],
      ['cppd', 'CPPD Mimic']
    ];
    let idx = 0;
    let score = 0;
    let answered = false;

    const drawB = () => {
      panelB.textContent = '';
      if (idx >= cases.length) {
        panelB.appendChild(Site.h('div', { class: 'w-out' },
          Site.h('div', { class: 'w-big' }, `${score} / ${cases.length} correct`),
          Site.h('p', { class: 'w-note' }, 'All five SpA-spectrum and mimic vignettes completed.'),
          Site.h('button', {
            type: 'button',
            class: 'btn primary',
            onclick: () => { idx = 0; score = 0; answered = false; drawB(); }
          }, 'Play again')
        ));
        return;
      }
      const c = cases[idx];
      const fb = Site.h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
      const nextBtn = Site.h('button', {
        type: 'button',
        class: 'btn primary',
        hidden: true,
        onclick: () => { idx += 1; answered = false; drawB(); }
      }, idx === cases.length - 1 ? 'See score' : 'Next vignette');

      const btns = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Classify vignette' });
      cats.forEach(([k, lbl]) => {
        const b = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, lbl);
        b.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const ok = k === c.ans;
          if (ok) score += 1;
          btns.querySelectorAll('button').forEach((el) => {
            el.setAttribute('aria-pressed', String(el === b));
            el.disabled = true;
          });
          fb.hidden = false;
          fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
          fb.textContent = (ok ? 'Correct — ' : 'Not quite — ') + c.explain;
          nextBtn.hidden = false;
        });
        btns.appendChild(b);
      });

      panelB.appendChild(Site.h('div', { class: 'w-out' },
        Site.h('div', { class: 'w-sub-label' }, `Case ${idx + 1} of ${cases.length} · Score ${score}`),
        Site.h('p', {}, c.stem),
        btns,
        fb,
        nextBtn
      ));
    };
    drawB();

    pspaRoot.textContent = '';
    pspaRoot.appendChild(modeRow);
    pspaRoot.appendChild(panelA);
    pspaRoot.appendChild(panelB);
  }
});
