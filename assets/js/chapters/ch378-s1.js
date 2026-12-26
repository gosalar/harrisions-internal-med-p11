/* Interactive Slide Lab widgets for ch378-s1 (Relapsing Polychondritis).
   All numbers, criteria, and teaching points derive strictly from section.md. */
Site.ready(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs) => {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    }
    return el;
  };

  const setList = (ul, items) => {
    if (!ul) return;
    ul.textContent = '';
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      ul.appendChild(li);
    });
  };

  /* -------------------------------- 1. Cartilage Histology & Biomarker Lab */
  const hs = document.querySelector('#w-histology-stage');
  if (hs) {
    const btns = Array.from(hs.querySelectorAll('[data-phase]'));
    const title = hs.querySelector('#hs-title');
    const facts = hs.querySelector('#hs-facts');
    const caption = hs.querySelector('#hs-caption');
    const matrix = hs.querySelector('#hs-matrix');
    const gChon = hs.querySelector('#hs-chondrocytes');
    const gInf = hs.querySelector('#hs-infiltrate');
    const gFib = hs.querySelector('#hs-fibrosis');

    const PHASES = {
      acute: {
        title: 'Acute Disease',
        caption: 'Mixed myeloid + lymphoid infiltrate at cartilage interface',
        matrixFill: 'var(--bad-soft)',
        chondrocytes: [[62, 102], [126, 112], [190, 98], [254, 110], [308, 102]],
        infiltrate: [
          [40, 56], [68, 60], [96, 54], [126, 62], [156, 55],
          [184, 60], [216, 54], [244, 62], [274, 56], [304, 60], [330, 55]
        ],
        fibrosis: [],
        facts: [
          'Histology: mixed inflammatory infiltrate of myeloid and lymphoid populations at the cartilage interface.',
          'Timing matters: histologic appearance depends directly on when tissue is sampled.',
          'Autoantibodies: anti–type II collagen antibodies are neither sensitive nor specific enough for diagnosis.',
          'Acute phase reactants: ESR and CRP are not reliably elevated in RP.',
          'Biopsy role: NOT diagnostic on its own and may cause morbidity.'
        ]
      },
      chronic: {
        title: 'Chronic Cartilage Destruction',
        caption: 'Lacunar breakdown, chondrocyte loss, and fibrous replacement',
        matrixFill: 'var(--warn-soft)',
        chondrocytes: [[82, 116], [286, 114]],
        infiltrate: [[130, 56], [228, 56]],
        fibrosis: [
          'M24 78 Q90 66 156 84 T290 76 L342 82',
          'M18 104 Q100 120 182 100 T336 112',
          'M30 136 Q120 122 210 140 T340 132',
          'M42 154 Q134 146 230 156 T328 150'
        ],
        facts: [
          'Histology: lacunar breakdown and loss of chondrocytes, replaced over time by fibrosis.',
          'Clinical correlate: recurrent flares can leave external cartilage damage (e.g., “cauliflower ear”), though seen in only a small number of patients.',
          'Mechanisms: exact drivers remain unclear; animal immunization with type II/IX collagen or matrilin-1 (printed as “matrillin-1”) recapitulates some features.',
          'Treatment clue: observational cohort data suggest B-cell–depleting therapies are not particularly effective.'
        ]
      },
      mimic: {
        title: 'When to Perform Biopsy (Suspected Mimic)',
        caption: 'Reserve biopsy to exclude infection or malignancy',
        matrixFill: 'var(--info-soft)',
        chondrocytes: [[70, 108], [140, 104], [220, 106], [292, 108]],
        infiltrate: [[86, 62], [116, 72], [176, 64], [250, 70]],
        fibrosis: [],
        showMimicOverlay: true,
        facts: [
          'No feature on cartilage histology is specifically diagnostic for RP.',
          'Biopsy of affected cartilage carries risk of morbidity.',
          'Reserve biopsy for high suspicion of conditions mimicking RP—particularly infectious diseases and malignancies.',
          'Do not rely on cytokine or chemokine panels to guide routine management; findings are inconsistent.'
        ]
      }
    };

    const render = (key) => {
      const p = PHASES[key] || PHASES.acute;
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.phase === key)));
      if (title) title.textContent = p.title;
      if (caption) caption.textContent = p.caption;
      if (matrix) matrix.setAttribute('fill', p.matrixFill);
      setList(facts, p.facts);

      if (gChon) {
        gChon.textContent = '';
        p.chondrocytes.forEach(([x, y]) => {
          gChon.appendChild(svgEl('ellipse', {
            cx: x, cy: y, rx: 14, ry: 9,
            fill: 'var(--surface)', stroke: 'var(--info)', 'stroke-width': 1.8
          }));
          gChon.appendChild(svgEl('circle', {
            cx: x, cy: y, r: 3.5, fill: 'var(--info)'
          }));
        });
      }
      if (gInf) {
        gInf.textContent = '';
        p.infiltrate.forEach(([x, y]) => {
          gInf.appendChild(svgEl('circle', {
            cx: x, cy: y, r: 6,
            fill: 'var(--bad)', stroke: 'var(--surface)', 'stroke-width': 1
          }));
        });
      }
      if (gFib) {
        gFib.textContent = '';
        p.fibrosis.forEach((d) => {
          gFib.appendChild(svgEl('path', {
            d, fill: 'none', stroke: 'var(--warn)',
            'stroke-width': 2.4, 'stroke-linecap': 'round'
          }));
        });
        if (p.showMimicOverlay) {
          gFib.appendChild(svgEl('rect', {
            x: 24, y: 128, width: 312, height: 28, rx: 2,
            fill: 'var(--surface)', stroke: 'var(--info)',
            'stroke-width': 1.5, 'stroke-dasharray': '5 3'
          }));
          const lbl = svgEl('text', {
            x: 180, y: 146, 'text-anchor': 'middle',
            'font-size': 11, 'font-weight': 600, fill: 'var(--info)'
          });
          lbl.textContent = 'Target tissue check: infection / malignancy?';
          gFib.appendChild(lbl);
        }
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => render(btn.dataset.phase || 'acute'));
    });
    render('acute');
  }

  /* ------------------------------------ 2. Organ Involvement & Triage Map */
  const oa = document.querySelector('#w-organ-atlas');
  if (oa) {
    const btns = Array.from(oa.querySelectorAll('[data-organ]'));
    const nodes = Array.from(oa.querySelectorAll('[data-organ-svg]'));
    const urgency = oa.querySelector('#oa-urgency');
    const title = oa.querySelector('#oa-title');
    const list = oa.querySelector('#oa-list');

    const ORGANS = {
      ear: {
        level: 'routine',
        badge: 'Hallmark Feature · 80–90%',
        title: 'External Ear (Pinnae)',
        items: [
          'Typical pattern: involvement of only the cartilaginous aspect of the ear (pinnae), though a subset reports ear pain with minimal erythema or swelling.',
          'Damage (“cauliflower ear”) occurs in only a small number of patients, usually after recurrent flares.',
          'History clues: onset, duration, and triggers—minimal trauma (lying on the side, wearing glasses) or temperature changes.',
          'Mimics: infectious and cutaneous diseases of the external ear, traumatic otohematoma, or red ear syndrome.'
        ]
      },
      nose: {
        level: 'watch',
        badge: 'Evaluate Septum',
        title: 'Nose & Nasal Septum',
        items: [
          'Usually a sensation of pressure at the nasal bridge; overt redness/swelling or obvious saddle nose is less common.',
          'Always inspect the nasal septum and passages for septal ulcers and mucosal inflammation.',
          'RP vs GPA: GPA saddle nose usually has a septal perforation; RP saddle nose usually does not (most RP perforations are anterior).',
          'Mimics: infectious diseases and angiocentric centrofacial lymphoma.'
        ]
      },
      airway: {
        level: 'urgent',
        badge: 'Urgent · Life-Threatening',
        title: 'Throat, Upper & Lower Airway',
        items: [
          'Throat pain, globus (“choking sensation”), or anterior neck pain/erythema at the thyroid cartilage.',
          'Subglottic stenosis causes cough, voice changes, breathlessness, or stridor—requiring urgent medical attention to avoid mortality.',
          'Frequently misdiagnosed as adult-onset asthma; timely recognition prevents tracheomalacia, bronchomalacia, or tracheal calcification.',
          'Critical screen: dynamic expiratory phase chest CT for tracheobronchomalacia.'
        ]
      },
      msk: {
        level: 'watch',
        badge: 'Mimics RA & ACS',
        title: 'Musculoskeletal & Costochondral',
        items: [
          'Joints: nonerosive inflammatory arthritis (small/large peripheral and axial); erosions described only in sacroiliac joints. Knees are most common large joint (effusions).',
          'Small joints emulate RA without erosions or deformities.',
          'Tenosynovitis: can involve Achilles and peroneal tendons.',
          'Costochondral joints: severe, constant bilateral rib-sternum pain reproducible with palpation, NOT associated with rib movement—can mimic acute coronary event.'
        ]
      },
      inner: {
        level: 'routine',
        badge: 'Screen Every Patient',
        title: 'Inner Ear & Vestibular',
        items: [
          'All patients with RP should undergo audiometry (hearing tests) for conductive and sensorineural hearing loss.',
          'Inspect the ear canal for severe inflammation or eustachian tube dysfunction causing conductive loss.',
          'If dizziness is present: perform finger-to-nose, Romberg, and nystagmus maneuvers to rule out vestibular involvement.'
        ]
      },
      eye: {
        level: 'urgent',
        badge: 'Urgent If Scleritis',
        title: 'Ocular Involvement',
        items: [
          'Episcleritis is the most frequent ocular inflammation; may coincide with other flares or occur independently.',
          'Scleritis is rare but mandates urgent ophthalmologic evaluation.',
          'Potential catastrophic outcomes of scleritis: vision loss, scleromalacia, or globe rupture (printed as “global rupture”) necessitating enucleation.'
        ]
      },
      cv: {
        level: 'watch',
        badge: 'Vasculitis Risk',
        title: 'Cardiovascular / MAGIC Syndrome',
        items: [
          'MAGIC syndrome = mouth and genital ulcers with inflamed cartilage.',
          'May exhibit Behçet’s-like features including pathergy and gastrointestinal involvement.',
          'Patients can also develop large-vessel vasculitis involving the aorta.'
        ]
      },
      neuro: {
        level: 'exclusion',
        badge: 'Diagnosis of Exclusion',
        title: 'Neurologic Involvement',
        items: [
          'Strictly a diagnosis of exclusion.',
          'Rule out all possible etiologies—including infection and malignancy—before attributing findings to RP.',
          'Encephalitis and meningitis can be seen in RP.'
        ]
      }
    };

    const selectOrgan = (key) => {
      const d = ORGANS[key] || ORGANS.ear;
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.organ === key)));
      nodes.forEach((g) => {
        const active = g.dataset.organSvg === key;
        g.setAttribute('aria-pressed', String(active));
        const shapes = g.querySelectorAll('circle, ellipse, rect');
        shapes.forEach((s) => {
          s.setAttribute('fill', active ? 'var(--accent-soft)' : 'var(--surface-2)');
          s.setAttribute('stroke', active ? 'var(--accent)' : 'var(--line-strong)');
          s.setAttribute('stroke-width', active ? '2.4' : '1.5');
        });
      });
      if (urgency) {
        urgency.dataset.level = d.level;
        urgency.textContent = d.badge;
      }
      if (title) title.textContent = d.title;
      setList(list, d.items);
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => selectOrgan(btn.dataset.organ || 'ear'));
    });
    nodes.forEach((g) => {
      g.addEventListener('click', () => selectOrgan(g.dataset.organSvg || 'ear'));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectOrgan(g.dataset.organSvg || 'ear');
        }
      });
    });
    selectOrgan('ear');
  }

  /* ------------------------------------- 3. RP Diagnostic Criteria Evaluator */
  const cl = document.querySelector('#w-criteria-lab');
  if (cl) {
    const earBtns = Array.from(cl.querySelectorAll('[data-ear]'));
    const presetBtns = Array.from(cl.querySelectorAll('[data-preset]'));
    const featMap = {};
    cl.querySelectorAll('input[data-feat]').forEach((inp) => {
      featMap[inp.dataset.feat] = inp;
    });

    const mcCard = cl.querySelector('#cl-mcadam');
    const mcSt = cl.querySelector('#cl-mcadam-st');
    const mcBar = cl.querySelector('#cl-mcadam-bar');
    const mcNote = cl.querySelector('#cl-mcadam-note');

    const dmCard = cl.querySelector('#cl-damiani');
    const dmSt = cl.querySelector('#cl-damiani-st');
    const dmBar = cl.querySelector('#cl-damiani-bar');
    const dmNote = cl.querySelector('#cl-damiani-note');

    const miCard = cl.querySelector('#cl-michet');
    const miSt = cl.querySelector('#cl-michet-st');
    const miBar = cl.querySelector('#cl-michet-bar');
    const miNote = cl.querySelector('#cl-michet-note');

    let earState = 'none'; // none | unilateral | bilateral

    const setCard = (card, stEl, barEl, noteEl, met, statusText, pct, noteText) => {
      if (card) {
        card.classList.toggle('met', met);
        card.classList.toggle('unmet', !met);
      }
      if (stEl) stEl.textContent = statusText;
      if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
      if (noteEl) noteEl.textContent = noteText;
    };

    const update = () => {
      const bilateralEar = earState === 'bilateral';
      const anyEar = earState === 'unilateral' || earState === 'bilateral';
      const nasal = Boolean(featMap.nasal && featMap.nasal.checked);
      const respiratory = Boolean(featMap.respiratory && featMap.respiratory.checked);
      const arthritis = Boolean(featMap.arthritis && featMap.arthritis.checked);
      const ocular = Boolean(featMap.ocular && featMap.ocular.checked);
      const hearing = Boolean(featMap.hearing && featMap.hearing.checked);
      const vestibular = Boolean(featMap.vestibular && featMap.vestibular.checked);
      const histology = Boolean(featMap.histology && featMap.histology.checked);
      const response = Boolean(featMap.response && featMap.response.checked);

      // McAdam's: 3 of 6 (bilateral auricular, arthritis, nasal, ocular, respiratory, vestibular/cochlear combined)
      const vestCoch = hearing || vestibular;
      const mcCount = (bilateralEar ? 1 : 0) + (arthritis ? 1 : 0) + (nasal ? 1 : 0) +
        (ocular ? 1 : 0) + (respiratory ? 1 : 0) + (vestCoch ? 1 : 0);
      const mcMet = mcCount >= 3;
      setCard(
        mcCard, mcSt, mcBar, mcNote, mcMet,
        mcMet ? `Met · ${mcCount} / 6` : `Not met · ${mcCount} / 3 needed`,
        Math.round((Math.min(mcCount, 3) / 3) * 100),
        earState === 'unilateral'
          ? 'Note: McAdam’s specifically lists bilateral auricular chondritis (unilateral is excluded from this count). Hearing + vestibular count as 1 domain.'
          : 'Requires 3 of 6 clinical domains (bilateral ear, nonerosive seronegative arthritis, nasal, ocular, respiratory, vestibular/cochlear).'
      );

      // Damiani & Levine: 3 clinical features, OR 1 clinical + histology, OR 2 clinical + glucocorticoid/dapsone response
      // Using the 6 clinical domains defined by McAdam's (count note shown when unilateral ear checked)
      const dmBy3 = mcCount >= 3;
      const dmByHist = mcCount >= 1 && histology;
      const dmByResp = mcCount >= 2 && response;
      const dmMet = dmBy3 || dmByHist || dmByResp;
      let dmPath = 'Not met';
      let dmPct = Math.round((Math.min(mcCount, 3) / 3) * 100);
      let dmDetail = earState === 'unilateral'
        ? 'Note: unilateral ear chondritis is excluded from the McAdam-based clinical domain count (bilateral ear required). Requires 3 clinical features, OR 1 clinical + histology, OR 2 clinical + response to glucocorticoids, dapsone, or both.'
        : 'Requires 3 clinical features, OR 1 clinical + histology, OR 2 clinical + response to glucocorticoids, dapsone, or both.';
      if (dmBy3) {
        dmPath = `Met · 3+ features (${mcCount})`;
        dmPct = 100;
        dmDetail = 'Fulfilled via 3 or more clinical features (same clinical threshold as McAdam’s).';
      } else if (dmByHist) {
        dmPath = 'Met · 1+ + histology';
        dmPct = 100;
        dmDetail = `Fulfilled via ${mcCount} clinical feature${mcCount === 1 ? '' : 's'} plus histologic evidence of chondritis.`;
      } else if (dmByResp) {
        dmPath = 'Met · 2+ + treatment resp.';
        dmPct = 100;
        dmDetail = `Fulfilled via ${mcCount} clinical features plus response to glucocorticoids, dapsone, or both.`;
      }
      setCard(dmCard, dmSt, dmBar, dmNote, dmMet, dmPath, dmPct, dmDetail);

      // Michet's: 3 major (ear, nose, respiratory), 4 minor (ocular, hearing loss, vestibular, seronegative arthritis)
      // Requires 2 major OR 1 major + 2 minor
      const miMajor = (anyEar ? 1 : 0) + (nasal ? 1 : 0) + (respiratory ? 1 : 0);
      const miMinor = (ocular ? 1 : 0) + (hearing ? 1 : 0) + (vestibular ? 1 : 0) + (arthritis ? 1 : 0);
      const miMet = miMajor >= 2 || (miMajor >= 1 && miMinor >= 2);
      const miPct = miMet ? 100 : Math.min(90, miMajor * 45 + miMinor * 20);
      let miDetail = 'Requires 2 major (ear, nose, respiratory) OR 1 major + 2 minor (ocular, hearing loss, vestibular, seronegative arthritis).';
      if (miMajor >= 2) {
        miDetail = `Fulfilled via ${miMajor} major criteria (${miMinor} minor).`;
      } else if (miMajor >= 1 && miMinor >= 2) {
        miDetail = `Fulfilled via ${miMajor} major criterion plus ${miMinor} minor criteria.`;
      }
      setCard(
        miCard, miSt, miBar, miNote, miMet,
        miMet ? `Met · ${miMajor} maj, ${miMinor} min` : `Not met · ${miMajor} maj, ${miMinor} min`,
        miPct, miDetail
      );
    };

    const setEar = (val) => {
      earState = val;
      earBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ear === val)));
    };

    earBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setEar(btn.dataset.ear || 'none');
        update();
      });
    });

    Object.values(featMap).forEach((inp) => inp.addEventListener('change', update));

    const PRESETS = {
      clear: { ear: 'none', feats: [] },
      biopsy: { ear: 'bilateral', feats: ['histology'] },
      michet: { ear: 'none', feats: ['nasal', 'hearing', 'vestibular'] },
      steroid: { ear: 'bilateral', feats: ['ocular', 'response'] },
      classic: { ear: 'bilateral', feats: ['nasal', 'respiratory', 'arthritis'] }
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        setEar(p.ear);
        Object.entries(featMap).forEach(([k, inp]) => {
          inp.checked = p.feats.includes(k);
        });
        update();
      });
    });

    update();
  }
});
