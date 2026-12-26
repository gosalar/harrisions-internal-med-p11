/* Widgets for ch382-s2: Telehealth Evaluation, Laboratory Investigations & Diagnostic Imaging */
Site.ready(() => {
  /* ------------------------------------------------------------------------
     1. Televideo Musculoskeletal Exam & Readiness Checklist
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-televideo-exam');
    if (!root) return;

    const connButtons = Array.from(root.querySelectorAll('[data-conn]'));
    const preBoxes = Array.from(root.querySelectorAll('input[data-tv="pre"]'));
    const examBoxes = Array.from(root.querySelectorAll('input[data-tv="exam"]'));
    const btnAll = root.querySelector('#tv-all');
    const btnReset = root.querySelector('#tv-reset');
    const statusEl = root.querySelector('#tv-status');
    const barEl = root.querySelector('#tv-bar');
    const feedbackEl = root.querySelector('#tv-feedback');
    if (!statusEl || !barEl || !feedbackEl) return;

    let conn = 'video';

    const update = () => {
      const preCount = preBoxes.filter((el) => el.checked).length;
      const examCount = examBoxes.filter((el) => el.checked).length;
      const pct = conn === 'phone' ? 0 : Math.max(0, Math.min(100, Math.round(((preCount + examCount) / 7) * 100)));
      barEl.style.width = `${pct}%`;

      if (conn === 'phone') {
        statusEl.textContent = 'Does not qualify · Video required';
        feedbackEl.className = 'w-feedback no';
        feedbackEl.textContent = 'Telephone-only assessments do not qualify as telehealth visits. Telemedicine requires quality audio and video connections to perform functional observation, range of motion, self-examination, and contralateral comparison.';
        return;
      }

      if (preCount === 2 && examCount === 5) {
        statusEl.textContent = '5 / 5 maneuvers · Televideo visit ready';
        feedbackEl.className = 'w-feedback ok';
        feedbackEl.textContent = 'Complete televideo framework met: prerequisites verified (clinical experience/familiarity and patient training on technology, goals, and limits) plus all five functional and contralateral exam domains.';
      } else if (examCount === 5 && preCount < 2) {
        statusEl.textContent = `5 / 5 maneuvers · ${2 - preCount} prerequisite missing`;
        feedbackEl.className = 'w-feedback';
        feedbackEl.textContent = 'All five virtual exam maneuvers are checked, but confirm both prerequisites: clinician familiarity with the patient and patient training on technology, goals, and limits of a televideo visit.';
      } else {
        statusEl.textContent = `${examCount} / 5 maneuvers · ${preCount} / 2 prerequisites`;
        feedbackEl.className = 'w-feedback';
        const missing = [];
        if (preCount < 2) missing.push(`${2 - preCount} readiness prerequisite${2 - preCount === 1 ? '' : 's'}`);
        if (examCount < 5) missing.push(`${5 - examCount} exam maneuver${5 - examCount === 1 ? '' : 's'}`);
        feedbackEl.textContent = `Still unchecked: ${missing.join(' and ')}. Keep the same medical history and inquiry as a routine clinic evaluation.`;
      }
    };

    connButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        conn = btn.getAttribute('data-conn') || 'video';
        connButtons.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        update();
      });
    });

    [...preBoxes, ...examBoxes].forEach((box) => box.addEventListener('change', update));

    if (btnAll) {
      btnAll.addEventListener('click', () => {
        conn = 'video';
        connButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.getAttribute('data-conn') === 'video')));
        [...preBoxes, ...examBoxes].forEach((box) => { box.checked = true; });
        update();
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        conn = 'video';
        connButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.getAttribute('data-conn') === 'video')));
        [...preBoxes, ...examBoxes].forEach((box) => { box.checked = false; });
        update();
      });
    }

    update();
  })();

  /* ------------------------------------------------------------------------
     2. ANA Prevalence Context & Pattern Matcher (Table 382-4)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-ana-serology');
    if (!root) return;

    const viewBtns = Array.from(root.querySelectorAll('[data-view]'));
    const patBtns = Array.from(root.querySelectorAll('[data-pat]'));
    const patPanel = root.querySelector('#ana-view-patterns');
    const prevPanel = root.querySelector('#ana-view-prevalence');
    const patOut = root.querySelector('#ana-pat-out');
    const barsEl = root.querySelector('#ana-bars');
    if (!patPanel || !prevPanel || !patOut || !barsEl) return;

    const PATTERNS = {
      diffuse: {
        title: 'Diffuse pattern',
        tag: 'Least specific',
        note: 'Diffuse and speckled patterns are the least specific immunofluorescence patterns.',
        rows: [
          ['Deoxyribonucleoprotein', 'Nonspecific'],
          ['Histones', 'Drug-induced lupus, lupus']
        ]
      },
      peripheral: {
        title: 'Peripheral (rim) pattern',
        tag: 'Highly specific for SLE',
        note: 'Related to autoantibodies against double-strand [native] DNA; highly specific and suggestive of lupus.',
        rows: [
          ['ds-DNA', '50% of SLE (specific)']
        ]
      },
      speckled: {
        title: 'Speckled pattern',
        tag: 'Least specific overall · Distinct antigens',
        note: 'Overall speckled staining is least specific, but targeted antigen identification differentiates MCTD, SLE, Sjögren’s, systemic sclerosis, and inflammatory myositis.',
        rows: [
          ['U1-RNP', '>90% of MCTD'],
          ['Sm', '30% of SLE (specific)'],
          ['Ro (SS-A)', 'Sjögren’s 60%, SCLE, neonatal lupus, ANA (–) lupus'],
          ['La (SS-B)', '50% of Sjögren’s, 15% lupus'],
          ['Scl-70 (topoisomerase I)', '40% of diffuse cutaneous systemic sclerosis'],
          ['Jo-1 (histidyl t-RNA synthetase)', 'PM with pneumonitis + arthritis (see ICAP AC-20 cytoplasmic correction below)']
        ]
      },
      nucleolar: {
        title: 'Nucleolar pattern',
        tag: 'Systemic sclerosis / myositis',
        note: 'May be seen in patients with diffuse cutaneous systemic sclerosis or inflammatory myositis.',
        rows: [
          ['RNA polymerase I, others', '40% of PSS']
        ]
      },
      centromere: {
        title: 'Centromere pattern',
        tag: 'Limited cutaneous SSc (CREST)',
        note: 'Associated with limited cutaneous systemic sclerosis (CREST), primary biliary sclerosis/PBC (see 2015 nomenclature correction below), Sjögren’s syndrome, or thyroiditis.',
        rows: [
          ['Kinetochore', '75% CREST (limited cutaneous systemic sclerosis), PBC, Sjögren’s, thyroiditis']
        ]
      }
    };

    const RATES = [
      { label: 'SLE population prevalence', val: '<0.4%', pct: 0.4 },
      { label: 'RA population prevalence', val: '1%', pct: 1 },
      { label: 'Positive ANAs caused by lupus alone', val: '1–2%', pct: 2 },
      { label: 'Healthy population positive RF / ANA', val: '4–5%', pct: 5 },
      { label: 'Adults with positive ANA', val: '5%', pct: 5 },
      { label: 'Elderly / chronically ill ANA+', val: 'up to 15%', pct: 15 },
      { label: 'Thyroid disease ANA+', val: 'up to 80%', pct: 80 }
    ];

    const renderPattern = (key) => {
      const data = PATTERNS[key] || PATTERNS.diffuse;
      patOut.innerHTML = '';
      patOut.appendChild(Site.h('div', { class: 'w-big' }, data.title));
      patOut.appendChild(Site.h('span', { class: 'ana-tag' }, data.tag));
      patOut.appendChild(Site.h('p', { class: 'w-note' }, data.note));
      const list = Site.h('ul', { class: 'ana-list' });
      data.rows.forEach(([antigen, correlate]) => {
        list.appendChild(
          Site.h('li', { class: 'ana-item' },
            Site.h('strong', {}, antigen),
            Site.h('span', {}, correlate)
          )
        );
      });
      patOut.appendChild(list);
    };

    const renderBars = () => {
      barsEl.innerHTML = '';
      RATES.forEach((item) => {
        const clamped = Math.max(0, Math.min(100, item.pct));
        barsEl.appendChild(
          Site.h('div', { class: 'hbar' },
            Site.h('span', { class: 'lab' }, item.label),
            Site.h('span', { class: 'track' },
              Site.h('span', { class: 'fill', style: `--v:${clamped}%` }),
              Site.h('span', { class: 'val' }, item.val)
            )
          )
        );
      });
      barsEl.appendChild(
        Site.h('p', { class: 'w-note' },
          'Note: IgM RF is found in 80% of patients with RA, and ANAs are found in nearly all patients with SLE—yet both have poor predictive value when used to screen low-pretest-probability complaints.'
        )
      );
    };

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-view');
        viewBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        patPanel.hidden = mode !== 'patterns';
        prevPanel.hidden = mode !== 'prevalence';
      });
    });

    patBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pat') || 'diffuse';
        patBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        renderPattern(key);
      });
    });

    renderPattern('diffuse');
    renderBars();
  })();

  /* ------------------------------------------------------------------------
     3. Synovial Fluid Bench Analyzer (Figure 382-6 Pathway)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-synovial-lab');
    if (!root) return;

    const hemBtns = Array.from(root.querySelectorAll('[data-hem]'));
    const pmnBtns = Array.from(root.querySelectorAll('[data-pmn]'));
    const crysBtns = Array.from(root.querySelectorAll('[data-crys]'));
    const nonHemWrap = root.querySelector('#syn-controls-nonhem');
    const wbcInput = root.querySelector('#syn-wbc');
    const wbcOut = root.querySelector('#syn-wbc-out');
    const verdictEl = root.querySelector('#syn-verdict');
    const profileEl = root.querySelector('#syn-fluid-profile');
    const microEl = root.querySelector('#syn-micro');
    const svg = root.querySelector('#syn-svg');
    if (!nonHemWrap || !wbcInput || !wbcOut || !verdictEl || !profileEl || !microEl || !svg) return;

    let hem = 'no';
    let pmnHigh = true;
    let crys = 'none';

    const nodeIds = ['sn-hem', 'sn-hemarth', 'sn-wbc2', 'sn-noninf', 'sn-pmn', 'sn-crys', 'sn-crystal-dx', 'sn-wbc50', 'sn-inflam', 'sn-septic'];

    const highlight = (activeIds, endId, endClass) => {
      nodeIds.forEach((id) => {
        const el = svg.querySelector(`#${id}`);
        if (!el) return;
        el.classList.remove('syn-active', 'syn-end-ok', 'syn-end-warn', 'syn-end-bad');
      });
      activeIds.forEach((id) => {
        const el = svg.querySelector(`#${id}`);
        if (el) el.classList.add('syn-active');
      });
      const endEl = svg.querySelector(`#${endId}`);
      if (endEl) {
        endEl.classList.remove('syn-active');
        endEl.classList.add(endClass);
      }
    };

    const update = () => {
      const wbc = Math.max(0, Math.min(100000, Number(wbcInput.value) || 0));
      wbcOut.textContent = `${wbc.toLocaleString('en-US')} /μL`;
      nonHemWrap.hidden = hem === 'yes';

      if (hem === 'yes') {
        verdictEl.textContent = 'Hemorrhagic effusion (hemarthrosis)';
        profileEl.textContent = 'Consider: trauma (ligament or cartilage tears), osteochondral fracture, neuropathic arthropathy, coagulopathy, or other.';
        microEl.className = 'w-feedback no';
        microEl.textContent = 'Analyze immediately for appearance, viscosity, and cell count. Avoid synovial glucose, protein, LDH, lactic acid, or autoantibodies (no diagnostic value).';
        highlight(['sn-hem'], 'sn-hemarth', 'syn-end-bad');
        return;
      }

      if (wbc <= 2000) {
        verdictEl.textContent = 'Noninflammatory articular condition';
        profileEl.textContent = 'Expected fluid: clear, amber-colored, viscous with preserved “string sign” (high hyaluronate) and mononuclear predominance. Seen in OA, trauma, or other.';
        microEl.className = 'w-feedback ok';
        microEl.textContent = 'WBC ≤2000/μL follows the noninflammatory branch of Figure 382-6. If infection or gonococcal arthritis is suspected clinically, still send Gram stain/culture (and NAAT if appropriate).';
        highlight(['sn-hem', 'sn-wbc2'], 'sn-noninf', 'syn-end-ok');
        return;
      }

      if (!pmnHigh) {
        verdictEl.textContent = 'WBC >2000/μL, PMNs ≤75%';
        profileEl.textContent = 'Figure 382-6 branches left to consider noninflammatory articular conditions (OA, trauma, other)—though note prose defines 2000–50,000/μL turbid/yellow fluid with reduced viscosity as inflammatory.';
        microEl.className = 'w-feedback';
        microEl.textContent = 'Always correlate with appearance, viscosity (loss of string sign), and clinical suspicion; send Gram stain and culture whenever infection is suspected.';
        highlight(['sn-hem', 'sn-wbc2', 'sn-pmn'], 'sn-noninf', 'syn-end-warn');
        return;
      }

      if (crys === 'msu' || crys === 'cppd') {
        const isMsu = crys === 'msu';
        const dx = isMsu ? 'Crystal arthritis: Gout (MSU)' : 'Crystal arthritis: Pseudogout (CPPD)';
        const desc = isMsu
          ? 'Polarized microscopy: long, needle-shaped, negatively birefringent, usually intracellular crystals.'
          : 'Polarized microscopy: usually short, rhomboid-shaped, positively birefringent crystals.';
        const highWbcNote = wbc > 50000
          ? ' Note: WBC >50,000/μL with >75% PMNs can occur with gout, RA, or septic arthritis.'
          : ' Expected fluid: turbid and yellow with reduced viscosity (no stringing).';
        verdictEl.textContent = dx;
        profileEl.textContent = `${desc}${highWbcNote}`;
        microEl.className = 'w-feedback no';
        microEl.textContent = 'Do NOT skip microbiology if infection is suspected: crystal-induced arthritis and septic arthritis occasionally occur together in the same joint. Send Gram stain and culture (plus metagenomic sequencing when appropriate).';
        highlight(['sn-hem', 'sn-wbc2', 'sn-pmn', 'sn-crys'], 'sn-crystal-dx', 'syn-end-warn');
        return;
      }

      if (wbc > 50000) {
        verdictEl.textContent = 'Possible septic arthritis';
        profileEl.textContent = 'Expected fluid: opaque and purulent, low viscosity, WBC >50,000/μL, >75% PMNs. Typical of septic arthritis, though RA or gout may also produce effusions >50,000/μL.';
        microEl.className = 'w-feedback no';
        microEl.textContent = 'Gram stain and culture mandatory (metagenomic sequencing when appropriate; NAAT for Chlamydia trachomatis or N. gonorrhoeae if gonococcal suspected; M. tuberculosis and fungi in chronic monoarthritis).';
        highlight(['sn-hem', 'sn-wbc2', 'sn-pmn', 'sn-crys', 'sn-wbc50'], 'sn-septic', 'syn-end-bad');
      } else {
        verdictEl.textContent = 'Probable inflammatory arthritis';
        profileEl.textContent = 'Expected fluid: turbid and yellow, reduced viscosity (no stringing, diminished hyaluronate), WBC 2000–50,000/μL, >75% PMNs. Seen in RA, gout, and other inflammatory arthritides.';
        microEl.className = 'w-feedback';
        microEl.textContent = 'Gram stain and culture mandatory along this “No crystals” branch (consider NAAT if gonococcal suspected; M. tuberculosis and fungi for chronic monoarthritis).';
        highlight(['sn-hem', 'sn-wbc2', 'sn-pmn', 'sn-crys', 'sn-wbc50'], 'sn-inflam', 'syn-end-warn');
      }
    };

    hemBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        hem = btn.getAttribute('data-hem') || 'no';
        hemBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        update();
      });
    });

    pmnBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        pmnHigh = btn.getAttribute('data-pmn') === 'yes';
        pmnBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        update();
      });
    });

    crysBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        crys = btn.getAttribute('data-crys') || 'none';
        crysBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        update();
      });
    });

    wbcInput.addEventListener('input', update);
    update();
  })();

  /* ------------------------------------------------------------------------
     4. Musculoskeletal Imaging Modality Matcher & Cost Scale (Table 382-5)
     ------------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-imaging-selector');
    if (!root) return;

    const modeBtns = Array.from(root.querySelectorAll('[data-imode]'));
    const matchPanel = root.querySelector('#img-mode-match');
    const costPanel = root.querySelector('#img-mode-cost');
    const selectEl = root.querySelector('#img-scenario');
    const matchOut = root.querySelector('#img-match-out');
    const costBars = root.querySelector('#img-cost-bars');
    if (!matchPanel || !costPanel || !selectEl || !matchOut || !costBars) return;

    const SCENARIOS = {
      soft: {
        modality: 'Ultrasonography (with power Doppler)',
        costLabel: 'Cost: ++ (Table 382-5)',
        costPct: 29,
        points: [
          'Detects synovial (Baker’s) cysts, rotator cuff tears, bursitis, tendinitis (PMR), tendon injury, enthesitis, and carpal tunnel syndrome.',
          'Identifies urate or calcium pyrophosphate deposition on cartilage and guides injection/arthrocentesis.',
          'Power Doppler enables early detection of synovitis and bony erosions.'
        ],
        caveat: 'Caveat: Operator dependent.'
      },
      tophus: {
        modality: 'Dual-energy CT (DECT)',
        costLabel: 'Cost: +++ (Table 382-5)',
        costPct: 43,
        points: [
          'Highly sensitive and specific method to identify and quantify uric acid deposition in tissues.',
          'Used for tophus localization (as shown in Figure 382-7 around the lateral malleolus).'
        ],
        caveat: 'Caveat: Not widely available.'
      },
      avn: {
        modality: 'Magnetic Resonance Imaging (MRI)',
        costLabel: 'Cost: ++++ (Table 382-5)',
        costPct: 57,
        points: [
          'Multiplanar fine anatomic detail and sensitivity to marrow fat changes detect osteonecrosis, osteomyelitis, and marrow inflammation before plain film progression (Figure 382-8).',
          'Also leads for intraarticular derangements, soft tissue injuries, spinal cord/nerve root damage, pigmented villonodular synovitis, and muscle pathology.'
        ],
        caveat: 'Caveats: Cost, contrast use, longer procedural time than CT; advantage of no ionizing radiation and superior soft tissue detail.'
      },
      axial: {
        modality: 'Computed Tomography (CT)',
        costLabel: 'Cost: ++++ (Table 382-5)',
        costPct: 57,
        points: [
          'Detailed visualization of axial joints hard to see on plain x-ray (zygapophyseal, sacroiliac, sternoclavicular, hip).',
          'Indicated for herniated intervertebral disk, sacroiliitis, spinal stenosis, spinal trauma, osteoid osteoma, and stress fracture.'
        ],
        caveat: 'Caveats: Ionizing radiation exposure, contrast use, availability of CT angiography.'
      },
      ild: {
        modality: 'High-resolution CT (HRCT)',
        costLabel: 'CT class cost: ++++ (prose subtype)',
        costPct: 57,
        points: [
          'Advocated in the evaluation of suspected or established infiltrative lung disease (e.g., systemic sclerosis or rheumatoid lung).',
          'Helical or spiral CT (with or without contrast angiography) also rapidly evaluates pulmonary embolism or obscure fractures.'
        ],
        caveat: 'Caveat: Ionizing radiation exposure; HRCT is described in the CT prose (not a separate row in Table 382-5).'
      },
      fever: {
        modality: 'FDG-PET/CT',
        costLabel: 'Cost: +++++++ (Table 382-5)',
        costPct: 100,
        points: [
          'Rarely indicated in routine septic or inflammatory arthritis.',
          'Useful in undiagnosed fever, systemic illness, or suspected large-vessel vasculitis; better at assessing inflammation, whereas MRI and CT better define tissue damage.'
        ],
        caveat: 'Caveats: Very expensive, limited availability, ionizing radiation exposure (whole-body scanning).'
      },
      paget: {
        modality: 'Radionuclide scintigraphy (e.g., 99mTc)',
        costLabel: 'Cost: ++ (Table 382-5)',
        costPct: 29,
        points: [
          'Best suited for total-body assessment of skeletal involvement (metastatic bone survey, Paget’s disease) or undiagnosed polyarthralgia looking for occult arthritis.',
          'Use has declined with greater use, specificity, and declining cost of ultrasound and MRI.'
        ],
        caveat: 'Caveats: Poorly specific (prose notes very sensitive, whereas Table 382-5 lists low sensitivity and resolution issues; see correction below Table 382-5); ionizing radiation exposure for 99mTc.'
      },
      prosthetic: {
        modality: 'MRI (first-line) · 111In-WBC or 67Ga if needed',
        costLabel: 'Cost: +++ (111In-WBC) to ++++ (MRI, 67Ga)',
        costPct: 57,
        points: [
          'MRI has largely replaced scintigraphy, 111In-WBC, and 67Ga scanning for osseous infection and osteomyelitis.',
          '111In-WBC and 67Ga retain niche roles when there is suspicion of septic joint or prosthetic joint infections.'
        ],
        caveat: 'Caveat: 67Ga binds serum/cellular transferrin and lactoferrin; MRI avoids ionizing radiation.'
      },
      early: {
        modality: 'Conventional Radiography (Plain X-ray)',
        costLabel: 'Reference baseline (Table 382-5 footnote a)',
        costPct: 14,
        points: [
          'Most appropriate for trauma, suspected chronic infection, progressive disability, monoarticular involvement, therapeutic alterations, or chronic baseline.',
          'In acute or early arthritis, rarely establishes a diagnosis—may show only soft tissue swelling or juxtaarticular demineralization.'
        ],
        caveat: 'Caveat: Consult a radiologist to select optimal modality, technique, or positioning before ordering additional studies.'
      }
    };

    const COST_ROWS = [
      { label: 'Ultrasound', sym: '++', count: 2 },
      { label: 'Radionuclide scintigraphy', sym: '++', count: 2 },
      { label: '99mTc', sym: '++', count: 2 },
      { label: '111In-WBC', sym: '+++', count: 3 },
      { label: 'Dual-energy CT', sym: '+++', count: 3 },
      { label: '67Ga', sym: '++++', count: 4 },
      { label: 'Computed tomography (CT)', sym: '++++', count: 4 },
      { label: 'Magnetic resonance imaging', sym: '++++', count: 4 },
      { label: 'FDG-PET CT', sym: '+++++++', count: 7 }
    ];

    const renderMatch = (key) => {
      const item = SCENARIOS[key] || SCENARIOS.soft;
      matchOut.innerHTML = '';
      matchOut.appendChild(Site.h('div', { class: 'w-big' }, item.modality));
      matchOut.appendChild(Site.h('span', { class: 'img-meta' }, item.costLabel));
      const meter = Site.h('div', { class: 'meter' }, Site.h('i', { style: `width:${Math.max(0, Math.min(100, item.costPct))}%` }));
      matchOut.appendChild(meter);
      const ul = Site.h('ul', { class: 'img-detail' });
      item.points.forEach((pt) => ul.appendChild(Site.h('li', {}, pt)));
      matchOut.appendChild(ul);
      matchOut.appendChild(Site.h('p', { class: 'w-note' }, item.caveat));
    };

    const renderCosts = () => {
      costBars.innerHTML = '';
      COST_ROWS.forEach((row) => {
        const pct = Math.max(0, Math.min(100, Math.round((row.count / 7) * 100)));
        costBars.appendChild(
          Site.h('div', { class: 'hbar' },
            Site.h('span', { class: 'lab' }, row.label),
            Site.h('span', { class: 'track' },
              Site.h('span', { class: 'fill', style: `--v:${pct}%` }),
              Site.h('span', { class: 'val' }, row.sym)
            )
          )
        );
      });
      costBars.appendChild(
        Site.h('p', { class: 'w-note' }, 'Cost footnote (Table 382-5): “Imaging cost, relative to conventional radiography.” Scale ranges from ++ (2) to +++++++ (7).')
      );
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-imode');
        modeBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
        matchPanel.hidden = mode !== 'match';
        costPanel.hidden = mode !== 'cost';
      });
    });

    selectEl.addEventListener('change', () => renderMatch(selectEl.value));
    renderMatch(selectEl.value);
    renderCosts();
  })();
});
