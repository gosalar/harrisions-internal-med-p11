/* Slide Lab widgets for ch363-s2 (Urticaria, Angioedema & Allergic Rhinitis).
   All logic and clinical facts come strictly from .work/ch363/ch363-s2/section.md and Fig. 363-4. */

Site.ready(() => {
  const esc = Site.esc || ((s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c])));

  /* -------------------------------------------------------------------------
     Widget 1: Urticaria & Bradykinin Angioedema Therapy Selector
     ------------------------------------------------------------------------- */
  const initUrticariaHaeLab = () => {
    const root = document.querySelector('#w-urticaria-hae-lab .w-body');
    if (!root) return;

    const scenarios = {
      'urt-1': {
        label: 'Most urticarias (first-line)',
        axis: 'histamine',
        target: 'h1',
        summary: 'Attenuate urtication and pruritus with nonsedating or low-sedating H₁ blockade.',
        items: [
          { cls: 'is-good', tag: 'First-line', text: 'Loratadine, fexofenadine (long-acting, nonsedating), or cetirizine (low-sedating); may increase up to four times daily dosing.' },
          { cls: '', tag: 'Add-on if inadequate', text: 'Conventional-dose H₂ antagonist (ranitidine [withdrawn Apr 2020; reformulated FDA-approved Nov 2025] or famotidine) and CysLT₁ antagonist (montelukast 10 mg daily) per some guidelines.' },
          { cls: 'is-avoid', tag: 'Avoid', text: 'Topical glucocorticoids (no value); systemic glucocorticoids generally avoided in idiopathic, allergen-induced, or inducible urticarias due to long-term toxicity.' },
          { cls: 'is-caution', tag: 'Caution', text: 'Earlier-generation H₁ agents (diphenhydramine) cause sedation, psychomotor impairment, and anticholinergic effects (visual disturbance, urinary retention, constipation).' }
        ]
      },
      'urt-refrac': {
        label: 'Chronic urticaria failing H₁',
        axis: 'histamine',
        target: 'ige',
        summary: 'Escalate past first-line H₁ antihistamines while minimizing sedating agents and chronic steroids.',
        items: [
          { cls: 'is-good', tag: 'Next line', text: 'Omalizumab (monoclonal anti-IgE antibody) for chronic urticaria failing first-line options.' },
          { cls: 'is-caution', tag: 'Older / less effective', text: 'Doxepin, cyproheptadine, or hydroxyzine — effective when H₁ antihistamines fail, but less effective than omalizumab and sedating.' },
          { cls: '', tag: 'Severe CSU / Btk inhibitor', text: 'Cyclosporine is efficacious for severe, poorly responsive chronic spontaneous urticaria. Phase III trial data of remibrutinib (Btk inhibitor) showed promise in H₁-resistant CSU (FDA-approved Sept 2025 for CSU; Oct 2026 for symptomatic dermographism).' },
          { cls: '', tag: 'Low evidence', text: 'Refractory CSU is sometimes treated with calcineurin inhibitors or hydroxychloroquine, though evidence is lacking.' }
        ]
      },
      'urt-vasc': {
        label: 'Pressure / vasculitic / debilitating',
        axis: 'histamine',
        target: 'steroid',
        summary: 'Specific phenotypes warrant systemic glucocorticoids and targeted steroid-sparing agents.',
        items: [
          { cls: 'is-good', tag: 'Indicated', text: 'Systemic glucocorticoids are useful in pressure urticaria, vasculitic urticaria (especially with eosinophil prominence), idiopathic angioedema ± urticaria, poorly responsive chronic urticaria, and any debilitating disease.' },
          { cls: '', tag: 'Persistent vasculitic', text: 'Add hydroxychloroquine, dapsone, or colchicine before or along with systemic glucocorticoids.' },
          { cls: 'is-avoid', tag: 'No value', text: 'Topical glucocorticoids offer no value.' }
        ]
      },
      'hae-proph': {
        label: 'HAE long-term prophylaxis',
        axis: 'bradykinin',
        target: 'c1inh-kal',
        summary: 'Prevent bradykinin-mediated attacks by replacing C1INH or blocking plasma kallikrein.',
        items: [
          { cls: 'is-good', tag: 'Approved prophylaxis', text: 'Plasma-derived C1INH protein infusion, lanadelumab (monoclonal anti-plasma kallikrein antibody), or berotralstat (small-molecule plasma kallikrein inhibitor).' },
          { cls: '', tag: 'Older / lower cost', text: 'Attenuated androgens stimulate production by the normal gene of functional C1INH.' }
        ]
      },
      'hae-preop': {
        label: 'HAE preoperative prophylaxis',
        axis: 'bradykinin',
        target: 'c1inh-kal',
        summary: 'Screen thrombotic and atherosclerotic history before selecting antifibrinolytic prophylaxis.',
        items: [
          { cls: 'is-caution', tag: 'Conditional', text: 'ε-Aminocaproic acid (antifibrinolytic) may be used for preoperative prophylaxis — contraindicated in thrombotic tendencies or arterial atherosclerosis.', thrombFlag: true },
          { cls: 'is-good', tag: 'Approved prophylaxis', text: 'Plasma-derived C1INH protein, lanadelumab, and berotralstat prevent HAE attacks without the antifibrinolytic contraindication.' }
        ]
      },
      'hae-acute': {
        label: 'Acute HAE attack',
        axis: 'bradykinin',
        target: 'b2',
        summary: 'Abort acute swelling via C1INH replacement, kallikrein inhibition, or B₂ receptor blockade.',
        items: [
          { cls: 'is-good', tag: 'Targeted rescue', text: 'Plasma-derived or recombinant C1INH protein, icatibant (bradykinin 2 receptor antagonist), or ecallantide (kallikrein inhibitor).' },
          { cls: 'is-caution', tag: 'Fallback only', text: 'Fresh frozen plasma infusion may be used when newer modalities are unavailable.', ffpFlag: true }
        ]
      },
      'ace-angio': {
        label: 'ACE-I angioedema / Acquired C1INH',
        axis: 'bradykinin',
        target: 'b2',
        summary: 'Separate acquired C1INH deficiency from ACE inhibitor–induced angioedema.',
        items: [
          { cls: 'is-caution', tag: 'ACE-I angioedema', text: 'Published studies are conflicting on the efficacy of bradykinin 2 receptor antagonists and C1INH protein.' },
          { cls: 'is-good', tag: 'Acquired C1INH', text: 'Treatment of the underlying autoimmune disease or malignancy is indicated.' }
        ]
      }
    };

    const keys = Object.keys(scenarios);
    let current = 'urt-1';
    let hasThromb = false;
    let noNewer = false;

    const makeSvg = () => `
      <div class="w-svg-wrap">
        <svg class="w-svg" viewBox="0 0 360 218" role="img" aria-label="Target diagram comparing mast-cell histamine pathways and C1INH-kallikrein-bradykinin pathways">
          <rect id="uh-box-hist" x="10" y="10" width="160" height="198" rx="2" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
          <text x="90" y="29" text-anchor="middle" font-size="11" font-weight="600">HISTAMINE / MAST CELL</text>

          <rect id="uh-n-ige" x="22" y="42" width="136" height="40" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <text x="90" y="60" text-anchor="middle" font-size="11" font-weight="600">IgE &amp; Btk Axis</text>
          <text x="90" y="75" text-anchor="middle" font-size="10">Omalizumab · Remibrutinib</text>

          <path d="M90 82 V96" stroke="var(--line-strong)" stroke-width="1.5"/>

          <rect id="uh-n-h1" x="22" y="96" width="136" height="44" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <text x="90" y="114" text-anchor="middle" font-size="11" font-weight="600">H₁ / H₂ / CysLT₁</text>
          <text x="90" y="130" text-anchor="middle" font-size="10">H₁ up to 4×/day</text>

          <rect id="uh-n-steroid" x="22" y="152" width="136" height="44" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <text x="90" y="170" text-anchor="middle" font-size="11" font-weight="600">Immune / Vasculitic</text>
          <text x="90" y="186" text-anchor="middle" font-size="10">Systemic GC · HCQ · Dapsone</text>

          <rect id="uh-box-bk" x="190" y="10" width="160" height="198" rx="2" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>
          <text x="270" y="29" text-anchor="middle" font-size="11" font-weight="600">BRADYKININ / C1INH</text>

          <rect id="uh-n-c1inh-kal" x="202" y="42" width="136" height="58" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <text x="270" y="60" text-anchor="middle" font-size="11" font-weight="600">C1INH &amp; Kallikrein</text>
          <text x="270" y="75" text-anchor="middle" font-size="10">C1INH · Lanadelumab</text>
          <text x="270" y="90" text-anchor="middle" font-size="10">Berotralstat · Ecallantide</text>

          <path d="M270 100 V116" stroke="var(--line-strong)" stroke-width="1.5"/>

          <rect id="uh-n-b2" x="202" y="116" width="136" height="44" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <text x="270" y="135" text-anchor="middle" font-size="11" font-weight="600">Bradykinin B₂ Rec.</text>
          <text x="270" y="150" text-anchor="middle" font-size="10">Icatibant (acute attack)</text>

          <rect id="uh-n-ffp" x="202" y="170" width="136" height="28" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
          <text x="270" y="188" text-anchor="middle" font-size="10" font-weight="600">FFP / Treat underlying</text>
        </svg>
      </div>`;

    root.innerHTML = `
      <p class="w-subhead">1. Select clinical scenario</p>
      <div class="w-choices" role="group" aria-label="Urticaria and angioedema scenarios">
        ${keys.map((k) => `<button type="button" data-sc="${esc(k)}" aria-pressed="${k === current}">${esc(scenarios[k].label)}</button>`).join('')}
      </div>
      <div class="w-check-row">
        <label class="w-check"><input type="checkbox" id="uh-thromb"><span>Thrombotic tendency / arterial atherosclerosis</span></label>
        <label class="w-check"><input type="checkbox" id="uh-nonewer"><span>Newer HAE agents unavailable</span></label>
      </div>
      <div class="w-split" style="margin-top:12px;">
        <div class="w-out" aria-live="polite">
          <div class="w-big" id="uh-title"></div>
          <p class="w-note" id="uh-summary" style="margin-top:4px;"></p>
          <ul class="w-drug-list" id="uh-list"></ul>
        </div>
        <div>
          ${makeSvg()}
          <p class="w-note" style="margin-top:6px;">Highlighted box marks the active mediator target described in this section.</p>
        </div>
      </div>`;

    const titleEl = root.querySelector('#uh-title');
    const summaryEl = root.querySelector('#uh-summary');
    const listEl = root.querySelector('#uh-list');
    const thrombEl = root.querySelector('#uh-thromb');
    const nonewerEl = root.querySelector('#uh-nonewer');
    const buttons = Array.from(root.querySelectorAll('button[data-sc]'));

    const nodeIds = ['uh-n-ige', 'uh-n-h1', 'uh-n-steroid', 'uh-n-c1inh-kal', 'uh-n-b2', 'uh-n-ffp'];

    const render = () => {
      const sc = scenarios[current];
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sc === current)));
      titleEl.textContent = sc.label;
      summaryEl.textContent = sc.summary;

      const items = sc.items.map((it) => {
        let cls = it.cls;
        let tag = it.tag;
        let text = it.text;
        if (it.thrombFlag && hasThromb) {
          cls = 'is-avoid';
          tag = 'CONTRAINDICATED';
          text = 'ε-Aminocaproic acid MUST NOT be used here: contraindicated in thrombotic tendencies or arterial atherosclerosis.';
        }
        if (it.ffpFlag && noNewer) {
          cls = 'is-good';
          tag = 'Resource-limited option';
          text = 'Fresh frozen plasma infusion can be used for acute HAE attacks when newer modalities (C1INH, icatibant, ecallantide) are unavailable.';
        }
        return `<li class="w-drug-item ${cls}"><span class="w-tag">${esc(tag)}</span><br>${esc(text)}</li>`;
      });

      if (current === 'hae-acute' && hasThromb && !noNewer) {
        items.push(`<li class="w-drug-item is-caution"><span class="w-tag">Note</span><br>Thrombotic/atherosclerotic status specifically contraindicates ε-aminocaproic acid preoperative prophylaxis.</li>`);
      }

      listEl.innerHTML = items.join('');

      nodeIds.forEach((id) => {
        const el = root.querySelector(`#${id}`);
        if (!el) return;
        el.setAttribute('fill', 'var(--surface)');
        el.setAttribute('stroke', 'var(--line-strong)');
        el.setAttribute('stroke-width', '1.5');
      });

      const activeId = (current === 'hae-acute' && noNewer) ? 'uh-n-ffp' : `uh-n-${sc.target}`;
      const activeEl = root.querySelector(`#${activeId}`);
      if (activeEl) {
        activeEl.setAttribute('fill', 'var(--accent-soft)');
        activeEl.setAttribute('stroke', 'var(--accent)');
        activeEl.setAttribute('stroke-width', '2.5');
      }

      const histBox = root.querySelector('#uh-box-hist');
      const bkBox = root.querySelector('#uh-box-bk');
      if (histBox && bkBox) {
        histBox.setAttribute('stroke', sc.axis === 'histamine' ? 'var(--accent)' : 'var(--line)');
        histBox.setAttribute('stroke-width', sc.axis === 'histamine' ? '2' : '1.2');
        bkBox.setAttribute('stroke', sc.axis === 'bradykinin' ? 'var(--accent)' : 'var(--line)');
        bkBox.setAttribute('stroke-width', sc.axis === 'bradykinin' ? '2' : '1.2');
      }
    };

    buttons.forEach((b) => {
      b.addEventListener('click', () => {
        current = b.dataset.sc;
        render();
      });
    });
    thrombEl.addEventListener('change', () => {
      hasThromb = thrombEl.checked;
      render();
    });
    nonewerEl.addEventListener('change', () => {
      noNewer = nonewerEl.checked;
      render();
    });

    render();
  };

  initUrticariaHaeLab();

  /* -------------------------------------------------------------------------
     Widget 2: Pollination Calendar & Nonallergic Mimic Classifier
     ------------------------------------------------------------------------- */
  const initRhinitisDxLab = () => {
    const root = document.querySelector('#w-rhinitis-dx-lab .w-body');
    if (!root) return;

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    // Half-month coordinates on 0..12 scale from temperate North America text:
    // Trees: March through May (2..5). Early tree pollination with climate change (1..5).
    // Grasses: June and early July (5..6.5).
    // Weeds: mid-August to early October (7.5..9.5). Prolonged ragweed with delayed frost (7.5..10.5).
    // Perennial (dust mites, dander, cockroach, indoor molds): 0..12.

    const cases = [
      {
        stem: 'A 46-year-old develops persistent nasal obstruction, loss of smell (anosmia), chronic sinusitis, and abundant eosinophils in nasal discharge; skin and serum allergen-specific IgE tests are negative.',
        options: ['NARES', 'Vasomotor rhinitis', 'Gustatory rhinitis', 'Allergic rhinitis'],
        answer: 0,
        explain: 'Perennial nonallergic rhinitis with eosinophilia syndrome (NARES) affects middle decades with obstruction, anosmia, chronic sinusitis, and eosinophilic nasal discharge without allergen sensitization.'
      },
      {
        stem: 'A 38-year-old gets watery rhinorrhea and congestion on exposure to strong chemical odors, temperature and humidity shifts, and posture changes. Nasal biopsy lacks tissue eosinophilia and IgE testing is negative.',
        options: ['NARES', 'Rhinitis medicamentosa', 'Vasomotor rhinitis', 'Atrophic rhinitis'],
        answer: 2,
        explain: 'Vasomotor (perennial nonallergic) rhinitis reflects heightened nasopharyngeal reactivity to nonspecific stimuli without tissue eosinophilia or an allergic etiology.'
      },
      {
        stem: 'A 52-year-old notes profuse watery rhinorrhea consistently during meals and after drinking alcohol, without itching or seasonal pattern.',
        options: ['Hormonal rhinitis', 'Gustatory rhinitis', 'Perennial allergic rhinitis', 'Systemic drug effect'],
        answer: 1,
        explain: 'Gustatory rhinitis is triggered by cholinergic activation during eating or alcohol ingestion.'
      },
      {
        stem: 'A 31-year-old used an over-the-counter topical oxymetazoline nasal spray daily for 3 weeks to relieve congestion and now experiences worsening rebound obstruction.',
        options: ['Rhinitis medicamentosa', 'NARES', 'Foreign body', 'Pollen-associated food syndrome'],
        answer: 0,
        explain: 'Prolonged topical use of α-adrenergic nasal sprays (such as phenylephrine or oxymetazoline for 7–14 days) causes rebound rhinitis (rhinitis medicamentosa).'
      },
      {
        stem: 'A 60-year-old experiences persistent nasal stuffiness that began after starting therapy for hypertension and benign prostatic symptoms (ACE inhibitor and α₁-adrenergic antagonist), with no sneezing or ocular pruritus.',
        options: ['Perennial allergic rhinitis', 'Systemic medication–induced rhinitis', 'Vasomotor rhinitis', 'Infectious sinusitis'],
        answer: 1,
        explain: 'Systemic agents linked to rhinitis include β-blockers, ACE inhibitors, hydralazine, α₁-antagonists, estrogens, progesterone, NSAIDs, gabapentin, PDE-5 inhibitors, and psychotropics (risperidone, chlorpromazine, amitriptyline).'
      },
      {
        stem: 'A 4-year-old presents with persistent unilateral purulent nasal discharge and local neutrophilia on nasal smear.',
        options: ['Seasonal allergic rhinitis', 'NARES', 'Structural defect / foreign body / infection', 'Gustatory rhinitis'],
        answer: 2,
        explain: 'Nasal foreign bodies in children and structural defects must be excluded; local neutrophilia in nasal secretions implies infection rather than uncomplicated allergic rhinitis.'
      }
    ];

    let mode = 'calendar';
    let monthIdx = 4; // May (0-indexed)
    let climateShift = false;
    let caseIdx = 0;
    let score = 0;
    const answered = new Array(cases.length).fill(null);

    root.innerHTML = `
      <div class="w-mode-bar">
        <div class="w-choices" role="group" aria-label="Explorer mode">
          <button type="button" data-mode="calendar" aria-pressed="true">Pollination Calendar</button>
          <button type="button" data-mode="mimic" aria-pressed="false">Classify the Mimic (6 cases)</button>
        </div>
      </div>
      <div id="dx-view-calendar">
        <div class="w-row">
          <label for="dx-month">Month (temperate North America)</label>
          <output id="dx-month-out" for="dx-month">May</output>
          <input id="dx-month" type="range" min="0" max="11" step="1" value="4">
        </div>
        <label class="w-check" style="margin-bottom:10px;"><input type="checkbox" id="dx-climate"><span>Show climate-change shift noted in text (early trees, prolonged ragweed)</span></label>
        <div class="w-svg-wrap">
          <svg class="w-svg" viewBox="0 0 384 180" role="img" aria-label="Temperate North America pollination calendar showing Trees (March-May), Grasses (June-early July), Weeds (mid-August-early October), and Perennial indoor allergens (all year)">
            <g id="dx-grid"></g>
            <g id="dx-bars"></g>
            <line id="dx-cursor" x1="0" y1="22" x2="0" y2="154" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
          </svg>
        </div>
        <div class="w-out" style="margin-top:10px;" aria-live="polite">
          <div class="w-big" id="dx-cal-title"></div>
          <p class="w-note" id="dx-cal-note" style="margin-top:4px;"></p>
        </div>
      </div>
      <div id="dx-view-mimic" hidden>
        <div class="w-crumb-bar" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <span class="w-subhead" id="dx-progress" style="margin:0;">Case 1 of 6</span>
          <span class="w-subhead" id="dx-score" style="margin:0;">Score: 0 / 6</span>
        </div>
        <div class="w-case-card">
          <p class="w-case-stem" id="dx-stem"></p>
          <div class="w-choices" id="dx-opts" role="group" aria-label="Diagnosis options"></div>
        </div>
        <div class="w-feedback" id="dx-fb" hidden aria-live="polite"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="btn" id="dx-prev">Previous</button>
          <button type="button" class="btn primary" id="dx-next">Next case</button>
          <button type="button" class="btn" id="dx-reset">Reset score</button>
        </div>
      </div>`;

    const calView = root.querySelector('#dx-view-calendar');
    const mimicView = root.querySelector('#dx-view-mimic');
    const modeBtns = Array.from(root.querySelectorAll('button[data-mode]'));

    const monthInput = root.querySelector('#dx-month');
    const monthOut = root.querySelector('#dx-month-out');
    const climateEl = root.querySelector('#dx-climate');
    const gridEl = root.querySelector('#dx-grid');
    const barsEl = root.querySelector('#dx-bars');
    const cursorEl = root.querySelector('#dx-cursor');
    const calTitle = root.querySelector('#dx-cal-title');
    const calNote = root.querySelector('#dx-cal-note');

    const progressEl = root.querySelector('#dx-progress');
    const scoreEl = root.querySelector('#dx-score');
    const stemEl = root.querySelector('#dx-stem');
    const optsEl = root.querySelector('#dx-opts');
    const fbEl = root.querySelector('#dx-fb');
    const prevBtn = root.querySelector('#dx-prev');
    const nextBtn = root.querySelector('#dx-next');
    const resetBtn = root.querySelector('#dx-reset');

    const xLeft = 78;
    const width = 294;
    const colW = width / 12;

    const renderCalendar = () => {
      monthOut.textContent = months[monthIdx];
      let gridHtml = '';
      for (let i = 0; i < 12; i++) {
        const x = xLeft + i * colW;
        gridHtml += `<line x1="${x.toFixed(1)}" y1="22" x2="${x.toFixed(1)}" y2="154" stroke="var(--line)" stroke-width="1"/>`;
        gridHtml += `<text x="${(x + colW / 2).toFixed(1)}" y="16" text-anchor="middle" font-size="9">${months[i]}</text>`;
      }
      gridHtml += `<line x1="${(xLeft + width).toFixed(1)}" y1="22" x2="${(xLeft + width).toFixed(1)}" y2="154" stroke="var(--line)" stroke-width="1"/>`;
      gridEl.innerHTML = gridHtml;

      const xAt = (m) => xLeft + Math.max(0, Math.min(12, m)) * colW;
      const treeStart = climateShift ? 1.3 : 2;
      const weedEnd = climateShift ? 10.6 : 9.3;

      const bands = [
        { label: 'Trees', y: 34, s: 2, e: 5, shiftS: treeStart, shiftE: 5, fill: 'var(--good)', soft: 'var(--good-soft)' },
        { label: 'Grasses', y: 66, s: 5, e: 6.5, shiftS: 5, shiftE: 6.5, fill: 'var(--warn)', soft: 'var(--warn-soft)' },
        { label: 'Weeds', y: 98, s: 7.5, e: 9.3, shiftS: 7.5, shiftE: weedEnd, fill: 'var(--accent)', soft: 'var(--accent-soft)' },
        { label: 'Perennial', y: 130, s: 0, e: 12, shiftS: 0, shiftE: 12, fill: 'var(--info)', soft: 'var(--info-soft)' }
      ];

      barsEl.innerHTML = bands.map((b) => {
        const sx = xAt(b.s);
        const w = Math.max(0, xAt(b.e) - sx);
        let extra = '';
        if (climateShift && b.shiftS < b.s) {
          const ex = xAt(b.shiftS);
          const ew = Math.max(0, sx - ex);
          extra = `<rect x="${ex.toFixed(1)}" y="${b.y}" width="${ew.toFixed(1)}" height="18" fill="${b.soft}" stroke="${b.fill}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
        }
        if (climateShift && b.shiftE > b.e) {
          const ex = xAt(b.e);
          const ew = Math.max(0, xAt(b.shiftE) - ex);
          extra = `<rect x="${ex.toFixed(1)}" y="${b.y}" width="${ew.toFixed(1)}" height="18" fill="${b.soft}" stroke="${b.fill}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
        }
        return `<text x="6" y="${b.y + 13}" font-size="11" font-weight="600">${b.label}</text>${extra}<rect x="${sx.toFixed(1)}" y="${b.y}" width="${w.toFixed(1)}" height="18" fill="${b.fill}" opacity="0.88"/>`;
      }).join('');

      const cx = xLeft + (monthIdx + 0.5) * colW;
      cursorEl.setAttribute('x1', cx.toFixed(1));
      cursorEl.setAttribute('x2', cx.toFixed(1));

      const mMid = monthIdx + 0.5;
      const active = [];
      if (mMid >= treeStart && mMid <= 5) active.push(mMid < 2 ? 'Trees (earlier onset with climate change)' : 'Trees (March–May)');
      if (mMid >= 5 && mMid <= 6.5) active.push('Grasses (June–early July)');
      if (mMid >= 7.5 && mMid <= weedEnd) active.push(mMid > 9.3 ? 'Ragweed (prolonged by delayed first frost)' : 'Weeds (mid-August–early October)');

      calTitle.textContent = active.length
        ? `${months[monthIdx]}: ${active.join(' + ')}`
        : `${months[monthIdx]}: Perennial indoor allergens predominate`;
      calNote.textContent = 'Year-round perennial culprits: animal dander, cockroach fecal cysteine proteases, dust mites (Dermatophagoides farinae and D. pteronyssinus), and mold spores (climate-dependent). High CO₂ also increases ragweed and timothy grass pollen production in laboratory studies.';
    };

    const renderMimic = () => {
      const c = cases[caseIdx];
      progressEl.textContent = `Case ${caseIdx + 1} of ${cases.length}`;
      scoreEl.textContent = `Score: ${score} / ${cases.length}`;
      stemEl.textContent = c.stem;

      const prevChoice = answered[caseIdx];
      optsEl.innerHTML = c.options.map((opt, idx) =>
        `<button type="button" data-opt="${idx}" aria-pressed="${prevChoice === idx}">${esc(opt)}</button>`
      ).join('');

      optsEl.querySelectorAll('button[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.opt);
          const alreadyCorrect = answered[caseIdx] === c.answer;
          answered[caseIdx] = idx;
          if (!alreadyCorrect && idx === c.answer) score += 1;
          else if (alreadyCorrect && idx !== c.answer) score = Math.max(0, score - 1);
          renderMimic();
        });
      });

      if (prevChoice === null) {
        fbEl.hidden = true;
        fbEl.className = 'w-feedback';
      } else {
        const ok = prevChoice === c.answer;
        fbEl.hidden = false;
        fbEl.className = `w-feedback ${ok ? 'ok' : 'no'}`;
        fbEl.textContent = `${ok ? 'Correct — ' : `Not quite (best match: ${c.options[c.answer]}) — `}${c.explain}`;
      }

      prevBtn.disabled = caseIdx === 0;
      nextBtn.disabled = caseIdx === cases.length - 1;
    };

    const setMode = (next) => {
      mode = next;
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
      calView.hidden = mode !== 'calendar';
      mimicView.hidden = mode !== 'mimic';
      if (mode === 'calendar') renderCalendar();
      else renderMimic();
    };

    modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
    monthInput.addEventListener('input', () => {
      monthIdx = Math.max(0, Math.min(11, Number(monthInput.value) || 0));
      renderCalendar();
    });
    climateEl.addEventListener('change', () => {
      climateShift = climateEl.checked;
      renderCalendar();
    });
    prevBtn.addEventListener('click', () => { caseIdx = Math.max(0, caseIdx - 1); renderMimic(); });
    nextBtn.addEventListener('click', () => { caseIdx = Math.min(cases.length - 1, caseIdx + 1); renderMimic(); });
    resetBtn.addEventListener('click', () => {
      score = 0;
      caseIdx = 0;
      for (let i = 0; i < answered.length; i++) answered[i] = null;
      renderMimic();
    });

    setMode('calendar');
  };

  initRhinitisDxLab();

  /* -------------------------------------------------------------------------
     Widget 3: Interactive Rhinitis Algorithm (Fig. 363-4) & Safety Screener
     ------------------------------------------------------------------------- */
  const initRhinitisAlgo = () => {
    const root = document.querySelector('#w-rhinitis-algo .w-body');
    if (!root) return;

    const nodes = {
      start: {
        step: 'Entry Decision',
        q: 'Symptoms > 4 weeks?',
        note: 'Persistent is defined as >4 days per week for >4 weeks; moderate/severe means abnormal sleep, impaired daily activities (school, work, sport, leisure), and/or troublesome symptoms.',
        choices: [
          { label: 'Yes — Chronic (>4 weeks)', next: 'chronic_meds' },
          { label: 'No — Acute (≤4 weeks)', next: 'acute_inf' }
        ]
      },
      chronic_meds: {
        step: 'Chronic Pathway · Step 1',
        q: 'After excluding medication-induced rhinitis, are anatomic defects, polyps, foreign body, or sinusitis present?',
        note: 'Systemic agents to exclude: β-blockers, ACE inhibitors, hydralazine, α₁-antagonists, estrogens, progesterone, NSAIDs, gabapentin, PDE-5 inhibitors, risperidone, chlorpromazine, amitriptyline; also topical rhinitis medicamentosa.',
        choices: [
          { label: 'Yes — Structural / polyps / foreign body / sinusitis', next: 'chronic_ent' },
          { label: 'No — None present', next: 'allergy_eval' }
        ]
      },
      chronic_ent: {
        step: 'Chronic Endpoint · Structural / Sinusitis',
        q: 'Treat medically & refer to ENT',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Action', text: 'Treat medically and refer to ENT.' },
          { cls: 'is-caution', tag: 'Chronic sinusitis', text: 'If chronic sinusitis is present, consider immune deficiency evaluation.' }
        ]
      },
      acute_inf: {
        step: 'Acute Pathway · Step 1',
        q: 'Are infectious symptoms present?',
        note: 'Local neutrophilia on nasal smear also implies infection rather than uncomplicated allergic rhinitis.',
        choices: [
          { label: 'Yes — Infectious symptoms', next: 'acute_treat_inf' },
          { label: 'No — Noninfectious', next: 'acute_hx' }
        ]
      },
      acute_treat_inf: {
        step: 'Acute Endpoint · Infection',
        q: 'Treat as infection (viral vs bacterial)',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Action', text: 'Manage as an upper respiratory infection (viral vs bacterial).' }
        ]
      },
      acute_hx: {
        step: 'Acute Pathway · Step 2',
        q: 'Is there an allergic rhinitis history?',
        choices: [
          { label: 'Yes — Prior allergic rhinitis history', next: 'acute_ar_bridge' },
          { label: 'No — No allergic rhinitis history', next: 'acute_excl_bridge' }
        ]
      },
      acute_ar_bridge: {
        step: 'Acute → Allergic Rhinitis Branch',
        q: 'Treat as allergic rhinitis; (+) intranasal cromolyn (preventive)',
        note: 'In Figure 363-4, this node loops directly into the Allergic rhinitis branch (environmental allergen control → severity steps).',
        choices: [
          { label: 'Continue to Allergic rhinitis management', next: 'ar_control' }
        ]
      },
      acute_excl_bridge: {
        step: 'Acute → Allergy Evaluation',
        q: 'Exclude foreign body and anatomic defect',
        note: 'In Figure 363-4, once foreign body and anatomic defects are excluded, this node loops directly into Allergy evaluation.',
        choices: [
          { label: 'Continue to Allergy evaluation', next: 'allergy_eval' }
        ]
      },
      allergy_eval: {
        step: 'Allergy Evaluation',
        q: 'History / skin test or blood test for allergen-specific IgE (+ assess for asthma). Specific allergen identified?',
        note: 'Up to 50% of patients with allergic rhinitis manifest asthma; puncture/prick test uses 1:10–1:20 w/v and serum ELISA has high specificity with lower sensitivity.',
        choices: [
          { label: 'Yes — Specific allergen identified (Allergic rhinitis)', next: 'ar_control' },
          { label: 'No — No specific allergen identified (Non-allergic rhinitis)', next: 'nar_step1' }
        ]
      },
      ar_control: {
        step: 'Allergic Rhinitis · Severity Split',
        q: 'Start environmental allergen control. How severe and frequent are the symptoms?',
        note: 'Allergen avoidance is most cost-effective, though feasible mainly for animal dander and possibly dust mites.',
        choices: [
          { label: 'Mild intermittent symptoms', next: 'ar_mild' },
          { label: 'Severe intermittent or mild/moderate persistent symptoms', next: 'ar_mod' }
        ]
      },
      ar_mild: {
        step: 'Allergic Rhinitis · Mild Intermittent',
        q: 'Mild intermittent allergic rhinitis regimen',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'First-line options', text: 'Oral or intranasal antihistamines, + decongestants, or intranasal glucocorticoids.' },
          { cls: '', tag: 'Short-term prevention', text: 'Text also notes intranasal cromolyn sodium for short-term prevention (continuous in season or PRN before known exposure).' },
          { cls: 'is-caution', tag: 'Decongestant check', text: 'Pseudoephedrine and topical α-adrenergic sprays carry specific safety flags — check comorbidity screener below.', pseudoFlag: true }
        ]
      },
      ar_mod: {
        step: 'Allergic Rhinitis · Severe Intermittent / Mild–Moderate Persistent',
        q: 'Intranasal glucocorticoids (+ antihistamines [inhaled or oral], + oral pseudoephedrine if needed); consider nasal saline and intranasal cromolyn. Next scenario?',
        note: 'Intranasal high-potency glucocorticoids achieve up to 70% overall symptom relief, including congestion and ocular symptoms.',
        choices: [
          { label: 'Symptoms controlled / step down as permitted', next: 'ar_controlled' },
          { label: 'Persistent rhinorrhea', next: 'ar_rhinorrhea' },
          { label: 'Persistent / uncontrolled symptoms', next: 'ar_uncontrolled' }
        ]
      },
      ar_controlled: {
        step: 'Allergic Rhinitis · Maintenance',
        q: 'Continue controller & step down as symptoms permit',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Maintenance', text: 'Stepwise medical management with treatment stepdown as symptoms permit. For concomitant allergic conjunctivitis, topical ocular antihistamines (olopatadine, azelastine, ketotifen, epinastine) outperform oral antihistamines.' },
          { cls: '', tag: 'If pseudoephedrine considered', text: 'Review comorbidity screener below before combining oral pseudoephedrine.', pseudoFlag: true }
        ]
      },
      ar_rhinorrhea: {
        step: 'Allergic Rhinitis · Persistent Rhinorrhea',
        q: 'Add intranasal ipratropium bromide',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Add-on', text: 'Intranasal ipratropium bromide (topical anticholinergic effective for reducing rhinorrhea).' },
          { cls: '', tag: 'Baseline therapy', text: 'Maintain intranasal glucocorticoids (+ antihistamines if needed). Screen pseudoephedrine below.', pseudoFlag: true }
        ]
      },
      ar_uncontrolled: {
        step: 'Allergic Rhinitis · Persistent / Uncontrolled',
        q: 'Escalate to specialist & biologic/immunotherapy options',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Immunotherapy', text: 'Consider allergen-specific immunotherapy (SCIT 3–5 yr or tablet SLIT for dust mite, timothy/northern grasses, or short ragweed) if IgE-confirmed.', itFlag: true },
          { cls: 'is-caution', tag: 'Omalizumab', text: 'If associated with severe asthma or chronic urticaria, consider omalizumab (note: omalizumab is not currently approved for allergic rhinitis alone).' },
          { cls: '', tag: 'Short rescue', text: 'Oral glucocorticoid burst (per Fig. 363-4).' }
        ]
      },
      nar_step1: {
        step: 'Non-allergic Rhinitis · Step 1',
        q: 'Start topical intranasal antihistamines and/or intranasal glucocorticoids. Response?',
        note: 'Nasal antihistamines (azelastine, olopatadine) may benefit nonallergic rhinitis, though dysgeusia can occur.',
        choices: [
          { label: 'Adequate response — continue & monitor', next: 'nar_ok' },
          { label: 'No response or moderate/severe symptoms', next: 'nar_step2' }
        ]
      },
      nar_ok: {
        step: 'Non-allergic Rhinitis · Controlled',
        q: 'Continue topical intranasal antihistamine and/or glucocorticoid',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Controlled', text: 'Maintain lowest effective topical regimen and monitor for local irritation (rare fungal overgrowth) or dysgeusia.' }
        ]
      },
      nar_step2: {
        step: 'Non-allergic Rhinitis · Step 2',
        q: 'Oral pseudoephedrine or intranasal decongestants. Persistent rhinorrhea or inadequate response?',
        note: 'Topical α-adrenergic sprays (phenylephrine, oxymetazoline) are limited by rebound rhinitis (7- to 14-day use → rhinitis medicamentosa) and hypertension.',
        choices: [
          { label: 'Persistent rhinorrhea (Add-on therapy)', next: 'nar_ipratropium' },
          { label: 'Continue without persistent rhinorrhea — check safety', next: 'nar_decong_end' }
        ]
      },
      nar_decong_end: {
        step: 'Non-allergic Rhinitis · Decongestant Safety Check',
        q: 'Verify decongestant limits & screen contraindications',
        terminal: true,
        items: [
          { cls: 'is-caution', tag: 'Decongestants', text: 'Oral pseudoephedrine or short-course intranasal decongestants only if no contraindications (screen below) and avoiding 7–14 day rebound rhinitis.', pseudoFlag: true },
          { cls: '', tag: 'If inadequate response', text: 'Proceed to ENT evaluation (add-on bracket in Fig. 363-4).' }
        ]
      },
      nar_ipratropium: {
        step: 'Non-allergic Rhinitis · Add-on Therapy',
        q: 'Add intranasal ipratropium bromide. Still inadequate response?',
        choices: [
          { label: 'Controlled on ipratropium add-on', next: 'nar_ipra_ok' },
          { label: 'Inadequate response → ENT evaluation', next: 'nar_ent' }
        ]
      },
      nar_ipra_ok: {
        step: 'Non-allergic Rhinitis · Controlled on Add-on',
        q: 'Maintain topical therapy + intranasal ipratropium bromide',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Controlled', text: 'Intranasal ipratropium bromide effectively reduces rhinorrhea, including in perennial nonallergic rhinitis.' },
          { cls: '', tag: 'Safety note', text: 'Review decongestant contraindications below if continuing oral pseudoephedrine.', pseudoFlag: true }
        ]
      },
      nar_ent: {
        step: 'Non-allergic Rhinitis · Add-on Endpoint',
        q: 'ENT evaluation',
        terminal: true,
        items: [
          { cls: 'is-good', tag: 'Next step', text: 'Refer for ENT evaluation when symptoms remain inadequate despite topical therapy, decongestants, and add-on ipratropium.' }
        ]
      }
    };

    const pseudoFlags = [
      { id: 'glaucoma', label: 'Narrow-angle glaucoma' },
      { id: 'retention', label: 'Urinary retention' },
      { id: 'htn', label: 'Uncontrolled hypertension' },
      { id: 'cvd_cerebro', label: 'Cerebrovascular disease' },
      { id: 'cad', label: 'Marked coronary artery disease' },
      { id: 'preg1', label: 'First-trimester pregnancy' }
    ];
    const itFlags = [
      { id: 'sig_cv', label: 'Significant cardiovascular disease (IT CI)' },
      { id: 'unstable_asthma', label: 'Unstable asthma (IT CI)' },
      { id: 'beta_blocker', label: 'β-Adrenergic blocker therapy (caution)' }
    ];

    let history = ['start'];
    const checked = new Set(['htn', 'retention']); // Pre-loaded to match the bedside case vignette right above!

    root.innerHTML = `
      <div class="w-crumb-bar" id="ra-crumbs" aria-label="Algorithm path"></div>
      <div class="w-node-box" id="ra-node" aria-live="polite"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="btn" id="ra-back">Step back</button>
        <button type="button" class="btn" id="ra-reset">Restart Fig. 363-4</button>
      </div>
      <div class="w-safety-box">
        <p class="w-subhead">Patient Comorbidity Safety Screener (pre-loaded with the case vignette above)</p>
        <div class="w-checks" id="ra-checks">
          ${[...pseudoFlags, ...itFlags].map((f) =>
            `<label class="w-check"><input type="checkbox" data-flag="${esc(f.id)}" ${checked.has(f.id) ? 'checked' : ''}><span>${esc(f.label)}</span></label>`
          ).join('')}
        </div>
        <div id="ra-safety-out" aria-live="polite" style="margin-top:10px;"></div>
      </div>`;

    const crumbsEl = root.querySelector('#ra-crumbs');
    const nodeEl = root.querySelector('#ra-node');
    const backBtn = root.querySelector('#ra-back');
    const resetBtn = root.querySelector('#ra-reset');
    const safetyOut = root.querySelector('#ra-safety-out');

    const getSafetySummary = () => {
      const pHits = pseudoFlags.filter((f) => checked.has(f.id)).map((f) => f.label);
      const itCI = ['sig_cv', 'unstable_asthma'].filter((id) => checked.has(id)).map((id) => itFlags.find((x) => x.id === id).label.replace(' (IT CI)', ''));
      const hasBB = checked.has('beta_blocker');
      return { pHits, itCI, hasBB };
    };

    const renderSafety = () => {
      const { pHits, itCI, hasBB } = getSafetySummary();
      const blocks = [];
      if (pHits.length) {
        blocks.push(`<div class="w-feedback no" style="margin-bottom:8px;"><strong>Pseudoephedrine precluded:</strong> ${esc(pHits.join(', '))}. Use intranasal glucocorticoids (up to 70% relief) and/or intranasal antihistamines instead.</div>`);
      } else {
        blocks.push(`<div class="w-feedback ok" style="margin-bottom:8px;"><strong>Pseudoephedrine screen clear:</strong> None of the listed textbook contraindications checked (still warn about insomnia; avoid 7–14 day topical α-adrenergic spray rebound).</div>`);
      }
      if (itCI.length) {
        blocks.push(`<div class="w-feedback no"><strong>Immunotherapy (SCIT/SLIT) contraindicated:</strong> ${esc(itCI.join(', '))}.</div>`);
      } else if (hasBB) {
        blocks.push(`<div class="w-feedback" style="border-color:var(--warn);background:var(--warn-soft);color:var(--ink);"><strong>Immunotherapy β-blocker caution:</strong> Severe cases of anaphylaxis have occurred with β-adrenergic blocking agents; conduct with caution in any patient requiring β-blocker therapy.</div>`);
      } else {
        blocks.push(`<div class="w-feedback ok"><strong>Immunotherapy screen clear:</strong> No listed cardiovascular/unstable asthma contraindication or β-blocker caution checked (confirm allergen-specific IgE before starting).</div>`);
      }
      safetyOut.innerHTML = blocks.join('');
    };

    const renderNode = () => {
      const id = history[history.length - 1];
      const n = nodes[id];
      const { pHits, itCI, hasBB } = getSafetySummary();

      crumbsEl.innerHTML = history.map((h, i) =>
        `<span class="w-crumb">${i === history.length - 1 ? '<strong>' : ''}${esc(nodes[h].step)}${i === history.length - 1 ? '</strong>' : ''}</span>`
      ).join('');

      let html = `<p class="w-subhead">${esc(n.step)}</p><p class="w-node-q">${esc(n.q)}</p>`;
      if (n.note) html += `<p class="w-note" style="margin-bottom:10px;">${esc(n.note)}</p>`;

      if (n.terminal) {
        html += `<ul class="w-drug-list">${n.items.map((it) => {
          let cls = it.cls;
          let tag = it.tag;
          let text = it.text;
          if (it.pseudoFlag && pHits.length) {
            cls = 'is-avoid';
            tag = 'PSEUDO. PRECLUDED';
            text = `Avoid oral pseudoephedrine (${pHits.join(', ')}). Rely on intranasal glucocorticoids / intranasal antihistamines.`;
          }
          if (it.itFlag && itCI.length) {
            cls = 'is-avoid';
            tag = 'IT CONTRAINDICATED';
            text = `SCIT/SLIT contraindicated due to ${itCI.join(', ')}.`;
          } else if (it.itFlag && hasBB) {
            cls = 'is-caution';
            tag = 'β-BLOCKER CAUTION';
            text += ' CAUTION: severe anaphylaxis reported with β-adrenergic blocking therapy.';
          }
          return `<li class="w-drug-item ${cls}"><span class="w-tag">${esc(tag)}</span><br>${esc(text)}</li>`;
        }).join('')}</ul>`;
      } else {
        html += `<div class="w-choices" role="group" aria-label="Algorithm options">${n.choices.map((c) =>
          `<button type="button" data-next="${esc(c.next)}" aria-pressed="false">${esc(c.label)}</button>`
        ).join('')}</div>`;
      }

      nodeEl.innerHTML = html;
      nodeEl.querySelectorAll('button[data-next]').forEach((btn) => {
        btn.addEventListener('click', () => {
          history.push(btn.dataset.next);
          renderNode();
        });
      });

      backBtn.disabled = history.length <= 1;
      renderSafety();
    };

    root.querySelectorAll('input[data-flag]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) checked.add(cb.dataset.flag);
        else checked.delete(cb.dataset.flag);
        renderNode();
      });
    });

    backBtn.addEventListener('click', () => {
      if (history.length > 1) {
        history.pop();
        renderNode();
      }
    });
    resetBtn.addEventListener('click', () => {
      history = ['start'];
      renderNode();
    });

    renderNode();
  };

  initRhinitisAlgo();
});
