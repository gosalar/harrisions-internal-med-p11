/* Interactive Slide Lab widgets for Ch 387 · Periarticular Disorders of the Extremities */
Site.ready(() => {
  'use strict';

  const esc = (s) => (window.Site && Site.esc ? Site.esc(String(s)) : String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  /* =========================================================================
     Widget 1: Nine-Bursa Anatomical Locator & Red-Flag Triage
     ========================================================================= */
  (function initBursaLocator() {
    const root = document.querySelector('#w-bursa-locator .w-body');
    if (!root) return;

    const BURSAE = [
      {
        id: 'subacromial',
        name: 'Subacromial (subdeltoid)',
        view: 'Anterior',
        cx: 52, cy: 70,
        alert: false,
        tag: 'Most common form',
        location: 'Between the undersurface of the acromion and the humeral head, covered by the deltoid muscle (contiguous with the subdeltoid bursa).',
        triggers: 'Often accompanies rotator cuff tendinitis or other shoulder disorders.',
        exam: 'Pain in the anterolateral aspect of the shoulder.',
        flag: 'As it can develop in the setting of other shoulder disorders, directed examination and imaging are particularly important to rule these out.'
      },
      {
        id: 'olecranon',
        name: 'Olecranon',
        view: 'Posterior',
        cx: 207, cy: 102,
        alert: true,
        tag: 'Aspirate if red/warm',
        location: 'Posterior elbow, over the olecranon.',
        triggers: 'Friction, trauma, systemic disease (e.g., gout), or infection.',
        exam: 'Often presents with visible swelling over the olecranon.',
        flag: 'RED FLAG: When acutely inflamed with redness and/or warmth, exclude infection or gout by aspirating the bursa for Gram stain, culture, and urate crystal examination.'
      },
      {
        id: 'trochanteric',
        name: 'Trochanteric',
        view: 'Posterior',
        cx: 260, cy: 166,
        alert: false,
        tag: 'Greater trochanteric pain syndrome',
        location: 'Around the insertion of the gluteus medius onto the greater trochanter of the femur (gluteus medius/minimus tendinopathy with or without bursal inflammation).',
        triggers: 'Mechanical friction and tendinopathy.',
        exam: 'Lateral hip and upper thigh pain; tenderness over posterior greater trochanter (often worst lying on that side); pain on external rotation, resisted abduction, or direct pressure.',
        flag: 'Diagnosed clinically by history and physical examination; ultrasound may help in selected instances for diagnosis or guided glucocorticoid injection.'
      },
      {
        id: 'ischial',
        name: 'Ischial',
        view: 'Posterior',
        cx: 224, cy: 185,
        alert: false,
        tag: 'Hard-surface sitting',
        location: 'Separating the gluteus medius from the ischial tuberosity (as printed in the chapter; anatomically the gluteus maximus — see Correction in Bursitis).',
        triggers: 'Typically occurs from prolonged sitting on hard surfaces.',
        exam: 'Buttock/ischial tuberosity pain provoked by sitting.',
        flag: 'Management emphasizes preventing aggravating factors, rest, topical or systemic NSAIDs where appropriate, or local glucocorticoid injection.'
      },
      {
        id: 'iliopsoas',
        name: 'Iliopsoas',
        view: 'Anterior',
        cx: 71, cy: 166,
        alert: true,
        tag: 'Largest bursa in the body',
        location: 'Between the anterior aspect of the hip joint and the iliopsoas muscle.',
        triggers: 'Overuse or an underlying systemic disease process.',
        exam: 'Anterior hip pain made worse by hip extension and flexion.',
        flag: 'KEY EXCLUSION: Must be differentiated from pain originating within the hip joint.'
      },
      {
        id: 'prepatellar',
        name: 'Prepatellar',
        view: 'Anterior',
        cx: 64, cy: 236,
        alert: true,
        tag: 'Rule out gout / infection',
        location: 'Between the patella and the overlying skin.',
        triggers: 'Kneeling on hard surfaces.',
        exam: 'Anterior knee swelling and focal tenderness over the patella.',
        flag: 'RED FLAG: Gout or infection may also occur at this site.'
      },
      {
        id: 'anserine',
        name: 'Anserine',
        view: 'Anterior',
        cx: 86, cy: 256,
        alert: false,
        tag: '5 cm below medial joint line',
        location: 'Medial side of the tibia just below the knee joint under the conjoint tendon of the sartorius, gracilis, and semitendinosus muscles.',
        triggers: 'Friction/overuse around the medial proximal tibia.',
        exam: 'Pain elicited on climbing stairs and by direct pressure about 5 cm below the medial knee joint line.',
        flag: 'Differentiate from anterior patellar or lateral knee syndromes by exact medial sub-joint-line tenderness.'
      },
      {
        id: 'retrocalcaneal',
        name: 'Retrocalcaneal',
        view: 'Posterior',
        cx: 223, cy: 291,
        alert: true,
        tag: 'Deep heel · systemic links',
        location: 'Deeper bursa between the calcaneus and the posterior surface of the Achilles tendon (as printed in the chapter; anatomically the anterior surface of the Achilles tendon — see Correction in Bursitis).',
        triggers: 'Repetitive movement, trauma, or systemic disease: spondyloarthritis, rheumatoid arthritis, or gout.',
        exam: 'Pain at the back of the heel with swelling along the medial and/or lateral side of the tendon.',
        flag: 'SYSTEMIC LINK: Consider spondyloarthritis, rheumatoid arthritis, or gout alongside repetitive trauma.'
      },
      {
        id: 'achilles',
        name: 'Achilles (subcutaneous calcaneal)',
        view: 'Posterior',
        cx: 254, cy: 297,
        alert: false,
        tag: 'Superficial heel',
        location: 'Between the skin and the Achilles tendon.',
        triggers: 'Most often caused by overuse and ill-fitting shoes.',
        exam: 'Superficial posterior heel discomfort over the Achilles tendon.',
        flag: 'Distinguish from deeper retrocalcaneal bursitis, which sits between the calcaneus and tendon and links to SpA, RA, or gout.'
      }
    ];

    const CASES = [
      {
        prompt: 'Case 1/5: A patient develops acutely red, warm, visible swelling over the posterior elbow. Click the matching bursa.',
        answer: 'olecranon',
        explain: 'Acute inflammatory olecranon bursitis requires aspiration with Gram stain, culture, and examination for urate crystals to exclude infection or gout.'
      },
      {
        prompt: 'Case 2/5: A patient has anterior hip pain worsened by hip flexion and extension; you must distinguish this from intra-articular hip disease. Which bursa is it?',
        answer: 'iliopsoas',
        explain: 'The iliopsoas bursa is the largest bursa in the body and lies anterior to the hip joint; it is linked to overuse or systemic disease.'
      },
      {
        prompt: 'Case 3/5: Pain climbing stairs with focal tenderness about 5 cm below the medial knee joint line under the sartorius, gracilis, and semitendinosus tendons.',
        answer: 'anserine',
        explain: 'Anserine bursitis sits over the medial tibia just below the knee joint under the conjoint tendon.'
      },
      {
        prompt: 'Case 4/5: Deep posterior heel pain with swelling medial and/or lateral to the Achilles tendon in a patient with spondyloarthritis.',
        answer: 'retrocalcaneal',
        explain: 'Retrocalcaneal bursitis lies between the calcaneus and posterior Achilles tendon and associates with SpA, RA, or gout (unlike superficial Achilles bursitis from shoes).'
      },
      {
        prompt: 'Case 5/5: Lateral hip and upper thigh pain worst when lying on that side, reproduced by resisted hip abduction and external rotation.',
        answer: 'trochanteric',
        explain: 'Trochanteric bursitis (greater trochanteric pain syndrome) involves gluteus medius/minimus tendinopathy with or without bursal inflammation at the greater trochanter.'
      }
    ];

    let mode = 'atlas';
    let selectedId = 'subacromial';
    let caseIdx = 0;
    let caseDone = false;
    let caseCorrect = 0;
    let caseFeedback = null;

    function buildSvg() {
      const dots = BURSAE.map((b) => {
        const isActive = mode === 'atlas' && b.id === selectedId;
        const alertAttr = b.alert ? ' data-alert="true"' : '';
        const ring = b.alert ? `<circle class="bl-alert-ring" cx="${b.cx}" cy="${b.cy}" r="10.5"></circle>` : '';
        return `
          <g class="bl-hit" role="button" tabindex="0" data-bursa="${b.id}"
             aria-label="${esc(b.name)} bursa (${esc(b.view)})"
             aria-pressed="${isActive ? 'true' : 'false'}"${alertAttr}>
            <circle cx="${b.cx}" cy="${b.cy}" r="28" fill="transparent"></circle>
            ${ring}
            <circle class="bl-dot" cx="${b.cx}" cy="${b.cy}" r="6.5"></circle>
          </g>`;
      }).join('');

      return `
        <svg class="bl-svg" viewBox="0 0 320 342" role="img" aria-label="Anterior and posterior body schematic with nine tappable bursae">
          <g stroke="var(--line-strong)" stroke-width="1.5" fill="var(--surface-2)">
            <!-- Anterior figure -->
            <text x="78" y="18" text-anchor="middle" fill="var(--muted)" font-size="10" font-family="var(--font-mono)" letter-spacing="1.2">ANTERIOR</text>
            <circle cx="78" cy="40" r="14"></circle>
            <path d="M52,64 Q78,56 104,64 L112,135 L100,137 L96,95 L96,162 L100,296 L83,296 L79,192 L77,192 L73,296 L56,296 L60,162 L60,95 L56,137 L44,135 Z"></path>
            <!-- Posterior figure -->
            <text x="238" y="18" text-anchor="middle" fill="var(--muted)" font-size="10" font-family="var(--font-mono)" letter-spacing="1.2">POSTERIOR</text>
            <circle cx="238" cy="40" r="14"></circle>
            <path d="M212,64 Q238,56 264,64 L274,135 L262,137 L256,95 L256,162 L262,302 L244,302 L239,192 L237,192 L232,302 L214,302 L220,162 L220,95 L214,137 L202,135 Z"></path>
          </g>
          <g stroke="var(--line)" stroke-dasharray="3 3">
            <line x1="160" y1="24" x2="160" y2="314"></line>
          </g>
          <!-- Legend -->
          <circle cx="20" cy="330" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"></circle>
          <text x="30" y="334" fill="var(--muted)" font-size="10" font-family="var(--font-body)">Standard</text>
          <circle cx="102" cy="330" r="8" fill="none" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="3 2"></circle>
          <circle cx="102" cy="330" r="4.5" fill="var(--surface)" stroke="var(--bad)" stroke-width="2"></circle>
          <text x="115" y="334" fill="var(--muted)" font-size="10" font-family="var(--font-body)">Aspirate / Systemic / Joint exclusion</text>
          ${dots}
        </svg>`;
    }

    function render() {
      const chips = BURSAE.map((b) =>
        `<button type="button" data-bursa="${b.id}" aria-pressed="${mode === 'atlas' && b.id === selectedId ? 'true' : 'false'}">${esc(b.name.split(' (')[0])}</button>`
      ).join('');

      let rightPanel = '';
      if (mode === 'atlas') {
        const b = BURSAE.find((x) => x.id === selectedId) || BURSAE[0];
        rightPanel = `
          <div class="w-out" aria-live="polite">
            <div class="w-big">${esc(b.name)}</div>
            <p class="w-note" style="margin:0 0 4px"><strong>${esc(b.view)} view</strong> · ${esc(b.tag)}</p>
            <div class="bl-meta">
              <div><strong>Anatomic Location</strong>${esc(b.location)}</div>
              <div><strong>Triggers / Causes</strong>${esc(b.triggers)}</div>
              <div><strong>Key Presentation &amp; Exam</strong>${esc(b.exam)}</div>
            </div>
            <div class="bl-flag${b.alert ? '' : ' calm'}">${esc(b.flag)}</div>
          </div>`;
      } else {
        const c = CASES[caseIdx];
        const fbHtml = caseFeedback
          ? `<div class="w-feedback ${caseFeedback.ok ? 'ok' : 'no'}" style="margin-top:10px;padding:10px 12px">${esc(caseFeedback.text)}</div>`
          : `<p class="w-note" style="margin-top:8px">Tap a marker on the body diagram or choose one of the nine bursa buttons above.</p>`;
        const navBtn = caseDone
          ? (caseIdx < CASES.length - 1
            ? `<button type="button" class="btn primary" data-next="1" style="margin-top:10px;min-height:44px;padding:8px 14px">Next case</button>`
            : `<button type="button" class="btn primary" data-restart="1" style="margin-top:10px;min-height:44px;padding:8px 14px">Restart triage (${caseCorrect}/${CASES.length})</button>`)
          : '';
        rightPanel = `
          <div class="w-out" aria-live="polite">
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--muted);margin-bottom:6px">TRIAGE SCORE: ${caseCorrect}/${CASES.length}</div>
            <p class="bl-case-q">${esc(c.prompt)}</p>
            ${fbHtml}
            ${navBtn}
          </div>`;
      }

      root.innerHTML = `
        <div class="bl-mode-bar" role="group" aria-label="Bursa lab mode">
          <button type="button" class="btn${mode === 'atlas' ? ' primary' : ''}" data-mode="atlas" aria-pressed="${mode === 'atlas'}" style="min-height:44px;padding:6px 12px">Atlas Explorer</button>
          <button type="button" class="btn${mode === 'triage' ? ' primary' : ''}" data-mode="triage" aria-pressed="${mode === 'triage'}" style="min-height:44px;padding:6px 12px">Triage Quiz (5 cases)</button>
        </div>
        <div class="bl-chips" role="group" aria-label="Select bursa">${chips}</div>
        <div class="bl-layout">
          <div class="bl-svg-wrap">${buildSvg()}</div>
          <div>${rightPanel}</div>
        </div>`;

      bindEvents();
    }

    function pickBursa(id) {
      if (mode === 'atlas') {
        selectedId = id;
        render();
        return;
      }
      if (caseDone) return;
      const c = CASES[caseIdx];
      const chosen = BURSAE.find((b) => b.id === id);
      const ans = BURSAE.find((b) => b.id === c.answer);
      const ok = id === c.answer;
      caseDone = true;
      if (ok) caseCorrect += 1;
      caseFeedback = {
        ok,
        text: ok
          ? `Correct — ${ans.name}. ${c.explain}`
          : `You chose ${chosen ? chosen.name : id}; the match is ${ans.name}. ${c.explain}`
      };
      render();
    }

    function bindEvents() {
      root.querySelectorAll('[data-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.mode;
          if (mode === 'triage') {
            caseIdx = 0; caseDone = false; caseCorrect = 0; caseFeedback = null;
          }
          render();
        });
      });
      root.querySelectorAll('[data-bursa]').forEach((el) => {
        el.addEventListener('click', () => pickBursa(el.dataset.bursa));
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pickBursa(el.dataset.bursa);
          }
        });
      });
      const next = root.querySelector('[data-next]');
      if (next) next.addEventListener('click', () => {
        caseIdx = Math.min(CASES.length - 1, caseIdx + 1);
        caseDone = false;
        caseFeedback = null;
        render();
      });
      const restart = root.querySelector('[data-restart]');
      if (restart) restart.addEventListener('click', () => {
        caseIdx = 0; caseDone = false; caseCorrect = 0; caseFeedback = null;
        render();
      });
    }

    render();
  })();

  /* =========================================================================
     Widget 2: Shoulder Abduction Arc & Active vs. Passive ROM Explorer
     ========================================================================= */
  (function initShoulderArc() {
    const root = document.querySelector('#w-shoulder-arc .w-body');
    if (!root) return;

    const DISORDERS = {
      impingement: {
        title: 'Rotator Cuff Tendinitis (Impingement)',
        maxActive: 180,
        maxPassive: 180,
        arcMin: 60,
        arcMax: 120,
        arcLabel: '60°–120° painful active arc',
        detailActive: (deg) => (deg >= 60 && deg <= 120)
          ? 'Inside the classic 60°–120° painful arc: the supraspinatus tendon is impinged beneath the anterior third of the acromion and coracoacromial ligament. Often accompanied by subacromial bursitis.'
          : (deg < 60
            ? 'Below 60°: humeral tuberosity has not yet risen tightly under the acromion.'
            : 'Above 120°: the painful impingement arc clears overhead; tenderness remains over the lateral humeral head just below the acromion.'),
        detailPassive: () => 'Passive range of motion is generally preserved relative to adhesive capsulitis; pain is classically elicited on active overhead abduction between 60° and 120°.'
      },
      tear: {
        title: 'Rotator Cuff Tear',
        maxActive: 180,
        maxPassive: 180,
        arcMin: 90,
        arcMax: 180,
        arcLabel: '>90° painful arc + drop arm test',
        detailActive: (deg) => deg > 90
          ? 'Painful abduction arc above 90°. Suspect a cuff tear when accompanied by failure to control shoulder adduction (drop arm test) or weakness in external rotation. Confirm with ultrasound or MRI.'
          : 'Below 90°: weakness of abduction and external rotation may still be present. No single exam finding is diagnostic—ultrasound or MRI establishes the tear.',
        detailPassive: () => 'During the drop arm test, inability to smoothly control shoulder adduction suggests a tear, whereas adhesive capsulitis physically restricts both active and passive motion.'
      },
      capsulitis: {
        title: 'Adhesive Capsulitis (Frozen Shoulder)',
        maxActive: 85,
        maxPassive: 85,
        arcMin: 0,
        arcMax: 180,
        arcLabel: 'Active & passive ROM restricted',
        detailActive: (deg) => deg > 85
          ? 'Blocked by capsular thickening and fibrosis: active motion stops well short of full overhead elevation. Diagnosis rests on exam showing restricted active AND passive ROM not due to other causes.'
          : 'Gradual or rapid pain and stiffness with night pain interfering with sleep. Both active and passive movements are restricted.',
        detailPassive: (deg) => deg > 85
          ? 'Even with examiner assistance (passive motion), the thickened, fibrotic capsule restricts movement—distinguishing adhesive capsulitis from uncomplicated tendinitis.'
          : 'Both active and passive movements are restricted; plain X-ray, ultrasound, and MRI have no diagnostic findings but rule out other conditions.'
      }
    };

    let disorderKey = 'impingement';
    let motion = 'active';
    let angle = 95;

    function render() {
      const d = DISORDERS[disorderKey];
      const clampedAngle = Math.max(0, Math.min(180, Number(angle) || 0));
      const effectiveAngle = disorderKey === 'capsulitis' ? Math.min(clampedAngle, 85) : clampedAngle;
      const inPainZone = disorderKey === 'capsulitis'
        ? clampedAngle > 85
        : (motion === 'active' && clampedAngle >= d.arcMin && clampedAngle <= d.arcMax);

      // SVG geometry: shoulder pivot at (110, 108), arm length 84
      const rad = ((effectiveAngle - 90) * Math.PI) / 180;
      const armX = 110 + Math.cos(rad) * 84;
      const armY = 108 - Math.sin(rad) * 84;
      const clampedPct = Math.max(0, Math.min(100, Math.round((clampedAngle / 180) * 100)));
      const zoneColor = inPainZone ? 'var(--bad)' : 'var(--good)';
      const statusText = disorderKey === 'capsulitis'
        ? (clampedAngle > 85 ? 'Restricted active & passive ROM' : 'Stiff / painful')
        : (inPainZone ? 'Painful zone' : 'Outside peak arc');
      const noteText = motion === 'active' ? d.detailActive(clampedAngle) : d.detailPassive(clampedAngle);

      // Wait: draw angle arc correctly in SVG: 0 deg down (110, 192), 90 deg right (194, 108), 180 deg up (110, 24)
      const pt = (deg, r) => {
        const a = ((deg - 90) * Math.PI) / 180;
        return [110 + Math.cos(a) * r, 108 - Math.sin(a) * r];
      };
      const zoneArcD = (d) => {
        const arcStart = pt(d.arcMin, 58);
        const arcEnd = pt(d.arcMax, 58);
        const largeArc = (d.arcMax - d.arcMin) > 180 ? 1 : 0;
        return `M ${arcStart[0].toFixed(1)} ${arcStart[1].toFixed(1)} A 58 58 0 ${largeArc} 0 ${arcEnd[0].toFixed(1)} ${arcEnd[1].toFixed(1)}`;
      };

      root.innerHTML = `
        <div class="sa-modes" role="group" aria-label="Shoulder disorder">
          <button type="button" data-d="impingement" aria-pressed="${disorderKey === 'impingement'}">Impingement</button>
          <button type="button" data-d="tear" aria-pressed="${disorderKey === 'tear'}">Rotator Cuff Tear</button>
          <button type="button" data-d="capsulitis" aria-pressed="${disorderKey === 'capsulitis'}">Adhesive Capsulitis</button>
        </div>
        <div class="sa-layout">
          <div>
            <svg class="w-svg sa-svg" viewBox="0 0 260 220" role="img" aria-label="Schematic shoulder coronal abduction diagram showing humerus angle relative to acromion">
              <!-- Torso silhouette -->
              <rect x="42" y="76" width="54" height="128" rx="4" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"></rect>
              <text x="69" y="146" text-anchor="middle" fill="var(--muted)" font-size="10" font-family="var(--font-mono)">TRUNK</text>
              <!-- Acromion roof -->
              <path d="M90,74 L142,74 L142,84 L96,84 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"></path>
              <text x="148" y="81" fill="var(--accent)" font-size="9.5" font-family="var(--font-mono)">Acromion</text>
              <!-- Subacromial space indicator -->
              <circle id="sa-bursa-dot" cx="110" cy="96" r="8" fill="${inPainZone ? 'var(--bad-soft)' : 'var(--info-soft)'}" stroke="${inPainZone ? 'var(--bad)' : 'var(--info)'}" stroke-width="1.5"></circle>
              <!-- Reference degrees -->
              <line x1="110" y1="108" x2="110" y2="196" stroke="var(--line)" stroke-dasharray="3 3"></line>
              <line x1="110" y1="108" x2="198" y2="108" stroke="var(--line)" stroke-dasharray="3 3"></line>
              <line x1="110" y1="108" x2="110" y2="20" stroke="var(--line)" stroke-dasharray="3 3"></line>
              <text x="102" y="206" text-anchor="end" fill="var(--muted)" font-size="9.5" font-family="var(--font-mono)">0°</text>
              <text x="204" y="112" fill="var(--muted)" font-size="9.5" font-family="var(--font-mono)">90°</text>
              <text x="102" y="24" text-anchor="end" fill="var(--muted)" font-size="9.5" font-family="var(--font-mono)">180°</text>
              <path id="sa-zone-arc" d="${zoneArcD(d)}" fill="none" stroke="${disorderKey === 'capsulitis' ? 'var(--warn)' : 'var(--bad)'}" stroke-width="5" stroke-dasharray="4 3" opacity="0.85"></path>
              <!-- Moving humerus -->
              <line id="sa-arm" x1="110" y1="108" x2="${armX.toFixed(1)}" y2="${armY.toFixed(1)}" stroke="${zoneColor}" stroke-width="10" stroke-linecap="round"></line>
              <circle cx="110" cy="108" r="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"></circle>
              <text id="sa-deg-svg" x="195" y="34" text-anchor="end" fill="var(--ink)" font-size="13" font-weight="600" font-family="var(--font-mono)">${effectiveAngle}°</text>
              <text id="sa-mot-svg" x="195" y="48" text-anchor="end" fill="var(--muted)" font-size="9.5" font-family="var(--font-mono)">${motion === 'active' ? 'ACTIVE' : 'PASSIVE'}</text>
              <text x="130" y="216" text-anchor="middle" fill="var(--muted)" font-size="8.5" font-family="var(--font-body)">Dashed arc = painful / restricted zone (schematic)</text>
            </svg>
          </div>
          <div>
            <div class="w-row">
              <label for="sa-range">Target abduction angle</label>
              <output id="sa-out" for="sa-range">${clampedAngle}°</output>
              <input id="sa-range" type="range" min="0" max="180" step="5" value="${clampedAngle}">
            </div>
            <div class="sa-modes" role="group" aria-label="Motion type">
              <button type="button" data-m="active" aria-pressed="${motion === 'active'}">Active motion</button>
              <button type="button" data-m="passive" aria-pressed="${motion === 'passive'}">Passive assisted</button>
            </div>
            <div class="w-out" aria-live="polite">
              <div class="w-big" id="sa-status">${esc(statusText)}</div>
              <div class="sa-meter-wrap">
                <div class="meter"><i id="sa-bar" style="width:${clampedPct}%;background:${zoneColor}"></i></div>
              </div>
              <p class="w-note" id="sa-note" style="margin:0">${esc(noteText)}</p>
              <div class="sa-angle-band">
                <span class="sa-pill${inPainZone ? ' hot' : ' ok'}" id="sa-pill-arc">${esc(d.arcLabel)}</span>
                <span class="sa-pill" id="sa-pill-title">${esc(d.title)}</span>
              </div>
            </div>
          </div>
        </div>`;

      const updateDynamic = () => {
        const dd = DISORDERS[disorderKey];
        const ca = Math.max(0, Math.min(180, Number(angle) || 0));
        const ea = disorderKey === 'capsulitis' ? Math.min(ca, 85) : ca;
        const hot = disorderKey === 'capsulitis'
          ? ca > 85
          : (motion === 'active' && ca >= dd.arcMin && ca <= dd.arcMax);
        const r = ((ea - 90) * Math.PI) / 180;
        const ax = 110 + Math.cos(r) * 84;
        const ay = 108 - Math.sin(r) * 84;
        const pct = Math.max(0, Math.min(100, Math.round((ca / 180) * 100)));
        const zc = hot ? 'var(--bad)' : 'var(--good)';
        const st = disorderKey === 'capsulitis'
          ? (ca > 85 ? 'Restricted active & passive ROM' : 'Stiff / painful')
          : (hot ? 'Painful zone' : 'Outside peak arc');
        const nt = motion === 'active' ? dd.detailActive(ca) : dd.detailPassive(ca);

        const arm = root.querySelector('#sa-arm');
        if (arm) { arm.setAttribute('x2', ax.toFixed(1)); arm.setAttribute('y2', ay.toFixed(1)); arm.setAttribute('stroke', zc); }
        const bdot = root.querySelector('#sa-bursa-dot');
        if (bdot) { bdot.setAttribute('fill', hot ? 'var(--bad-soft)' : 'var(--info-soft)'); bdot.setAttribute('stroke', hot ? 'var(--bad)' : 'var(--info)'); }
        const zArc = root.querySelector('#sa-zone-arc');
        if (zArc) { zArc.setAttribute('d', zoneArcD(dd)); zArc.setAttribute('stroke', disorderKey === 'capsulitis' ? 'var(--warn)' : 'var(--bad)'); }
        const degSvg = root.querySelector('#sa-deg-svg');
        if (degSvg) degSvg.textContent = `${ea}°`;
        const motSvg = root.querySelector('#sa-mot-svg');
        if (motSvg) motSvg.textContent = motion === 'active' ? 'ACTIVE' : 'PASSIVE';
        const out = root.querySelector('#sa-out');
        if (out) out.textContent = `${ca}°`;
        const statusEl = root.querySelector('#sa-status');
        if (statusEl) statusEl.textContent = st;
        const barEl = root.querySelector('#sa-bar');
        if (barEl) { barEl.style.width = `${pct}%`; barEl.style.background = zc; }
        const noteEl = root.querySelector('#sa-note');
        if (noteEl) noteEl.textContent = nt;
        const pArc = root.querySelector('#sa-pill-arc');
        if (pArc) { pArc.textContent = dd.arcLabel; pArc.className = `sa-pill${hot ? ' hot' : ' ok'}`; }
        const pTitle = root.querySelector('#sa-pill-title');
        if (pTitle) pTitle.textContent = dd.title;
      };

      root.querySelectorAll('[data-d]').forEach((btn) => {
        btn.addEventListener('click', () => {
          disorderKey = btn.dataset.d;
          root.querySelectorAll('[data-d]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === disorderKey)));
          updateDynamic();
        });
      });
      root.querySelectorAll('[data-m]').forEach((btn) => {
        btn.addEventListener('click', () => {
          motion = btn.dataset.m;
          root.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === motion)));
          updateDynamic();
        });
      });
      const range = root.querySelector('#sa-range');
      if (range) {
        range.addEventListener('input', () => {
          angle = Math.max(0, Math.min(180, Number(range.value) || 0));
          updateDynamic();
        });
      }
    }

    render();
  })();

  /* =========================================================================
     Widget 3: Five-Disorder Shoulder Diagnostic Matrix & Case Walkthrough
     ========================================================================= */
  (function initShoulderDiff() {
    const root = document.querySelector('#w-shoulder-diff .w-body');
    if (!root) return;

    const DIMENSIONS = [
      {
        key: 'age', label: 'Age & Risk',
        rows: [
          ['Impingement / Tendinitis', 'Spontaneous, injury, or overuse (baseball, tennis, swimming); work/home ergonomics.'],
          ['Rotator Cuff Tear', 'Acute: sports, falling on an outstretched arm, heavy lift. Subacute/chronic: more common, middle-aged/older, OA risk factor.'],
          ['Calcific Tendinitis', 'Usually after age 40; not overuse/systemic disease, though linked with diabetes, thyroid disease, possible genetics.'],
          ['Bicipital Tendinitis / Rupture', 'Friction in bicipital groove. Rupture: vigorous exercise (active) vs older adult.'],
          ['Adhesive Capsulitis', 'More common in women >50; post-immobility or idiopathic; diabetes, COPD, MI, thyroid disease.']
        ]
      },
      {
        key: 'pain', label: 'Pain & Location',
        rows: [
          ['Impingement / Tendinitis', 'Dull ache interfering with sleep; severe active overhead pain (60°–120°); lateral humeral head tenderness.'],
          ['Rotator Cuff Tear', 'Pain plus weakness of abduction and external rotation.'],
          ['Calcific Tendinitis', 'Asymptomatic or sudden, severe shoulder pain from acute inflammation (supraspinatus 63%).'],
          ['Bicipital Tendinitis / Rupture', 'Anterior pain radiating down biceps into forearm; tenderness over bicipital groove. Older rupture often painless bulge.'],
          ['Adhesive Capsulitis', 'Gradual or rapid pain and stiffness; night pain interfering with sleep; tender to palpation.']
        ]
      },
      {
        key: 'exam', label: 'Motion & Maneuvers',
        rows: [
          ['Impingement / Tendinitis', 'Active overhead abduction arc 60°–120° especially painful.'],
          ['Rotator Cuff Tear', 'Painful arc >90°, drop arm test (cannot control adduction), external rotation weakness. No single test diagnostic.'],
          ['Calcific Tendinitis', 'Severe acute pain may limit use; tenderness correlates with deposit.'],
          ['Bicipital Tendinitis / Rupture', 'Yergason’s test: resisted forearm supination with elbow at 90° elicits pain along biceps tendon.'],
          ['Adhesive Capsulitis', 'BOTH active and passive shoulder movements restricted; exam establishes diagnosis.']
        ]
      },
      {
        key: 'imaging', label: 'Imaging',
        rows: [
          ['Impingement / Tendinitis', 'Often clinical; directed exam/imaging rules out other shoulder disorders (e.g., accompanying subacromial bursitis).'],
          ['Rotator Cuff Tear', 'Diagnosis is established by ultrasound or MRI.'],
          ['Calcific Tendinitis', 'Diagnosis can be made by radiograph or ultrasound (hydroxyapatite deposit).'],
          ['Bicipital Tendinitis / Rupture', 'Clinical presentation; rupture recognized by persistent swelling from biceps retraction.'],
          ['Adhesive Capsulitis', 'No diagnostic findings on plain X-ray, US, or MRI—used only to rule out other conditions.']
        ]
      },
      {
        key: 'tx', label: 'Management',
        rows: [
          ['Impingement / Tendinitis', 'NSAIDs, local glucocorticoid injection, PT; subacromial decompression if refractory.'],
          ['Rotator Cuff Tear', 'Depends on duration, tear degree, disability, OA. Surgical referral for moderate–severe acute/acute-on-chronic tears with functional loss or failed conservative care.'],
          ['Calcific Tendinitis', 'Mostly self-limited: PT and/or NSAIDs. Refractory: US-guided needle aspiration/lavage, shock wave therapy, or surgery.'],
          ['Bicipital Tendinitis / Rupture', 'Healthy active rupture: surgical repair ASAP. Older painless rupture: surgery usually not necessary.'],
          ['Adhesive Capsulitis', 'PT is foundation; NSAIDs/steroid injection; slow forceful contrast injection or manipulation under anesthesia. Spontaneous improvement in 1–3 yrs.']
        ]
      }
    ];

    const CASES = [
      {
        stem: 'A 31-year-old swimmer has dull lateral shoulder pain disrupting sleep and sharp pain actively raising the arm between 60° and 120°.',
        opts: ['Rotator cuff tendinitis (impingement)', 'Adhesive capsulitis', 'Older-adult bicipital rupture', 'Calcific tendinitis'],
        ans: 0,
        explain: 'Overhead sports with a 60°–120° active painful arc and lateral humeral head tenderness classically reflect rotator cuff tendinitis (impingement syndrome), most often supraspinatus.'
      },
      {
        stem: 'A 63-year-old man with shoulder OA falls on an outstretched hand and has a positive drop arm test and external rotation weakness. What confirms the diagnosis?',
        opts: ['Plain radiograph alone', 'Ultrasound or MRI', 'Yergason’s test', 'Forceful contrast injection'],
        ans: 1,
        explain: 'No single maneuver diagnoses a rotator cuff tear; ultrasound or MRI establishes the diagnosis.'
      },
      {
        stem: 'A 46-year-old man with diabetes has sudden, severe shoulder pain without trauma. Which crystal accounts for the tendon deposit?',
        opts: ['Urate crystals', 'Calcium pyrophosphate', 'Hydroxyapatite', 'Cholesterol esters'],
        ans: 2,
        explain: 'Calcific tendinitis deposits calcium salts, primarily hydroxyapatite—in the supraspinatus in 63% of patients—and is linked to diabetes and thyroid disorders.'
      },
      {
        stem: 'A 39-year-old patient has anterior shoulder pain radiating into the forearm and pain on resisted forearm supination with the elbow at 90°.',
        opts: ['Finkelstein’s test — de Quervain’s', 'Drop arm test — cuff tear', 'Resisted wrist flexion — medial epicondylitis', 'Yergason’s test — bicipital tendinitis'],
        ans: 3,
        explain: 'Resisted supination of the forearm with the elbow flexed at 90° is Yergason’s test for friction/inflammation of the long head of the biceps in the bicipital groove.'
      },
      {
        stem: 'A 56-year-old woman with diabetes has restricted active AND passive shoulder ROM, night pain, and unremarkable X-ray, ultrasound, and MRI.',
        opts: ['Normal imaging rules out adhesive capsulitis', 'Start physical therapy as foundation of treatment', 'Refer immediately for biceps repair', 'Wait for drop arm test to become positive'],
        ans: 1,
        explain: 'Adhesive capsulitis has no diagnostic imaging findings (imaging rules out other causes). Physical therapy is the foundation of treatment; most improve spontaneously over 1–3 years.'
      }
    ];

    let mode = 'matrix';
    let dimKey = 'exam';
    let cIdx = 0;
    let picked = null;
    let score = 0;

    function render() {
      let body = '';
      if (mode === 'matrix') {
        const tabs = DIMENSIONS.map((d) =>
          `<button type="button" data-dim="${d.key}" aria-pressed="${d.key === dimKey}">${esc(d.label)}</button>`
        ).join('');
        const dim = DIMENSIONS.find((d) => d.key === dimKey) || DIMENSIONS[0];
        const cards = dim.rows.map(([title, text]) =>
          `<div class="sd-card"><h5>${esc(title)}</h5><p>${esc(text)}</p></div>`
        ).join('');
        body = `<div class="sd-tabs" role="group" aria-label="Comparison dimension">${tabs}</div><div class="sd-grid">${cards}</div>`;
      } else {
        const c = CASES[cIdx];
        const opts = c.opts.map((o, i) => {
          let cls = 'sd-opt';
          if (picked !== null) {
            if (i === c.ans) cls += ' correct';
            else if (i === picked) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-opt="${i}" ${picked !== null ? 'disabled' : ''}>${esc(o)}</button>`;
        }).join('');
        const fb = picked !== null
          ? `<div class="w-feedback ${picked === c.ans ? 'ok' : 'no'}" style="margin-top:10px;padding:10px 12px">${esc(c.explain)}</div>`
          : '';
        const nav = picked !== null
          ? (cIdx < CASES.length - 1
            ? `<button type="button" class="btn primary" data-next="1" style="min-height:44px;padding:8px 14px">Next case</button>`
            : `<button type="button" class="btn primary" data-restart="1" style="min-height:44px;padding:8px 14px">Restart (${score}/${CASES.length})</button>`)
          : '';
        body = `
          <div class="w-out" aria-live="polite">
            <div class="sd-case-head"><span>CASE ${cIdx + 1} OF ${CASES.length}</span><span>SCORE ${score}/${CASES.length}</span></div>
            <p style="margin:0 0 6px;font-size:15.5px">${esc(c.stem)}</p>
            <div class="sd-opts">${opts}</div>
            ${fb}
            <div class="sd-nav">${nav}</div>
          </div>`;
      }

      root.innerHTML = `
        <div class="sd-mode-bar" role="group" aria-label="Shoulder tool mode">
          <button type="button" class="btn${mode === 'matrix' ? ' primary' : ''}" data-mode="matrix" aria-pressed="${mode === 'matrix'}" style="min-height:44px;padding:6px 12px">Compare Matrix</button>
          <button type="button" class="btn${mode === 'cases' ? ' primary' : ''}" data-mode="cases" aria-pressed="${mode === 'cases'}" style="min-height:44px;padding:6px 12px">Case Walkthrough (5)</button>
        </div>
        ${body}`;

      root.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
        mode = b.dataset.mode;
        if (mode === 'cases') { cIdx = 0; picked = null; score = 0; }
        render();
      }));
      root.querySelectorAll('[data-dim]').forEach((b) => b.addEventListener('click', () => {
        dimKey = b.dataset.dim;
        render();
      }));
      root.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
        if (picked !== null) return;
        picked = Number(b.dataset.opt);
        if (picked === CASES[cIdx].ans) score += 1;
        render();
      }));
      const nxt = root.querySelector('[data-next]');
      if (nxt) nxt.addEventListener('click', () => { cIdx += 1; picked = null; render(); });
      const rst = root.querySelector('[data-restart]');
      if (rst) rst.addEventListener('click', () => { cIdx = 0; picked = null; score = 0; render(); });
    }

    render();
  })();

  /* =========================================================================
     Widget 4: Extremity Tendinopathy, Maneuver & Management Matcher
     ========================================================================= */
  (function initExtremitySorter() {
    const root = document.querySelector('#w-extremity-sorter .w-body');
    if (!root) return;

    const ITEMS = [
      {
        region: 'wrist', regionLabel: 'Wrist & Hand',
        name: 'De Quervain’s Tenosynovitis',
        anatomy: 'Abductor pollicis longus & extensor pollicis brevis in fibrous sheath at radial styloid.',
        risk: 'Repetitive wrist twisting, pregnancy, parents holding babies with thumb outstretched.',
        test: 'Finkelstein test (thumb in palm, fingers over thumb, ulnar deviate wrist).',
        tx: 'Wrist splinting + NSAIDs; local glucocorticoid injection if severe/refractory.'
      },
      {
        region: 'elbow', regionLabel: 'Elbow',
        name: 'Lateral Epicondylitis',
        anatomy: 'Common extensor attachment at lateral epicondyle (radiates to forearm/dorsum of wrist).',
        risk: 'Resisted wrist extension & supination; mostly non-tennis (weeds, suitcases, screwdriver); tennis backhand with flexed elbow.',
        test: 'Reproduced by shaking hands or opening doors.',
        tx: 'Rest, NSAIDs, sling/splint at 90° flexion if severe; one-time steroid only (avoid repeats); forearm band 2.5–5.0 cm below elbow; PT after 4–6 wk. Recalcitrant: US-guided needle tenotomy + PRP or surgical release.'
      },
      {
        region: 'elbow', regionLabel: 'Elbow',
        name: 'Medial Epicondylitis',
        anatomy: 'Pronator teres & forearm flexors (especially flexor carpi radialis); age >35 yrs.',
        risk: 'Resisted wrist flexion & pronation; work tasks, golf swing, baseball throwing.',
        test: 'Tenderness distal to medial epicondyle; pain on resisted wrist flexion & pronation with elbow extended.',
        tx: 'Rest ≥4–6 wk, NSAIDs, possible splinting, one-time steroid if severe, then PT; surgery only if unresponsive after ≥1 year.'
      },
      {
        region: 'knee', regionLabel: 'Knee & Thigh',
        name: 'Patellar Tendinitis',
        anatomy: 'Patellar tendon attachment at lower pole of the patella.',
        risk: 'Jumping sports, climbing stairs, deep knee squats.',
        test: 'Tenderness over lower pole of the patella.',
        tx: 'Rest, icing, NSAIDs, followed by physical therapy.'
      },
      {
        region: 'knee', regionLabel: 'Knee & Thigh',
        name: 'Iliotibial Band Syndrome',
        anatomy: 'Thick connective tissue (ilium to tibia) over lateral femoral condyle.',
        risk: 'Varus knee alignment, distance running, poorly fitted shoes, uneven terrain.',
        test: 'Aching/burning lateral knee pain radiating up thigh toward hip.',
        tx: 'Rest, NSAIDs, PT, fix risk factors. Avoid running ≥2 weeks after glucocorticoid injection. Rare surgical release.'
      },
      {
        region: 'foot', regionLabel: 'Foot & Systemic',
        name: 'Drug-induced Tendinopathies',
        anatomy: 'Lower-extremity tendons most affected, especially Achilles tendon.',
        risk: 'Quinolones, glucocorticoids, aromatase inhibitors, statins (mechanism unknown).',
        test: 'Pain/swelling or rupture as first clue; US & MRI show structure/integrity.',
        tx: 'Withdraw suspected agent & avoid reintroduction where possible; ruptures may need surgery.'
      },
      {
        region: 'foot', regionLabel: 'Foot & Systemic',
        name: 'Plantar Fasciitis',
        anatomy: 'Plantar fascia attachment to medial tuberosity of calcaneus.',
        risk: 'Obesity, pes planus, pes cavus, limited ankle dorsiflexion, prolonged standing, hard surfaces, faulty shoes, running.',
        test: 'Severe morning first-step pain; US shows thickening & diffuse hypoechogenicity; heel spurs have little significance.',
        tx: '>80% resolve in 12 mo. Orthotics, strapping, neutral night splint, NSAIDs. Steroid raises rupture risk. Fasciotomy after ≥6–12 mo.'
      }
    ];

    const CHALLENGES = [
      {
        stem: 'Which condition requires placing a forearm band 2.5–5.0 cm below the elbow and avoiding repeat glucocorticoid injections?',
        opts: ['Medial epicondylitis', 'Lateral epicondylitis', 'De Quervain’s tenosynovitis', 'Patellar tendinitis'],
        ans: 1,
        explain: 'Lateral epicondylitis uses a counterforce forearm band 2.5–5.0 cm below the elbow; only a one-time glucocorticoid injection is considered for severe acute pain.'
      },
      {
        stem: 'Which maneuver uses resisted wrist flexion and pronation with the elbow extended?',
        opts: ['Finkelstein’s test', 'Yergason’s test', 'Medial epicondylitis test', 'Drop arm test'],
        ans: 2,
        explain: 'Medial epicondylitis affects the pronator teres and forearm flexors (especially flexor carpi radialis) and is reproduced by resisting wrist flexion and pronation with the elbow extended.'
      },
      {
        stem: 'A postpartum parent has pain pinching with the thumb and radial styloid tenderness. First-line treatment?',
        opts: ['Wrist splinting and NSAIDs', 'Immediate surgical release', 'Neutral ankle night splint', 'Forceful contrast injection'],
        ans: 0,
        explain: 'De Quervain’s tenosynovitis starts with wrist splinting and NSAIDs; local glucocorticoid injection is reserved for severe or refractory cases.'
      },
      {
        stem: 'Which four drug classes are most associated with Achilles-predominant drug-induced tendinopathy?',
        opts: ['Beta blockers, ACE inhibitors, thiazides, PPIs', 'Quinolones, glucocorticoids, aromatase inhibitors, statins', 'NSAIDs, methotrexate, colchicine, allopurinol', 'SSRIs, opioids, anticoagulants, bisphosphonates'],
        ans: 1,
        explain: 'Quinolones, glucocorticoids, aromatase inhibitors, and statins are the four classes highlighted in the chapter.'
      },
      {
        stem: 'After a local glucocorticoid injection for iliotibial band syndrome, how long must running be avoided?',
        opts: ['48 hours', 'At least 4–6 weeks', 'At least 6–12 months', 'At least 2 weeks'],
        ans: 3,
        explain: 'Running must be avoided for at least 2 weeks after a local glucocorticoid injection over the lateral femoral condyle.'
      },
      {
        stem: 'Which imaging finding in plantar fasciitis indicates edema at the calcaneal attachment?',
        opts: ['Calcaneal heel spur on X-ray', 'Hydroxyapatite shadow on CT', 'Thickening and diffuse hypoechogenicity on ultrasound', 'Diagnostic subacromial narrowing'],
        ans: 2,
        explain: 'Ultrasound shows thickening of the plantar fascia and diffuse hypoechogenicity indicating edema; plain-radiograph heel spurs have little diagnostic significance.'
      },
      {
        stem: 'What minimum failed conservative-care duration applies before plantar fasciotomy vs. surgical release for medial epicondylitis?',
        opts: ['Plantar fasciotomy: ≥6–12 months · Medial epicondylitis: ≥1 year', 'Both: 4–6 weeks', 'Plantar fasciotomy: 2 weeks · Medial epicondylitis: 6 weeks', 'Both: immediate surgery'],
        ans: 0,
        explain: 'Plantar fasciotomy waits until ≥6–12 months of failed conservative care; medial epicondylitis surgical release waits until chronic debilitating symptoms persist after ≥1 year.'
      }
    ];

    let mode = 'filter';
    let filter = 'all';
    let qIdx = 0;
    let picked = null;
    let score = 0;

    function render() {
      let body = '';
      if (mode === 'filter') {
        const filters = [
          ['all', 'All (7)'],
          ['wrist', 'Wrist & Hand'],
          ['elbow', 'Elbow'],
          ['knee', 'Knee & Thigh'],
          ['foot', 'Foot & Systemic']
        ].map(([k, lab]) =>
          `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${esc(lab)}</button>`
        ).join('');
        const visible = filter === 'all' ? ITEMS : ITEMS.filter((it) => it.region === filter);
        const cards = visible.map((it) => `
          <div class="es-card">
            <span class="es-tag">${esc(it.regionLabel)}</span>
            <h5>${esc(it.name)}</h5>
            <dl>
              <div><dt>Site / Anatomy</dt><dd>${esc(it.anatomy)}</dd></div>
              <div><dt>Risk / Trigger</dt><dd>${esc(it.risk)}</dd></div>
              <div><dt>Key Clue / Test</dt><dd>${esc(it.test)}</dd></div>
              <div><dt>Care &amp; Caution</dt><dd>${esc(it.tx)}</dd></div>
            </dl>
          </div>`).join('');
        body = `<div class="es-filters" role="group" aria-label="Filter by region">${filters}</div><div class="es-list">${cards}</div>`;
      } else {
        const q = CHALLENGES[qIdx];
        const opts = q.opts.map((o, i) => {
          let cls = 'es-opt';
          if (picked !== null) {
            if (i === q.ans) cls += ' correct';
            else if (i === picked) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-opt="${i}" ${picked !== null ? 'disabled' : ''}>${esc(o)}</button>`;
        }).join('');
        const fb = picked !== null
          ? `<div class="w-feedback ${picked === q.ans ? 'ok' : 'no'}" style="margin-top:10px;padding:10px 12px">${esc(q.explain)}</div>`
          : '';
        const nav = picked !== null
          ? (qIdx < CHALLENGES.length - 1
            ? `<button type="button" class="btn primary" data-next="1" style="min-height:44px;padding:8px 14px">Next question</button>`
            : `<button type="button" class="btn primary" data-restart="1" style="min-height:44px;padding:8px 14px">Restart (${score}/${CHALLENGES.length})</button>`)
          : '';
        body = `
          <div class="w-out" aria-live="polite">
            <div class="es-case-head"><span>QUESTION ${qIdx + 1} OF ${CHALLENGES.length}</span><span>SCORE ${score}/${CHALLENGES.length}</span></div>
            <p style="margin:0 0 6px;font-size:15.5px">${esc(q.stem)}</p>
            <div class="es-opts">${opts}</div>
            ${fb}
            <div class="es-nav">${nav}</div>
          </div>`;
      }

      root.innerHTML = `
        <div class="es-mode-bar" role="group" aria-label="Extremity sorter mode">
          <button type="button" class="btn${mode === 'filter' ? ' primary' : ''}" data-mode="filter" aria-pressed="${mode === 'filter'}" style="min-height:44px;padding:6px 12px">Reference Filter</button>
          <button type="button" class="btn${mode === 'quiz' ? ' primary' : ''}" data-mode="quiz" aria-pressed="${mode === 'quiz'}" style="min-height:44px;padding:6px 12px">Match Challenge (7)</button>
        </div>
        ${body}`;

      root.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
        mode = b.dataset.mode;
        if (mode === 'quiz') { qIdx = 0; picked = null; score = 0; }
        render();
      }));
      root.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
        filter = b.dataset.f;
        render();
      }));
      root.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
        if (picked !== null) return;
        picked = Number(b.dataset.opt);
        if (picked === CHALLENGES[qIdx].ans) score += 1;
        render();
      }));
      const nxt = root.querySelector('[data-next]');
      if (nxt) nxt.addEventListener('click', () => { qIdx += 1; picked = null; render(); });
      const rst = root.querySelector('[data-restart]');
      if (rst) rst.addEventListener('click', () => { qIdx = 0; picked = null; score = 0; render(); });
    }

    render();
  })();
});
