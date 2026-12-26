/* Widgets for ch372-s2 (see AUTHORING.md, "Page widgets"). */

Site.ready(() => {
  const esc = Site.esc;

  /* ------------------------------------------------------------------
     Widget 1: Early-Course & Subset Trajectory Explorer
     ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-subset-timeline .w-body');
    if (!root) return;

    const SUBSETS = {
      vedoss: {
        label: 'VEDOSS',
        interval: 'Early stage (precedes frank skin sclerosis)',
        headline: 'Very Early Diagnosis of SSc',
        summary: 'Puffy fingers + Raynaud’s phenomenon + SSc-specific autoantibodies. Patients generally show progression to frank disease.',
        features: [
          'Puffy fingers without established diffuse induration',
          'Raynaud’s phenomenon present',
          'SSc-specific autoantibodies detected',
          'High value of nailfold capillaroscopy for early confirmation'
        ],
        risks: [
          'Generally progresses to frank SSc (dcSSc or lcSSc)',
          'Monitor closely because early dcSSc causes silent internal organ damage',
          'Screen newly diagnosed SSc for ILD and PAH at baseline'
        ],
        bars: [
          { y: 42, x: 24, w: 190, fill: 'var(--info)', dash: '4 3', txt: 'Puffy fingers + RP + Ab+' },
          { y: 92, x: 214, w: 230, fill: 'var(--warn)', dash: '6 3', txt: 'Progression to frank SSc' },
          { y: 142, x: 214, w: 380, fill: 'var(--accent)', dash: '4 3', txt: 'Monitor for organ onset' }
        ],
        note: 'Early detection prevents dismissing VEDOSS as benign primary Raynaud’s or undifferentiated connective tissue disease.'
      },
      dcssc: {
        label: 'dcSSc',
        interval: 'Brief (weeks to months after Raynaud’s)',
        headline: 'Diffuse Cutaneous SSc · Rapid Early Window',
        summary: 'Edematous inflammatory phase evolves over weeks to months into the fibrotic phase. Peak irreversible lung and renal damage occurs in the initial 4 years.',
        features: [
          'Edematous phase: soft tissue swelling, puffy fingers, pruritus, diffuse hyperpigmentation, carpal tunnel syndrome',
          'Fibrotic phase: skin induration, hair loss, reduced oils/sweating, finger & large-joint contractures',
          'Early Raynaud’s may occasionally be absent initially'
        ],
        risks: [
          'Years 0–4: peak scleroderma renal crisis risk & rapid skin/visceral progression',
          'First 3–5 yr: fastest ILD progression (FVC can decline by 30%/yr)',
          'Tendon friction rubs and clinical cardiac disease are more frequent',
          'If organ failure is avoided, systemic process may plateau and stabilize'
        ],
        bars: [
          { y: 42, x: 24, w: 96, fill: 'var(--warn)', dash: '', txt: 'Edematous' },
          { y: 42, x: 124, w: 210, fill: 'var(--accent)', dash: '', txt: 'Fibrotic phase (rapid)' },
          { y: 42, x: 338, w: 260, fill: 'var(--good)', dash: '', txt: 'May plateau / stabilize' },
          { y: 92, x: 24, w: 295, fill: 'var(--bad)', dash: '', txt: 'Peak renal crisis (<4 yr)' },
          { y: 142, x: 24, w: 350, fill: 'var(--bad)', dash: '', txt: 'Fastest ILD decline (3–5 yr)' }
        ],
        note: 'Initial 4 years from onset = highest urgency for daily BP checks (in high-risk patients) and regular pulmonary monitoring.'
      },
      lcssc: {
        label: 'lcSSc',
        interval: 'Indolent (up to years after Raynaud’s)',
        headline: 'Limited Cutaneous SSc · Long-Tail Vascular Risk',
        summary: 'More indolent course where GERD, telangiectasia, digital ulcers, or calcinosis cutis appear years after Raynaud’s—yet PAH and overlaps can emerge very late.',
        features: [
          'Raynaud’s phenomenon may precede other manifestations by years',
          'Later: GERD, cutaneous telangiectasia, ischemic digital ulcers, calcinosis cutis',
          'Commonly linked with anti-centromere antibodies'
        ],
        risks: [
          'Rare: scleroderma renal crisis, significant ILD, tendon friction rubs',
          'Late risk (even many years later): PAH (8–12% overall SSc; high telangiectasia risk)',
          'Overlaps: keratoconjunctivitis sicca, polyarthritis, cutaneous vasculitis, biliary cirrhosis'
        ],
        bars: [
          { y: 42, x: 24, w: 215, fill: 'var(--info)', dash: '', txt: 'Raynaud’s alone (years)' },
          { y: 42, x: 243, w: 355, fill: 'var(--accent)', dash: '', txt: 'GERD · Ulcers · Telangiectasia · Calcinosis' },
          { y: 92, x: 24, w: 195, fill: 'var(--good)', dash: '4 3', txt: 'SRC / major ILD rare' },
          { y: 142, x: 338, w: 260, fill: 'var(--bad)', dash: '', txt: 'Late PAH & overlap emergence' }
        ],
        note: 'Long-standing stability never eliminates the need for annual PAH screening with Doppler echo and DLCO.'
      }
    };

    let active = 'dcssc';

    const render = () => {
      const d = SUBSETS[active];
      const ticks = [
        { x: 24, label: 'Onset' },
        { x: 185, label: '1 yr' },
        { x: 319, label: '4 yr' },
        { x: 374, label: '5 yr' },
        { x: 560, label: 'Late (many yrs)' }
      ];
      const svgBars = d.bars.map((b) => {
        const w = Math.max(4, b.w);
        const strokeAttr = b.dash ? `stroke-dasharray="${b.dash}" fill-opacity="0.16"` : 'fill-opacity="0.22"';
        const txtX = b.x + 10;
        return `<g>
          <rect x="${b.x}" y="${b.y}" width="${w}" height="32" rx="2" fill="${b.fill}" ${strokeAttr} stroke-width="1.5" stroke="${b.fill}" />
          <text x="${txtX}" y="${b.y + 20}" fill="var(--ink)" font-size="11.5" font-weight="600" font-family="var(--font-body)">${esc(b.txt)}</text>
        </g>`;
      }).join('');

      const svgTicks = ticks.map((t) =>
        `<line x1="${t.x}" y1="24" x2="${t.x}" y2="180" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 3" />
         <text x="${t.x}" y="196" fill="var(--muted)" font-size="10.5" font-family="var(--font-mono)" text-anchor="${t.x > 500 ? 'end' : 'start'}">${esc(t.label)}</text>`
      ).join('');

      root.innerHTML = `
        <div class="w-tabs" role="group" aria-label="Select SSc subset trajectory">
          ${Object.entries(SUBSETS).map(([k, v]) =>
            `<button type="button" class="w-chip" data-subset="${k}" aria-pressed="${k === active}">${esc(v.label)}</button>`
          ).join('')}
        </div>
        <div class="w-out" aria-live="polite">
          <span class="w-kicker">Raynaud’s → Organ Interval: ${esc(d.interval)}</span>
          <div class="w-big">${esc(d.headline)}</div>
          <p class="w-note">${esc(d.summary)}</p>
        </div>
        <div class="w-svg-wrap">
          <svg class="w-svg" viewBox="0 0 620 206" role="img" aria-label="Clinical timeline diagram for ${esc(d.label)}">
            <rect x="0" y="0" width="620" height="206" fill="var(--bg)" />
            <text x="24" y="18" fill="var(--muted)" font-size="10.5" font-family="var(--font-mono)">DISEASE TIMELINE (SCHEMATIC FROM HARRISON’S CH. 372)</text>
            ${svgTicks}
            ${svgBars}
          </svg>
        </div>
        <div class="w-meta-grid">
          <div class="w-card">
            <span class="w-kicker">Characteristic Presentation</span>
            <ul class="w-list">${d.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          </div>
          <div class="w-card">
            <span class="w-kicker">Internal Organ Risks &amp; Course</span>
            <ul class="w-list">${d.risks.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
          </div>
        </div>
        <p class="w-note" style="margin-top:10px"><strong>Clinical takeaway:</strong> ${esc(d.note)}</p>
      `;

      root.querySelectorAll('[data-subset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          active = btn.dataset.subset;
          render();
        });
      });
    };

    render();
  })();

  /* ------------------------------------------------------------------
     Widget 2: Raynaud’s Discriminator & Capillaroscopy Pattern Lab
     ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-raynaud-capillaroscopy .w-body');
    if (!root) return;

    const PATTERNS = {
      normal: {
        name: 'Normal Pattern',
        tag: 'Primary Raynaud’s / Healthy',
        desc: 'Regularly arrayed, uniform-size, evenly spaced parallel “hairpin” microvessels without hemorrhages or dropout.',
        note: 'Supports benign primary Raynaud’s disease when combined with negative ANA and no ulcers.',
        color: 'var(--good)',
        svg: () => {
          let s = '';
          for (let i = 0; i < 9; i++) {
            const x = 28 + i * 36;
            s += `<path d="M ${x} 135 L ${x} 54 C ${x} 36, ${x + 14} 36, ${x + 14} 54 L ${x + 14} 135" fill="none" stroke="var(--good)" stroke-width="3.2" stroke-linecap="round"/>`;
          }
          return s;
        }
      },
      early: {
        name: 'Early Pattern',
        tag: 'Early SSc Microangiopathy',
        desc: 'Dilations and symmetrically increased microvessels (giant capillaries) alongside preserved capillary architecture.',
        note: 'Key clue for establishing early SSc diagnosis even before widespread skin sclerosis.',
        color: 'var(--info)',
        svg: () => {
          let s = '';
          for (let i = 0; i < 8; i++) {
            const x = 26 + i * 40;
            const giant = i === 2 || i === 5;
            const w = giant ? 24 : 13;
            const top = giant ? 28 : 58;
            const sw = giant ? 6.5 : 3;
            const col = giant ? 'var(--accent)' : 'var(--info)';
            s += `<path d="M ${x} 135 L ${x} ${top + 18} C ${x} ${top}, ${x + w} ${top}, ${x + w} ${top + 18} L ${x + w} 135" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
          }
          return s;
        }
      },
      active: {
        name: 'Active Pattern',
        tag: 'Active SSc Injury',
        desc: 'Giant capillaries, collapse with microhemorrhages, and focal loss of capillaries.',
        note: 'Matches Figure 372-7 bottom-left panel: look for dark punctate microhemorrhages near the distal nailfold.',
        color: 'var(--warn)',
        svg: () => {
          return `
            <path d="M 30 135 L 30 50 C 30 24, 58 24, 58 50 L 58 135" fill="none" stroke="var(--accent)" stroke-width="7.5" stroke-linecap="round"/>
            <path d="M 86 135 L 86 72 C 86 58, 100 58, 100 72 L 100 135" fill="none" stroke="var(--warn)" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="132" cy="30" r="6" fill="var(--bad)"/>
            <circle cx="144" cy="24" r="4.5" fill="var(--bad)"/>
            <circle cx="155" cy="34" r="5" fill="var(--bad)"/>
            <line x1="126" y1="120" x2="178" y2="120" stroke="var(--line-strong)" stroke-dasharray="3 3"/>
            <text x="152" y="108" fill="var(--muted)" font-size="9.5" font-family="var(--font-mono)" text-anchor="middle">LOSS</text>
            <path d="M 192 135 L 192 48 C 192 22, 224 22, 224 48 L 224 135" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/>
            <circle cx="255" cy="28" r="5.5" fill="var(--bad)"/>
            <circle cx="268" cy="35" r="4" fill="var(--bad)"/>
            <path d="M 285 135 L 285 68 C 285 50, 306 50, 306 68 L 306 135" fill="none" stroke="var(--warn)" stroke-width="4.5" stroke-linecap="round"/>
          `;
        }
      },
      late: {
        name: 'Late Pattern',
        tag: 'Late Fibrotic / Avascular SSc',
        desc: 'Massive loss of capillaries (avascular areas), fibrosis, and neoangiogenesis with secondary dilations and branching loops.',
        note: 'Extensive capillary “dropout” marks advanced microvascular remodeling.',
        color: 'var(--bad)',
        svg: () => {
          return `
            <rect x="24" y="34" width="124" height="90" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
            <text x="86" y="84" fill="var(--muted)" font-size="10.5" font-family="var(--font-mono)" text-anchor="middle">AVASCULAR</text>
            <text x="86" y="99" fill="var(--muted)" font-size="10.5" font-family="var(--font-mono)" text-anchor="middle">DROPOUT</text>
            <path d="M 176 135 L 176 62 C 176 42, 198 42, 198 62 C 198 44, 218 44, 218 66 L 218 135" fill="none" stroke="var(--bad)" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M 190 92 L 208 72" fill="none" stroke="var(--bad)" stroke-width="2.6" stroke-linecap="round"/>
            <rect x="240" y="34" width="96" height="90" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
            <text x="288" y="84" fill="var(--muted)" font-size="10" font-family="var(--font-mono)" text-anchor="middle">DROPOUT</text>
            <path d="M 326 135 L 326 56 C 326 38, 344 38, 344 58 L 344 135" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
          `;
        }
      }
    };

    const state = {
      noCause: true,
      famHx: true,
      ulcer: false,
      anaPos: false,
      severeOlder: false,
      drugs: false,
      pattern: 'normal'
    };

    const classify = () => {
      const redFlags = [
        state.ulcer && 'digital tissue necrosis/ulceration',
        state.anaPos && 'positive ANA',
        state.severeOlder && 'older onset / severe painful attacks',
        state.drugs && 'vasoconstrictive drug exposure (beta blocker, cisplatin, or bleomycin)',
        !state.noCause && 'underlying condition present',
        state.pattern !== 'normal' && `${PATTERNS[state.pattern].name} on nailfold capillaroscopy`
      ].filter(Boolean);

      if (redFlags.length === 0) {
        return {
          cls: 'ok',
          title: 'Primary Raynaud’s disease favored',
          body: 'Meets supportive criteria: no underlying cause, no digital necrosis/ulcers, negative ANA, and normal hairpin nailfold loops' + (state.famHx ? ' (plus supportive family history).' : '.')
        };
      }
      const isSScLikely = state.pattern !== 'normal' || state.anaPos || state.ulcer;
      return {
        cls: isSScLikely ? 'bad' : 'warn',
        title: isSScLikely ? 'Secondary Raynaud’s — evaluate for SSc' : 'Secondary Raynaud’s features present',
        body: 'Red flags triggered: ' + redFlags.join('; ') + '. Secondary Raynaud’s requires workup for SSc, other CTDs, hematologic/endocrine/occupational causes, or drug triggers.'
      };
    };

    const render = () => {
      const pat = PATTERNS[state.pattern];
      const verdict = classify();

      root.innerHTML = `
        <div class="w-split">
          <div>
            <span class="w-kicker">1. Bedside Findings Checklist</span>
            <label class="w-check"><input type="checkbox" data-k="noCause" ${state.noCause ? 'checked' : ''}><span>Absence of an underlying cause</span></label>
            <label class="w-check"><input type="checkbox" data-k="famHx" ${state.famHx ? 'checked' : ''}><span>Family history of Raynaud’s phenomenon</span></label>
            <label class="w-check"><input type="checkbox" data-k="ulcer" ${state.ulcer ? 'checked' : ''}><span>Ischemic digital ulcers or tissue necrosis</span></label>
            <label class="w-check"><input type="checkbox" data-k="anaPos" ${state.anaPos ? 'checked' : ''}><span>Positive ANA test</span></label>
            <label class="w-check"><input type="checkbox" data-k="severeOlder" ${state.severeOlder ? 'checked' : ''}><span>Older onset; frequent, prolonged, painful episodes</span></label>
            <label class="w-check"><input type="checkbox" data-k="drugs" ${state.drugs ? 'checked' : ''}><span>Beta blockers, cisplatin, or bleomycin exposure</span></label>
          </div>
          <div>
            <span class="w-kicker">2. Nailfold Capillaroscopy Pattern (cf. Fig. 372-7)</span>
            <div class="w-tabs" role="group" aria-label="Select capillaroscopy pattern">
              ${Object.entries(PATTERNS).map(([k, v]) =>
                `<button type="button" class="w-chip" data-pat="${k}" aria-pressed="${k === state.pattern}">${esc(k[0].toUpperCase() + k.slice(1))}</button>`
              ).join('')}
            </div>
            <div class="w-svg-wrap">
              <svg class="w-svg" viewBox="0 0 360 150" role="img" aria-label="Schematic nailfold capillary pattern: ${esc(pat.name)}">
                <rect x="0" y="0" width="360" height="150" fill="var(--bg)" />
                <text x="12" y="16" fill="var(--muted)" font-size="10" font-family="var(--font-mono)">SCHEMATIC · ${esc(pat.name.toUpperCase())}</text>
                ${pat.svg()}
              </svg>
            </div>
            <div class="w-card" style="margin-top:8px">
              <span class="w-kicker">${esc(pat.tag)}</span>
              <p class="w-note" style="margin:0">${esc(pat.desc)} ${esc(pat.note)}</p>
            </div>
          </div>
        </div>
        <div class="w-feedback ${verdict.cls === 'ok' ? 'ok' : verdict.cls === 'bad' ? 'no' : ''}" style="margin-top:12px" aria-live="polite">
          <strong>${verdict.cls === 'warn' ? 'Caution · ' : ''}${esc(verdict.title)}:</strong> ${esc(verdict.body)}
        </div>
      `;

      root.querySelectorAll('input[data-k]').forEach((el) => {
        el.addEventListener('change', () => {
          const k = el.dataset.k;
          state[k] = el.checked;
          render();
          const next = root.querySelector(`input[data-k="${k}"]`);
          if (next) next.focus();
        });
      });
      root.querySelectorAll('[data-pat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.pat;
          state.pattern = p;
          render();
          const next = root.querySelector(`[data-pat="${p}"]`);
          if (next) next.focus();
        });
      });
    };

    render();
  })();

  /* ------------------------------------------------------------------
     Widget 3: SSc-ILD vs. SSc-PAH PFT & Hemodynamic Interpreter
     ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-pulm-triage .w-body');
    if (!root) return;

    const PRESETS = {
      ild: { label: 'Early/Est. SSc-ILD', fvc: 62, ratio: 0.86, dlco: 58, epasp: 32, tr: 2.5, anemia: false, rhc: false, mpap: 17, pcwp: 10, pvr: 1.5 },
      pah: { label: 'Isolated lcSSc-PAH', fvc: 88, ratio: 0.82, dlco: 41, epasp: 52, tr: 3.5, anemia: false, rhc: true, mpap: 32, pcwp: 11, pvr: 4.1 },
      anemia: { label: 'Anemia Mimic', fvc: 86, ratio: 0.81, dlco: 48, epasp: 28, tr: 2.3, anemia: true, rhc: false, mpap: 16, pcwp: 9, pvr: 1.3 },
      both: { label: 'Concurrent ILD + PAH', fvc: 58, ratio: 0.85, dlco: 30, epasp: 58, tr: 3.8, anemia: false, rhc: true, mpap: 38, pcwp: 12, pvr: 5.2 }
    };

    const st = { ...PRESETS.ild };
    let activePreset = 'ild';

    const barWidth = (val, max) => Math.max(0, Math.min(250, Math.round((val / max) * 250)));

    const renderStatic = () => {
      root.innerHTML = `
        <div class="w-presets" role="group" aria-label="Load patient preset">
          ${Object.entries(PRESETS).map(([k, p]) => `<button type="button" class="w-chip" data-preset="${k}" aria-pressed="${k === activePreset}">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="w-grid">
          <div>
            <span class="w-kicker">Pulmonary Function &amp; Echo Screen</span>
            <div class="w-row"><label for="p-fvc">FVC (% predicted)</label><output id="p-fvc-out" for="p-fvc">${st.fvc}%</output><input id="p-fvc" type="range" min="35" max="115" step="1" value="${st.fvc}"></div>
            <div class="w-row"><label for="p-ratio">FEV<sub>1</sub>/FVC ratio</label><output id="p-ratio-out" for="p-ratio">${st.ratio.toFixed(2)}</output><input id="p-ratio" type="range" min="0.55" max="0.98" step="0.01" value="${st.ratio}"></div>
            <div class="w-row"><label for="p-dlco">DL<sub>CO</sub> (% predicted)</label><output id="p-dlco-out" for="p-dlco">${st.dlco}%</output><input id="p-dlco" type="range" min="20" max="115" step="1" value="${st.dlco}"></div>
            <div class="w-row"><label for="p-epasp">Echo ePASP (mmHg)</label><output id="p-epasp-out" for="p-epasp">${st.epasp}</output><input id="p-epasp" type="range" min="20" max="85" step="1" value="${st.epasp}"></div>
            <div class="w-row"><label for="p-tr">TR jet velocity (m/s)</label><output id="p-tr-out" for="p-tr">${st.tr.toFixed(1)}</output><input id="p-tr" type="range" min="1.8" max="4.8" step="0.1" value="${st.tr}"></div>
            <label class="w-check"><input id="p-anemia" type="checkbox" ${st.anemia ? 'checked' : ''}><span>Anemia present (e.g., GI blood loss from GAVE)</span></label>
            <label class="w-check"><input id="p-rhc" type="checkbox" ${st.rhc ? 'checked' : ''}><span>Enter Right Heart Catheterization (RHC) values</span></label>
            <div id="p-rhc-box" ${st.rhc ? '' : 'hidden'}>
              <div class="w-row"><label for="p-mpap">mPAP (mmHg)</label><output id="p-mpap-out" for="p-mpap">${st.mpap}</output><input id="p-mpap" type="range" min="10" max="60" step="1" value="${st.mpap}"></div>
              <div class="w-row"><label for="p-pcwp">PCWP (mmHg)</label><output id="p-pcwp-out" for="p-pcwp">${st.pcwp}</output><input id="p-pcwp" type="range" min="4" max="30" step="1" value="${st.pcwp}"></div>
              <div class="w-row"><label for="p-pvr">PVR (Wood units)</label><output id="p-pvr-out" for="p-pvr">${st.pvr.toFixed(1)}</output><input id="p-pvr" type="range" min="0.5" max="10" step="0.1" value="${st.pvr}"></div>
            </div>
          </div>
          <div>
            <div class="w-out" id="p-out" aria-live="polite"></div>
            <div class="w-svg-wrap" id="p-svg-wrap"></div>
          </div>
        </div>
      `;

      const bind = (id, key, fmt) => {
        const el = root.querySelector(id);
        el.addEventListener('input', () => {
          activePreset = '';
          root.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
          st[key] = Number(el.value);
          root.querySelector(id + '-out').textContent = fmt(st[key]);
          update();
        });
      };

      bind('#p-fvc', 'fvc', (v) => `${v}%`);
      bind('#p-ratio', 'ratio', (v) => v.toFixed(2));
      bind('#p-dlco', 'dlco', (v) => `${v}%`);
      bind('#p-epasp', 'epasp', (v) => `${v}`);
      bind('#p-tr', 'tr', (v) => v.toFixed(1));
      bind('#p-mpap', 'mpap', (v) => `${v}`);
      bind('#p-pcwp', 'pcwp', (v) => `${v}`);
      bind('#p-pvr', 'pvr', (v) => v.toFixed(1));

      root.querySelector('#p-anemia').addEventListener('change', (e) => {
        activePreset = '';
        root.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
        st.anemia = e.target.checked;
        update();
      });
      root.querySelector('#p-rhc').addEventListener('change', (e) => {
        activePreset = '';
        root.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
        st.rhc = e.target.checked;
        root.querySelector('#p-rhc-box').hidden = !st.rhc;
        update();
      });
      root.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pk = btn.dataset.preset;
          activePreset = pk;
          Object.assign(st, PRESETS[pk]);
          renderStatic();
          update();
          const focused = root.querySelector(`[data-preset="${pk}"]`);
          if (focused) focused.focus();
        });
      });
    };

    const update = () => {
      const fvcLow = st.fvc < 70;
      const ratioHigh = st.ratio > 0.8;
      const restrictive = fvcLow || (ratioHigh && st.fvc < 80);
      const gap = st.fvc - st.dlco;
      const dispropDlco = gap >= 20 && st.dlco < 70;
      const echoSuggestsPah = st.epasp > 40 || st.tr > 3.0;
      const rhcPre = st.rhc && st.mpap > 20 && st.pcwp <= 15 && st.pvr > 2.0;
      const rhcPost = st.rhc && st.mpap > 20 && st.pcwp > 15;

      const pills = [];
      if (fvcLow) pills.push(`<span class="w-badge-pill warn">FVC &lt;70%</span>`);
      if (ratioHigh) pills.push(`<span class="w-badge-pill warn">FEV₁/FVC &gt;0.8</span>`);
      if (dispropDlco) pills.push(`<span class="w-badge-pill bad">DLCO ↓ vs FVC (gap ${gap} pts; heuristic ≥20)</span>`);
      if (echoSuggestsPah) pills.push(`<span class="w-badge-pill bad">Echo suggests PAH</span>`);
      if (st.rhc) {
        pills.push(`<span class="w-badge-pill ${st.mpap > 20 ? 'bad' : 'ok'}">mPAP ${st.mpap} (${st.mpap > 20 ? '&gt;20' : '≤20'})</span>`);
        pills.push(`<span class="w-badge-pill ${st.pcwp <= 15 ? 'ok' : 'warn'}">PCWP ${st.pcwp} (${st.pcwp <= 15 ? '≤15' : '&gt;15'})</span>`);
        pills.push(`<span class="w-badge-pill ${st.pvr > 2.0 ? 'bad' : 'ok'}">PVR ${st.pvr.toFixed(1)} (${st.pvr > 2.0 ? '&gt;2.0' : '≤2.0'})</span>`);
      }
      if (rhcPre) pills.push(`<span class="w-badge-pill bad">RHC: Precapillary PAH</span>`);
      if (rhcPost) pills.push(`<span class="w-badge-pill warn">RHC: Postcapillary / cardiac PH</span>`);
      if (!pills.length) pills.push(`<span class="w-badge-pill ok">No major threshold breached</span>`);

      let title = 'Normal PFT &amp; Echo Screen';
      let note = 'Normal PFTs do not rule out early SSc-ILD—baseline HRCT is still warranted in newly diagnosed SSc, plus annual echo screening for PAH.';
      if (rhcPre && fvcLow) {
        title = 'Concurrent SSc-ILD + Confirmed PAH';
        note = 'Survival is particularly poor when ILD and pulmonary vascular disease coexist. Assess ILD extent on HRCT and right heart dysfunction on RHC.';
      } else if (rhcPre) {
        title = 'RHC-Confirmed Precapillary PAH';
        note = 'Meets all Harrison’s thresholds: mPAP >20 mmHg, PCWP ≤15 mmHg, and PVR >2.0 Wood units. Remember: worse prognosis and poorer treatment response than idiopathic PAH.';
      } else if (rhcPost && fvcLow) {
        title = 'Restrictive ILD + Postcapillary / Cardiac PH';
        note = 'Elevated PCWP (>15 mmHg) rules out isolated precapillary PAH and points to left heart / cardiac causes alongside restrictive lung disease (FVC <70%).';
      } else if (rhcPost) {
        title = 'Postcapillary / Cardiac PH (PCWP >15)';
        note = 'Elevated PCWP (>15 mmHg) rules out isolated precapillary PAH and points to left heart / cardiac causes (SSc myocardial/pericardial disease or venoocclusive disease).';
      } else if (echoSuggestsPah && fvcLow) {
        title = 'Restrictive ILD + Echo-Suspected PAH';
        note = 'Echo shows ePASP >40 mmHg or TR jet >3 m/s alongside restrictive physiology. Cardiac catheterization is required to confirm PAH and distinguish from PH secondary to fibrosis/hypoxia.';
      } else if (echoSuggestsPah) {
        title = 'Echo Suggests PAH — Confirm with RHC';
        note = 'ePASP >40 mmHg or TR jet >3 m/s triggers confirmatory right heart catheterization because echo can over- or underestimate pressures.';
      } else if (dispropDlco && st.anemia) {
        title = 'Disproportionate ↓DLCO · Anemia Present';
        note = 'DLCO is reduced out of proportion to FVC (teaching heuristic: gap ≥20 pts); anemia (e.g., GI bleeding from GAVE) can explain this—still screen for pulmonary vascular disease with Doppler echo.';
      } else if (dispropDlco) {
        title = 'Disproportionate ↓DLCO · Screen for PAH';
        note = 'A DLCO significantly lower than lung volumes (teaching heuristic: gap ≥20 pts) raises strong suspicion for pulmonary vascular disease (PAH), though anemia should also be ruled out.';
      } else if (restrictive && fvcLow) {
        title = 'Restrictive Pattern (Classic SSc-ILD)';
        note = 'FVC <70% predicted with preserved/elevated FEV₁/FVC (>0.8) fits established SSc-ILD. Correlate with HRCT (lower-lobe subpleural reticulation/ground glass).';
      } else if (ratioHigh && st.fvc < 80) {
        title = 'Borderline Restrictive Index (FEV₁/FVC &gt;0.8)';
        note = 'FEV₁/FVC >0.8 with FVC 70–79% may signal early restrictive physiology even though FVC is not yet <70%. Correlate with TLC, DLCO, and baseline HRCT.';
      } else if (st.rhc && !rhcPre && !rhcPost) {
        title = 'RHC Does Not Meet PAH Definition';
        note = 'Requires ALL three: mPAP >20 mmHg, PCWP ≤15 mmHg, and PVR >2.0 Wood units.';
      }

      root.querySelector('#p-out').innerHTML = `
        <span class="w-kicker">Interpretation (Harrison’s Thresholds)</span>
        <div class="w-big">${title}</div>
        <div style="margin:6px 0 8px">${pills.join('')}</div>
        <p class="w-note" style="margin:0">${esc(note)}</p>
      `;

      const fvcW = barWidth(st.fvc, 120);
      const dlcoW = barWidth(st.dlco, 120);
      const epaspW = barWidth(st.epasp, 90);
      const fvcLine = 108 + barWidth(70, 120);
      const epaspLine = 108 + barWidth(40, 90);
      const mpapRow = st.rhc ? `
        <text x="10" y="128" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">mPAP (mmHg)</text>
        <rect x="108" y="116" width="250" height="16" fill="var(--surface-2)" stroke="var(--line)" />
        <rect x="108" y="116" width="${barWidth(st.mpap, 60)}" height="16" fill="${st.mpap > 20 ? 'var(--bad)' : 'var(--good)'}" />
        <line x1="${108 + barWidth(20, 60)}" y1="112" x2="${108 + barWidth(20, 60)}" y2="136" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 2" />
        <text x="366" y="128" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">${st.mpap}</text>
      ` : '';

      root.querySelector('#p-svg-wrap').innerHTML = `
        <svg class="w-svg" viewBox="0 0 412 ${st.rhc ? 152 : 114}" role="img" aria-label="PFT and hemodynamic threshold bars">
          <rect x="0" y="0" width="412" height="${st.rhc ? 152 : 114}" fill="var(--bg)" />
          <text x="10" y="16" fill="var(--muted)" font-size="10" font-family="var(--font-mono)">VALUES VS. DASHED CUT-OFFS (FVC 70%, ePASP 40, mPAP 20)</text>

          <text x="10" y="42" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">FVC % pred</text>
          <rect x="108" y="30" width="250" height="16" fill="var(--surface-2)" stroke="var(--line)" />
          <rect x="108" y="30" width="${fvcW}" height="16" fill="${fvcLow ? 'var(--warn)' : 'var(--good)'}" />
          <line x1="${fvcLine}" y1="26" x2="${fvcLine}" y2="50" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 2" />
          <text x="366" y="42" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">${st.fvc}%</text>

          <text x="10" y="70" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">DLCO % pred</text>
          <rect x="108" y="58" width="250" height="16" fill="var(--surface-2)" stroke="var(--line)" />
          <rect x="108" y="58" width="${dlcoW}" height="16" fill="${dispropDlco ? 'var(--bad)' : 'var(--info)'}" />
          <text x="366" y="70" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">${st.dlco}%</text>

          <text x="10" y="98" fill="var(--ink)" font-size="11" font-family="var(--font-mono)">ePASP (mmHg)</text>
          <rect x="108" y="86" width="250" height="16" fill="var(--surface-2)" stroke="var(--line)" />
          <rect x="108" y="86" width="${epaspW}" height="16" fill="${st.epasp > 40 ? 'var(--bad)' : 'var(--accent)'}" />
          <line x1="${epaspLine}" y1="82" x2="${epaspLine}" y2="106" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 2" />
          <text x="366" y="98" fill="var(--ink)" font-size="10.5" font-family="var(--font-mono)">${st.epasp}</text>
          ${mpapRow}
        </svg>
      `;
    };

    renderStatic();
    update();
  })();

  /* ------------------------------------------------------------------
     Widget 4: Scleroderma Renal Crisis Risk Profiler & Case Walkthrough
     ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-src-lab .w-body');
    if (!root) return;

    let mode = 'profiler';
    const flags = {
      diffuse: true,
      rnapol3: false,
      early4: true,
      male: false,
      aa: false,
      aca: false,
      steroid: false,
      tfr: false,
      pericardial: false,
      anemiaPlt: false,
      oliguriaCr3: false
    };

    const CASE_STEPS = [
      {
        stem: 'Step 1 of 3 · A 52-year-old man with 16-month dcSSc, palpable tendon friction rubs, and anti-RNA polymerase III antibodies started prednisone 20 mg/d 10 days ago. He presents with headache, blurred vision, BP 126/78 mmHg, urine output falling, Cr 3.4 mg/dL, mild proteinuria, granular casts, schistocytes, and moderate thrombocytopenia. What is your immediate assessment?',
        opts: [
          { t: 'Exclude scleroderma renal crisis because BP is below 150/90 mmHg.', ok: false, f: 'Incorrect. ~10% of scleroderma renal crisis cases present with blood pressure in the normal range—and normotensive renal crisis generally carries a poor outcome.' },
          { t: 'Suspect normotensive scleroderma renal crisis—high risk from early dcSSc, RNA pol III, tendon friction rubs, and prednisone ≥10 mg/d.', ok: true, f: 'Correct. Every major risk factor and warning harbinger is present here, and normal BP never rules out SRC.' },
          { t: 'Increase prednisone to treat presumed renal vasculitis.', ok: false, f: 'Incorrect. Glucocorticoid use is associated with scleroderma renal crisis; prednisone in high-risk SSc should be used only when strictly required at low doses (<10 mg/d).' }
        ]
      },
      {
        stem: 'Step 2 of 3 · Because thrombocytopenia and fragmented red cells mimic TTP (another thrombotic microangiopathy), which pair of diagnostic tests does Harrison’s say may be of benefit to differentiate them?',
        opts: [
          { t: 'Serum calcium/phosphate and chest radiograph', ok: false, f: 'Incorrect. Those evaluate calcinosis cutis or rule out pulmonary infection, not thrombotic microangiopathy.' },
          { t: 'Renal biopsy and serum von Willebrand factor–cleaving protease activity', ok: true, f: 'Correct. When SRC is difficult to separate from TTP or other thrombotic microangiopathies, renal biopsy and serum von Willebrand factor–cleaving protease activity help differentiate them.' },
          { t: 'Barium swallow and bronchoalveolar lavage', ok: false, f: 'Incorrect. Neither test evaluates renal arcuate/interlobular artery obliterative vasculopathy or TTP.' }
        ]
      },
      {
        stem: 'Step 3 of 3 · Initial creatinine is 3.4 mg/dL with oliguria; renal biopsy shows intimal proliferation, myxoid arterial changes, vascular thrombosis, and glomerular ischemic collapse. How do these findings guide prognosis?',
        opts: [
          { t: 'They predict a poor outcome (permanent hemodialysis and mortality).', ok: true, f: 'Correct. Oliguria or Cr >3 mg/dL at presentation—plus vascular thrombosis and glomerular ischemic collapse on renal biopsy—predict poor outcome (permanent hemodialysis and mortality).' },
          { t: 'They guarantee full spontaneous renal recovery within weeks.', ok: false, f: 'Incorrect. Those clinical and biopsy markers explicitly signal high risk of permanent hemodialysis and mortality.' },
          { t: 'They indicate anti-centromere–mediated benign disease.', ok: false, f: 'Incorrect. Anti-centromere antibodies appear protected against SRC, whereas up to 50% of SRC cases have anti-RNA polymerase III antibodies.' }
        ]
      }
    ];

    let stepIdx = 0;
    let picked = null;

    const render = () => {
      if (mode === 'profiler') {
        const riskCount = [flags.diffuse, flags.rnapol3, flags.early4, flags.male, flags.aa, flags.steroid].filter(Boolean).length;
        const harbingerCount = [flags.tfr, flags.pericardial, flags.anemiaPlt].filter(Boolean).length;
        const level = (harbingerCount >= 1 && riskCount >= 2) || flags.oliguriaCr3 || (flags.steroid && flags.rnapol3)
          ? { cls: 'bad', txt: 'High Risk — Vigilant Daily BP Monitoring' }
          : harbingerCount >= 1
            ? { cls: 'warn', txt: 'Harbinger Present — Close Evaluation & Daily BP Monitoring' }
            : flags.aca && !flags.rnapol3 && !flags.diffuse && !flags.steroid
              ? { cls: 'ok', txt: 'Lower Baseline Risk (Anti-centromere Profile)' }
              : riskCount >= 2
                ? { cls: 'warn', txt: 'Elevated Risk — Daily BP Monitoring Advised' }
                : { cls: 'ok', txt: 'Lower Baseline Risk — Continue Standard Monitoring' };

        const notes = [];
        if (flags.early4) notes.push('SRC occurs almost always within 4 years of disease onset (<15% overall).');
        if (flags.steroid) notes.push('Prednisone ≥10 mg/d warning: keep prednisone <10 mg/d in high-risk SSc and use only when absolutely required.');
        if (harbingerCount > 0) notes.push('Active harbinger(s) checked: tendon friction rubs, pericardial effusion, new unexplained anemia, and thrombocytopenia warn of impending SRC.');
        if (flags.aca) notes.push('Anti-centromere antibody–positive patients appear protected against SRC (unlike anti-RNA pol III, seen in up to 50% of SRC).');
        if (flags.oliguriaCr3) notes.push('Poor-outcome predictor: oliguria or Cr >3 mg/dL at presentation predicts permanent hemodialysis and mortality.');

        root.innerHTML = `
          <div class="w-tabs" role="group" aria-label="SRC widget mode">
            <button type="button" class="w-chip" data-mode="profiler" aria-pressed="true">Risk &amp; Harbinger Profiler</button>
            <button type="button" class="w-chip" data-mode="case" aria-pressed="false">3-Step Case Walkthrough</button>
          </div>
          <div class="w-split">
            <div>
              <span class="w-kicker">Baseline Risk &amp; Exposure</span>
              <label class="w-check"><input type="checkbox" data-f="diffuse" ${flags.diffuse ? 'checked' : ''}><span>Diffuse or progressive skin involvement</span></label>
              <label class="w-check"><input type="checkbox" data-f="early4" ${flags.early4 ? 'checked' : ''}><span>Early disease (&lt;4 years from onset)</span></label>
              <label class="w-check"><input type="checkbox" data-f="rnapol3" ${flags.rnapol3 ? 'checked' : ''}><span>Anti-RNA polymerase III positive</span></label>
              <label class="w-check"><input type="checkbox" data-f="male" ${flags.male ? 'checked' : ''}><span>Male sex</span></label>
              <label class="w-check"><input type="checkbox" data-f="aa" ${flags.aa ? 'checked' : ''}><span>African-American race</span></label>
              <label class="w-check"><input type="checkbox" data-f="aca" ${flags.aca ? 'checked' : ''}><span>Anti-centromere positive (protective)</span></label>
              <label class="w-check"><input type="checkbox" data-f="steroid" ${flags.steroid ? 'checked' : ''}><span>Prednisone ≥10 mg/d</span></label>
            </div>
            <div>
              <span class="w-kicker">Impending Harbingers &amp; Poor-Outcome Flags</span>
              <label class="w-check"><input type="checkbox" data-f="tfr" ${flags.tfr ? 'checked' : ''}><span>Palpable tendon friction rubs</span></label>
              <label class="w-check"><input type="checkbox" data-f="pericardial" ${flags.pericardial ? 'checked' : ''}><span>Pericardial effusion</span></label>
              <label class="w-check"><input type="checkbox" data-f="anemiaPlt" ${flags.anemiaPlt ? 'checked' : ''}><span>New unexplained anemia or thrombocytopenia</span></label>
              <label class="w-check"><input type="checkbox" data-f="oliguriaCr3" ${flags.oliguriaCr3 ? 'checked' : ''}><span>Presentation oliguria or Cr &gt;3 mg/dL</span></label>
              <div class="w-out" style="margin-top:10px" aria-live="polite">
                <span class="w-badge-pill ${level.cls}">${esc(level.txt)}</span>
                <ul class="w-list">${notes.length ? notes.map((n) => `<li>${esc(n)}</li>`).join('') : '<li>Toggle clinical features to review Harrison’s SRC counseling points.</li>'}</ul>
              </div>
            </div>
          </div>
        `;
      } else {
        const cur = CASE_STEPS[stepIdx];
        const chosen = picked !== null ? cur.opts[picked] : null;
        root.innerHTML = `
          <div class="w-tabs" role="group" aria-label="SRC widget mode">
            <button type="button" class="w-chip" data-mode="profiler" aria-pressed="false">Risk &amp; Harbinger Profiler</button>
            <button type="button" class="w-chip" data-mode="case" aria-pressed="true">3-Step Case Walkthrough</button>
          </div>
          <div class="w-case-step">
            <span class="w-kicker">Interactive Vignette · Diagnostic Decisions</span>
            <p style="margin-top:4px">${esc(cur.stem)}</p>
            <div class="w-case-opts">
              ${cur.opts.map((o, i) =>
                `<button type="button" class="btn ${picked === i ? (o.ok ? 'good' : 'bad') : ''}" data-opt="${i}" aria-pressed="${picked === i}">${esc(o.t)}</button>`
              ).join('')}
            </div>
            ${chosen ? `<div class="w-feedback ${chosen.ok ? 'ok' : 'no'}" aria-live="polite">${esc(chosen.f)}</div>` : ''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              ${stepIdx < CASE_STEPS.length - 1 ? `<button type="button" class="btn primary" id="src-next" ${picked === null ? 'disabled' : ''}>Next decision →</button>` : ''}
              <button type="button" class="btn" id="src-reset">Restart case</button>
            </div>
          </div>
        `;
      }

      root.querySelectorAll('[data-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const m = b.dataset.mode;
          mode = m;
          render();
          const f = root.querySelector(`[data-mode="${m}"]`);
          if (f) f.focus();
        });
      });
      root.querySelectorAll('input[data-f]').forEach((el) => {
        el.addEventListener('change', () => {
          const fk = el.dataset.f;
          flags[fk] = el.checked;
          render();
          const f = root.querySelector(`input[data-f="${fk}"]`);
          if (f) f.focus();
        });
      });
      root.querySelectorAll('[data-opt]').forEach((b) => {
        b.addEventListener('click', () => {
          const oi = Number(b.dataset.opt);
          picked = oi;
          render();
          const f = root.querySelector(`[data-opt="${oi}"]`);
          if (f) f.focus();
        });
      });
      const nxt = root.querySelector('#src-next');
      if (nxt) nxt.addEventListener('click', () => { stepIdx += 1; picked = null; render(); });
      const rst = root.querySelector('#src-reset');
      if (rst) rst.addEventListener('click', () => { stepIdx = 0; picked = null; render(); });
    };

    render();
  })();

  /* ------------------------------------------------------------------
     Widget 5: Autoantibody HEp-2 Pattern & Endophenotype Matcher
     ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-antibody-atlas .w-body');
    if (!root) return;

    const ABS = [
      { id: 'A', ab: 'Anti-centromere', pattern: 'Discrete bright nuclear dots', subset: 'Typically lcSSc', tag: 'PAH & Calcinosis', assoc: 'Associated with PAH; calcinosis cutis occurs in up to 40% of SSc patients overall, most commonly long-standing anti-centromere–positive lcSSc. Lower risk of significant ILD and appears protected against SRC. Mutually exclusive with anti-Scl-70.', risk: 'ok' },
      { id: 'B', ab: 'Anti-Scl-70 / Topoisomerase I', pattern: 'Homogeneous-to-fine nuclear', subset: 'High ILD risk (often dcSSc)', tag: 'ILD & Poor Outcome', assoc: 'Highly specific for SSc; mutually exclusive with anti-centromere. Associated with increased risk of clinically significant ILD and poor outcomes.', risk: 'bad' },
      { id: 'C', ab: 'Anti-PM/Scl', pattern: 'Nucleolar (rounded nucleoli)', subset: 'Nucleolar HEp-2 clue', tag: 'Nucleolar Pattern', assoc: 'Nucleolar immunofluorescence may indicate antibodies to PM/Scl, Th/To, or U3-RNP (fibrillarin). Confirm specificity with purified autoantigen immunoassay.', risk: 'warn' },
      { id: 'D', ab: 'Anti-Th/To', pattern: 'Nucleolar (smaller bright clusters)', subset: 'Nucleolar HEp-2 clue', tag: 'Nucleolar Pattern', assoc: 'Shares nucleolar HEp-2 pattern with anti-PM/Scl and anti-fibrillarin/U3-RNP; purified autoantigen immunoassays are needed to confirm specificity.', risk: 'warn' },
      { id: 'E', ab: 'Anti-RNA polymerase III', pattern: 'Speckled nuclear', subset: 'High SRC & cancer risk', tag: 'SRC + Paraneoplastic', assoc: 'Found in up to 50% of scleroderma renal crisis cases. Strongly linked to breast, lung, and ovarian carcinomas and lymphomas clustering near SSc onset.', risk: 'bad' },
      { id: 'F', ab: 'Anti-fibrillarin / U3-RNP', pattern: 'Nucleolar (clumpy/punctate)', subset: 'PAH risk', tag: 'PAH + Nucleolar', assoc: 'Nucleolar pattern clue; specifically listed among antibodies linked to SSc-associated PAH (along with anti-centromere and anti-B23).', risk: 'bad' }
    ];

    const QUIZ = [
      { q: 'Mutually exclusive with anti-Scl-70; discrete nuclear dots (Panel A); lower ILD risk and appears protected against SRC, but associated with PAH and calcinosis.', ans: 'A' },
      { q: 'Speckled HEp-2 pattern (Panel E); seen in up to 50% of SRC cases and closely timed with breast, lung, or ovarian cancer or lymphoma.', ans: 'E' },
      { q: 'Highly specific for SSc; increased risk of significant ILD and poor outcomes (Panel B).', ans: 'B' },
      { q: 'Nucleolar clumpy/punctate pattern (Panel F); explicitly listed alongside anti-centromere and anti-B23 as a PAH risk factor.', ans: 'F' },
      { q: 'Nucleolar rounded staining (Panel C); cannot be separated from Th/To or U3-RNP by IIF alone without purified autoantigen assay.', ans: 'C' }
    ];

    let mode = 'explore';
    let sel = 'A';
    let qIdx = 0;
    let pick = null;
    let score = 0;

    const render = () => {
      if (mode === 'explore') {
        const cur = ABS.find((x) => x.id === sel) || ABS[0];
        root.innerHTML = `
          <div class="w-tabs" role="group" aria-label="Autoantibody lab mode">
            <button type="button" class="w-chip" data-abmode="explore" aria-pressed="true">Explore Panels A–F</button>
            <button type="button" class="w-chip" data-abmode="quiz" aria-pressed="false">Pattern Self-Test</button>
          </div>
          <div class="w-pattern-grid" role="group" aria-label="Select Figure 372-14 panel">
            ${ABS.map((x) =>
              `<button type="button" class="w-chip" data-ab="${x.id}" aria-pressed="${x.id === sel}">Panel ${x.id} · ${esc(x.ab.replace('Anti-', ''))}</button>`
            ).join('')}
          </div>
          <div class="w-out" aria-live="polite">
            <span class="w-kicker">Figure 372-14 · Panel ${cur.id} · ${esc(cur.pattern)}</span>
            <div class="w-big">${esc(cur.ab)}</div>
            <div style="margin:4px 0 8px">
              <span class="w-badge-pill ${cur.risk}">${esc(cur.tag)}</span>
              <span class="w-badge-pill">${esc(cur.subset)}</span>
            </div>
            <p class="w-note" style="margin:0">${esc(cur.assoc)}</p>
          </div>
          <p class="w-note" style="margin-top:8px"><strong>Diagnostic caveat:</strong> Variations in HEp-2 immunostaining are clues only; immunoassays with purified autoantigens are required to confirm antigen specificity.</p>
        `;
      } else {
        const q = QUIZ[qIdx];
        const done = qIdx >= QUIZ.length;
        if (done) {
          root.innerHTML = `
            <div class="w-tabs" role="group" aria-label="Autoantibody lab mode">
              <button type="button" class="w-chip" data-abmode="explore" aria-pressed="false">Explore Panels A–F</button>
              <button type="button" class="w-chip" data-abmode="quiz" aria-pressed="true">Pattern Self-Test</button>
            </div>
            <div class="w-quiz-panel" aria-live="polite">
              <span class="w-kicker">Self-Test Complete</span>
              <div class="w-big">${score} / ${QUIZ.length} matched correctly</div>
              <p class="w-note">Use Panel Explore mode to review any missed pattern and its mutually exclusive partner.</p>
              <button type="button" class="btn primary" id="ab-restart">Try again</button>
            </div>
          `;
        } else {
          const isOk = pick === q.ans;
          const correctAb = ABS.find((x) => x.id === q.ans);
          root.innerHTML = `
            <div class="w-tabs" role="group" aria-label="Autoantibody lab mode">
              <button type="button" class="w-chip" data-abmode="explore" aria-pressed="false">Explore Panels A–F</button>
              <button type="button" class="w-chip" data-abmode="quiz" aria-pressed="true">Pattern Self-Test</button>
            </div>
            <div class="w-quiz-panel">
              <span class="w-kicker">Match ${qIdx + 1} of ${QUIZ.length} · Score: ${score}</span>
              <p style="margin:4px 0 10px">${esc(q.q)}</p>
              <div class="w-pattern-grid">
                ${ABS.map((x) =>
                  `<button type="button" class="btn ${pick !== null ? (x.id === q.ans ? 'good' : (pick === x.id ? 'bad' : '')) : ''}" data-pick="${x.id}" ${pick !== null ? 'disabled' : ''}>Panel ${x.id} · ${esc(x.ab.replace('Anti-', ''))}</button>`
                ).join('')}
              </div>
              ${pick !== null ? `<div class="w-feedback ${isOk ? 'ok' : 'no'}" style="margin-top:8px" aria-live="polite"><strong>${isOk ? 'Correct.' : 'Not quite.'}</strong> Panel ${correctAb.id} (${esc(correctAb.ab)}): ${esc(correctAb.assoc)}</div>` : ''}
              <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
                ${pick !== null ? `<button type="button" class="btn primary" id="ab-next">${qIdx < QUIZ.length - 1 ? 'Next clue →' : 'See score'}</button>` : ''}
              </div>
            </div>
          `;
        }
      }

      root.querySelectorAll('[data-abmode]').forEach((b) => {
        b.addEventListener('click', () => {
          const m = b.dataset.abmode;
          mode = m;
          render();
          const f = root.querySelector(`[data-abmode="${m}"]`);
          if (f) f.focus();
        });
      });
      root.querySelectorAll('[data-ab]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.dataset.ab;
          sel = id;
          render();
          const f = root.querySelector(`[data-ab="${id}"]`);
          if (f) f.focus();
        });
      });
      root.querySelectorAll('[data-pick]').forEach((b) => {
        b.addEventListener('click', () => {
          pick = b.dataset.pick;
          if (pick === QUIZ[qIdx].ans) score += 1;
          render();
        });
      });
      const next = root.querySelector('#ab-next');
      if (next) next.addEventListener('click', () => { qIdx += 1; pick = null; render(); });
      const restart = root.querySelector('#ab-restart');
      if (restart) restart.addEventListener('click', () => { qIdx = 0; pick = null; score = 0; render(); });
    };

    render();
  })();
});
