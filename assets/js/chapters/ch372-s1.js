/* Slide Lab widgets for ch372-s1: Systemic Sclerosis (Scleroderma) and Related Disorders
   1. #w-acr-eular            — ACR/EULAR Table 372-1 weight explorer
   2. #w-subset-sorter        — lcSSc vs dcSSc clinical feature classifier (Table 372-3)
   3. #w-pathogenesis-map     — Interactive SSc pathogenesis & EndoMT SVG circuit
   4. #w-autoantibody-explorer— Table 372-4 filterable autoantibody risk-stratification explorer
   5. #w-organ-freq           — Table 372-5 sortable organ involvement frequency comparator
*/
Site.ready(() => {
  /* ------------------------------------------- 1. ACR/EULAR Weight Explorer */
  const ae = document.querySelector('#w-acr-eular .w-body');
  if (ae) {
    const state = {
      proximal: false,
      fingers: 'none', // none | puffy (2) | sclerodactyly (4)
      tip: 'none',     // none | ulcer (2) | pitting (3)
      telangiectasia: false,
      nailfold: false,
      lung: 'none',    // none | pah (2) | ild (2)
      raynaud: false,
      autoab: false
    };

    ae.innerHTML = `
      <div class="w-grid">
        <div>
          <label class="w-check">
            <input type="checkbox" id="ae-proximal">
            <span>Skin thickening (bilateral)—fingers extending proximal to MCP joints <strong>(+9)</strong></span>
          </label>

          <div class="ae-group">
            <span class="ae-label">Skin thickening of fingers only (subitems)</span>
            <div class="w-choices" role="group" aria-label="Skin thickening of fingers only">
              <button type="button" data-ae-fingers="none" aria-pressed="true">None (0)</button>
              <button type="button" data-ae-fingers="puffy" aria-pressed="false">Puffy fingers (+2)</button>
              <button type="button" data-ae-fingers="sclerodactyly" aria-pressed="false">Sclerodactyly (+4)</button>
            </div>
          </div>

          <div class="ae-group">
            <span class="ae-label">Fingertip lesions (digital tip ulcer or pitting scar)</span>
            <div class="w-choices" role="group" aria-label="Fingertip lesions">
              <button type="button" data-ae-tip="none" aria-pressed="true">None (0)</button>
              <button type="button" data-ae-tip="ulcer" aria-pressed="false">Digital tip ulcer (+2)</button>
              <button type="button" data-ae-tip="pitting" aria-pressed="false">Pitting scar (+3)</button>
            </div>
          </div>

          <label class="w-check">
            <input type="checkbox" id="ae-telang">
            <span>Mucocutaneous telangiectasia <strong>(+2)</strong></span>
          </label>
          <label class="w-check">
            <input type="checkbox" id="ae-nailfold">
            <span>Abnormal nailfold capillary pattern <strong>(+2)</strong></span>
          </label>

          <div class="ae-group">
            <span class="ae-label">Lung involvement (PAH or ILD)</span>
            <div class="w-choices" role="group" aria-label="Lung involvement">
              <button type="button" data-ae-lung="none" aria-pressed="true">None (0)</button>
              <button type="button" data-ae-lung="pah" aria-pressed="false">PAH (+2)</button>
              <button type="button" data-ae-lung="ild" aria-pressed="false">ILD (+2)</button>
            </div>
          </div>

          <label class="w-check">
            <input type="checkbox" id="ae-raynaud">
            <span>Raynaud’s phenomenon <strong>(+3)</strong></span>
          </label>
          <label class="w-check">
            <input type="checkbox" id="ae-autoab">
            <span>SSc-specific autoantibodies (ACA, Scl-70, or RNA polymerase III) <strong>(+3)</strong></span>
          </label>

          <div class="ae-presets" role="group" aria-label="Quick clinical profiles">
            <button type="button" class="btn" data-ae-preset="clear">Clear</button>
            <button type="button" class="btn" data-ae-preset="lcss">Sample lcSSc profile</button>
            <button type="button" class="btn" data-ae-preset="dcss">Sample dcSSc profile</button>
          </div>
        </div>

        <div class="w-out" aria-live="polite">
          <div class="w-big" id="ae-score">0 pts</div>
          <div class="meter"><i id="ae-bar" style="width:0%"></i></div>
          <p class="w-note" id="ae-summary">Select findings to tally Table 372-1 item weights.</p>
          <ul class="ae-breakdown" id="ae-list"></ul>
          <p class="w-note" style="margin-top:10px;">Table 372-1 criteria are &gt;90% specific and sensitive and are intended for clinical research rather than clinical practice. Scoring rule (2013 ACR/EULAR source, van den Hoogen et al.): total ≥9 classifies definite SSc, and only the highest weight within each domain counts (see correction note directly above).</p>
        </div>
      </div>
    `;

    const proxEl = ae.querySelector('#ae-proximal');
    const telEl = ae.querySelector('#ae-telang');
    const nailEl = ae.querySelector('#ae-nailfold');
    const rayEl = ae.querySelector('#ae-raynaud');
    const abEl = ae.querySelector('#ae-autoab');
    const fingerBtns = Array.from(ae.querySelectorAll('[data-ae-fingers]'));
    const tipBtns = Array.from(ae.querySelectorAll('[data-ae-tip]'));
    const lungBtns = Array.from(ae.querySelectorAll('[data-ae-lung]'));
    const presetBtns = Array.from(ae.querySelectorAll('[data-ae-preset]'));
    const scoreEl = ae.querySelector('#ae-score');
    const barEl = ae.querySelector('#ae-bar');
    const sumEl = ae.querySelector('#ae-summary');
    const listEl = ae.querySelector('#ae-list');

    const render = () => {
      proxEl.checked = state.proximal;
      telEl.checked = state.telangiectasia;
      nailEl.checked = state.nailfold;
      rayEl.checked = state.raynaud;
      abEl.checked = state.autoab;

      fingerBtns.forEach((b) => {
        const val = b.dataset.aeFingers;
        b.disabled = state.proximal && val !== 'none';
        b.setAttribute('aria-pressed', String(!state.proximal ? state.fingers === val : val === 'none'));
      });
      tipBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(state.tip === b.dataset.aeTip));
      });
      lungBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(state.lung === b.dataset.aeLung));
      });

      const items = [];
      let total = 0;

      if (state.proximal) {
        total += 9;
        items.push('Bilateral skin thickening proximal to MCP joints (+9; supersedes fingers-only subitems)');
      } else if (state.fingers === 'puffy') {
        total += 2;
        items.push('Puffy fingers (+2)');
      } else if (state.fingers === 'sclerodactyly') {
        total += 4;
        items.push('Sclerodactyly distal to MCP joints (+4)');
      }

      if (state.tip === 'ulcer') {
        total += 2;
        items.push('Digital tip ulcer (+2)');
      } else if (state.tip === 'pitting') {
        total += 3;
        items.push('Pitting scar (+3)');
      }

      if (state.telangiectasia) {
        total += 2;
        items.push('Mucocutaneous telangiectasia (+2)');
      }
      if (state.nailfold) {
        total += 2;
        items.push('Abnormal nailfold capillary pattern (+2)');
      }
      if (state.lung === 'pah') {
        total += 2;
        items.push('Lung involvement: PAH (+2)');
      } else if (state.lung === 'ild') {
        total += 2;
        items.push('Lung involvement: ILD (+2)');
      }
      if (state.raynaud) {
        total += 3;
        items.push('Raynaud’s phenomenon (+3)');
      }
      if (state.autoab) {
        total += 3;
        items.push('SSc-specific autoantibodies: ACA, Scl-70, or RNA polymerase III (+3)');
      }

      const maxScale = 24;
      const pct = Math.max(0, Math.min(100, Math.round((total / maxScale) * 100)));
      scoreEl.textContent = `${total} pt${total === 1 ? '' : 's'}`;
      barEl.style.width = pct + '%';

      if (total === 0) {
        sumEl.textContent = 'No items selected yet.';
      } else if (state.proximal) {
        sumEl.textContent = `Meets ≥9 threshold via bilateral proximal skin thickening alone (9 pts; total ${total} pts across selected domains).`;
      } else if (total >= 9) {
        sumEl.textContent = `Score ${total} pts (≥9): meets the 2013 ACR/EULAR classification threshold for definite SSc.`;
      } else {
        sumEl.textContent = `Score ${total} pts (<9): below the 2013 ACR/EULAR classification threshold (${9 - total} pt${9 - total === 1 ? '' : 's'} short).`;
      }

      listEl.innerHTML = items.map((t) => `<li>${Site.esc(t)}</li>`).join('');
    };

    proxEl.addEventListener('change', () => {
      state.proximal = proxEl.checked;
      if (state.proximal) state.fingers = 'none';
      render();
    });
    telEl.addEventListener('change', () => { state.telangiectasia = telEl.checked; render(); });
    nailEl.addEventListener('change', () => { state.nailfold = nailEl.checked; render(); });
    rayEl.addEventListener('change', () => { state.raynaud = rayEl.checked; render(); });
    abEl.addEventListener('change', () => { state.autoab = abEl.checked; render(); });

    fingerBtns.forEach((b) => b.addEventListener('click', () => {
      if (state.proximal) return;
      state.fingers = b.dataset.aeFingers || 'none';
      render();
    }));
    tipBtns.forEach((b) => b.addEventListener('click', () => {
      state.tip = b.dataset.aeTip || 'none';
      render();
    }));
    lungBtns.forEach((b) => b.addEventListener('click', () => {
      state.lung = b.dataset.aeLung || 'none';
      render();
    }));
    presetBtns.forEach((b) => b.addEventListener('click', () => {
      const p = b.dataset.aePreset;
      if (p === 'clear') {
        Object.assign(state, { proximal: false, fingers: 'none', tip: 'none', telangiectasia: false, nailfold: false, lung: 'none', raynaud: false, autoab: false });
      } else if (p === 'lcss') {
        Object.assign(state, { proximal: false, fingers: 'sclerodactyly', tip: 'pitting', telangiectasia: true, nailfold: true, lung: 'pah', raynaud: true, autoab: true });
      } else if (p === 'dcss') {
        Object.assign(state, { proximal: true, fingers: 'none', tip: 'none', telangiectasia: false, nailfold: true, lung: 'ild', raynaud: true, autoab: true });
      }
      render();
    }));

    render();
  }

  /* ------------------------------------------ 2. lcSSc vs dcSSc Sorter */
  const ss = document.querySelector('#w-subset-sorter .w-body');
  if (ss) {
    const deck = [
      {
        domain: 'Raynaud’s Phenomenon',
        clue: 'Antedates skin involvement, sometimes by years; may be associated with critical ischemia in the digits.',
        answer: 'lcSSc',
        why: 'Table 372-3 assigns long-preceding Raynaud’s phenomenon and critical digital ischemia to lcSSc (in dcSSc, onset is coincident with skin involvement).'
      },
      {
        domain: 'Scleroderma Renal Crisis',
        clue: 'Occurs in 15%; generally early (<4 years from disease onset).',
        answer: 'dcSSc',
        why: 'Table 372-3 notes scleroderma renal crisis occurs in 15% of dcSSc (early, <4 years), whereas it is very rare in lcSSc.'
      },
      {
        domain: 'Musculoskeletal',
        clue: 'Severe arthralgia, carpal tunnel syndrome, and palpable tendon friction rubs.',
        answer: 'dcSSc',
        why: 'Diffuse cutaneous SSc causes severe arthralgia, carpal tunnel syndrome, and tendon friction rubs; lcSSc typically features mild arthralgia.'
      },
      {
        domain: 'Pulmonary Arterial Hypertension',
        clue: 'Frequent, late complication; may occur as an isolated complication.',
        answer: 'lcSSc',
        why: 'In lcSSc, PAH is frequent, late, and may appear isolated; in dcSSc, PAH often occurs in association with interstitial lung disease.'
      },
      {
        domain: 'Skin Involvement',
        clue: 'Indolent onset limited to fingers, distal to elbows, and face with slow progression.',
        answer: 'lcSSc',
        why: 'lcSSc spares the trunk and progresses slowly, whereas dcSSc shows rapid onset extending to proximal extremities, face, and trunk.'
      },
      {
        domain: 'Interstitial Lung Disease',
        clue: 'Frequent, early onset and progression; can be severe.',
        answer: 'dcSSc',
        why: 'ILD in dcSSc tends to be frequent, early, and potentially severe; in lcSSc it is usually slowly progressive and generally mild.'
      },
      {
        domain: 'Characteristic Autoantibodies',
        clue: 'Anti-centromere antibodies.',
        answer: 'lcSSc',
        why: 'Table 372-3 pairs anti-centromere with lcSSc, and anti–topoisomerase I (Scl-70) and anti-RNA polymerase III with dcSSc.'
      },
      {
        domain: 'Calcinosis Cutis (Table 372-3)',
        clue: 'Described in Table 372-3 as frequent and prominent.',
        answer: 'lcSSc',
        why: 'Table 372-3 classifies calcinosis cutis as frequent and prominent in lcSSc and less common and mild in dcSSc. (Compare Table 372-5 as printed later in the chapter.)'
      },
      {
        domain: 'Characteristic Autoantibodies',
        clue: 'Anti–topoisomerase I (Scl-70) and anti-RNA polymerase III.',
        answer: 'dcSSc',
        why: 'Both Scl-70 and RNA polymerase III are characteristic autoantibodies of dcSSc in Table 372-3.'
      },
      {
        domain: 'Skin Involvement',
        clue: 'Rapid onset involving fingers, extremities, face, and trunk.',
        answer: 'dcSSc',
        why: 'Truncal involvement with rapid proximal spread defines diffuse cutaneous SSc.'
      }
    ];

    let idx = 0;
    let score = 0;
    let answered = false;

    const draw = () => {
      if (idx >= deck.length) {
        ss.innerHTML = `
          <div class="w-out" aria-live="polite">
            <div class="w-big">${score} / ${deck.length} correct</div>
            <div class="meter"><i style="width:${Math.max(0, Math.min(100, Math.round((score / deck.length) * 100)))}%"></i></div>
            <p class="w-note">You sorted all ${deck.length} Table 372-3 clinical and serologic features. Revisit any row in Table 372-3 above to reinforce subset tempo.</p>
            <div class="ss-actions">
              <button type="button" class="btn primary" id="ss-restart">Restart sorter</button>
            </div>
          </div>
        `;
        const r = ss.querySelector('#ss-restart');
        if (r) r.addEventListener('click', () => { idx = 0; score = 0; answered = false; draw(); });
        return;
      }

      const item = deck[idx];
      const pct = Math.max(0, Math.min(100, Math.round((idx / deck.length) * 100)));
      ss.innerHTML = `
        <div class="ss-head">
          <span>Clue ${idx + 1} of ${deck.length}</span>
          <span>Score: ${score} / ${idx}</span>
        </div>
        <div class="meter" style="margin-bottom:10px;"><i style="width:${pct}%"></i></div>
        <div class="ss-card">
          <p class="ss-domain">${Site.esc(item.domain)}</p>
          <p class="ss-clue">${Site.esc(item.clue)}</p>
        </div>
        <div class="w-choices" role="group" aria-label="Choose SSc subset">
          <button type="button" data-ss-pick="lcSSc" aria-pressed="false">Limited cutaneous SSc (lcSSc)</button>
          <button type="button" data-ss-pick="dcSSc" aria-pressed="false">Diffuse cutaneous SSc (dcSSc)</button>
        </div>
        <div class="w-feedback" id="ss-fb" hidden aria-live="polite"></div>
        <div class="ss-actions">
          <button type="button" class="btn primary" id="ss-next" hidden>${idx + 1 < deck.length ? 'Next clue' : 'View summary'}</button>
        </div>
      `;

      const btns = Array.from(ss.querySelectorAll('[data-ss-pick]'));
      const fb = ss.querySelector('#ss-fb');
      const nextBtn = ss.querySelector('#ss-next');

      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const pick = btn.dataset.ssPick;
          const ok = pick === item.answer;
          if (ok) score += 1;
          btns.forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
            b.disabled = true;
          });
          fb.hidden = false;
          fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
          fb.textContent = `${ok ? 'Correct — ' : `Not quite (belongs to ${item.answer}) — `}${item.why}`;
          nextBtn.hidden = false;
        });
      });

      nextBtn.addEventListener('click', () => {
        idx += 1;
        answered = false;
        draw();
      });
    };

    draw();
  }

  /* -------------------------------- 3. Interactive Pathogenesis & EndoMT Map */
  const pm = document.querySelector('#w-pathogenesis-map .w-body');
  if (pm) {
    const nodes = {
      vascular: {
        title: '1. Initial Vascular Injury',
        tag: 'Early · Trigger Event',
        phase: 'early',
        summary: 'Early and possibly primary pathogenic insult in a genetically predisposed host, underlying telangiectasia, Raynaud’s phenomenon, digital ulcers, acro-osteolysis, SRC, myocardial involvement, and PAH.',
        bullets: [
          'Putative triggers: viruses, cytotoxic factors, chemokines, thrombogenic circulating microvesicles, alternate complement pathway activation, NETosis',
          'Autoantibodies targeting endothelial cells, phospholipids, and β₂-glycoprotein I (β₂GPI)',
          'Raynaud’s neurovascular imbalance: impaired CGRP from sensory afferents and heightened α₂-adrenergic receptor sensitivity (ADRA2A)'
        ]
      },
      vasomotor: {
        title: '2. Vasomotor & Platelet Dysfunction',
        tag: 'Early → Amplifying',
        phase: 'early',
        summary: 'Endothelial damage breaks vasodilator/vasoconstrictor balance, recruits leukocytes, and triggers thrombosis with defective vessel repair.',
        bullets: [
          'Disrupted NO and prostacyclin vs vasoconstricting endothelin-1; upregulation of ICAM-1 enhances leukocyte diapedesis',
          'NETs, elevated thrombin, impaired fibrinolysis; spontaneous platelet aggregation releasing serotonin, PDGF, PF4 (CXCL4), and thromboxane',
          'Defective revascularization despite elevated angiogenic factors; circulating endothelial progenitor cells reduced and impaired'
        ]
      },
      arteriole: {
        title: '3. Arteriolar EndoMT (Obliterative)',
        tag: 'Late · Fibroproliferative',
        phase: 'late',
        summary: 'Endothelial cells lose endothelial markers, show nuclear Snail1 localization, and accumulate inside the intima and media of arterioles and small arteries.',
        bullets: [
          'Smooth-muscle cell–like myointimal cells narrow and occlude the lumen',
          'Thickened, reduplicated basement membrane and perivascular adventitial fibrosis',
          'Recurrent ischemia-reperfusion generates ROS causing lipid peroxidation and sustained endothelial injury'
        ]
      },
      capillary: {
        title: '4. Capillary EndoMT (Rarefaction)',
        tag: 'Late · Destructive',
        phase: 'late',
        summary: 'In capillary beds, EndoMT yields a destructive vasculopathy marked by endothelial cell loss rather than concentric luminal hyperplasia.',
        bullets: [
          'Endothelial-derived profibrotic myofibroblasts accumulate in the interstitium',
          'Produces interstitial fibrosis and microvessel dropout (rarefaction)',
          'Directly visible in living patients by nailfold capillaroscopy'
        ]
      },
      immune: {
        title: '5. Innate & Adaptive Autoimmunity',
        tag: 'Early · Edematous Infiltrates',
        phase: 'early',
        summary: 'Perivascular mononuclear infiltrates (T cells, monocytes/macrophages, dendritic cells) appear even prior to established fibrosis or vascular damage.',
        bullets: [
          'Plasmacytoid DCs secrete CXCL4 (CXCR3-independent nucleic-acid chaperone → endosomal TLR activation, IL-6, type 2 cytokines)',
          'Oligoclonal CD45/HLA-DR T cells skew toward T_H2 (IL-4, IL-13, IL-33, TSLP); IFN-γ opposes fibroblast activation; Tregs functionally defective',
          'CD163 macrophages & B cells (↑ CD19, CD80/86, APRIL, BAFF) release TGF-β and IL-6; mast cells recruited via PAI-1'
        ]
      },
      fibrosis: {
        title: '6. Maladaptive Fibrosis & Atrophy',
        tag: 'Late · Architectural Failure',
        phase: 'late',
        summary: 'Sustained myofibroblast activation replaces normal tissue with rigid, avascular, relatively acellular connective tissue.',
        bullets: [
          'Key signals: TGF-β, IL-6/11/13/23, CXCL4, Wnt, CTGF, PDGF, lysophosphatidic acid, endothelin, hypoxia, ROS, thrombin, mechanical forces',
          'DAMPs: TLR4 (EDA-fibronectin, tenascin-C, HMGB1) and TLR8/TLR9 (mitochondrial DNA, self-nucleic acids)',
          'Sources include resident fibroblasts, circulating progenitors, EndoMT, epithelial cells, and adipocyte-mesenchymal transition; persistence linked to BCL-X_L'
        ]
      }
    };

    const order = ['vascular', 'vasomotor', 'immune', 'arteriole', 'capillary', 'fibrosis'];
    let selected = 'vascular';
    let phase = 'early';

    pm.innerHTML = `
      <div class="pm-phase" role="group" aria-label="Disease stage highlight">
        <span style="font-family:var(--font-mono);font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:var(--muted);">Highlight stage:</span>
        <button type="button" class="btn" data-pm-phase="early" aria-pressed="true">Early (Edematous / Reactive)</button>
        <button type="button" class="btn" data-pm-phase="late" aria-pressed="false">Late (Fibrotic / Obliterative)</button>
      </div>
      <div class="w-grid">
        <div>
          <div class="pm-svg-wrap">
            <svg class="w-svg" viewBox="0 0 360 306" role="img" aria-label="Schematic circuit linking Vascular Injury, Vasomotor and Platelets, Innate and Adaptive Immunity, Arteriolar EndoMT, Capillary EndoMT, and Maladaptive Fibrosis">
              <defs>
                <marker id="pm-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 z" fill="var(--line-strong)"/>
                </marker>
              </defs>
              <!-- Edges -->
              <path d="M170 46 H190" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M90 80 V116" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M270 80 V116" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M170 150 H190" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M90 184 V218" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M270 184 V218" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M170 252 H190" stroke="var(--line-strong)" stroke-width="2" marker-end="url(#pm-arr)"/>
              <path d="M270 286 V298 H10 V46 H12" fill="none" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.5" marker-end="url(#pm-arr)"/>

              <!-- Row 1 -->
              <g class="pm-node" data-pm-svg="vascular">
                <rect id="pm-r-vascular" x="14" y="12" width="156" height="68" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
                <text x="92" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">1. Vascular Injury</text>
                <text x="92" y="56" text-anchor="middle" font-size="10" fill="var(--muted)">Raynaud’s · Triggers</text>
              </g>
              <g class="pm-node" data-pm-svg="vasomotor">
                <rect id="pm-r-vasomotor" x="192" y="12" width="154" height="68" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
                <text x="269" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">2. Vasomotor/Platelets</text>
                <text x="269" y="56" text-anchor="middle" font-size="10" fill="var(--muted)">ET-1 · ↓NO · NETs</text>
              </g>

              <!-- Row 2 -->
              <g class="pm-node" data-pm-svg="immune">
                <rect id="pm-r-immune" x="14" y="116" width="156" height="68" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
                <text x="92" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">5. Autoimmunity</text>
                <text x="92" y="160" text-anchor="middle" font-size="10" fill="var(--muted)">CXCL4 · T<tspan dy="2" font-size="7.5">H</tspan><tspan dy="-2">2 · B cells</tspan></text>
              </g>
              <g class="pm-node" data-pm-svg="arteriole">
                <rect id="pm-r-arteriole" x="192" y="116" width="154" height="68" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
                <text x="269" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">3. Arteriolar EndoMT</text>
                <text x="269" y="160" text-anchor="middle" font-size="10" fill="var(--muted)">Snail1 · Occlusion</text>
              </g>

              <!-- Row 3 -->
              <g class="pm-node" data-pm-svg="capillary">
                <rect id="pm-r-capillary" x="14" y="218" width="156" height="68" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
                <text x="92" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">4. Capillary EndoMT</text>
                <text x="92" y="262" text-anchor="middle" font-size="10" fill="var(--muted)">Loss · Rarefaction</text>
              </g>
              <g class="pm-node" data-pm-svg="fibrosis">
                <rect id="pm-r-fibrosis" x="192" y="218" width="154" height="68" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
                <text x="269" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">6. Fibrosis &amp; Atrophy</text>
                <text x="269" y="262" text-anchor="middle" font-size="10" fill="var(--muted)">TGF-β · BCL-X<tspan dy="2" font-size="7.5">L</tspan></text>
              </g>
            </svg>
          </div>
          <div class="w-choices" role="group" aria-label="Select pathogenesis node" style="margin-top:8px;">
            <button type="button" data-pm-btn="vascular" aria-pressed="true">1. Injury</button>
            <button type="button" data-pm-btn="vasomotor" aria-pressed="false">2. Vasomotor</button>
            <button type="button" data-pm-btn="immune" aria-pressed="false">5. Immunity</button>
            <button type="button" data-pm-btn="arteriole" aria-pressed="false">3. Arteriole EndoMT</button>
            <button type="button" data-pm-btn="capillary" aria-pressed="false">4. Capillary EndoMT</button>
            <button type="button" data-pm-btn="fibrosis" aria-pressed="false">6. Fibrosis</button>
          </div>
        </div>
        <div class="pm-detail" id="pm-detail" aria-live="polite"></div>
      </div>
    `;

    const detailEl = pm.querySelector('#pm-detail');
    const phaseBtns = Array.from(pm.querySelectorAll('[data-pm-phase]'));
    const nodeBtns = Array.from(pm.querySelectorAll('[data-pm-btn]'));
    const svgGroups = Array.from(pm.querySelectorAll('[data-pm-svg]'));

    const fmtSub = (txt) => Site.esc(txt).replace(/T_H2/g, 'T<sub>H</sub>2').replace(/BCL-X_L/g, 'BCL-X<sub>L</sub>');

    const update = () => {
      phaseBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pmPhase === phase)));
      nodeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pmBtn === selected)));

      order.forEach((key) => {
        const rect = pm.querySelector(`#pm-r-${key}`);
        if (!rect) return;
        const n = nodes[key];
        const isSel = key === selected;
        const matchesPhase = n.phase === phase;
        if (isSel) {
          rect.setAttribute('fill', 'var(--accent-soft)');
          rect.setAttribute('stroke', 'var(--accent)');
          rect.setAttribute('stroke-width', '3');
        } else if (matchesPhase) {
          rect.setAttribute('fill', phase === 'early' ? 'var(--info-soft)' : 'var(--bad-soft)');
          rect.setAttribute('stroke', phase === 'early' ? 'var(--info)' : 'var(--bad)');
          rect.setAttribute('stroke-width', '2');
        } else {
          rect.setAttribute('fill', 'var(--surface)');
          rect.setAttribute('stroke', 'var(--line-strong)');
          rect.setAttribute('stroke-width', '1.5');
        }
      });

      const info = nodes[selected];
      const phaseNote = phase === 'early'
        ? 'Early stage highlights autoimmunity, edema, and reversible vascular reactivity.'
        : 'Late stage highlights fibroproliferative arteriolar occlusion, capillary rarefaction, fibrosis, and atrophy.';

      detailEl.innerHTML = `
        <span class="pm-tag">${Site.esc(info.tag)}</span>
        <h5>${Site.esc(info.title)}</h5>
        <p>${fmtSub(info.summary)}</p>
        <ul>${info.bullets.map((x) => `<li>${fmtSub(x)}</li>`).join('')}</ul>
        <p class="w-note" style="margin-top:10px;"><strong>Stage view:</strong> ${Site.esc(phaseNote)} Dashed feedback arrow represents autoantibodies and tissue hypoxia perpetuating vascular injury and fibrosis.</p>
      `;
    };

    phaseBtns.forEach((b) => b.addEventListener('click', () => {
      phase = b.dataset.pmPhase || 'early';
      update();
    }));
    nodeBtns.forEach((b) => b.addEventListener('click', () => {
      selected = b.dataset.pmBtn || 'vascular';
      update();
    }));
    svgGroups.forEach((g) => g.addEventListener('click', () => {
      selected = g.dataset.pmSvg || 'vascular';
      update();
    }));

    update();
  }

  /* ----------------------------- 4. Table 372-4 Autoantibody Explorer */
  const ab = document.querySelector('#w-autoantibody-explorer .w-body');
  if (ab) {
    const rows = [
      {
        name: 'Topoisomerase I (Scl-70)',
        pattern: 'Speckled pattern',
        patternKey: 'speckled',
        subset: 'dcSSc',
        assoc: 'Tendon friction rubs, digital ischemic ulcers, extensive skin involvement, early-onset ILD, cardiac involvement, scleroderma renal crisis',
        tags: ['ild', 'src', 'ulcers', 'tendon']
      },
      {
        name: 'Centromere proteins',
        pattern: 'Discreet speckled (centromere) pattern',
        patternKey: 'centromere',
        subset: 'lcSSc',
        assoc: 'Digital ischemic ulcers, calcinosis cutis, isolated PAH; renal crisis rare',
        tags: ['pah', 'ulcers', 'calcinosis']
      },
      {
        name: 'RNA polymerase III',
        pattern: 'Speckled pattern',
        patternKey: 'speckled',
        subset: 'dcSSc',
        assoc: 'Rapidly progressive skin involvement, tendon friction rubs, joint contractures, GAVE, renal crisis, contemporaneous cancers; digital ulcers rare',
        tags: ['src', 'gave', 'cancer', 'tendon']
      },
      {
        name: 'U3-RNP (fibrillarin)',
        pattern: 'Nucleolar pattern',
        patternKey: 'nucleolar',
        subset: 'dc/lcSSc',
        assoc: 'PAH, ILD, scleroderma renal crisis, gastrointestinal tract involvement, myositis',
        tags: ['pah', 'ild', 'src', 'myositis', 'gi']
      },
      {
        name: 'Th/T0',
        pattern: 'Nucleolar pattern',
        patternKey: 'nucleolar',
        subset: 'lcSSc',
        assoc: 'ILD, PAH',
        tags: ['ild', 'pah']
      },
      {
        name: 'PM/Scl',
        pattern: 'Nucleolar pattern',
        patternKey: 'nucleolar',
        subset: 'lcSSc',
        assoc: 'Calcinosis cutis, ILD, myositis overlap',
        tags: ['calcinosis', 'ild', 'myositis']
      },
      {
        name: 'Ro52/TRIM21',
        pattern: 'Pattern not listed in Table 372-4',
        patternKey: 'none',
        subset: 'Overlap',
        assoc: 'Older-age onset, ILD',
        tags: ['ild']
      },
      {
        name: 'Ku',
        pattern: 'Speckled pattern',
        patternKey: 'speckled',
        subset: 'Overlap',
        assoc: 'SLE, myositis overlap',
        tags: ['myositis']
      },
      {
        name: 'U1-RNP',
        pattern: 'Speckled pattern',
        patternKey: 'speckled',
        subset: 'MCTD',
        assoc: 'PAH, inflammatory arthritis, myositis overlap',
        tags: ['pah', 'myositis']
      },
      {
        name: 'U11/U12 RNP',
        pattern: 'Speckled pattern',
        patternKey: 'speckled',
        subset: 'dc/lcSSc',
        assoc: 'ILD',
        tags: ['ild']
      }
    ];

    ab.innerHTML = `
      <div class="ab-filters">
        <label for="ab-pat">Immunofluorescence pattern
          <select id="ab-pat" class="w-select">
            <option value="all">All patterns</option>
            <option value="speckled">Speckled pattern</option>
            <option value="centromere">Discreet speckled (centromere)</option>
            <option value="nucleolar">Nucleolar pattern</option>
            <option value="none">Pattern not listed</option>
          </select>
        </label>
        <label for="ab-sub">SSc subset
          <select id="ab-sub" class="w-select">
            <option value="all">All subsets</option>
            <option value="dcSSc">dcSSc</option>
            <option value="lcSSc">lcSSc</option>
            <option value="dc/lcSSc">dc/lcSSc</option>
            <option value="Overlap">Overlap</option>
            <option value="MCTD">MCTD</option>
          </select>
        </label>
        <label for="ab-tag">Clinical association tag
          <select id="ab-tag" class="w-select">
            <option value="all">All associations</option>
            <option value="ild">ILD</option>
            <option value="pah">PAH</option>
            <option value="src">Scleroderma renal crisis</option>
            <option value="myositis">Myositis / overlap</option>
            <option value="calcinosis">Calcinosis cutis</option>
            <option value="ulcers">Digital ischemic ulcers</option>
            <option value="tendon">Tendon friction rubs</option>
            <option value="gave">GAVE / cancer</option>
          </select>
        </label>
      </div>
      <div class="ab-status">
        <span id="ab-count" aria-live="polite">Showing 10 of 10 autoantibodies</span>
        <button type="button" class="btn" id="ab-reset">Reset filters</button>
      </div>
      <div class="ab-list" id="ab-list"></div>
      <p class="w-note" style="margin-top:10px;">SSc-specific autoantibodies show exquisite specificity, <strong>mutual exclusivity</strong>, and strong HLA/phenotype links useful for diagnosis and risk stratification. Note: Table 372-4 prints “Discreet” (for <em>discrete</em>) and “Th/T<sub>0</sub>” (for <em>Th/To</em>); see correction notes above.</p>
    `;

    const patSel = ab.querySelector('#ab-pat');
    const subSel = ab.querySelector('#ab-sub');
    const tagSel = ab.querySelector('#ab-tag');
    const countEl = ab.querySelector('#ab-count');
    const listEl = ab.querySelector('#ab-list');
    const resetBtn = ab.querySelector('#ab-reset');

    const draw = () => {
      const p = patSel.value;
      const s = subSel.value;
      const t = tagSel.value;

      const filtered = rows.filter((r) => {
        if (p !== 'all' && r.patternKey !== p) return false;
        if (s !== 'all' && r.subset !== s) return false;
        if (t !== 'all') {
          if (t === 'gave') {
            if (!r.tags.includes('gave') && !r.tags.includes('cancer')) return false;
          } else if (!r.tags.includes(t)) {
            return false;
          }
        }
        return true;
      });

      countEl.textContent = `Showing ${filtered.length} of ${rows.length} autoantibodies`;
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="w-out">No Table 372-4 antibodies match that exact combination. Try clearing one filter.</div>`;
        return;
      }

      listEl.innerHTML = filtered.map((r) => {
        const displayName = r.name === 'Th/T0' ? 'Th/T<sub>0</sub>' : Site.esc(r.name);
        return `
          <div class="ab-item">
            <div class="ab-item-head">
              <span class="ab-name">${displayName}</span>
              <span class="ab-subset">${Site.esc(r.subset)}</span>
            </div>
            <p class="ab-pattern">${Site.esc(r.pattern)}</p>
            <p class="ab-assoc">${Site.esc(r.assoc)}</p>
          </div>
        `;
      }).join('');
    };

    patSel.addEventListener('change', draw);
    subSel.addEventListener('change', draw);
    tagSel.addEventListener('change', draw);
    resetBtn.addEventListener('click', () => {
      patSel.value = 'all';
      subSel.value = 'all';
      tagSel.value = 'all';
      draw();
    });

    draw();
  }

  /* --------------------------------- 5. Table 372-5 Organ Frequency Chart */
  const ofEl = document.querySelector('#w-organ-freq .w-body');
  if (ofEl) {
    const data = [
      { id: 'skin', name: 'Skin involvement', lc: 90, lcLabel: '90%ᵃ', dc: 100, dcLabel: '100%', path: 'Dermis thickened by broad bundles of homogenized collagen parallel to epithelium; adnexal atrophy and loss of intradermal/periadnexal white adipose tissue (Fig. 372-5A). Footnote a: ~10% of SSc patients have SSc sine scleroderma.' },
      { id: 'raynaud', name: 'Raynaud’s phenomenon', lc: 99, lcLabel: '99%', dc: 98, dcLabel: '98%', path: 'Earliest clinical manifestation in most patients; functional digital artery cold hypersensitivity (impaired CGRP, heightened α₂-adrenergic sensitivity) progressing to structural obliterative microangiopathy.' },
      { id: 'ulcers', name: 'Ischemic digital ulcers', lc: 50, lcLabel: '50%', dc: 25, dcLabel: '25%', path: 'Consequence of progressive small-vessel intimal/medial occlusion, EndoMT, thrombosis, and capillary rarefaction; more common in lcSSc in Table 372-5.' },
      { id: 'esoph', name: 'Esophageal involvement', lc: 90, lcLabel: '90%', dc: 80, dcLabel: '80%', path: 'Atrophy and fibrosis of the muscularis propria and vascular lesions in the lower esophagus; striated muscle in the upper third is generally spared.' },
      { id: 'ild', name: 'Interstitial lung disease', lc: 35, lcLabel: '35%', dc: 65, dcLabel: '65%', path: 'NSIP (variable fibrosis + mild chronic T-cell, macrophage, eosinophil inflammation) is most common; UIP with fibrotic foci is less common. Alveolar septal fibrosis impairs gas exchange.' },
      { id: 'pah', name: 'Pulmonary arterial hypertension', lc: 15, lcLabel: '15%', dc: 15, dcLabel: '15%', path: 'Intimal thickening of pulmonary arteries (best seen with elastin stain; Fig. 372-5C), often with pulmonary emboli and myocardial fibrosis; preseptal venule/vein involvement causes venoocclusive disease.' },
      { id: 'myopathy', name: 'Myopathy', lc: 11, lcLabel: '11%', dc: 23, dcLabel: '23%', path: 'Inflammation and, in later stages, atrophy and fibrosis of skeletal muscles similar to polymyositis; perifascicular fibrosis surrounds skeletal muscle.' },
      { id: 'cardiac', name: 'Clinical cardiac involvement', lc: 9, lcLabel: '9%', dc: 12, dcLabel: '12%', path: 'Concentric arteriolar intimal hypertrophy, patchy contraction band necrosis, myocyte loss, myocardial fibrosis, conduction fibrosis (especially SA node), possible increased CAD, and pericardial effusions.' },
      { id: 'src', name: 'Scleroderma renal crisis', lc: 2, lcLabel: '2%', dc: 12.5, dcLabel: '10-15%', path: 'Acute fibrinoid necrosis of afferent arterioles, onion-skin intimal proliferation, ischemic glomerular collapse, thrombosis, thrombocytopenia, and hemolysis. Extensive thrombosis, glomerular collapse, and peritubular capillary deposits predict irreversibility.' },
      { id: 'calcinosis', name: 'Calcinosis cutis', lc: 30, lcLabel: '30%', dc: 50, dcLabel: '50%', path: 'Subcutaneous/tendon-sheath calcifications. Note printed textbook figures: Table 372-5 lists 30% (lcSSc) and 50% (dcSSc), whereas Table 372-3 describes calcinosis as frequent/prominent in lcSSc and less common/mild in dcSSc.' }
    ];

    let sortMode = 'book';
    let pickedId = 'ild';

    ofEl.innerHTML = `
      <div class="w-choices" role="group" aria-label="Sort organ features">
        <button type="button" data-of-sort="book" aria-pressed="true">Book order</button>
        <button type="button" data-of-sort="dc" aria-pressed="false">dcSSc highest</button>
        <button type="button" data-of-sort="lc" aria-pressed="false">lcSSc highest</button>
        <button type="button" data-of-sort="gap" aria-pressed="false">Largest gap</button>
      </div>
      <div class="of-legend" aria-hidden="true">
        <span><i class="of-swatch lc"></i>lcSSc (%) — solid bar</span>
        <span><i class="of-swatch dc"></i>dcSSc (%) — dashed right edge</span>
      </div>
      <div class="of-rows" id="of-rows"></div>
      <div class="w-out of-detail" id="of-detail" aria-live="polite"></div>
      <p class="w-note" style="margin-top:8px;">Values reproduce Table 372-5 exactly; the 10-15% dcSSc renal crisis bar plots at the midpoint (12.5%) while displaying the exact range label. ᵃApproximately 10% of SSc patients have SSc sine scleroderma.</p>
    `;

    const sortBtns = Array.from(ofEl.querySelectorAll('[data-of-sort]'));
    const rowsEl = ofEl.querySelector('#of-rows');
    const detailEl = ofEl.querySelector('#of-detail');

    const draw = () => {
      sortBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ofSort === sortMode)));

      const sorted = [...data];
      if (sortMode === 'dc') sorted.sort((a, b) => b.dc - a.dc);
      else if (sortMode === 'lc') sorted.sort((a, b) => b.lc - a.lc);
      else if (sortMode === 'gap') sorted.sort((a, b) => Math.abs(b.dc - b.lc) - Math.abs(a.dc - a.lc));

      rowsEl.innerHTML = sorted.map((d) => {
        const diff = d.dc - d.lc;
        const gapLabel = diff === 0
          ? 'Equal (0 pts)'
          : d.id === 'src'
            ? 'dcSSc +8 to +13 pts'
            : `${diff > 0 ? 'dcSSc +' : 'lcSSc +'}${Math.abs(diff)} pts`;
        const lcW = Math.max(0, Math.min(100, d.lc));
        const dcW = Math.max(0, Math.min(100, d.dc));
        return `
          <button type="button" class="of-row" data-of-id="${d.id}" aria-pressed="${String(d.id === pickedId)}">
            <div class="of-row-title">
              <span>${Site.esc(d.name)}</span>
              <span class="of-gap">${Site.esc(gapLabel)}</span>
            </div>
            <div class="of-bars">
              <div class="of-track-line">
                <span>lcSSc</span>
                <span class="of-track"><span class="of-fill lc" style="width:${lcW}%"></span></span>
                <span class="of-val">${Site.esc(d.lcLabel)}</span>
              </div>
              <div class="of-track-line">
                <span>dcSSc</span>
                <span class="of-track"><span class="of-fill dc" style="width:${dcW}%"></span></span>
                <span class="of-val">${Site.esc(d.dcLabel)}</span>
              </div>
            </div>
          </button>
        `;
      }).join('');

      Array.from(rowsEl.querySelectorAll('[data-of-id]')).forEach((btn) => {
        btn.addEventListener('click', () => {
          pickedId = btn.dataset.ofId || 'ild';
          draw();
        });
      });

      const cur = data.find((d) => d.id === pickedId) || data[0];
      detailEl.innerHTML = `
        <div class="w-big">${Site.esc(cur.name)}: ${Site.esc(cur.lcLabel)} lcSSc vs ${Site.esc(cur.dcLabel)} dcSSc</div>
        <p class="w-note" style="margin-top:6px;">${Site.esc(cur.path)}</p>
      `;
    };

    sortBtns.forEach((b) => b.addEventListener('click', () => {
      sortMode = b.dataset.ofSort || 'book';
      draw();
    }));

    draw();
  }
});
