/* Slide Lab widgets for ch374-s1 (Spondyloarthritis):
   1. #w-domain-cytokines — Domain-Cytokine & Biologic Response Explorer (Fig. 374-1)
   2. #w-mny-grader       — Modified New York & Sacroiliitis Grade Evaluator (Tables 374-2 & 374-3)
   3. #w-ibp-sorter       — Inflammatory vs Mechanical Back Pain Sorter & Drill (Table 374-4)
   4. #w-axspa-algorithm  — Axial SpA Diagnostic Algorithm Walkthrough (Fig. 374-2)
*/
Site.ready(() => {
  const esc = Site.esc || ((s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;'));

  /* =========================================================================
     1. Domain-Cytokine & Biologic Response Explorer (Fig. 374-1)
     ========================================================================= */
  const dcRoot = document.querySelector('#w-domain-cytokines .w-body');
  if (dcRoot) {
    const DOMAINS = {
      axspa: {
        label: 'Axial SpA',
        site: 'Spine & sacroiliac joints',
        cells: ['Fibroblast', 'T17', 'γδT', 'Mø', 'Neutrophil', 'ILC3'],
        drugs: {
          tnf: { status: 'ok', tag: 'Effective', detail: 'TNF-α acts as a shared downstream hub across spine, joints, enthesis, eye, skin, and gut.' },
          il17: { status: 'ok', tag: 'Effective', detail: 'IL-17A blockade works in axSpA because innate-like cells (e.g., γδ T cells, ILC3, T17) drive IL-17.' },
          il23: { status: 'ineff', tag: 'No benefit', detail: 'IL-23 inhibition does not provide benefit in axSpA—synovial fluid γδ T cells can produce IL-17 with or without IL-23.' },
          jaki: { status: 'ok', tag: 'Effective', detail: 'JAK inhibitors interfere with signaling of several cytokines and are effective across all domains.' }
        }
      },
      ibd: {
        label: 'IBD',
        site: 'Intestinal mucosa',
        cells: ['Fibroblast', 'T17', 'γδT', 'Mø', 'Neutrophil', 'ILC3', 'MAIT', 'DC'],
        drugs: {
          tnf: { status: 'ok', tag: 'Effective', detail: 'Broadly effective across intestinal inflammation and overlapping SpA domains.' },
          il17: { status: 'no', tag: 'Contraindicated', detail: 'Agents targeting IL-17A are contraindicated in active IBD because IL-17 plays barrier-protective roles in the gut.' },
          il23: { status: 'ok', tag: 'Approved / Effective', detail: 'IL-23 blockers are approved and effective in IBD despite shared IL-23R risk with axSpA.' },
          jaki: { status: 'ok', tag: 'Effective', detail: 'JAK inhibitors block multi-cytokine signaling and show efficacy across all domains including IBD.' }
        }
      },
      psa: {
        label: 'PsA',
        site: 'Peripheral joints & entheses',
        cells: ['Fibroblast', 'T17', 'γδT', 'Mø', 'Neutrophil', 'ILC3'],
        drugs: {
          tnf: { status: 'ok', tag: 'Effective', detail: 'Effective downstream cytokine blockade in PsA synovium and entheses.' },
          il17: { status: 'ok', tag: 'Effective', detail: 'Effective in PsA alongside IL-23 blockade (Fig. 374-1).' },
          il23: { status: 'ok', tag: 'Effective', detail: 'Both IL-23 and IL-17 inhibitors appear effective in PsA.' },
          jaki: { status: 'ok', tag: 'Effective', detail: 'Broad multi-cytokine signaling blockade effective across domains.' }
        }
      },
      pso: {
        label: 'PsO',
        site: 'Skin (outer barrier)',
        cells: ['Fibroblast', 'T17', 'γδT', 'Mø', 'Neutrophil'],
        drugs: {
          tnf: { status: 'ok', tag: 'Effective', detail: 'Effective across cutaneous plaques and systemic SpA domains.' },
          il17: { status: 'ok', tag: 'Effective', detail: 'Listed under PsO in Fig. 374-1 for skin disease control.' },
          il23: { status: 'ok', tag: 'Effective', detail: 'Listed under PsO in Fig. 374-1; IL-23 axis is active in skin.' },
          jaki: { status: 'ok', tag: 'Effective', detail: 'Effective across all four domains shown in Fig. 374-1.' }
        }
      }
    };

    const DRUGS = [
      { id: 'tnf', label: 'Anti-TNF' },
      { id: 'il17', label: 'Anti-IL-17' },
      { id: 'il23', label: 'Anti-IL-23' },
      { id: 'jaki', label: 'JAKi' }
    ];

    const SHARED_CELLS = new Set(['Fibroblast', 'T17', 'γδT', 'Mø', 'Neutrophil']);
    let selectedDomain = 'axspa';
    let selectedDrug = 'all';

    dcRoot.innerHTML = `
      <p class="w-note" style="margin-bottom:10px;">Select a disease domain or highlight one drug class to compare cytokine efficacy and resident cell types from Figure 374-1.</p>
      <div class="w-choices" role="group" aria-label="Select disease domain" data-dc-domains>
        ${Object.entries(DOMAINS).map(([k, d]) =>
          `<button type="button" data-domain="${esc(k)}" aria-pressed="${k === selectedDomain}">${esc(d.label)}</button>`
        ).join('')}
      </div>
      <div class="w-choices" role="group" aria-label="Highlight drug class" data-dc-drugs style="margin-top:8px;">
        <button type="button" data-drug="all" aria-pressed="true">All 4 classes</button>
        ${DRUGS.map((dr) =>
          `<button type="button" data-drug="${esc(dr.id)}" aria-pressed="false">${esc(dr.label)}</button>`
        ).join('')}
      </div>
      <div class="dc-drug-grid" style="margin-top:12px;">
        <div class="w-out" aria-live="polite" data-dc-panel></div>
        <div class="dc-card">
          <strong style="display:block;font-size:13.5px;margin-bottom:6px;">Domain–Drug Response Matrix (Fig. 374-1)</strong>
          <svg class="w-svg" viewBox="0 0 380 182" role="img" aria-label="Matrix comparing anti-TNF, anti-IL-17, anti-IL-23, and JAK inhibitors across Axial SpA, IBD, PsA, and PsO" data-dc-svg></svg>
          <p class="w-note" style="margin:6px 0 0;">Legend: solid teal ✓ effective · dashed crimson ✕ contraindicated · amber — no benefit.</p>
        </div>
      </div>
    `;

    const panel = dcRoot.querySelector('[data-dc-panel]');
    const svg = dcRoot.querySelector('[data-dc-svg]');
    const domBtns = Array.from(dcRoot.querySelectorAll('[data-domain]'));
    const drugBtns = Array.from(dcRoot.querySelectorAll('[data-drug]'));

    const renderMatrix = () => {
      const domKeys = Object.keys(DOMAINS);
      const colW = 70;
      const startX = 94;
      const startY = 38;
      const rowH = 34;

      let out = '';
      domKeys.forEach((dk, ci) => {
        const cx = startX + ci * colW + colW / 2;
        const activeCol = dk === selectedDomain;
        out += `<rect x="${startX + ci * colW + 2}" y="6" width="${colW - 4}" height="26" rx="2" fill="${activeCol ? 'var(--accent-soft)' : 'var(--surface-2)'}" stroke="${activeCol ? 'var(--accent)' : 'var(--line)'}" stroke-width="${activeCol ? '1.8' : '1'}"/>`;
        out += `<text x="${cx}" y="23" text-anchor="middle" font-size="11.5" font-weight="${activeCol ? '700' : '600'}">${esc(DOMAINS[dk].label)}</text>`;
      });

      DRUGS.forEach((dr, ri) => {
        const ry = startY + ri * rowH;
        const activeRow = selectedDrug === dr.id;
        out += `<rect x="4" y="${ry}" width="84" height="${rowH - 4}" rx="2" fill="${activeRow ? 'var(--accent-soft)' : 'var(--surface)'}" stroke="${activeRow ? 'var(--accent)' : 'var(--line)'}" stroke-width="${activeRow ? '1.8' : '1'}"/>`;
        out += `<text x="46" y="${ry + 19}" text-anchor="middle" font-size="11.5" font-weight="${activeRow ? '700' : '600'}">${esc(dr.label)}</text>`;

        domKeys.forEach((dk, ci) => {
          const info = DOMAINS[dk].drugs[dr.id];
          const x = startX + ci * colW + 2;
          const highlighted = (dk === selectedDomain && (selectedDrug === 'all' || selectedDrug === dr.id)) ||
                              (selectedDrug === dr.id);
          let fill = 'var(--good-soft)';
          let stroke = 'var(--good)';
          let dash = '';
          let glyph = '✓ Yes';
          if (info.status === 'no') {
            fill = 'var(--bad-soft)';
            stroke = 'var(--bad)';
            dash = 'stroke-dasharray="4 2"';
            glyph = '✕ Avoid';
          } else if (info.status === 'ineff') {
            fill = 'var(--warn-soft)';
            stroke = 'var(--warn)';
            glyph = '— No';
          }
          const opacity = highlighted ? '1' : '0.45';
          const sw = highlighted ? '2' : '1';
          out += `<g opacity="${opacity}"><rect x="${x}" y="${ry}" width="${colW - 4}" height="${rowH - 4}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
          out += `<text x="${x + (colW - 4) / 2}" y="${ry + 19}" text-anchor="middle" font-size="11" font-weight="600">${glyph}</text></g>`;
        });
      });

      svg.innerHTML = out;
    };

    const renderPanel = () => {
      const dom = DOMAINS[selectedDomain];
      const shownDrugs = selectedDrug === 'all' ? DRUGS : DRUGS.filter((d) => d.id === selectedDrug);
      const drugsHtml = shownDrugs.map((dr) => {
        const info = dom.drugs[dr.id];
        const cls = info.status === 'ok' ? 'ok' : (info.status === 'no' ? 'no' : 'ineff');
        const symbol = info.status === 'ok' ? '✓ ' : (info.status === 'no' ? '✕ ' : '— ');
        return `<div class="dc-pill ${cls}"><strong>${esc(dr.label)} · ${symbol}${esc(info.tag)}</strong><span>${esc(info.detail)}</span></div>`;
      }).join('');

      const cellHtml = dom.cells.map((c) =>
        `<span class="dc-cell${SHARED_CELLS.has(c) ? ' shared' : ''}">${esc(c)}</span>`
      ).join('');

      panel.innerHTML = `
        <div class="w-big">${esc(dom.label)}</div>
        <p class="w-note" style="margin:0 0 6px;"><strong>Primary site:</strong> ${esc(dom.site)}</p>
        <div class="dc-drugs">${drugsHtml}</div>
        <p class="w-note" style="margin:6px 0 4px;"><strong>Cells shown in Fig. 374-1</strong> (plum border = shared across all 4 domains):</p>
        <div class="dc-cells">${cellHtml}</div>
      `;
      renderMatrix();
    };

    domBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDomain = btn.dataset.domain || 'axspa';
        domBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderPanel();
      });
    });

    drugBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDrug = btn.dataset.drug || 'all';
        drugBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderPanel();
      });
    });

    renderPanel();
  }

  /* =========================================================================
     2. Modified New York & Sacroiliitis Grade Evaluator (Tables 374-2 & 374-3)
     ========================================================================= */
  const mnyRoot = document.querySelector('#w-mny-grader .w-body');
  if (mnyRoot) {
    const GRADES = [
      'Normal',
      'Suspicious change',
      'Minimum abnormality (small, localized areas with erosions or sclerosis, without alterations in the joint width)',
      'Unequivocal abnormality (moderate or advanced sacroiliitis with erosions, evidence of sclerosis, widening, narrowing, or partial ankylosis)',
      'Severe abnormality (total ankylosis)'
    ];

    const gradeOpts = GRADES.map((_, i) => `<option value="${i}">Grade ${i}</option>`).join('');

    mnyRoot.innerHTML = `
      <div class="mny-grid">
        <div class="mny-panel">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:10px;">
            <div>
              <label class="mny-label" for="mny-right">Right SI joint</label>
              <select class="w-select" id="mny-right">${gradeOpts}</select>
            </div>
            <div>
              <label class="mny-label" for="mny-left">Left SI joint</label>
              <select class="w-select" id="mny-left">${gradeOpts}</select>
            </div>
          </div>
          <p class="mny-desc" data-mny-rdesc></p>
          <p class="mny-desc" data-mny-ldesc></p>

          <p class="mny-label" style="margin-top:12px;">Clinical criteria (Table 374-2)</p>
          <label class="w-check"><input type="checkbox" data-mny-crit="1" checked><span>Low back pain &gt;3 months, improved with exercise, not relieved by rest</span></label>
          <label class="w-check"><input type="checkbox" data-mny-crit="2"><span>Limited lumbar motion in sagittal and frontal planes (Table 374-2 prints “fontal and lateral”)</span></label>
          <label class="w-check"><input type="checkbox" data-mny-crit="3"><span>Reduced chest expansion</span></label>
        </div>

        <div class="w-out" aria-live="polite">
          <div class="w-big" data-mny-title>Nonradiographic / Not Definite AS</div>
          <svg class="w-svg" viewBox="0 0 320 112" role="img" aria-label="Schematic of right and left sacroiliac joints colored by selected radiographic grade" data-mny-svg style="margin:8px 0;"></svg>
          <div class="w-feedback" data-mny-feedback></div>
          <p class="w-note" style="margin:8px 0 0;" data-mny-caveat></p>
        </div>
      </div>
    `;

    const rSel = mnyRoot.querySelector('#mny-right');
    const lSel = mnyRoot.querySelector('#mny-left');
    const rDesc = mnyRoot.querySelector('[data-mny-rdesc]');
    const lDesc = mnyRoot.querySelector('[data-mny-ldesc]');
    const crits = Array.from(mnyRoot.querySelectorAll('[data-mny-crit]'));
    const title = mnyRoot.querySelector('[data-mny-title]');
    const fb = mnyRoot.querySelector('[data-mny-feedback]');
    const caveat = mnyRoot.querySelector('[data-mny-caveat]');
    const svg = mnyRoot.querySelector('[data-mny-svg]');

    // Start at bilateral grade 2 for an instructive first view
    rSel.value = '2';
    lSel.value = '2';

    const gradeStyle = (g) => {
      if (g >= 3) return { fill: 'var(--bad-soft)', stroke: 'var(--bad)', label: `G${g}` };
      if (g === 2) return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', label: `G${g}` };
      if (g === 1) return { fill: 'var(--info-soft)', stroke: 'var(--info)', label: `G${g}` };
      return { fill: 'var(--surface)', stroke: 'var(--line-strong)', label: `G${g}` };
    };

    const draw = () => {
      const r = Math.max(0, Math.min(4, Number(rSel.value) || 0));
      const l = Math.max(0, Math.min(4, Number(lSel.value) || 0));
      const clinCount = crits.filter((c) => c.checked).length;

      rDesc.innerHTML = `<strong>Right (Grade ${r}):</strong> ${esc(GRADES[r])}`;
      lDesc.innerHTML = `<strong>Left (Grade ${l}):</strong> ${esc(GRADES[l])}`;

      const radMet = (r >= 2 && l >= 2) || r >= 3 || l >= 3;
      const definiteAS = radMet && clinCount >= 1;

      const rs = gradeStyle(r);
      const ls = gradeStyle(l);
      svg.innerHTML = `
        <path d="M126 18 L194 18 L182 92 L138 92 Z" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>
        <text x="160" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">Sacrum</text>
        <path d="M62 24 L120 20 L132 90 L78 96 Z" fill="${rs.fill}" stroke="${rs.stroke}" stroke-width="2.2" ${r === 1 ? 'stroke-dasharray="4 3"' : ''}/>
        <text x="95" y="54" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">R SI</text>
        <text x="95" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${rs.label}</text>
        <path d="M200 20 L258 24 L242 96 L188 90 Z" fill="${ls.fill}" stroke="${ls.stroke}" stroke-width="2.2" ${l === 1 ? 'stroke-dasharray="4 3"' : ''}/>
        <text x="225" y="54" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">L SI</text>
        <text x="225" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${ls.label}</text>
      `;

      if (definiteAS) {
        title.textContent = 'Definite AS (r-axSpA)';
        fb.className = 'w-feedback ok';
        fb.textContent = `Radiographic criterion MET (Right Grade ${r}, Left Grade ${l}) + ${clinCount} of 3 clinical criteria MET.`;
      } else if (radMet && clinCount === 0) {
        title.textContent = 'Radiographic Criterion Met Only';
        fb.className = 'w-feedback';
        fb.textContent = `Sacroiliitis meets definite radiographic threshold (R ${r} / L ${l}), but ≥1 clinical criterion is required for definite AS.`;
      } else {
        title.textContent = 'Lower Than Definite AS (nr-axSpA Range)';
        fb.className = 'w-feedback no';
        fb.textContent = `Right Grade ${r} / Left Grade ${l} does NOT reach bilateral grade 2 or unilateral/bilateral grade 3–4. Classified as nr-axSpA if clinical picture fits axSpA.`;
      }

      const notes = [];
      if (r === 2 && l === 2) {
        notes.push('Per the chapter text and Table 374-1, bilateral grade 2 counts as definite sacroiliitis (note: printed Table 374-2 reads “bilateral grade >2”).');
      }
      if (r === 1 || l === 1 || r === 2 || l === 2) {
        notes.push('Caution: interreader reliability between trained musculoskeletal radiologists is only kappa = 0.35–0.45.');
      }
      caveat.textContent = notes.join(' ') || 'nr-axSpA and r-axSpA share the same clinical features and similar disease burden.';
    };

    rSel.addEventListener('change', draw);
    lSel.addEventListener('change', draw);
    crits.forEach((c) => c.addEventListener('change', draw));
    draw();
  }

  /* =========================================================================
     3. Inflammatory vs Mechanical Back Pain Sorter & Drill (Table 374-4)
     ========================================================================= */
  const ibpRoot = document.querySelector('#w-ibp-sorter .w-body');
  if (ibpRoot) {
    const FEATURES = [
      { key: 'age', feat: 'Age at onset', ibp: 'Before 40–45 years', mech: '20–65 years' },
      { key: 'onset', feat: 'Onset', ibp: 'Insidious', mech: 'Acute or insidious' },
      { key: 'stiff', feat: 'Morning stiffness', ibp: 'Prolonged (more than 30 min)', mech: 'Less than 30 min' },
      { key: 'night', feat: 'Pain at night', ibp: 'Yes, usually after midnight', mech: 'No, usually late in the day' },
      { key: 'ex', feat: 'Exercise/activity', ibp: 'Improves pain and stiffness', mech: 'Worsens pain' },
      { key: 'rest', feat: 'Rest/inactivity', ibp: 'Worsens pain and stiffness', mech: 'Improves pain' },
      { key: 'dur', feat: 'Duration', ibp: 'Chronic', mech: 'Acute or chronic' },
      { key: 'nsaid', feat: 'Response to full-dose NSAIDs', ibp: 'More than 50% relief in 48 hours', mech: 'Limited relief' }
    ];

    const DRILL_CUES = [
      { cue: 'Pain begins before 40–45 years of age', ans: 'ibp', why: 'IBP characteristically starts before 40–45 years (usually 20s to 30s); mechanical pain spans 20–65 years.' },
      { cue: 'Pain improves with rest or inactivity', ans: 'mech', why: 'Rest improves mechanical back pain, whereas rest worsens pain and stiffness in IBP.' },
      { cue: 'Morning stiffness lasts more than 30 minutes', ans: 'ibp', why: 'Prolonged (>30 min) morning stiffness points to IBP; mechanical stiffness is <30 min.' },
      { cue: 'No night pain; discomfort peaks late in the day', ans: 'mech', why: 'Late-day pain without nocturnal awakening matches mechanical pain; IBP wakes patients usually after midnight.' },
      { cue: 'More than 50% relief in 48 hours on full-dose NSAIDs', ans: 'ibp', why: 'Marked rapid relief (>50% in 48 h) with full-dose NSAIDs favors IBP over limited mechanical relief.' },
      { cue: 'Exercise or activity worsens the back pain', ans: 'mech', why: 'Activity worsens mechanical pain, whereas exercise improves pain and stiffness in IBP.' },
      { cue: 'Pain wakes the patient usually after midnight', ans: 'ibp', why: 'Nocturnal pain in the second half of the night improving after getting up is a hallmark of IBP.' },
      { cue: 'Acute or insidious onset with <30 min stiffness', ans: 'mech', why: 'Acute onset and short morning stiffness (<30 min) are typical of mechanical back pain.' }
    ];

    let mode = 'profile';
    const picks = {};
    let drillIdx = 0;
    let drillScore = 0;
    let drillAnswered = false;

    const render = () => {
      if (mode === 'profile') {
        let ibpN = 0;
        let mechN = 0;
        FEATURES.forEach((f) => {
          if (picks[f.key] === 'ibp') ibpN += 1;
          if (picks[f.key] === 'mech') mechN += 1;
        });
        const totalSet = ibpN + mechN;
        const pct = Math.max(0, Math.min(100, Math.round((ibpN / FEATURES.length) * 100)));

        let verdict = 'Select features to classify pattern';
        let fbCls = 'w-feedback';
        let msg = 'Tap IBP or Mechanical for each row from Table 374-4. Note: not all features are required for diagnosis of IBP, nor are they present in every patient.';
        if (totalSet > 0) {
          if (ibpN >= 5 && ibpN > mechN) {
            verdict = 'Predominantly Inflammatory Pattern';
            fbCls = 'w-feedback ok';
            msg = `${ibpN} IBP vs ${mechN} mechanical features. Misnomer warning: only 15% of patients with IBP have demonstrable inflammation in their axial skeleton—proceed to Figure 374-2 clinical reasoning rather than diagnosing on symptoms alone.`;
          } else if (ibpN > mechN) {
            verdict = 'Leaning Inflammatory Pattern (Partial Profile)';
            fbCls = 'w-feedback ok';
            msg = `${ibpN} IBP vs ${mechN} mechanical features (${8 - totalSet} unset). Keep evaluating remaining Table 374-4 features; remember only 15% of patients with IBP have demonstrable axial inflammation.`;
          } else if (mechN > ibpN) {
            verdict = 'Predominantly Mechanical Pattern';
            fbCls = 'w-feedback no';
            msg = `${mechN} mechanical vs ${ibpN} IBP features. Remember that mechanical causes of chronic back pain are far more common (axSpA accounts for only 4–5%).`;
          } else {
            verdict = 'Mixed / Indeterminate Features';
            fbCls = 'w-feedback';
            msg = `${ibpN} IBP vs ${mechN} mechanical features. Continue tallying Table 374-4 features and look for SpA features (uveitis, psoriasis, IBD, enthesitis, HLA-B27).`;
          }
        }

        ibpRoot.innerHTML = `
          <div class="ibp-mode" role="group" aria-label="Widget mode">
            <button type="button" class="btn" data-ibp-mode="profile" aria-pressed="true">Profile Checker</button>
            <button type="button" class="btn" data-ibp-mode="drill" aria-pressed="false">Quick Sort Drill (8 cues)</button>
            <button type="button" class="btn" data-ibp-reset>Reset</button>
          </div>
          <div class="ibp-list">
            ${FEATURES.map((f) => `
              <div class="ibp-row">
                <div class="ibp-feat">${esc(f.feat)}</div>
                <div class="ibp-btns">
                  <button type="button" class="is-ibp" data-fkey="${esc(f.key)}" data-fval="ibp" aria-pressed="${picks[f.key] === 'ibp'}"><strong>IBP:</strong> ${esc(f.ibp)}</button>
                  <button type="button" class="is-mech" data-fkey="${esc(f.key)}" data-fval="mech" aria-pressed="${picks[f.key] === 'mech'}"><strong>Mechanical:</strong> ${esc(f.mech)}</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="w-out" aria-live="polite">
            <div class="w-big">${esc(verdict)}</div>
            <div class="w-note" style="margin-bottom:4px;">${ibpN} / 8 Inflammatory · ${mechN} / 8 Mechanical · ${8 - totalSet} unset</div>
            <div class="meter"><i style="width:${pct}%"></i></div>
            <div class="${fbCls}">${esc(msg)}</div>
          </div>
        `;
      } else {
        const done = drillIdx >= DRILL_CUES.length;
        if (done) {
          ibpRoot.innerHTML = `
            <div class="ibp-mode" role="group" aria-label="Widget mode">
              <button type="button" class="btn" data-ibp-mode="profile" aria-pressed="false">Profile Checker</button>
              <button type="button" class="btn" data-ibp-mode="drill" aria-pressed="true">Quick Sort Drill (8 cues)</button>
            </div>
            <div class="w-out" aria-live="polite">
              <div class="w-big">Drill Complete · ${drillScore} / ${DRILL_CUES.length}</div>
              <div class="meter"><i style="width:${Math.max(0, Math.min(100, Math.round((drillScore / DRILL_CUES.length) * 100)))}%"></i></div>
              <p class="w-note" style="margin:6px 0 12px;">Remember: even when a patient matches every IBP cue, only 15% have demonstrable inflammation in their axial skeleton.</p>
              <button type="button" class="btn primary" data-drill-restart>Restart Drill</button>
            </div>
          `;
        } else {
          const item = DRILL_CUES[drillIdx];
          ibpRoot.innerHTML = `
            <div class="ibp-mode" role="group" aria-label="Widget mode">
              <button type="button" class="btn" data-ibp-mode="profile" aria-pressed="false">Profile Checker</button>
              <button type="button" class="btn" data-ibp-mode="drill" aria-pressed="true">Quick Sort Drill (${drillIdx + 1} / ${DRILL_CUES.length})</button>
            </div>
            <div class="ibp-cue"><strong>Cue ${drillIdx + 1}:</strong> ${esc(item.cue)}</div>
            <div class="w-choices" role="group" aria-label="Classify back pain cue">
              <button type="button" data-drill-ans="ibp" aria-pressed="false">Inflammatory Back Pain (IBP)</button>
              <button type="button" data-drill-ans="mech" aria-pressed="false">Mechanical Back Pain</button>
            </div>
            <div class="w-feedback" data-drill-fb hidden aria-live="polite" style="margin-top:10px;"></div>
            <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <button type="button" class="btn primary" data-drill-next hidden>Next cue →</button>
              <span class="w-note" data-drill-score>Score: ${drillScore} / ${drillIdx + (drillAnswered ? 1 : 0)}</span>
            </div>
          `;
        }
      }
      bind();
    };

    const bind = () => {
      ibpRoot.querySelectorAll('[data-ibp-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          mode = b.dataset.ibpMode || 'profile';
          render();
        });
      });

      const resetBtn = ibpRoot.querySelector('[data-ibp-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          FEATURES.forEach((f) => { delete picks[f.key]; });
          render();
        });
      }

      ibpRoot.querySelectorAll('[data-fkey]').forEach((b) => {
        b.addEventListener('click', () => {
          const k = b.dataset.fkey;
          const v = b.dataset.fval;
          if (picks[k] === v) delete picks[k];
          else picks[k] = v;
          render();
        });
      });

      const restart = ibpRoot.querySelector('[data-drill-restart]');
      if (restart) {
        restart.addEventListener('click', () => {
          drillIdx = 0;
          drillScore = 0;
          drillAnswered = false;
          render();
        });
      }

      const ansBtns = Array.from(ibpRoot.querySelectorAll('[data-drill-ans]'));
      const fb = ibpRoot.querySelector('[data-drill-fb]');
      const nextBtn = ibpRoot.querySelector('[data-drill-next]');
      const scoreEl = ibpRoot.querySelector('[data-drill-score]');
      if (ansBtns.length && fb && nextBtn) {
        ansBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            if (drillAnswered) return;
            drillAnswered = true;
            const item = DRILL_CUES[drillIdx];
            const ok = btn.dataset.drillAns === item.ans;
            if (ok) drillScore += 1;
            ansBtns.forEach((b) => {
              b.setAttribute('aria-pressed', String(b === btn));
              b.disabled = true;
            });
            fb.hidden = false;
            fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
            fb.textContent = (ok ? 'Correct! ' : 'Not quite. ') + item.why;
            if (scoreEl) scoreEl.textContent = `Score: ${drillScore} / ${drillIdx + 1}`;
            nextBtn.hidden = false;
          });
        });
        nextBtn.addEventListener('click', () => {
          drillIdx += 1;
          drillAnswered = false;
          render();
        });
      }
    };

    render();
  }

  /* =========================================================================
     4. Axial SpA Diagnostic Algorithm Walkthrough (Fig. 374-2)
     ========================================================================= */
  const algRoot = document.querySelector('#w-axspa-algorithm .w-body');
  if (algRoot) {
    const SPA_FEATURES = [
      'IBP',
      'Inflammatory arthritis',
      'Uveitis',
      'Dactylitis',
      'Enthesitis',
      'Psoriasis',
      'IBD',
      'Family history',
      'Good response to NSAIDs',
      'High CRP'
    ];

    const state = {
      entry: true,
      xray: 'no',       // 'yes' | 'no'
      feats: new Set(['IBP', 'Enthesitis']),
      compelling4: 'yes', // when >= 4 SpA features
      mri: 'no',        // 'yes' | 'no'
      compellingB27: 'yes' // compelling clinical picture + HLA-B27 positive
    };

    const PRESETS = {
      classic: {
        label: 'Case 1: 27M · Grade 3 SI X-ray',
        entry: true, xray: 'yes', feats: ['IBP', 'Uveitis'], compelling4: 'yes', mri: 'no', compellingB27: 'yes'
      },
      fourfeat: {
        label: 'Case 2: 34M · Normal X-ray, 4 SpA features',
        entry: true, xray: 'no', feats: ['IBP', 'Psoriasis', 'Enthesitis', 'Good response to NSAIDs'], compelling4: 'yes', mri: 'no', compellingB27: 'no'
      },
      b27rescue: {
        label: 'Case 3: 29F · Normal X-ray & MRI, HLA-B27+',
        entry: true, xray: 'no', feats: ['IBP', 'Uveitis'], compelling4: 'yes', mri: 'no', compellingB27: 'yes'
      },
      notspa: {
        label: 'Case 4: 41M · Normal X-ray & MRI, B27−',
        entry: true, xray: 'no', feats: ['IBP'], compelling4: 'no', mri: 'no', compellingB27: 'no'
      }
    };

    algRoot.innerHTML = `
      <div class="alg-presets" role="group" aria-label="Load example patient">
        ${Object.entries(PRESETS).map(([k, p]) =>
          `<button type="button" class="btn" data-preset="${esc(k)}">${esc(p.label)}</button>`
        ).join('')}
      </div>
      <div class="alg-grid">
        <div>
          <div class="alg-step">
            <h5>Step 1 · Entry Gate</h5>
            <label class="w-check"><input type="checkbox" data-alg-entry checked><span>Chronic back pain &gt;3 months, insidious onset &lt;45 years, common causes (mechanical back pain, fibromyalgia) ruled out</span></label>
          </div>
          <div class="alg-step" data-step-xray>
            <h5>Step 2 · SI Joint X-Ray (Single AP / Ferguson)</h5>
            <p class="w-note" style="margin:0 0 8px;">Positive for definite sacroiliitis (bilateral grade 2 or unilateral/bilateral grade 3–4)?</p>
            <div class="w-choices">
              <button type="button" data-xray="yes" aria-pressed="false">Yes — Definite sacroiliitis</button>
              <button type="button" data-xray="no" aria-pressed="true">No — Negative / nondefinite</button>
            </div>
          </div>
          <div class="alg-step" data-step-feats>
            <h5>Step 3 · SpA Features (<span data-feat-count>2</span> / 10 selected)</h5>
            <div class="alg-feats">
              ${SPA_FEATURES.map((f) =>
                `<label class="w-check"><input type="checkbox" data-spa-feat="${esc(f)}"${state.feats.has(f) ? ' checked' : ''}><span>${esc(f)}</span></label>`
              ).join('')}
            </div>
          </div>
          <div class="alg-step" data-step-comp4 hidden>
            <h5>Step 4A · ≥4 SpA Features Branch</h5>
            <p class="w-note" style="margin:0 0 8px;">Is the clinical picture compelling?</p>
            <div class="w-choices">
              <button type="button" data-comp4="yes" aria-pressed="true">Yes — Compelling</button>
              <button type="button" data-comp4="no" aria-pressed="false">No — Check SI MRI (fallback)</button>
            </div>
          </div>
          <div class="alg-step" data-step-mri hidden>
            <h5>Step 4B · MRI SI Joints</h5>
            <p class="w-note" style="margin:0 0 8px;">MRI SI joints positive for sacroiliitis (osteitis / structural lesions)?</p>
            <div class="w-choices">
              <button type="button" data-mri="yes" aria-pressed="false">Yes — Positive MRI</button>
              <button type="button" data-mri="no" aria-pressed="true">No — Negative MRI</button>
            </div>
          </div>
          <div class="alg-step" data-step-b27 hidden>
            <h5>Step 5 · Clinical Picture + <em>HLA-B27</em></h5>
            <p class="w-note" style="margin:0 0 8px;">Compelling clinical picture <strong>plus</strong> <em>HLA-B27</em> positive?</p>
            <div class="w-choices">
              <button type="button" data-b27="yes" aria-pressed="true">Yes — Compelling &amp; B27+</button>
              <button type="button" data-b27="no" aria-pressed="false">No — Not compelling / B27−</button>
            </div>
          </div>
        </div>

        <div class="w-out" aria-live="polite">
          <div data-alg-tag class="alg-result-tag nr">nr-axSpA</div>
          <div class="w-big" data-alg-verdict>Nonradiographic axSpA</div>
          <p class="w-note" data-alg-explain style="margin:0 0 10px;"></p>
          <svg class="w-svg" viewBox="0 0 400 306" role="img" aria-label="Interactive Figure 374-2 diagnostic pathway highlighting active decision nodes" data-alg-svg></svg>
        </div>
      </div>
    `;

    const entryCb = algRoot.querySelector('[data-alg-entry]');
    const stepXray = algRoot.querySelector('[data-step-xray]');
    const stepFeats = algRoot.querySelector('[data-step-feats]');
    const stepComp4 = algRoot.querySelector('[data-step-comp4]');
    const stepMri = algRoot.querySelector('[data-step-mri]');
    const stepB27 = algRoot.querySelector('[data-step-b27]');
    const featCount = algRoot.querySelector('[data-feat-count]');
    const featCbs = Array.from(algRoot.querySelectorAll('[data-spa-feat]'));
    const tagEl = algRoot.querySelector('[data-alg-tag]');
    const verdictEl = algRoot.querySelector('[data-alg-verdict]');
    const explainEl = algRoot.querySelector('[data-alg-explain]');
    const svgEl = algRoot.querySelector('[data-alg-svg]');

    const renderSvg = (active, outcome) => {
      const box = (x, y, w, h, line1, line2, id, tone) => {
        const isOn = active.has(id);
        let fill = 'var(--surface)';
        let stroke = 'var(--line-strong)';
        if (isOn) {
          if (tone === 'as') { fill = 'var(--bad-soft)'; stroke = 'var(--bad)'; }
          else if (tone === 'nr') { fill = 'var(--warn-soft)'; stroke = 'var(--warn)'; }
          else if (tone === 'no') { fill = 'var(--good-soft)'; stroke = 'var(--good)'; }
          else { fill = 'var(--accent-soft)'; stroke = 'var(--accent)'; }
        }
        return `<g opacity="${isOn ? '1' : '0.48'}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${isOn ? '2.2' : '1'}"/>
          <text x="${x + w / 2}" y="${y + (line2 ? 15 : 21)}" text-anchor="middle" font-size="10.5" font-weight="600">${esc(line1)}</text>
          ${line2 ? `<text x="${x + w / 2}" y="${y + 29}" text-anchor="middle" font-size="10">${esc(line2)}</text>` : ''}
        </g>`;
      };

      const edge = (d, on) =>
        `<path d="${d}" fill="none" stroke="${on ? 'var(--accent)' : 'var(--line-strong)'}" stroke-width="${on ? '2.2' : '1.2'}"/>`;

      svgEl.innerHTML =
        edge('M200 40 V56', active.has('xray')) +
        edge('M126 74 H70 V108', outcome === 'as') +
        edge('M274 74 H276 V108', active.has('feats')) +
        edge('M206 126 H73 V164', active.has('comp4')) +
        edge('M276 144 V164', active.has('mri')) +
        edge('M136 182 H200', active.has('comp4') && active.has('mri')) +
        edge('M60 200 V218', active.has('nr_comp4')) +
        edge('M226 200 V209 H172 V218', active.has('nr_mri')) +
        edge('M308 200 V218', active.has('b27')) +
        edge('M260 254 V268', active.has('nr_b27')) +
        edge('M348 254 V268', active.has('not_ax')) +
        box(76, 4, 248, 36, 'Chronic back pain >3 mo, <45 yr', 'Common causes ruled out', 'entry') +
        box(126, 56, 148, 36, 'SI Joint X-Ray', 'Definite sacroiliitis?', 'xray') +
        box(12, 108, 118, 36, 'AS (r-axSpA)', 'Radiographic', 'as', 'as') +
        box(206, 108, 140, 36, 'SpA Features', '≥4 vs <4 of 10', 'feats') +
        box(10, 164, 126, 36, '≥4 Features', 'Compelling picture?', 'comp4') +
        box(200, 164, 152, 36, '<4 Features / No', 'MRI SI joints +?', 'mri') +
        box(10, 218, 100, 32, 'nr-axSpA', '', 'nr_comp4', 'nr') +
        box(122, 218, 100, 32, 'nr-axSpA (MRI+)', '', 'nr_mri', 'nr') +
        box(236, 218, 148, 36, 'Compelling + B27+?', 'Check gestalt & HLA', 'b27') +
        box(214, 268, 88, 30, 'nr-axSpA', '', 'nr_b27', 'nr') +
        box(310, 268, 80, 30, 'Not axSpA', '', 'not_ax', 'no');
    };

    const update = () => {
      const nFeats = state.feats.size;
      featCount.textContent = String(nFeats);
      entryCb.checked = state.entry;
      featCbs.forEach((cb) => { cb.checked = state.feats.has(cb.dataset.spaFeat); });

      algRoot.querySelectorAll('[data-xray]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.xray === state.xray)));
      algRoot.querySelectorAll('[data-comp4]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.comp4 === state.compelling4)));
      algRoot.querySelectorAll('[data-mri]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mri === state.mri)));
      algRoot.querySelectorAll('[data-b27]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.b27 === state.compellingB27)));

      stepXray.hidden = !state.entry;
      stepFeats.hidden = !state.entry || state.xray === 'yes';
      stepComp4.hidden = !state.entry || state.xray === 'yes' || nFeats < 4;
      const needMri = state.entry && state.xray === 'no' && (nFeats < 4 || state.compelling4 === 'no');
      stepMri.hidden = !needMri;
      stepB27.hidden = !needMri || state.mri === 'yes';

      const active = new Set(['entry']);
      let outcome = 'no';

      if (!state.entry) {
        tagEl.className = 'alg-result-tag no';
        tagEl.textContent = 'Gate Not Met';
        verdictEl.textContent = 'Evaluate Common Causes First';
        explainEl.textContent = 'Figure 374-2 applies only to chronic back pain (>3 months), insidious onset (<45 years), after ruling out common causes such as mechanical back pain and fibromyalgia.';
      } else if (state.xray === 'yes') {
        active.add('xray');
        active.add('as');
        outcome = 'as';
        tagEl.className = 'alg-result-tag as';
        tagEl.textContent = 'AS (r-axSpA)';
        verdictEl.textContent = 'Radiographic axSpA';
        explainEl.textContent = 'Definite sacroiliitis on a single AP or Ferguson pelvic radiograph (bilateral grade 2 or unilateral/bilateral grade 3–4) directly diagnoses AS (r-axSpA).';
      } else {
        active.add('xray');
        active.add('feats');
        if (nFeats >= 4 && state.compelling4 === 'yes') {
          active.add('comp4');
          active.add('nr_comp4');
          outcome = 'nr';
          tagEl.className = 'alg-result-tag nr';
          tagEl.textContent = 'nr-axSpA';
          verdictEl.textContent = 'Nonradiographic axSpA';
          explainEl.textContent = `${nFeats} SpA features present with a compelling clinical picture → diagnose nr-axSpA directly on the ≥4 features branch of Figure 374-2.`;
        } else {
          if (nFeats >= 4) active.add('comp4');
          const comp4Fallback = nFeats >= 4 ? ' (Note: printed Fig. 374-2 omits an explicit “No” arrow from Compelling clinical picture; this walkthrough routes to SI MRI as a clinical fallback.)' : '';
          active.add('mri');
          if (state.mri === 'yes') {
            active.add('nr_mri');
            outcome = 'nr';
            tagEl.className = 'alg-result-tag nr';
            tagEl.textContent = 'nr-axSpA';
            verdictEl.textContent = 'Nonradiographic axSpA (MRI+)';
            explainEl.textContent = 'Negative SI radiograph with positive SI-joint MRI for sacroiliitis → diagnose nr-axSpA. Guard against false-positive osteitis in athletes, postpartum women, or adults >40.' + comp4Fallback;
          } else {
            active.add('b27');
            if (state.compellingB27 === 'yes') {
              active.add('nr_b27');
              outcome = 'nr';
              tagEl.className = 'alg-result-tag nr';
              tagEl.textContent = 'nr-axSpA';
              verdictEl.textContent = 'Nonradiographic axSpA';
              explainEl.textContent = 'Even with negative SI X-ray and negative MRI, a compelling clinical picture plus positive HLA-B27 supports nr-axSpA in Figure 374-2.' + comp4Fallback;
            } else {
              active.add('not_ax');
              outcome = 'no';
              tagEl.className = 'alg-result-tag no';
              tagEl.textContent = 'Not axSpA';
              verdictEl.textContent = 'Not Axial Spondyloarthritis';
              explainEl.textContent = 'With negative X-ray, <4 features (or non-compelling picture), negative MRI, and non-compelling picture and/or negative HLA-B27, pursue alternative diagnoses (mechanical back pain, fibromyalgia, DISH, OCI).' + comp4Fallback;
            }
          }
        }
      }

      renderSvg(active, outcome);
    };

    entryCb.addEventListener('change', () => { state.entry = entryCb.checked; update(); });
    algRoot.querySelectorAll('[data-xray]').forEach((b) => {
      b.addEventListener('click', () => { state.xray = b.dataset.xray; update(); });
    });
    featCbs.forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.feats.add(cb.dataset.spaFeat);
        else state.feats.delete(cb.dataset.spaFeat);
        update();
      });
    });
    algRoot.querySelectorAll('[data-comp4]').forEach((b) => {
      b.addEventListener('click', () => { state.compelling4 = b.dataset.comp4; update(); });
    });
    algRoot.querySelectorAll('[data-mri]').forEach((b) => {
      b.addEventListener('click', () => { state.mri = b.dataset.mri; update(); });
    });
    algRoot.querySelectorAll('[data-b27]').forEach((b) => {
      b.addEventListener('click', () => { state.compellingB27 = b.dataset.b27; update(); });
    });
    algRoot.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = PRESETS[b.dataset.preset];
        if (!p) return;
        state.entry = p.entry;
        state.xray = p.xray;
        state.feats = new Set(p.feats);
        state.compelling4 = p.compelling4;
        state.mri = p.mri;
        state.compellingB27 = p.compellingB27;
        update();
      });
    });

    update();
  }
});
