/* Widgets for ch386-s2 (TREATMENT, Chapter 386).
 * Slide Lab 1: #w-chest-pain-sorter — Anterior Chest Wall Pain Differentiator
 * Slide Lab 2: #w-myofascial-map — Referred Pain & Tender-Point Atlas (SVG)
 * Slide Lab 3: #w-synovial-lab — Synovial Tumor & Paraneoplastic Case Lab
 */
Site.ready(() => {
  const esc = (s) => Site.esc(String(s ?? ''));

  /* ------------------------------------------------------------------
   * Slide Lab 1: Anterior Chest Wall Pain Differentiator
   * ------------------------------------------------------------------ */
  const initChestPainSorter = () => {
    const root = document.querySelector('#w-chest-pain-sorter');
    if (!root) return;

    const tabBtns = Array.from(root.querySelectorAll('[role="tab"]'));
    const filterPanel = root.querySelector('[data-panel="filter"]');
    const quizPanel = root.querySelector('[data-panel="quiz"]');
    if (!filterPanel || !quizPanel) return;

    const features = [
      { id: 'age-lt40', label: 'Age <40 years' },
      { id: 'age-gt40', label: 'Age >40 years' },
      { id: 'swelling', label: 'Painful swelling' },
      { id: 'ribs-23', label: 'Ribs 2–3 (usually 1 joint)' },
      { id: 'ribs-35', label: 'Ribs 3–5 (more women)' },
      { id: 'hook', label: '10th/lower rib hook pain' },
      { id: 'systemic', label: 'Other arthritis features' },
      { id: 'vit-d', label: 'Very low vitamin D' },
      { id: 'rash-mass', label: 'Invasion or vesicular rash' }
    ];

    const entities = [
      {
        name: 'Tietze syndrome',
        tag: 'Swelling',
        matches: ['age-lt40', 'swelling', 'ribs-23'],
        detail: 'Painful swelling of one or more costochondral articulations; usually before age 40, both sexes equally, typically one joint (2nd or 3rd). Aggravated by sneezing, coughing, deep inspirations, or twisting.',
        warn: 'May superficially mimic cardiac or pulmonary-vascular pain; avoid overdiagnosing acute chest pain.'
      },
      {
        name: 'Costochondritis',
        tag: 'No swelling*',
        matches: ['age-gt40', 'ribs-35'],
        detail: 'Observed in patients aged >40 years; tends to affect the 3rd, 4th, and 5th costochondral joints; occurs more often in women. (*Term sometimes used interchangeably with Tietze syndrome.)',
        warn: 'Many patients are tender to overly vigorous palpation of the costochondral joints.'
      },
      {
        name: 'Slipping rib syndrome',
        tag: 'Mechanical',
        matches: ['hook'],
        detail: 'Usually involves the 10th or lower ribs, causing pain below the rib cage reproduced or exacerbated by gently hooking the examiner’s fingers around the rib and exerting mild caudal traction.',
        warn: 'Check lower ribs below the rib cage rather than upper costochondral junctions.'
      },
      {
        name: 'Systemic inflammatory arthritis',
        tag: 'RA / PsA / AS / ReA',
        matches: ['systemic', 'swelling'],
        detail: 'Rheumatoid and psoriatic arthritis, ankylosing spondylitis, and reactive arthritis may involve costochondral joints, readily distinguished by other clinical features.',
        warn: 'Do not label isolated chest wall pain without reviewing peripheral/axial features.'
      },
      {
        name: 'Malignancy / thoracic zoster',
        tag: 'Secondary',
        matches: ['rash-mass'],
        detail: 'Malignancies invading ribs, thoracic spine, or chest wall—and thoracic herpes zoster—can produce symptoms suggesting Tietze syndrome.',
        warn: 'Inspect skin and evaluate persistent or progressive chest wall pain.'
      },
      {
        name: 'Osteomalacia',
        tag: 'Metabolic bone',
        matches: ['vit-d'],
        detail: 'Significant rib pain with or without documented microfractures; suggested by documenting very low vitamin D levels and nuclear bone imaging.',
        warn: 'May present as diffuse rib pain mimicking costochondritis.'
      }
    ];

    const selected = new Set();

    const renderFilter = (focusSelector) => {
      const hasSel = selected.size > 0;
      const chipButtons = features.map((f) => {
        const active = selected.has(f.id);
        return `<button type="button" data-feat="${esc(f.id)}" aria-pressed="${active ? 'true' : 'false'}">${esc(f.label)}</button>`;
      }).join('');

      const ranked = entities.map((e) => {
        const hits = e.matches.filter((m) => selected.has(m)).length;
        return { entity: e, hits };
      });
      const maxHits = hasSel ? Math.max(0, ...ranked.map((r) => r.hits)) : 0;

      const cards = ranked.map(({ entity, hits }) => {
        const cls = !hasSel
          ? 'cp-card'
          : hits > 0 && hits === maxHits
            ? 'cp-card is-match'
            : hits === 0
              ? 'cp-card is-dim'
              : 'cp-card';
        const badge = hasSel ? `${hits}/${selected.size} clue${selected.size === 1 ? '' : 's'}` : entity.tag;
        return `
          <div class="${cls}">
            <div class="cp-card-head">
              <h5>${esc(entity.name)}</h5>
              <span class="cp-tag">${esc(badge)}</span>
            </div>
            <p>${esc(entity.detail)}</p>
            <p class="cp-warn">${esc(entity.warn)}</p>
          </div>`;
      }).join('');

      filterPanel.innerHTML = `
        <div class="cp-filter-head">
          <p>${hasSel ? `Matching <strong>${selected.size}</strong> selected clue${selected.size === 1 ? '' : 's'} — highest-scoring candidates highlighted.` : 'Select clinical clues to highlight matching chest wall pain causes.'}</p>
          ${hasSel ? '<button type="button" class="btn" data-clear>Clear clues</button>' : ''}
        </div>
        <div class="w-choices" role="group" aria-label="Chest wall clinical clues">${chipButtons}</div>
        <div class="cp-grid">${cards}</div>
      `;

      filterPanel.querySelectorAll('[data-feat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.feat;
          if (!id) return;
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          renderFilter(`[data-feat="${id}"]`);
        });
      });
      const clearBtn = filterPanel.querySelector('[data-clear]');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          selected.clear();
          renderFilter('[data-feat]');
        });
      }
      if (focusSelector) {
        const el = filterPanel.querySelector(focusSelector);
        if (el) el.focus({ preventScroll: true });
      }
    };

    const cases = [
      {
        stem: 'A 31-year-old man has sudden pain and visible swelling at a single left 2nd costochondral joint, worsened by sneezing and deep inspiration. Cardiopulmonary workup is negative.',
        options: ['Tietze syndrome', 'Costochondritis', 'Slipping rib syndrome', 'Osteomalacia'],
        answer: 0,
        explain: 'Age <40 years, equal sex distribution, painful swelling, and single involvement of the 2nd or 3rd costochondral joint define Tietze syndrome when distinguished from general costochondritis.'
      },
      {
        stem: 'A 49-year-old woman reports aching anterior chest tenderness across the 3rd, 4th, and 5th costochondral joints without visible swelling after acute cardiac causes are excluded.',
        options: ['Tietze syndrome', 'Costochondritis', 'Slipping rib syndrome', 'Osteomalacia'],
        answer: 1,
        explain: 'Costochondritis is observed at age >40 years, occurs more often in women, and tends to affect the 3rd, 4th, and 5th costochondral joints.'
      },
      {
        stem: 'A 36-year-old runner has sharp pain below the left rib cage reproduced when the examiner gently hooks fingers around the 10th rib and applies mild caudal traction.',
        options: ['Tietze syndrome', 'Costochondritis', 'Slipping rib syndrome', 'Osteomalacia'],
        answer: 2,
        explain: 'Slipping rib syndrome typically involves the 10th or lower ribs and is reproduced or exacerbated by gently hooking the fingers around the rib with mild caudal traction.'
      },
      {
        stem: 'An older housebound patient has significant diffuse rib pain with unremarkable plain films. Blood work reveals a very low vitamin D level, prompting nuclear bone imaging.',
        options: ['Tietze syndrome', 'Costochondritis', 'Slipping rib syndrome', 'Osteomalacia'],
        answer: 3,
        explain: 'Osteomalacia causes significant rib pain with or without documented microfractures; very low vitamin D levels and nuclear bone imaging suggest the diagnosis.'
      }
    ];

    let caseIdx = 0;
    const answers = new Map();

    const renderQuiz = (focusSelector) => {
      const c = cases[caseIdx];
      const chosen = answers.has(caseIdx) ? answers.get(caseIdx) : null;
      const correctCount = Array.from(answers.entries()).filter(([i, a]) => cases[i].answer === a).length;

      const btns = c.options.map((opt, idx) => {
        const pressed = chosen === idx ? 'true' : 'false';
        return `<button type="button" data-opt="${idx}" aria-pressed="${pressed}">${esc(opt)}</button>`;
      }).join('');

      let feedbackHtml = '';
      if (chosen !== null) {
        const ok = chosen === c.answer;
        feedbackHtml = `<div class="w-feedback ${ok ? 'ok' : 'no'}" aria-live="polite"><strong>${ok ? 'Match:' : 'Reconsider:'}</strong> ${esc(c.explain)}</div>`;
      }

      quizPanel.innerHTML = `
        <div class="cp-case-box">
          <p class="cp-case-kicker">Case ${caseIdx + 1} of ${cases.length} · Score: ${correctCount}/${cases.length}</p>
          <p class="cp-case-stem">${esc(c.stem)}</p>
          <div class="w-choices" role="group" aria-label="Classify chest wall presentation">${btns}</div>
          ${feedbackHtml}
          <div class="cp-case-nav">
            <button type="button" class="btn" data-nav="prev" ${caseIdx === 0 ? 'disabled' : ''}>Previous</button>
            <button type="button" class="btn" data-nav="reset">Reset</button>
            <button type="button" class="btn primary" data-nav="next" ${caseIdx === cases.length - 1 ? 'disabled' : ''}>Next case</button>
          </div>
        </div>
      `;

      quizPanel.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const optIdx = Number(btn.dataset.opt);
          answers.set(caseIdx, optIdx);
          renderQuiz(`[data-opt="${optIdx}"]`);
        });
      });
      const prevBtn = quizPanel.querySelector('[data-nav="prev"]');
      const nextBtn = quizPanel.querySelector('[data-nav="next"]');
      const resetBtn = quizPanel.querySelector('[data-nav="reset"]');
      if (prevBtn) prevBtn.addEventListener('click', () => { caseIdx = Math.max(0, caseIdx - 1); renderQuiz('[data-opt="0"]'); });
      if (nextBtn) nextBtn.addEventListener('click', () => { caseIdx = Math.min(cases.length - 1, caseIdx + 1); renderQuiz('[data-opt="0"]'); });
      if (resetBtn) resetBtn.addEventListener('click', () => { answers.clear(); caseIdx = 0; renderQuiz('[data-opt="0"]'); });
      if (focusSelector) {
        const el = quizPanel.querySelector(focusSelector);
        if (el) el.focus({ preventScroll: true });
      }
    };

    const switchMode = (mode) => {
      tabBtns.forEach((b) => {
        const active = b.dataset.mode === mode;
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.classList.toggle('primary', active);
      });
      filterPanel.hidden = mode !== 'filter';
      quizPanel.hidden = mode !== 'quiz';
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    switchMode('filter');
    renderFilter();
    renderQuiz();
  };

  /* ------------------------------------------------------------------
   * Slide Lab 2: Myofascial Referred Pain & Tender-Point Atlas (SVG)
   * ------------------------------------------------------------------ */
  const initMyofascialMap = () => {
    const root = document.querySelector('#w-myofascial-map');
    if (!root) return;

    const btnWrap = root.querySelector('[data-role="mf-buttons"]');
    const svgSlot = root.querySelector('[data-role="mf-svg-slot"]');
    const readout = root.querySelector('[data-role="mf-readout"]');
    if (!btnWrap || !svgSlot || !readout) return;

    const points = [
      {
        id: 'neck',
        code: '01',
        short: 'Neck / upper trapezius',
        tabLabel: 'Neck',
        tabSub: 'Headache',
        tab: { x: 216, y: 24, w: 62, h: 60 },
        anchor: { x: 216, y: 54 },
        site: 'Erector neck muscle or upper trapezius (posterior neck)',
        ref: 'Refers pain to the head',
        banner: 'Refers → Head (persistent headaches lasting days)',
        mimic: 'Persistent headaches that may last for days.',
        note: 'Common with prolonged static contraction at a desk or computer, or underlying neck osteoarthritis.',
        tx: '1% lidocaine injection, ethyl chloride spray-and-stretch (toward referred area), massage, ultrasound, and posture adjustment.',
        tp: { x: 140, y: 66 },
        target: { x: 140, y: 36, rx: 18, ry: 12 },
        path: 'M 140 60 L 140 46'
      },
      {
        id: 'scapula',
        code: '02',
        short: 'Medial to scapula',
        tabLabel: 'Scapula',
        tabSub: 'Chest*',
        tab: { x: 216, y: 98, w: 62, h: 60 },
        anchor: { x: 216, y: 128 },
        site: 'Medial border of the scapula',
        ref: 'Radiates to the anterior chest or arm',
        banner: 'Refers → Anterior chest / arm (coronary mimic)',
        mimic: 'Mimics coronary pain — do not anchor blindly when chest pain is acute.',
        note: 'Check cardiac/vascular causes appropriately before attributing anterior chest pain solely to a tender point.',
        tx: 'Once serious causes are addressed: 1% lidocaine, ethyl chloride spray-and-stretch, massage, ultrasound, posture.',
        tp: { x: 152, y: 96 },
        target: { x: 194, y: 128, rx: 15, ry: 13 },
        path: 'M 157 100 C 170 106, 178 114, 184 120'
      },
      {
        id: 'gluteus',
        code: '03',
        short: 'Gluteus medius',
        tabLabel: 'Gluteus',
        tabSub: 'Sciatica*',
        tab: { x: 216, y: 172, w: 62, h: 60 },
        anchor: { x: 216, y: 202 },
        site: 'Gluteus medius',
        ref: 'Refers pain down the leg',
        banner: 'Refers → Down the leg (mimics sciatica)',
        mimic: 'Can mimic sciatica.',
        note: 'Distinguish myofascial referral by reproducing the pain on palpation of the muscle belly.',
        tx: '1% lidocaine injection, ethyl chloride spray-and-stretch, massage, ultrasound, and posture adjustment.',
        tp: { x: 157, y: 156 },
        target: { x: 156, y: 204, rx: 10, ry: 26 },
        path: 'M 157 162 L 156 184'
      },
      {
        id: 'infraspinatus',
        code: '04',
        short: 'Infraspinatus',
        tabLabel: 'Infra.',
        tabSub: 'Arm/hand',
        tab: { x: 2, y: 24, w: 62, h: 60 },
        anchor: { x: 64, y: 54 },
        site: 'Infraspinatus muscle (posterior shoulder)',
        ref: 'Lateral deltoid and down the outside of the arm into the hand',
        banner: 'Refers → Lateral deltoid, outer arm, hand',
        mimic: 'Local and referred upper-extremity pain reaching the hand.',
        note: 'Palpation reproduces or accentuates the deep aching (sometimes burning) pain.',
        tx: 'Spray ethyl chloride from the tender point toward the arm/hand and stretch; repeat several times as needed.',
        tp: { x: 112, y: 94 },
        target: { x: 86, y: 144, rx: 10, ry: 28 },
        path: 'M 107 96 C 92 102, 88 112, 86 122'
      },
      {
        id: 'lumbar',
        code: '05',
        short: 'Low back paraspinal',
        tabLabel: 'Lumbar',
        tabSub: 'Buttock',
        tab: { x: 2, y: 98, w: 62, h: 60 },
        anchor: { x: 64, y: 128 },
        site: 'Paraspinal muscles of the low back',
        ref: 'Refers pain to the buttock',
        banner: 'Refers → Buttock',
        mimic: 'Often associated with underlying osteoarthritis of the low back.',
        note: 'Localized tenderness can fluctuate in intensity; tender points also exist in pain-free individuals.',
        tx: '1% lidocaine injection, ethyl chloride spray-and-stretch, massage, ultrasound, and resting-position attention.',
        tp: { x: 140, y: 130 },
        target: { x: 124, y: 158, rx: 15, ry: 10 },
        path: 'M 137 136 L 128 150'
      },
      {
        id: 'trochanter',
        code: '06',
        short: 'Lateral hip trochanter',
        tabLabel: 'Troch.',
        tabSub: 'Lat. leg',
        tab: { x: 2, y: 172, w: 62, h: 60 },
        anchor: { x: 64, y: 202 },
        site: 'Lateral hip trochanteric area',
        ref: 'Radiates down the lateral leg',
        banner: 'Refers → Down the lateral leg',
        mimic: 'Lateral lower-extremity pain referral.',
        note: 'Remember: prognosis in most patients is good; check sleep quality if pain generalizes (Chap. 385).',
        tx: 'Local 1% lidocaine, spray-and-stretch, massage, ultrasound, and ergonomic rest positions.',
        tp: { x: 112, y: 158 },
        target: { x: 110, y: 206, rx: 9, ry: 26 },
        path: 'M 112 164 L 110 186'
      }
    ];

    let activeId = 'scapula';

    const buildSvg = () => {
      const p = points.find((item) => item.id === activeId) || points[0];

      const leaderLines = points.map((item) => {
        const isOn = item.id === p.id;
        return `<line x1="${item.anchor.x}" y1="${item.anchor.y}" x2="${item.tp.x}" y2="${item.tp.y}"
                  stroke="${isOn ? 'var(--accent)' : 'var(--line-strong)'}"
                  stroke-width="${isOn ? 1.8 : 1}"
                  stroke-dasharray="${isOn ? 'none' : '2 2'}"></line>`;
      }).join('');

      const dots = points.map((item) => {
        const isOn = item.id === p.id;
        return `
          <circle cx="${item.tp.x}" cy="${item.tp.y}" r="${isOn ? 6.5 : 4.2}"
            fill="${isOn ? 'var(--accent)' : 'var(--surface)'}"
            stroke="var(--accent)" stroke-width="${isOn ? 2.2 : 1.6}"></circle>
          ${isOn ? `<circle cx="${item.tp.x}" cy="${item.tp.y}" r="10.5" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 2"></circle>` : ''}`;
      }).join('');

      const tabNodes = points.map((item) => {
        const isOn = item.id === p.id;
        const cx = item.tab.x + item.tab.w / 2;
        return `
          <g class="mf-node" role="button" tabindex="0" data-mf="${esc(item.id)}"
             aria-label="${esc(item.short)}: ${esc(item.ref)}"
             aria-pressed="${isOn ? 'true' : 'false'}">
            <rect x="${item.tab.x}" y="${item.tab.y}" width="${item.tab.w}" height="${item.tab.h}" rx="2"
              fill="${isOn ? 'var(--accent-soft)' : 'var(--surface)'}"
              stroke="${isOn ? 'var(--accent)' : 'var(--line-strong)'}"
              stroke-width="${isOn ? 2 : 1.1}"></rect>
            <text x="${cx}" y="${item.tab.y + 18}" text-anchor="middle" font-size="9" font-weight="600"
              fill="${isOn ? 'var(--accent)' : 'var(--muted)'}" font-family="var(--font-mono)">${esc(item.code)}</text>
            <text x="${cx}" y="${item.tab.y + 34}" text-anchor="middle" font-size="10.5" font-weight="600"
              fill="var(--ink)" font-family="var(--font-body)">${esc(item.tabLabel)}</text>
            <text x="${cx}" y="${item.tab.y + 49}" text-anchor="middle" font-size="8.8"
              fill="${isOn ? 'var(--bad)' : 'var(--muted)'}" font-family="var(--font-body)">${esc(item.tabSub)}</text>
          </g>`;
      }).join('');

      svgSlot.innerHTML = `
        <svg class="w-svg" viewBox="0 0 280 280" role="img" aria-label="Posterior body schematic with six interactive atlas callout pins showing myofascial tender points and referred pain zones">
          <defs>
            <marker id="mf-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--bad)"></path>
            </marker>
          </defs>

          <text x="140" y="14" text-anchor="middle" font-size="9" font-weight="600" letter-spacing="0.08em" fill="var(--muted)" font-family="var(--font-mono)">POSTERIOR ATLAS</text>

          <!-- Posterior body silhouette centered at x=140 -->
          <ellipse cx="140" cy="40" rx="16" ry="18" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"></ellipse>
          <path d="M 132 57 L 132 68 L 106 78 L 88 122 L 78 172 L 88 176 L 100 128 L 108 100 L 110 150 L 106 174 L 106 238 L 128 238 L 136 172 L 144 172 L 152 238 L 174 238 L 174 174 L 170 150 L 172 100 L 180 128 L 192 176 L 202 172 L 192 122 L 174 78 L 148 68 L 148 57 Z"
                fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3" stroke-linejoin="round"></path>
          <!-- Subtle spine & scapulae landmarks -->
          <line x1="140" y1="68" x2="140" y2="152" stroke="var(--line)" stroke-width="1.1" stroke-dasharray="3 3"></line>
          <path d="M 116 86 L 134 86 L 130 112 Z" fill="none" stroke="var(--line-strong)" stroke-width="0.9"></path>
          <path d="M 164 86 L 146 86 L 150 112 Z" fill="none" stroke="var(--line-strong)" stroke-width="0.9"></path>

          <!-- Leader lines -->
          ${leaderLines}

          <!-- Active referred zone & arrow -->
          <ellipse cx="${p.target.x}" cy="${p.target.y}" rx="${p.target.rx}" ry="${p.target.ry}"
                   fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="4 3"></ellipse>
          <path d="${p.path}" fill="none" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 2.5" marker-end="url(#mf-arrow)"></path>

          <!-- Muscle dots -->
          ${dots}

          <!-- Bottom referral summary strip -->
          <rect x="2" y="248" width="276" height="28" rx="2" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1"></rect>
          <text x="140" y="266" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink)" font-family="var(--font-body)">${esc(p.banner)}</text>

          <!-- Interactive >=44px atlas callout tabs -->
          ${tabNodes}
        </svg>
        <div class="mf-legend">
          <span class="mf-dot-key"><i class="mf-swatch-tp"></i>Tender point</span>
          <span class="mf-dot-key"><i class="mf-swatch-ref"></i>Referred pain zone (*mimic)</span>
        </div>
      `;

      svgSlot.querySelectorAll('[data-mf]').forEach((node) => {
        const select = () => {
          activeId = node.dataset.mf;
          render(`[data-mf="${activeId}"]`);
        };
        node.addEventListener('click', select);
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            select();
          }
        });
      });
    };

    const render = (focusSelector) => {
      const p = points.find((item) => item.id === activeId) || points[0];

      btnWrap.innerHTML = points.map((item) => `
        <button type="button" data-mf-btn="${esc(item.id)}" aria-pressed="${item.id === p.id ? 'true' : 'false'}">${esc(item.short)}</button>
      `).join('');

      btnWrap.querySelectorAll('[data-mf-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.mfBtn;
          render(`[data-mf-btn="${activeId}"]`);
        });
      });

      buildSvg();

      readout.innerHTML = `
        <p class="mf-kicker">Tender Point → Referred Distribution</p>
        <h5 class="mf-title">${esc(p.site)}</h5>
        <p class="mf-detail"><strong>Referred pain:</strong> ${esc(p.ref)}.</p>
        <p class="mf-mimic"><strong>Clinical mimic / clue:</strong> ${esc(p.mimic)}</p>
        <p class="mf-detail">${esc(p.note)}</p>
        <p class="mf-detail"><strong>Targeted care:</strong> ${esc(p.tx)}</p>
      `;

      if (focusSelector) {
        const el = root.querySelector(focusSelector);
        if (el) el.focus({ preventScroll: true });
      }
    };

    render();
  };

  /* ------------------------------------------------------------------
   * Slide Lab 3: Synovial Tumor & Paraneoplastic Case Lab
   * ------------------------------------------------------------------ */
  const initSynovialLab = () => {
    const root = document.querySelector('#w-synovial-lab');
    if (!root) return;

    const tabBtns = Array.from(root.querySelectorAll('[role="tab"]'));
    const matrixPanel = root.querySelector('[data-panel="matrix"]');
    const casesPanel = root.querySelector('[data-panel="cases"]');
    if (!matrixPanel || !casesPanel) return;

    const rows = [
      { id: 'all', key: 'overview', label: 'All features' },
      { id: 'site', key: 'site', label: 'Location' },
      { id: 'demo', key: 'demo', label: 'Typical patient' },
      { id: 'imaging', key: 'imaging', label: 'Imaging & fluid' },
      { id: 'path', key: 'path', label: 'Pathology / biology' },
      { id: 'tx', key: 'tx', label: 'Treatment & risk' }
    ];

    const data = [
      {
        label: 'Location',
        id: 'site',
        pvns: 'Single large joint or tendon (knee, flexor tendons of hand; also hip, ankle, calcaneocuboid, elbow, digits). Rarely multifocal.',
        chondro: 'Usually monoarticular (synovium or tendon sheath): knee most often, then hip, elbow, shoulder.',
        sarcoma: 'Near a large joint (seldom within the joint itself), commonly in the legs: knee area > foot, ankle, elbow, shoulder. Also buttocks, abdominal wall, retroperitoneum, mediastinum.'
      },
      {
        label: 'Typical patient',
        id: 'demo',
        pvns: 'Third decade peak; women slightly more often than men. Mild intermittent pain/catching/stiffness for years.',
        chondro: 'Young to middle-aged individuals. Pain, swelling, and decreased joint motion.',
        sarcoma: 'Young male adults; slowly growing deep-seated mass near a joint, without much pain.'
      },
      {
        label: 'Imaging & fluid',
        id: 'imaging',
        pvns: 'X-ray: narrowing, erosions, subchondral cysts. Gradient echo MRI: low-signal synovial mass (hemosiderin). Fluid: bloody (dark red/black) with lipid-laden macrophages.',
        chondro: 'X-ray may show several rounded calcifications within the joint cavity (when calcified/ossified: synovial osteochondromatosis).',
        sarcoma: 'Small foci of calcification may be present in the tumor mass; spreads along tissue planes. Biopsy is required to distinguish from PVNS.'
      },
      {
        label: 'Pathology / biology',
        id: 'path',
        pvns: 'Benign tenosynovial proliferation (likely same as tenosynovial giant cell tumors). Clonal chromosomal translocations often involve CSF-1 pathway. Brownish villi, hemosiderin, lipids, ± giant cells.',
        chondro: 'Multiple focal metaplastic growths of normal-appearing cartilage breaking loose as loose bodies.',
        sarcoma: 'Malignant; 10% of soft tissue sarcomas. Primitive mesenchymal tissue differentiating into epithelial and/or spindle cells.'
      },
      {
        label: 'Treatment & risk',
        id: 'tx',
        pvns: 'Open or arthroscopic synovectomy; CSF-1 pathway activated kinase inhibition shows efficacy. Irradiation may cause delayed malignant transformation.',
        chondro: 'Synovectomy; as in PVNS, the growths may recur.',
        sarcoma: 'Wide resection (adjacent muscle + regional nodes) + chemotherapy & radiation (± distal amputation). Isolated lung metastases resectable. 5-yr survival ~25% to ≥60% by stage.'
      }
    ];

    const notes = {
      all: 'Key discriminator: PVNS is intra-articular/tenosynovial with hemosiderin low signal on gradient echo MRI; synovial chondromatosis shows intra-articular loose calcified bodies; synovial sarcoma is a deep, relatively painless juxta-articular mass requiring biopsy.',
      site: 'Ask intra-articular versus juxta-articular: synovial sarcoma seldom arises inside the joint itself.',
      demo: 'Peak age overlaps in young adults, so do not rely on age alone—pain profile and MRI/biopsy separate benign PVNS from malignant sarcoma.',
      imaging: 'Hemosiderin low signal on gradient echo MRI strongly suggests PVNS, while calcified loose bodies inside the cavity suggest synovial osteochondromatosis; biopsy remains mandatory for any suspected sarcoma.',
      path: 'CSF-1 pathway translocations drive PVNS and provide a kinase-inhibitor target; synovial chondromatosis is metaplastic cartilage, and synovial sarcoma is mesenchymal malignancy.',
      tx: 'Avoid overlooking delayed malignant transformation risk with irradiation in PVNS, local recurrence in PVNS and chondromatosis, and lung/node/bone metastasis in synovial sarcoma.'
    };

    let focusId = 'all';

    const renderMatrix = (focusSelector) => {
      const chipHtml = rows.map((r) => `
        <button type="button" data-focus="${esc(r.id)}" aria-pressed="${focusId === r.id ? 'true' : 'false'}">${esc(r.label)}</button>
      `).join('');

      const trs = data.map((row) => {
        const cls = focusId === 'all' ? '' : (focusId === row.id ? 'is-focus' : 'is-dim');
        return `
          <tr class="${cls}">
            <th scope="row">${esc(row.label)}</th>
            <td>${esc(row.pvns)}</td>
            <td>${esc(row.chondro)}</td>
            <td>${esc(row.sarcoma)}</td>
          </tr>`;
      }).join('');

      matrixPanel.innerHTML = `
        <div class="w-choices" role="group" aria-label="Focus comparison row">${chipHtml}</div>
        <div class="sl-matrix-wrap" tabindex="0" role="region" aria-label="Synovial lesion comparison table, scrolls sideways">
          <table class="sl-matrix">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">PVNS</th>
                <th scope="col">Synovial Chondromatosis</th>
                <th scope="col">Synovial Sarcoma</th>
              </tr>
            </thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
        <div class="sl-summary" aria-live="polite">${esc(notes[focusId] || notes.all)}</div>
      `;

      matrixPanel.querySelectorAll('[data-focus]').forEach((btn) => {
        btn.addEventListener('click', () => {
          focusId = btn.dataset.focus;
          renderMatrix(`[data-focus="${focusId}"]`);
        });
      });

      if (focusSelector) {
        const el = matrixPanel.querySelector(focusSelector);
        if (el) el.focus({ preventScroll: true });
      }
    };

    const cases = [
      {
        stem: 'Case 1: A 27-year-old woman has 3 years of intermittent knee swelling, catching, and stiffness. Aspiration returns dark red, almost black blood with lipid-containing macrophages. Gradient echo MRI shows a dark low-signal synovial mass.',
        options: [
          'Diagnose PVNS; plan synovectomy (or CSF-1 pathway kinase inhibition) and note delayed malignancy risk of irradiation',
          'Order wide resection including adjacent muscle and regional lymph nodes for presumed sarcoma',
          'Treat with synovectomy for synovial osteochondromatosis with calcified intra-articular loose bodies',
          'Start systemic glucocorticoids for presumed hairy cell leukemia–associated oligoarthritis'
        ],
        answer: 0,
        explain: 'Bloody dark red/black fluid with lipid-laden macrophages and low-signal gradient echo MRI mass from hemosiderin strongly suggest PVNS. Synovectomy or CSF-1 pathway activated kinase inhibition are effective; irradiation can cause delayed malignant transformation.'
      },
      {
        stem: 'Case 2: A 25-year-old man presents with a slowly growing, deep-seated, largely painless mass just lateral to the knee containing small foci of calcification.',
        options: [
          'Reassure without imaging because it lacks significant joint pain',
          'Perform biopsy to diagnose synovial sarcoma and distinguish it from PVNS before wide resection',
          'Proceed directly to arthroscopic synovectomy assuming synovial chondromatosis',
          'Proceed to open synovectomy and joint irradiation assuming PVNS without preoperative biopsy'
        ],
        answer: 1,
        explain: 'Synovial sarcoma favors young male adults near (seldom inside) large joints like the knee, grows slowly with little pain, and may contain small calcifications. Biopsy is required to distinguish it from PVNS before wide resection, chemotherapy, and radiation.'
      },
      {
        stem: 'Case 3: A 66-year-old woman develops abrupt pain in the MCP and PIP joints with rapidly evolving finger contractures from thickening of the palmar (flexor) tendons.',
        options: [
          'Label as routine uncomplicated osteoarthritis of the hands',
          'Diagnose reflex sympathetic dystrophy solely due to finger stiffness',
          'Recognize acute palmar fasciitis with polyarthritis and evaluate for underlying carcinoma (mainly adenocarcinoma)',
          'Attribute solely to the less dramatic diabetic palmar tendon syndrome without considering adenocarcinoma'
        ],
        answer: 2,
        explain: 'Abrupt MCP/PIP pain with rapidly evolving finger contractures from palmar flexor tendon thickening defines acute palmar fasciitis with polyarthritis, strongly associated with adenocarcinomas (a similar, less dramatic syndrome occurs in diabetics).'
      },
      {
        stem: 'Case 4: A 58-year-old man develops dramatic, episodic inflammatory oligoarthritis and tenosynovitis mimicking recurrent acute gout flares alongside hematologic abnormalities.',
        options: [
          'Exclude leukemia because adult leukemias never affect the synovium',
          'Assume paraneoplastic acute palmar fasciitis associated with adenocarcinoma',
          'Assume synovial sarcoma spreading along tendon sheaths requiring distal amputation',
          'Consider hairy cell leukemia; episodes respond to glucocorticoids and may abate with remission'
        ],
        answer: 3,
        explain: 'Hairy cell leukemia has a peculiar tendency to cause episodic inflammatory oligoarthritis and tenosynovitis mimicking acute gout flares. Potent anti-inflammatory therapy with glucocorticoids treats flares, which may abate with remission of the leukemia.'
      },
      {
        stem: 'Case 5: A 62-year-old patient receiving cancer immunotherapy develops severe new-onset polymyalgia rheumatica, polyarthritis, and proximal muscle inflammation.',
        options: [
          'Suspect an autoimmune, inflammatory organ-targeted reaction to immune checkpoint inhibitors',
          'Diagnose acute palmar fasciitis with rapidly evolving palmar flexor tendon contractures',
          'Attribute symptoms to chronic myeloid leukemia, which frequently causes polyarthritis',
          'Diagnose direct solid-tumor metastasis to the synovium based on polymyalgia rheumatica'
        ],
        answer: 0,
        explain: 'Immune checkpoint inhibitors are well recognized to elicit severe, autoimmune, inflammatory, organ-targeted reactions including myositis, polymyalgia rheumatica, and polyarthritis.'
      }
    ];

    let idx = 0;
    const picks = new Map();

    const renderCases = (focusSelector) => {
      const c = cases[idx];
      const chosen = picks.has(idx) ? picks.get(idx) : null;
      const score = Array.from(picks.entries()).filter(([i, a]) => cases[i].answer === a).length;

      const optHtml = c.options.map((opt, i) => `
        <button type="button" data-case-opt="${i}" aria-pressed="${chosen === i ? 'true' : 'false'}">${esc(opt)}</button>
      `).join('');

      let fb = '';
      if (chosen !== null) {
        const ok = chosen === c.answer;
        fb = `<div class="w-feedback ${ok ? 'ok' : 'no'}" aria-live="polite"><strong>${ok ? 'Best step:' : 'Not best:'}</strong> ${esc(c.explain)}</div>`;
      }

      casesPanel.innerHTML = `
        <div class="sl-case-box">
          <p class="sl-case-kicker">Decision ${idx + 1} of ${cases.length} · Score: ${score}/${cases.length}</p>
          <p class="sl-case-stem">${esc(c.stem)}</p>
          <div class="w-choices" role="group" aria-label="Choose the next clinical step">${optHtml}</div>
          ${fb}
          <div class="sl-case-nav">
            <button type="button" class="btn" data-cnav="prev" ${idx === 0 ? 'disabled' : ''}>Previous</button>
            <button type="button" class="btn" data-cnav="reset">Reset</button>
            <button type="button" class="btn primary" data-cnav="next" ${idx === cases.length - 1 ? 'disabled' : ''}>Next case</button>
          </div>
        </div>
      `;

      casesPanel.querySelectorAll('[data-case-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const optIdx = Number(btn.dataset.caseOpt);
          picks.set(idx, optIdx);
          renderCases(`[data-case-opt="${optIdx}"]`);
        });
      });
      const prevBtn = casesPanel.querySelector('[data-cnav="prev"]');
      const nextBtn = casesPanel.querySelector('[data-cnav="next"]');
      const resetBtn = casesPanel.querySelector('[data-cnav="reset"]');
      if (prevBtn) prevBtn.addEventListener('click', () => { idx = Math.max(0, idx - 1); renderCases('[data-case-opt="0"]'); });
      if (nextBtn) nextBtn.addEventListener('click', () => { idx = Math.min(cases.length - 1, idx + 1); renderCases('[data-case-opt="0"]'); });
      if (resetBtn) resetBtn.addEventListener('click', () => { picks.clear(); idx = 0; renderCases('[data-case-opt="0"]'); });
      if (focusSelector) {
        const el = casesPanel.querySelector(focusSelector);
        if (el) el.focus({ preventScroll: true });
      }
    };

    const switchMode = (mode) => {
      tabBtns.forEach((b) => {
        const active = b.dataset.mode === mode;
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.classList.toggle('primary', active);
      });
      matrixPanel.hidden = mode !== 'matrix';
      casesPanel.hidden = mode !== 'cases';
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    switchMode('matrix');
    renderMatrix();
    renderCases();
  };

  initChestPainSorter();
  initMyofascialMap();
  initSynovialLab();
});
