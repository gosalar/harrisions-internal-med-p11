/* Slide Lab widgets for ch383-s1 (Osteoarthritis)
   1. #w-joint-map            — Affected vs. spared joint atlas & prevalence
   2. #w-cartilage-equilibrium — Cartilage matrix, protectors & mechanoinflammation SVG
   3. #w-knee-load            — 3–6x single-leg stance knee force & alignment calculator
   4. #w-oa-workup            — 5-case diagnostic & imaging decision walkthrough
*/
Site.ready(() => {
  /* ------------------------------------------- 1. Affected vs. Spared Atlas */
  const jm = document.querySelector('#w-joint-map');
  if (jm) {
    const data = {
      knee: {
        title: 'Knee · Commonly Affected',
        status: 'Symptomatic prevalence: ~12% of US adults age ≥60; 6% of all adults age ≥30.',
        detail: 'Ill designed for walking upright (evolved for brachiating apes that walked on four limbs). Meniscal degeneration is part of knee OA. Knee OA is at least as common in China as in US whites, especially in rural areas.',
        spared: false
      },
      hip: {
        title: 'Hip · Commonly Affected',
        status: 'Symptomatic prevalence: roughly one-third as common as knee OA.',
        detail: 'Also stressed by upright walking. Rare in China and in immigrants from China to the US, likely reflecting anatomic differences compared with white hips. Heritability is ~60–65%.',
        spared: false
      },
      'hand-ip': {
        title: 'DIP & PIP Joints · Commonly Affected',
        status: 'Painful hand OA occurs in ~10% of elderly persons; radiographic changes exceed 50% after age 70.',
        detail: 'Produces bony enlargement: Heberden’s nodes (DIP) and Bouchard’s nodes (PIP). Most older persons with radiographic changes have no pain. Heritability is ~60–65%.',
        spared: false
      },
      cmc: {
        title: '1st CMC (Thumb Base) · Commonly Affected',
        status: 'Common site of hand OA alongside DIP and PIP joints.',
        detail: 'Evolutionary mismatch: joints evolved for brachiating apes were ill designed for the human pincer grip.',
        spared: false
      },
      mtp: {
        title: '1st MTP (Great Toe) · Commonly Affected',
        status: 'Classic lower-extremity OA target (see Fig. 383-1).',
        detail: 'Subject to high upright weight-bearing demands during gait.',
        spared: false
      },
      spine: {
        title: 'Cervical & Lumbosacral Spine · Commonly Affected (X-Ray)',
        status: 'Radiographic OA is common, but back/neck pain is NOT tied to x-ray OA findings.',
        detail: 'Because structural spine OA correlates poorly with pain, back pain and neck pain are treated separately (Chaps. 18 and 19).',
        spared: false
      },
      wrist: {
        title: 'Wrist · Usually Spared',
        status: 'Uncommon site of OA unless injured.',
        detail: 'May develop OA after major anatomic injury, such as a fracture through the joint surface.',
        spared: true
      },
      elbow: {
        title: 'Elbow · Usually Spared',
        status: 'Uncommon site of OA.',
        detail: 'Listed alongside wrist and ankle as usually spared by OA.',
        spared: true
      },
      ankle: {
        title: 'Ankle · Usually Spared',
        status: 'Uncommon site of OA unless fractured.',
        detail: 'May be spared because its articular cartilage may be uniquely resistant to loading stresses. Intra-articular fracture can still trigger OA.',
        spared: true
      }
    };

    const buttons = Array.from(jm.querySelectorAll('[data-joint]'));
    const titleEl = jm.querySelector('#jm-title');
    const statusEl = jm.querySelector('#jm-status');
    const detailEl = jm.querySelector('#jm-detail');
    const keys = Object.keys(data);

    const select = (key) => {
      const info = data[key];
      if (!info) return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.joint === key)));
      if (titleEl) titleEl.textContent = info.title;
      if (statusEl) statusEl.textContent = info.status;
      if (detailEl) detailEl.textContent = info.detail;

      keys.forEach((k) => {
        const rect = jm.querySelector('#jm-node-' + k);
        if (!rect) return;
        const active = k === key;
        const isSpared = data[k].spared;
        rect.setAttribute('fill', active ? (isSpared ? 'var(--good)' : 'var(--accent)') : 'var(--surface)');
        rect.setAttribute('stroke', active ? (isSpared ? 'var(--good)' : 'var(--accent)') : 'var(--line-strong)');
        const txt = rect.nextElementSibling;
        if (txt && txt.tagName.toLowerCase() === 'text') {
          txt.setAttribute('fill', active ? 'var(--on-accent)' : 'var(--ink)');
        }
      });
    };

    buttons.forEach((b) => b.addEventListener('click', () => select(b.dataset.joint)));
    select('knee');
  }

  /* ---------------------------------- 2. Cartilage Equilibrium Slide Lab */
  const ce = document.querySelector('#w-cartilage-equilibrium');
  if (ce) {
    const stateBtns = Array.from(ce.querySelectorAll('[data-state]'));
    const checks = Array.from(ce.querySelectorAll('[data-prot]'));
    const verdictEl = ce.querySelector('#ce-verdict');
    const noteEl = ce.querySelector('#ce-note');
    const barEl = ce.querySelector('#ce-bar');
    const synovEl = ce.querySelector('#ce-synov-label');
    const matrixBg = ce.querySelector('#ce-matrix-bg');
    const matrixLabel = ce.querySelector('#ce-matrix-label');
    const boneLabel = ce.querySelector('#ce-bone-label');
    const collagenG = ce.querySelector('#ce-collagen');
    const aggrecanG = ce.querySelector('#ce-aggrecan');
    const medList = ce.querySelector('#ce-mediator-list');

    let state = 'young';

    const drawSvgMatrix = (damage) => {
      if (!collagenG || !aggrecanG) return;
      const colLines = [];
      for (let i = 0; i < 6; i++) {
        const x = 42 + i * 54;
        const amp = damage >= 2 ? 10 : damage === 1 ? 5 : 1.5;
        const d = damage >= 2 && i % 2 === 1
          ? `M${x} 86 q${amp} 14 0 28 m-4 10 q${-amp} 8 4 12`
          : `M${x} 84 q${amp} 15 0 30 t0 26`;
        colLines.push(`<path d="${d}" stroke="${damage >= 2 ? 'var(--bad)' : 'var(--ink)'}" stroke-width="${damage >= 2 ? '1.8' : '2.2'}" stroke-dasharray="${damage >= 2 ? '5 3' : 'none'}"/>`);
      }
      collagenG.innerHTML = colLines.join('');

      const agDots = [];
      const count = damage === 0 ? 12 : damage === 1 ? 7 : 3;
      for (let i = 0; i < count; i++) {
        const cx = 66 + ((i * 63) % 240);
        const cy = 98 + (Math.floor(i / 4) * 16) % 34;
        agDots.push(`<circle cx="${cx}" cy="${cy}" r="6" fill="${damage >= 2 ? 'var(--warn)' : 'var(--accent)'}" opacity="0.88"/>`);
        agDots.push(`<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--on-accent)">−</text>`);
      }
      aggrecanG.innerHTML = agDots.join('');
    };

    const render = () => {
      const intact = {};
      let intactCount = 0;
      checks.forEach((c) => {
        intact[c.dataset.prot] = c.checked;
        if (c.checked) intactCount++;
      });
      const failedCount = checks.length - intactCount;

      let integrity = state === 'young' ? 92 : state === 'injury' ? 52 : 34;
      integrity = Math.max(8, Math.min(100, integrity - failedCount * 14));
      const damage = integrity >= 72 ? 0 : integrity >= 42 ? 1 : 2;

      if (barEl) barEl.style.width = integrity + '%';
      if (matrixBg) {
        matrixBg.setAttribute('fill', damage === 0 ? 'var(--info-soft)' : damage === 1 ? 'var(--warn-soft)' : 'var(--bad-soft)');
        matrixBg.setAttribute('stroke', damage === 0 ? 'var(--info)' : damage === 1 ? 'var(--warn)' : 'var(--bad)');
      }

      if (synovEl) {
        synovEl.textContent = intact.lubricin
          ? 'Synovial fluid: HA + lubricin reduce friction'
          : 'Lubricin diminished → higher friction & wear';
      }

      if (damage === 0) {
        if (verdictEl) verdictEl.textContent = 'Dynamic Equilibrium Preserved';
        if (noteEl) noteEl.textContent = 'Dynamic loading stimulates chondrocyte matrix synthesis. Tightly woven type 2 collagen constrains negatively charged aggrecan for impact absorption.';
        if (matrixLabel) matrixLabel.textContent = 'Type 2 collagen tight weave · Aggrecan confined';
        if (boneLabel) boneLabel.textContent = 'Subchondral bone intact · balanced remodeling';
        if (medList) medList.textContent = 'Dominant activity: synthesis ≥ catabolism; capsule, muscles, and sensory feedback protect loading.';
      } else if (damage === 1) {
        if (verdictEl) verdictEl.textContent = 'Mechanoinflammation & Early Loss';
        if (noteEl) noteEl.textContent = 'Mechanical/osmotic stress and failing protectors shift chondrocytes toward cytokines, MMPs (collagenases), and ADAMTS-5. Matrix fragments stimulate synovium.';
        if (matrixLabel) matrixLabel.textContent = 'Aggrecan depleting · collagen loosening';
        if (boneLabel) boneLabel.textContent = 'BMP-2 & TGF-β osteophyte signaling emerging';
        if (medList) medList.textContent = 'Active loop: cartilage fragments → synovitis (cytokines, complement) → chondrocyte MMPs / ADAMTS-5.';
      } else {
        if (verdictEl) verdictEl.textContent = 'Accelerated Matrix Failure (Catabolic)';
        if (noteEl) noteEl.textContent = state === 'aged'
          ? 'Aging chondrocytes develop a senescence-associated secretory phenotype: synthetic capacity declines while they secrete proinflammatory mediators and degrading enzymes, failing to repair minor daily injuries.'
          : 'Multiple failed protectors accelerate collagen unfurling, aggrecan loss, ionic swelling, and loss of compressive stiffness.';
        if (matrixLabel) matrixLabel.textContent = 'Collagen unfurled · severe aggrecan depletion';
        if (boneLabel) boneLabel.textContent = 'VEGF triggers vessel + nerve invasion; osteophytes grow';
        if (medList) medList.textContent = 'Mediators: cytokines, chemokines, alarmins/DAMPs, complement, MMPs/ADAMTS-5, BMP-2/TGF-β, VEGF.';
      }

      drawSvgMatrix(damage);
    };

    stateBtns.forEach((b) => {
      b.addEventListener('click', () => {
        state = b.dataset.state || 'young';
        stateBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        if (state === 'injury') {
          checks.forEach((c) => {
            if (c.dataset.prot === 'lubricin' || c.dataset.prot === 'ligament') c.checked = false;
            else c.checked = true;
          });
        } else {
          checks.forEach((c) => { c.checked = true; });
        }
        render();
      });
    });

    checks.forEach((c) => c.addEventListener('change', render));
    render();
  }

  /* ------------------------------ 3. Single-Leg Stance Knee Load Calc */
  const kl = document.querySelector('#w-knee-load');
  if (kl) {
    const wInput = kl.querySelector('#kl-weight');
    const mInput = kl.querySelector('#kl-mult');
    const lInput = kl.querySelector('#kl-loss');
    const wOut = kl.querySelector('#kl-weight-out');
    const mOut = kl.querySelector('#kl-mult-out');
    const lOut = kl.querySelector('#kl-loss-out');
    const forceEl = kl.querySelector('#kl-force');
    const savedEl = kl.querySelector('#kl-saved');
    const barEl = kl.querySelector('#kl-bar');
    const verdictEl = kl.querySelector('#kl-verdict');
    const alignBtns = Array.from(kl.querySelectorAll('[data-align]'));
    const medBox = kl.querySelector('#kl-med');
    const latBox = kl.querySelector('#kl-lat');
    const medTxt = kl.querySelector('#kl-med-txt');
    const latTxt = kl.querySelector('#kl-lat-txt');

    let align = 'normal';

    const update = () => {
      const wt = Math.max(100, Number(wInput.value) || 200);
      const mult = Math.max(3, Math.min(6, Number(mInput.value) || 4));
      const lossPct = Math.max(0, Math.min(25, Number(lInput.value) || 0));

      const baseForce = Math.round(wt * mult);
      const lostLb = Math.round(wt * (lossPct / 100));
      const newWt = Math.max(0, wt - lostLb);
      const newForce = Math.round(newWt * mult);
      const forceSaved = Math.max(0, baseForce - newForce);

      if (wOut) wOut.textContent = wt + ' lb';
      if (mOut) mOut.textContent = mult.toFixed(mult % 1 === 0 ? 0 : 1) + '×';
      if (lOut) lOut.textContent = lossPct + '% (−' + lostLb + ' lb)';
      if (forceEl) forceEl.textContent = (lossPct > 0 ? newForce : baseForce).toLocaleString() + ' lb peak force';
      if (savedEl) {
        savedEl.textContent = lossPct > 0
          ? `Down from ${baseForce.toLocaleString()} lb (${wt} lb → ${newWt} lb): removes ${forceSaved.toLocaleString()} lb per single-leg stance.`
          : `Range at 3×–6× body weight: ${(wt * 3).toLocaleString()}–${(wt * 6).toLocaleString()} lb per single-leg stance.`;
      }
      if (barEl) {
        const pct = Math.max(5, Math.min(100, Math.round((newForce / 2040) * 100)));
        barEl.style.width = pct + '%';
      }
      if (verdictEl) {
        if (lossPct > 10) {
          verdictEl.textContent = 'Exceeds the >10% body weight loss target shown to reduce cartilage loss and alleviate pain in most affected persons.';
        } else if (lossPct === 10) {
          verdictEl.textContent = 'At 10% weight loss. Exceeding >10% reduces cartilage loss and alleviates pain in most affected persons; leptin levels also link to pain severity across joints.';
        } else {
          verdictEl.textContent = 'Below the >10% weight-loss threshold. In women, risk rises linearly with each pound gained.';
        }
        if (align !== 'normal') {
          verdictEl.textContent += align === 'varus'
            ? ' Varus malalignment focuses stress on the medial compartment and can drive progression regardless of other risk factors.'
            : ' Valgus malalignment focuses stress on the lateral compartment and predisposes to rapid cartilage loss there.';
        }
      }

      const paint = (box, txt, active, label) => {
        if (box) {
          box.setAttribute('fill', active ? 'var(--bad-soft)' : 'var(--accent-soft)');
          box.setAttribute('stroke', active ? 'var(--bad)' : 'var(--accent)');
          box.setAttribute('stroke-width', active ? '2.5' : '1.2');
        }
        if (txt) txt.textContent = label;
      };

      if (align === 'normal') {
        paint(medBox, medTxt, false, 'Medial: balanced');
        paint(latBox, latTxt, false, 'Lateral: balanced');
      } else if (align === 'varus') {
        paint(medBox, medTxt, true, 'Medial: HIGH focal load');
        paint(latBox, latTxt, false, 'Lateral: unloaded');
      } else {
        paint(medBox, medTxt, false, 'Medial: unloaded');
        paint(latBox, latTxt, true, 'Lateral: HIGH focal load');
      }
    };

    alignBtns.forEach((b) => {
      b.addEventListener('click', () => {
        align = b.dataset.align || 'normal';
        alignBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        update();
      });
    });

    [wInput, mInput, lInput].forEach((el) => {
      if (el) el.addEventListener('input', update);
    });
    update();
  }

  /* ------------------------------ 4. OA Workup Decision Walkthrough */
  const ow = document.querySelector('#w-oa-workup');
  if (ow) {
    const cases = [
      {
        stem: 'Case 1: A 64-year-old woman has 8 months of episodic medial knee pain climbing stairs, 10 minutes of morning stiffness, and joint-line tenderness. No systemic features, prolonged morning stiffness, or recent acute injury. What is the best diagnostic step?',
        options: [
          {
            label: 'A. Order routine blood tests for inflammatory arthritis and bilateral knee radiographs',
            ok: false,
            text: 'No blood tests or radiographs are routinely indicated when presentation and physical findings are typical of OA. Imaging correlates poorly with pain and may be normal early.'
          },
          {
            label: 'B. Diagnose clinically as OA; withhold routine blood tests, x-rays, and MRI',
            ok: true,
            text: 'Correct. Typical activity-related pain, <30 min morning stiffness, and joint-line tenderness without inflammatory features warrant clinical diagnosis without routine labs, radiographs, or MRI. Order x-rays only if findings are atypical or pain persists despite effective OA treatment.'
          },
          {
            label: 'C. Order a knee MRI to rule out a chronic degenerative meniscal tear',
            ok: false,
            text: 'Chronic meniscal tears and cartilage defects occur in most older adults without knee pain. MRI findings rarely alter therapy and are not indicated routinely.'
          }
        ]
      },
      {
        stem: 'Case 2: A 68-year-old man presents with worsening knee swelling and stiffness. Synovial fluid aspiration yields WBC 2,400/μL. How should you interpret this result?',
        options: [
          {
            label: 'A. Consistent with uncomplicated OA; obtain a plain radiograph to confirm',
            ok: false,
            text: 'Incorrect. A synovial fluid WBC >1,000/μL points away from uncomplicated OA and makes inflammatory arthritis, gout, or pseudogout likely.'
          },
          {
            label: 'B. Evaluate for inflammatory arthritis, gout, or pseudogout (examine for crystals)',
            ok: true,
            text: 'Correct. Synovial fluid examination is often more helpful diagnostically than an x-ray. WBC >1,000/μL signals likely inflammatory arthritis or crystal disease (gout/pseudogout identified by crystals).'
          },
          {
            label: 'C. Repeat joint aspiration only if radiographic osteophytes are absent',
            ok: false,
            text: 'Radiographic osteophytes do not exclude crystal synovitis or inflammatory arthritis; end-stage OA joints frequently contain microscopic crystals.'
          }
        ]
      },
      {
        stem: 'Case 3: A 59-year-old woman with chronic knee OA complains of focal tenderness medial and distal to the knee joint line, without joint-line pain or effusion. What is the likeliest source and option?',
        options: [
          {
            label: 'A. Anserine bursitis; may respond to a glucocorticoid injection',
            ok: true,
            text: 'Correct. Physical examination should distinguish joint-line from extra-articular tenderness. Anserine bursitis (medial and distal to the knee) is an extremely common cause of chronic knee pain that may respond to glucocorticoid injection.'
          },
          {
            label: 'B. Acute ACL tear requiring immediate MRI',
            ok: false,
            text: 'Mechanical symptoms or suspected internal derangement require further evaluation only after an acute knee injury; focal medial-distal tenderness points to extra-articular bursitis.'
          },
          {
            label: 'C. Isolated patellofemoral OA',
            ok: false,
            text: 'Patellofemoral pain presents during knee flexion (stairs, rising from a chair, articulating at ~35°), not as isolated tenderness medial and distal to the joint line.'
          }
        ]
      },
      {
        stem: 'Case 4: A 63-year-old man has isolated pain lateral to his hip joint and full, painless passive internal rotation. Which diagnosis fits best?',
        options: [
          {
            label: 'A. Advanced hip OA',
            ok: false,
            text: 'Hip OA is typically detected by loss of internal rotation on passive movement, not preserved internal rotation with isolated lateral tenderness.'
          },
          {
            label: 'B. Femoroacetabular impingement',
            ok: false,
            text: 'FAI typically develops during adolescence with abnormal head/neck junction contact during hip flexion and rotation, not isolated lateral hip tenderness in an older adult with normal passive internal rotation.'
          },
          {
            label: 'C. Trochanteric bursitis',
            ok: true,
            text: 'Correct. Pain isolated lateral to the hip joint usually reflects trochanteric bursitis, whereas hip OA impairs passive internal rotation.'
          }
        ]
      },
      {
        stem: 'Case 5: A 54-year-old woman reports prominent nocturnal hip pain waking her nightly, yet no history or exam findings of end-stage OA. She also asks about her friend’s incidental knee MRI meniscal tear. What is the right action?',
        options: [
          {
            label: 'A. Reassure that night pain always occurs early in OA',
            ok: false,
            text: 'Night pain typically emerges later as OA progresses to continuous/advanced disease. Prominent nocturnal pain without end-stage OA warrants further evaluation.'
          },
          {
            label: 'B. Perform a distinct workup for prominent nocturnal pain without end-stage OA',
            ok: true,
            text: 'Correct. Prominent nocturnal pain in the absence of end-stage OA merits a distinct workup (e.g., radiographs/targeted evaluation because presentation is atypical).'
          },
          {
            label: 'C. Order screening MRIs of both knees and hips to rule out asymptomatic meniscal tears',
            ok: false,
            text: 'MRI is not indicated in the routine OA diagnostic workup because meniscal tears and cartilage/bone lesions occur in most older adults without joint pain.'
          }
        ]
      }
    ];

    const tabs = Array.from(ow.querySelectorAll('[data-case]'));
    const stemEl = ow.querySelector('#ow-stem');
    const optsEl = ow.querySelector('#ow-options');
    const fbEl = ow.querySelector('#ow-feedback');

    const loadCase = (idx) => {
      const c = cases[idx];
      if (!c) return;
      tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === idx)));
      if (stemEl) stemEl.textContent = c.stem;
      if (fbEl) {
        fbEl.hidden = true;
        fbEl.className = 'w-feedback';
        fbEl.textContent = '';
      }
      if (optsEl) {
        optsEl.innerHTML = '';
        c.options.forEach((opt) => {
          const btn = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, opt.label);
          btn.addEventListener('click', () => {
            Array.from(optsEl.querySelectorAll('button')).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            if (fbEl) {
              fbEl.hidden = false;
              fbEl.className = 'w-feedback ' + (opt.ok ? 'ok' : 'no');
              fbEl.textContent = opt.text;
            }
          });
          optsEl.appendChild(btn);
        });
      }
    };

    tabs.forEach((t) => {
      t.addEventListener('click', () => loadCase(Number(t.dataset.case) || 0));
    });
    loadCase(0);
  }
});
