/* Interactive Slide Lab widgets for ch375-s1: The Vasculitis Syndromes */
Site.ready(() => {
  /* =========================================================================
     1. Mechanism Sorter & Matrix (Table 375-2)
     ========================================================================= */
  const msRoot = document.querySelector('#w-mechanism-sorter .ms-pool');
  if (msRoot) {
    const items = [
      { id: 'iga', name: 'IgA vasculitis (Henoch-Schönlein)', bins: ['ic'] },
      { id: 'sle', name: 'Lupus vasculitis', bins: ['ic'] },
      { id: 'ss', name: 'Serum sickness and cutaneous vasculitis syndromes', bins: ['ic'] },
      { id: 'hcv', name: 'HCV-associated cryoglobulinemic vasculitis', bins: ['ic'] },
      { id: 'hbv', name: 'HBV-associated vasculitis', bins: ['ic'] },
      { id: 'gpa', name: 'Granulomatosis with polyangiitis', bins: ['anca', 'tcell'] },
      { id: 'mpa', name: 'Microscopic polyangiitis', bins: ['anca'] },
      { id: 'egpa', name: 'Eosinophilic granulomatosis with polyangiitis (Churg-Strauss)', bins: ['anca', 'tcell'] },
      { id: 'gca', name: 'Giant cell arteritis', bins: ['tcell'] },
      { id: 'tak', name: 'Takayasu arteritis', bins: ['tcell'] }
    ];

    const binDefs = [
      { key: 'ic', label: 'Immune-Complex Formation / Deposition' },
      { key: 'anca', label: 'Production of ANCA' },
      { key: 'tcell', label: 'T Lymphocyte Responses & Granuloma' }
    ];

    let selectedId = items[0].id;
    let placed = { ic: [], anca: [], tcell: [] };
    let showMatrix = false;
    let feedback = { ok: null, msg: 'Select a syndrome chip, then tap the mechanism bin it belongs to.' };

    const totalSlots = items.reduce((sum, it) => sum + it.bins.length, 0);

    const remainingFor = (it) =>
      it.bins.filter((b) => !placed[b].includes(it.id));

    const placedCount = () =>
      placed.ic.length + placed.anca.length + placed.tcell.length;

    const placeSelected = (binKey) => {
      const it = items.find((x) => x.id === selectedId);
      if (!it) return;
      if (placed[binKey].includes(it.id)) {
        feedback = { ok: true, msg: `${it.name} is already placed in that bin.` };
        render();
        return;
      }
      if (it.bins.includes(binKey)) {
        placed[binKey].push(it.id);
        const rem = remainingFor(it);
        if (rem.length > 0) {
          feedback = {
            ok: true,
            msg: `Correct! ${it.name} belongs here—and also belongs in one more mechanism bin (Table 375-2 overlap).`
          };
        } else {
          feedback = {
            ok: true,
            msg: `Correct! ${it.name} is completely sorted.`
          };
          const nextUnfinished = items.find((x) => remainingFor(x).length > 0);
          selectedId = nextUnfinished ? nextUnfinished.id : null;
        }
      } else {
        const rightLabels = it.bins
          .map((k) => binDefs.find((b) => b.key === k).label)
          .join(' and ');
        feedback = {
          ok: false,
          msg: `Not in Table 375-2 under that mechanism. Try placing ${it.name} into: ${rightLabels}.`
        };
      }
      render();
    };

    const render = () => {
      const done = placedCount();
      const pct = Math.max(0, Math.min(100, Math.round((done / totalSlots) * 100)));

      const controls = Site.h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;' },
        Site.h('div', { style: 'font-family:var(--font-mono);font-size:0.78rem;color:var(--muted);' },
          `Placed: ${done} / ${totalSlots} slots (${pct}%)`
        ),
        Site.h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' },
          Site.h('button', {
            type: 'button',
            class: 'btn',
            'aria-pressed': String(showMatrix),
            onClick: () => { showMatrix = !showMatrix; render(); }
          }, showMatrix ? 'Hide matrix' : 'Show Table 375-2 matrix'),
          Site.h('button', {
            type: 'button',
            class: 'btn',
            onClick: () => {
              placed = { ic: [], anca: [], tcell: [] };
              selectedId = items[0].id;
              feedback = { ok: null, msg: 'Reset complete. Tap a syndrome chip and assign it to a mechanism bin.' };
              render();
            }
          }, 'Reset')
        )
      );

      const meter = Site.h('div', { class: 'meter', style: 'margin-top:4px;' },
        Site.h('i', { style: `width:${pct}%` })
      );

      const chipPool = Site.h('div', { class: 'ms-chip-list', role: 'group', 'aria-label': 'Syndromes to classify', style: 'margin-top:6px;' });
      items.forEach((it) => {
        const rem = remainingFor(it);
        if (rem.length === 0) return;
        const partial = rem.length < it.bins.length;
        const btn = Site.h('button', {
          type: 'button',
          class: 'ms-chip' + (partial ? ' ms-overlap' : ''),
          'aria-pressed': String(selectedId === it.id),
          onClick: () => {
            selectedId = it.id;
            feedback = {
              ok: null,
              msg: partial
                ? `${it.name} still needs 1 more mechanism bin!`
                : `Now tap the mechanism bin for ${it.name}.`
            };
            render();
          }
        }, partial ? `${it.name} (1 more)` : it.name);
        chipPool.appendChild(btn);
      });

      const binsWrap = Site.h('div', { class: 'ms-bins' });
      binDefs.forEach((bd) => {
        const list = Site.h('div', { class: 'ms-chip-list' });
        placed[bd.key].forEach((id) => {
          const it = items.find((x) => x.id === id);
          if (!it) return;
          list.appendChild(Site.h('span', {
            class: 'ms-chip ms-placed' + (it.bins.length > 1 ? ' ms-overlap' : '')
          }, it.bins.length > 1 ? `${it.name} ★` : it.name));
        });
        const binBtn = Site.h('button', {
          type: 'button',
          class: 'ms-bin-btn',
          disabled: !selectedId,
          onClick: () => placeSelected(bd.key)
        }, selectedId ? `Place here` : 'All sorted');
        binsWrap.appendChild(Site.h('div', { class: 'ms-bin' },
          Site.h('p', { class: 'ms-bin-head' }, bd.label),
          list,
          binBtn
        ));
      });

      const fbClass = feedback.ok === true ? 'w-feedback ok' : (feedback.ok === false ? 'w-feedback no' : 'w-feedback');
      const fbEl = Site.h('div', { class: fbClass, style: 'margin-top:8px;' },
        done === totalSlots
          ? 'All 12 slots sorted! Notice the ★ overlap: GPA and EGPA bridge both ANCA production and T-cell/granulomatous injury.'
          : feedback.msg
      );

      msRoot.innerHTML = '';
      msRoot.appendChild(controls);
      msRoot.appendChild(meter);
      msRoot.appendChild(chipPool);
      msRoot.appendChild(binsWrap);
      msRoot.appendChild(fbEl);

      if (showMatrix) {
        const tbl = Site.h('table', { class: 'ms-matrix' },
          Site.h('thead', {}, Site.h('tr', {},
            Site.h('th', { scope: 'col' }, 'Syndrome'),
            Site.h('th', { scope: 'col' }, 'IC'),
            Site.h('th', { scope: 'col' }, 'ANCA'),
            Site.h('th', { scope: 'col' }, 'T-cell')
          )),
          Site.h('tbody', {}, ...items.map((it) =>
            Site.h('tr', {},
              Site.h('td', {}, it.name),
              Site.h('td', { class: 'ms-mark' }, it.bins.includes('ic') ? '●' : '—'),
              Site.h('td', { class: 'ms-mark' }, it.bins.includes('anca') ? '●' : '—'),
              Site.h('td', { class: 'ms-mark' }, it.bins.includes('tcell') ? '●' : '—')
            )
          ))
        );
        msRoot.appendChild(Site.h('div', { style: 'overflow-x:auto;margin-top:8px;' }, tbl));
      }
    };

    render();
  }

  /* =========================================================================
     2. Diagnostic & Treatment Branching Trainer (Fig. 375-1)
     ========================================================================= */
  const dwRoot = document.querySelector('#w-diagnostic-walkthrough .w-body');
  if (dwRoot) {
    const cases = [
      {
        id: 'endocarditis',
        label: 'Case 1: Fever + Murmur',
        stem: 'A 58-year-old man presents with fever, weight loss, palpable purpura, microscopic hematuria, and a new holosystolic murmur. Rapid clinical decline prompts a call to start empirical glucocorticoids tonight.',
        question: 'Which Fig. 375-1 / diagnostic-principle step takes absolute priority?',
        options: [
          { key: 'mimic', text: 'Exclude infectious mimics (bacterial endocarditis) before immunosuppression', ok: true, nodes: ['dx', 'mimic'] },
          { key: 'treat', text: 'Categorize as primary vasculitis and immediately treat vasculitis', ok: false, nodes: ['treat'] },
          { key: 'blind', text: 'Perform a blind biopsy of an uninvolved organ first', ok: false, nodes: ['dx'] }
        ],
        explain: 'Bacterial endocarditis is a classic Table 375-3 infectious mimic. Harrison’s emphasizes excluding infectious diseases first—especially when the patient is deteriorating rapidly and empirical immunosuppressive treatment is contemplated.'
      },
      {
        id: 'drug-resolve',
        label: 'Case 2: Antigen Resolves',
        stem: 'A patient develops biopsy-confirmed cutaneous leukocytoclastic vasculitis shortly after starting a suspected offending drug, with no systemic organ dysfunction.',
        question: 'Following the "Look for offending antigen" branch of Fig. 375-1, you remove the drug and the rash clears. Next action?',
        options: [
          { key: 'noaction', text: 'No further action (syndrome resolved after antigen removal)', ok: true, nodes: ['dx', 'antigen', 'remove', 'noaction'] },
          { key: 'treat', text: 'Treat vasculitis with prolonged cyclophosphamide + prednisone', ok: false, nodes: ['antigen', 'treat'] },
          { key: 'angio', text: 'Order visceral arteriogram to exclude polyarteritis nodosa', ok: false, nodes: ['dx'] }
        ],
        explain: 'On Fig. 375-1, when an offending antigen is found → Remove antigen → Syndrome resolves (Yes) → "No further action." Aggressive therapy should be avoided for isolated cutaneous vasculitis that rarely causes irreversible organ dysfunction.'
      },
      {
        id: 'drug-persist',
        label: 'Case 3: Antigen Persists',
        stem: 'A suspected offending antigen is identified and removed, but the vasculitis syndrome does NOT resolve and systemic manifestations continue.',
        question: 'Where does the Fig. 375-1 algorithm lead next?',
        options: [
          { key: 'noaction', text: 'No further action; observe indefinitely', ok: false, nodes: ['antigen', 'remove', 'noaction'] },
          { key: 'treat', text: 'Proceed to "Treat vasculitis"', ok: true, nodes: ['dx', 'antigen', 'remove', 'treat'] },
          { key: 'underlying', text: 'Ignore extent of disease and repeat antigen exposure', ok: false, nodes: ['antigen'] }
        ],
        explain: 'Per Fig. 375-1: Look for offending antigen (Yes) → Remove antigen → Syndrome resolves (No) → Treat vasculitis.'
      },
      {
        id: 'underlying',
        label: 'Case 4: HCV Cryoglobulinemia',
        stem: 'A patient with biopsy-proven leukocytoclastic vasculitis and cryoglobulins has confirmed chronic hepatitis C virus infection.',
        question: 'Which Fig. 375-1 branch applies first to the underlying disease?',
        options: [
          { key: 'treat-under', text: 'Look for underlying disease (Yes) → Treat underlying disease', ok: true, nodes: ['dx', 'under', 'treat-under'] },
          { key: 'noaction', text: 'No further action needed because cryoglobulins are secondary', ok: false, nodes: ['noaction'] },
          { key: 'cat', text: 'Assume primary Takayasu arteritis and perform aortography', ok: false, nodes: ['cat'] }
        ],
        explain: 'When vasculitis is associated with an underlying disease such as an infection, neoplasm, or connective tissue disease, Fig. 375-1 directs clinicians to "Treat underlying disease."'
      },
      {
        id: 'gpa',
        label: 'Case 5: Characteristic GPA',
        stem: 'A patient has chronic sinusitis, bilateral cavitary lung nodules, active glomerulonephritis, and biopsy showing necrotizing granulomatous vasculitis, with mimics excluded.',
        question: 'Which branch of Fig. 375-1 governs management?',
        options: [
          { key: 'cat-treat', text: 'Categorize as characteristic syndrome (GPA) → Treat vasculitis immediately', ok: true, nodes: ['dx', 'cat', 'treat'] },
          { key: 'noaction', text: 'Observe off therapy unless creatinine exceeds 4.0 mg/dL', ok: false, nodes: ['noaction'] },
          { key: 'blind', text: 'Obtain a blind biopsy of an uninvolved organ before treating', ok: false, nodes: ['dx'] }
        ],
        explain: 'GPA is the prototype severe systemic vasculitis requiring immediate glucocorticoids and/or other immunosuppressive therapy because irreversible organ dysfunction and high morbidity/mortality are well established.'
      }
    ];

    let activeIdx = 0;
    let picked = null;

    const svgNode = (id, x, y, w, h, line1, line2, lit, tone) => {
      const fill = lit
        ? (tone === 'ok' ? 'var(--good-soft)' : tone === 'no' ? 'var(--bad-soft)' : 'var(--accent-soft)')
        : 'var(--surface)';
      const stroke = lit
        ? (tone === 'ok' ? 'var(--good)' : tone === 'no' ? 'var(--bad)' : 'var(--accent)')
        : 'var(--line-strong)';
      const sw = lit ? '2.2' : '1';
      const ns = 'http://www.w3.org/2000/svg';
      const g = document.createElementNS(ns, 'g');
      const r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', y);
      r.setAttribute('width', w); r.setAttribute('height', h);
      r.setAttribute('rx', '2'); r.setAttribute('fill', fill);
      r.setAttribute('stroke', stroke); r.setAttribute('stroke-width', sw);
      g.appendChild(r);
      const t1 = document.createElementNS(ns, 'text');
      t1.setAttribute('x', x + w / 2);
      t1.setAttribute('y', line2 ? y + h / 2 - 4 : y + h / 2 + 4);
      t1.setAttribute('text-anchor', 'middle');
      t1.setAttribute('font-size', '10.5');
      t1.setAttribute('font-weight', lit ? '700' : '500');
      t1.setAttribute('fill', 'var(--ink)');
      t1.textContent = line1;
      g.appendChild(t1);
      if (line2) {
        const t2 = document.createElementNS(ns, 'text');
        t2.setAttribute('x', x + w / 2);
        t2.setAttribute('y', y + h / 2 + 10);
        t2.setAttribute('text-anchor', 'middle');
        t2.setAttribute('font-size', '9.5');
        t2.setAttribute('fill', 'var(--ink-soft)');
        t2.textContent = line2;
        g.appendChild(t2);
      }
      return g;
    };

    const drawSvg = (litNodes, tone) => {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 488 274');
      svg.setAttribute('class', 'w-svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Simplified Fig. 375-1 branching pathway showing active decision nodes');

      const addLine = (x1, y1, x2, y2) => {
        const l = document.createElementNS(ns, 'line');
        l.setAttribute('x1', x1); l.setAttribute('y1', y1);
        l.setAttribute('x2', x2); l.setAttribute('y2', y2);
        l.setAttribute('stroke', 'var(--line-strong)');
        l.setAttribute('stroke-width', '1.3');
        svg.appendChild(l);
      };
      const addArrow = (x, y, dir) => {
        const p = document.createElementNS(ns, 'polygon');
        const pts = dir === 'down'
          ? `${x - 3.2},${y - 5} ${x + 3.2},${y - 5} ${x},${y}`
          : dir === 'up'
            ? `${x - 3.2},${y + 5} ${x + 3.2},${y + 5} ${x},${y}`
            : `${x + 5},${y - 3.2} ${x + 5},${y + 3.2} ${x},${y}`;
        p.setAttribute('points', pts);
        p.setAttribute('fill', 'var(--line-strong)');
        svg.appendChild(p);
      };
      const addLbl = (x, y, txt) => {
        const t = document.createElementNS(ns, 'text');
        t.setAttribute('x', x); t.setAttribute('y', y);
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('font-size', '8.5');
        t.setAttribute('font-weight', '600');
        t.setAttribute('fill', 'var(--muted)');
        t.textContent = txt;
        svg.appendChild(t);
      };

      // Trunk from Establish diagnosis down to three columns
      addLine(240, 42, 240, 66); addArrow(240, 66, 'down');
      addLine(76, 54, 404, 54);
      addLine(76, 54, 76, 66); addArrow(76, 66, 'down');
      addLine(404, 54, 404, 66); addArrow(404, 66, 'down');

      // Col 1: Categorize -> routed cleanly UNDER No further action -> up into Treat vasculitis
      addLine(76, 108, 76, 262);
      addLine(76, 262, 332, 262);
      addLine(332, 262, 332, 252); addArrow(332, 252, 'up');

      // Col 2: Offending antigen? -> Yes -> Remove antigen -> Resolves: Yes (No further action) / No (Treat vasculitis)
      addLine(240, 108, 240, 128); addArrow(240, 128, 'down');
      addLbl(225, 121, 'Yes');
      // No bypass from Offending antigen? right side down to Treat vasculitis
      addLine(308, 87, 326, 87);
      addLine(326, 87, 326, 208); addArrow(326, 208, 'down');
      addLbl(324, 81, 'No');
      // Remove antigen -> Resolves split
      addLine(240, 166, 240, 184);
      addLine(162, 184, 286, 184);
      addLine(162, 184, 162, 208); addArrow(162, 208, 'down');
      addLbl(196, 179, 'Yes');
      addLine(286, 184, 286, 208); addArrow(286, 208, 'down');
      addLbl(266, 179, 'No');

      // Col 3: Underlying disease? -> Yes -> Treat underlying (terminal!) ; No bypass -> Treat vasculitis
      addLine(404, 108, 404, 128); addArrow(404, 128, 'down');
      addLbl(389, 121, 'Yes');
      addLine(464, 87, 476, 87);
      addLine(476, 87, 476, 230);
      addLine(476, 230, 430, 230); addArrow(430, 230, 'left');
      addLbl(472, 81, 'No');

      const isLit = (k) => litNodes.includes(k);
      svg.appendChild(svgNode('dx', 148, 8, 184, 34, 'Establish diagnosis', 'Exclude mimics first', isLit('dx') || isLit('mimic'), isLit('mimic') ? 'ok' : tone));
      svg.appendChild(svgNode('cat', 14, 66, 124, 42, 'Categorize', 'GPA, PAN, Takayasu', isLit('cat'), tone));
      svg.appendChild(svgNode('antigen', 172, 66, 136, 42, 'Offending antigen?', 'Drug / trigger', isLit('antigen'), tone));
      svg.appendChild(svgNode('under', 344, 66, 120, 42, 'Underlying disease?', 'Infection / neoplasm', isLit('under'), tone));
      svg.appendChild(svgNode('remove', 172, 128, 136, 38, 'Remove antigen', 'Syndrome resolves?', isLit('remove'), tone));
      svg.appendChild(svgNode('treat-under', 344, 128, 120, 38, 'Treat underlying', 'disease (terminal)', isLit('treat-under'), tone));
      svg.appendChild(svgNode('noaction', 100, 208, 122, 44, 'No further action', '(Yes, resolved)', isLit('noaction'), tone));
      svg.appendChild(svgNode('treat', 234, 208, 196, 44, 'Treat vasculitis', 'Primary / unresolved', isLit('treat'), tone));
      return svg;
    };

    const render = () => {
      const c = cases[activeIdx];
      const chosen = c.options.find((o) => o.key === picked);
      const litNodes = chosen ? chosen.nodes : ['dx'];
      const tone = chosen ? (chosen.ok ? 'ok' : 'no') : 'accent';

      const tabs = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select clinical case', style: 'margin-bottom:10px;' },
        ...cases.map((cs, i) =>
          Site.h('button', {
            type: 'button',
            'aria-pressed': String(i === activeIdx),
            onClick: () => { activeIdx = i; picked = null; render(); }
          }, cs.label)
        )
      );

      const left = Site.h('div', {},
        Site.h('p', { class: 'dw-stem' }, c.stem),
        Site.h('p', { class: 'dw-step-label' }, c.question),
        Site.h('div', { class: 'w-choices', style: 'flex-direction:column;align-items:stretch;' },
          ...c.options.map((opt) =>
            Site.h('button', {
              type: 'button',
              style: 'text-align:left;',
              'aria-pressed': String(picked === opt.key),
              onClick: () => { picked = opt.key; render(); }
            }, opt.text)
          )
        ),
        chosen
          ? Site.h('div', { class: 'w-feedback ' + (chosen.ok ? 'ok' : 'no'), style: 'margin-top:10px;', 'aria-live': 'polite' },
              (chosen.ok ? 'Correct branch — ' : 'Re-check Fig. 375-1 — ') + c.explain
            )
          : Site.h('p', { class: 'w-note', style: 'margin-top:8px;' }, 'Choose an action to highlight its pathway in the algorithm diagram.')
      );

      const right = Site.h('div', { class: 'dw-svg-wrap' }, drawSvg(litNodes, tone));

      dwRoot.innerHTML = '';
      dwRoot.appendChild(tabs);
      dwRoot.appendChild(Site.h('div', { class: 'dw-layout' }, left, right));
    };

    render();
  }

  /* =========================================================================
     3. Immunosuppressant Safety & CBC Floor Check (Table 375-4 + Text)
     ========================================================================= */
  const tmRoot = document.querySelector('#w-toxicity-monitor .w-body');
  if (tmRoot) {
    const drugs = [
      {
        id: 'gc', name: 'Glucocorticoids', cls: 'Conventional',
        indication: 'Systemic vasculitides (induction & taper)',
        toxicities: ['Osteoporosis, avascular necrosis, growth suppression in children', 'Cataracts, glaucoma, pseudotumor cerebri', 'Diabetes mellitus, electrolyte & metabolic abnormalities, hypertension', 'Cushingoid features, myopathy, mood alterations, psychosis', 'Peptic ulcer diathesis, pancreatitis, severe & opportunistic infections'],
        prestart: ['Assess baseline bone loss risk (address in all patients receiving glucocorticoids)', 'Assess baseline infection, glucose, BP, and ocular/GI risks'],
        monitor: ['Continually attempt to taper and discontinue when possible', 'Watch for P. jirovecii and fungal infections even with a NORMAL WBC count', 'TMP-SMX prophylaxis during GPA/MPA induction with another immunosuppressant']
      },
      {
        id: 'cyc', name: 'Cyclophosphamide', cls: 'Conventional',
        indication: 'Severe GPA (prototype induction)',
        toxicities: ['Bone marrow suppression, severe & opportunistic infections', 'Cystitis, bladder carcinoma, oncogenesis, myelodysplasia', 'Gonadal suppression, teratogenicity', 'GI intolerance, hypogammaglobulinemia, pulmonary fibrosis'],
        prestart: ['Consider dose reduction in renal insufficiency (renally eliminated)', 'Counsel on fertility/gonadal suppression and teratogenicity'],
        monitor: ['Daily oral dose all at once in the MORNING with abundant fluids all day', 'CBC every 1–2 weeks for AS LONG AS the patient receives it', 'Maintain WBC >3000/μL and neutrophils >1500/μL', 'Indefinite monitoring for bladder cancer', 'P. jirovecii prophylaxis (TMP-SMX or alternative) during induction']
      },
      {
        id: 'mtx', name: 'Methotrexate', cls: 'Conventional',
        indication: 'GPA nonsevere induction/maintenance; severe maintenance',
        toxicities: ['Bone marrow suppression, severe & opportunistic infections', 'GI intolerance, stomatitis', 'Hepatotoxicity (may lead to fibrosis or cirrhosis)', 'Pneumonitis, teratogenicity'],
        prestart: ['Check renal function — CONTRAINDICATED in renal insufficiency', 'Pair with folic acid 1 mg daily OR folinic acid 5–10 mg weekly (24 h after MTX)'],
        monitor: ['CBC every 1–2 weeks for first 1–2 months, then once monthly thereafter', 'Maintain WBC >3000/μL and neutrophils >1500/μL', 'Avoid in pregnancy (teratogenicity)']
      },
      {
        id: 'aza', name: 'Azathioprine', cls: 'Conventional',
        indication: 'GPA remission maintenance',
        toxicities: ['Bone marrow suppression, severe & opportunistic infections', 'GI intolerance, hepatotoxicity', 'Hypersensitivity'],
        prestart: ['Assay thiopurine methyltransferase (TPMT) BEFORE initiation (low levels risk severe cytopenia)'],
        monitor: ['CBC every 1–2 weeks for first 1–2 months, then once monthly thereafter', 'Maintain WBC >3000/μL and neutrophils >1500/μL']
      },
      {
        id: 'mmf', name: 'Mycophenolate mofetil', cls: 'Conventional',
        indication: 'GPA nonsevere; severe maintenance alternative',
        toxicities: ['Bone marrow suppression, GI intolerance', 'Severe & opportunistic infections, teratogenicity'],
        prestart: ['Counsel on teratogenicity prior to start'],
        monitor: ['CBC every 1–2 weeks for first 1–2 months, then once monthly thereafter', 'Maintain WBC >3000/μL and neutrophils >1500/μL']
      },
      {
        id: 'rtx', name: 'Rituximab', cls: 'Biologic (anti-CD20)',
        indication: 'GPA and MPA induction & maintenance',
        toxicities: ['Infusion reactions, mucocutaneous reactions', 'Severe & opportunistic infections, PML', 'Hepatitis B reactivation, hypogammaglobulinemia', 'Impaired vaccine response, tumor lysis syndrome, late-onset neutropenia'],
        prestart: ['Screen ALL patients for hepatitis B prior to use', 'Administer inside a skilled infusion center with premedications'],
        monitor: ['Monitor serum immunoglobulins during use (hypogammaglobulinemia risk >2 yr)', 'Strongly consider continuing P. jirovecii prophylaxis during maintenance', 'If given with plasma exchange, separate by ≥48 h']
      },
      {
        id: 'il6', name: 'Tocilizumab / Sarilumab', cls: 'Biologic (IL-6R)',
        indication: 'Tocilizumab: GCA · Sarilumab: PMR',
        toxicities: ['Bone marrow suppression, hepatotoxicity, hyperlipidemia', 'Severe & opportunistic infections, GI perforation', 'Hypersensitivity reactions'],
        prestart: ['Baseline blood counts, hepatic enzymes, and lipid profile'],
        monitor: ['Lab monitoring at 4–8 weeks after start of therapy, then every 3 months thereafter']
      },
      {
        id: 'mepo', name: 'Mepolizumab', cls: 'Biologic',
        indication: 'Eosinophilic GPA (Churg-Strauss)',
        toxicities: ['Hypersensitivity reactions', 'Opportunistic infections: herpes zoster'],
        prestart: ['Review hypersensitivity history & zoster risk'],
        monitor: ['Monitor clinically for herpes zoster and hypersensitivity reactions']
      },
      {
        id: 'aprem', name: 'Apremilast', cls: 'Small-molecule inhibitor',
        indication: 'Behçet’s syndrome (see Chap. 376)',
        toxicities: ['Diarrhea, nausea, and vomiting', 'Depression, weight decrease'],
        prestart: ['Review mood/depression history and baseline weight'],
        monitor: ['Track GI tolerance, mood changes, and weight']
      },
      {
        id: 'avac', name: 'Avacopan', cls: 'Small-molecule (C5aR)',
        indication: 'Severe GPA and MPA (adjunctive induction)',
        toxicities: ['Hepatotoxicity, hypersensitivity reactions', 'Hepatitis B reactivation, serious infections'],
        prestart: ['Screen for HBV and baseline liver profile (consult package insert)'],
        monitor: ['Monitor for hepatotoxicity, hypersensitivity, HBV reactivation, and serious infections']
      }
    ];

    let activeDrugId = 'cyc';
    let wbc = 4800;
    let anc = 2600;

    const render = () => {
      const d = drugs.find((x) => x.id === activeDrugId) || drugs[0];
      const buttons = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select vasculitis drug' },
        ...drugs.map((dr) =>
          Site.h('button', {
            type: 'button',
            'aria-pressed': String(dr.id === activeDrugId),
            onClick: () => { activeDrugId = dr.id; render(); }
          }, dr.name)
        )
      );

      const header = Site.h('div', { style: 'margin-top:10px;padding:8px 10px;background:var(--surface-2);border-left:3px solid var(--accent);' },
        Site.h('strong', {}, `${d.name} `),
        Site.h('span', { style: 'font-family:var(--font-mono);font-size:0.75rem;color:var(--muted);' }, `· ${d.cls} · ${d.indication}`)
      );

      const panels = Site.h('div', { class: 'tm-panels' },
        Site.h('div', { class: 'tm-card' },
          Site.h('p', { class: 'tm-kicker' }, 'Table 375-4 Toxicities'),
          Site.h('ul', { class: 'tm-list' }, ...d.toxicities.map((t) => Site.h('li', {}, t)))
        ),
        Site.h('div', { class: 'tm-card' },
          Site.h('p', { class: 'tm-kicker' }, 'Pre-Start / Dosing Rule'),
          Site.h('ul', { class: 'tm-list' }, ...d.prestart.map((t) => Site.h('li', {}, t)))
        ),
        Site.h('div', { class: 'tm-card' },
          Site.h('p', { class: 'tm-kicker' }, 'Monitoring & Prophylaxis'),
          Site.h('ul', { class: 'tm-list' }, ...d.monitor.map((t) => Site.h('li', {}, t)))
        )
      );

      const wbcSafe = wbc > 3000;
      const ancSafe = anc > 1500;
      const allSafe = wbcSafe && ancSafe;

      const cbcOut = Site.h('div', { class: 'w-out', 'aria-live': 'polite' },
        Site.h('div', { class: 'w-big' }, allSafe ? 'Above CBC Floors' : 'Below Safety Floor!'),
        Site.h('div', { class: 'w-feedback ' + (allSafe ? 'ok' : 'no') },
          allSafe
            ? `WBC ${wbc.toLocaleString()}/μL (>3000) and neutrophils ${anc.toLocaleString()}/μL (>1500). Remember: P. jirovecii & fungal infections can STILL occur with normal WBC, particularly on glucocorticoids.`
            : `Hazard: ${!wbcSafe ? `WBC ${wbc.toLocaleString()}/μL is ≤3000/μL. ` : ''}${!ancSafe ? `Neutrophils ${anc.toLocaleString()}/μL are ≤1500/μL. ` : ''}Maintaining WBC >3000/μL and neutrophils >1500/μL is essential to reduce life-threatening infection risk.`
        )
      );

      const wbcInput = Site.h('input', {
        id: 'tm-wbc', type: 'range', min: '1000', max: '12000', step: '200', value: String(wbc)
      });
      const ancInput = Site.h('input', {
        id: 'tm-anc', type: 'range', min: '300', max: '8000', step: '100', value: String(anc)
      });
      const wbcOut = Site.h('output', { for: 'tm-wbc' }, `${wbc.toLocaleString()} /μL`);
      const ancOut = Site.h('output', { for: 'tm-anc' }, `${anc.toLocaleString()} /μL`);

      const syncCbc = () => {
        wbc = Math.max(1000, Number(wbcInput.value) || 1000);
        anc = Math.max(300, Number(ancInput.value) || 300);
        wbcOut.textContent = `${wbc.toLocaleString()} /μL`;
        ancOut.textContent = `${anc.toLocaleString()} /μL`;
        const ws = wbc > 3000;
        const as = anc > 1500;
        const ok = ws && as;
        cbcOut.querySelector('.w-big').textContent = ok ? 'Above CBC Floors' : 'Below Safety Floor!';
        const fb = cbcOut.querySelector('.w-feedback');
        fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fb.textContent = ok
          ? `WBC ${wbc.toLocaleString()}/μL (>3000) and neutrophils ${anc.toLocaleString()}/μL (>1500). Remember: P. jirovecii & fungal infections can STILL occur with normal WBC, particularly on glucocorticoids.`
          : `Hazard: ${!ws ? `WBC ${wbc.toLocaleString()}/μL is ≤3000/μL. ` : ''}${!as ? `Neutrophils ${anc.toLocaleString()}/μL are ≤1500/μL. ` : ''}Maintaining WBC >3000/μL and neutrophils >1500/μL is essential to reduce life-threatening infection risk.`;
      };
      wbcInput.addEventListener('input', syncCbc);
      ancInput.addEventListener('input', syncCbc);

      const cbcSec = Site.h('div', { class: 'tm-cbc' },
        Site.h('p', { class: 'tm-kicker' }, 'Interactive CBC Safety Floor Check'),
        Site.h('div', { class: 'w-grid' },
          Site.h('div', {},
            Site.h('div', { class: 'w-row' },
              Site.h('label', { for: 'tm-wbc' }, 'WBC count (floor >3000/μL)'),
              wbcOut,
              wbcInput
            ),
            Site.h('div', { class: 'w-row' },
              Site.h('label', { for: 'tm-anc' }, 'Neutrophil count (floor >1500/μL)'),
              ancOut,
              ancInput
            )
          ),
          cbcOut
        )
      );

      tmRoot.innerHTML = '';
      tmRoot.appendChild(buttons);
      tmRoot.appendChild(header);
      tmRoot.appendChild(panels);
      tmRoot.appendChild(cbcSec);
    };

    render();
  }

  /* =========================================================================
     4. GPA Cohort Frequency Explorer (Table 375-5, NIH n = 158)
     ========================================================================= */
  const goRoot = document.querySelector('#w-gpa-organ-explorer .w-body');
  if (goRoot) {
    const rows = [
      { sys: 'Kidney', name: 'Glomerulonephritis', onset: 18, course: 77 },
      { sys: 'ENT', name: 'Ear/Nose/Throat (overall)', onset: 73, course: 92 },
      { sys: 'ENT', name: 'Sinusitis', onset: 51, course: 85 },
      { sys: 'ENT', name: 'Nasal disease', onset: 36, course: 68 },
      { sys: 'ENT', name: 'Otitis media', onset: 25, course: 44 },
      { sys: 'ENT', name: 'Hearing loss', onset: 14, course: 42 },
      { sys: 'ENT', name: 'Subglottic stenosis', onset: 1, course: 16 },
      { sys: 'ENT', name: 'Ear pain', onset: 9, course: 14 },
      { sys: 'ENT', name: 'Oral lesions', onset: 3, course: 10 },
      { sys: 'Lung', name: 'Lung (overall)', onset: 45, course: 85 },
      { sys: 'Lung', name: 'Pulmonary infiltrates', onset: 25, course: 66 },
      { sys: 'Lung', name: 'Pulmonary nodules', onset: 24, course: 58 },
      { sys: 'Lung', name: 'Hemoptysis', onset: 12, course: 30 },
      { sys: 'Lung', name: 'Pleuritis', onset: 10, course: 28 },
      { sys: 'Eyes', name: 'Conjunctivitis', onset: 5, course: 18 },
      { sys: 'Eyes', name: 'Dacryocystitis', onset: 1, course: 18 },
      { sys: 'Eyes', name: 'Scleritis', onset: 6, course: 16 },
      { sys: 'Eyes', name: 'Proptosis', onset: 2, course: 15 },
      { sys: 'Eyes', name: 'Eye pain', onset: 3, course: 11 },
      { sys: 'Eyes', name: 'Visual loss', onset: 0, course: 8 },
      { sys: 'Eyes', name: 'Retinal lesions', onset: 0, course: 4 },
      { sys: 'Eyes', name: 'Corneal lesions', onset: 0, course: 1 },
      { sys: 'Eyes', name: 'Iritis', onset: 0, course: 2 },
      { sys: 'Other', name: 'Arthralgias/arthritis', onset: 32, course: 67 },
      { sys: 'Other', name: 'Fever', onset: 23, course: 50 },
      { sys: 'Other', name: 'Cough', onset: 19, course: 46 },
      { sys: 'Other', name: 'Skin abnormalities', onset: 13, course: 46 },
      { sys: 'Other', name: 'Weight loss (>10%)', onset: 15, course: 35 },
      { sys: 'Other', name: 'Peripheral neuropathy', onset: 1, course: 15 },
      { sys: 'Other', name: 'CNS disease', onset: 1, course: 8 },
      { sys: 'Other', name: 'Pericarditis', onset: 2, course: 6 },
      { sys: 'Other', name: 'Hyperthyroidism', onset: 1, course: 3 }
    ];

    const systems = ['All', 'Kidney', 'ENT', 'Lung', 'Eyes', 'Other'];
    const sorts = [
      { key: 'book', label: 'Book order' },
      { key: 'course', label: 'Highest course %' },
      { key: 'gap', label: 'Biggest late jump' },
      { key: 'onset', label: 'Highest onset %' }
    ];

    let activeSys = 'All';
    let activeSort = 'gap';

    const render = () => {
      let filtered = activeSys === 'All' ? rows.slice() : rows.filter((r) => r.sys === activeSys);
      if (activeSort === 'course') filtered.sort((a, b) => b.course - a.course || b.onset - a.onset);
      else if (activeSort === 'gap') filtered.sort((a, b) => (b.course - b.onset) - (a.course - a.onset));
      else if (activeSort === 'onset') filtered.sort((a, b) => b.onset - a.onset || b.course - a.course);

      const topGap = filtered.slice().sort((a, b) => (b.course - b.onset) - (a.course - a.onset))[0];

      const sysBtns = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter organ system' },
        ...systems.map((s) =>
          Site.h('button', {
            type: 'button',
            'aria-pressed': String(activeSys === s),
            onClick: () => { activeSys = s; render(); }
          }, s)
        )
      );

      const sortSel = Site.h('select', { class: 'w-select', 'aria-label': 'Sort manifestations', style: 'max-width:220px;' },
        ...sorts.map((so) => Site.h('option', { value: so.key, selected: activeSort === so.key ? 'selected' : null }, so.label))
      );
      sortSel.addEventListener('change', () => { activeSort = sortSel.value; render(); });

      const barHead = Site.h('div', { style: 'display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;' },
        sysBtns, sortSel
      );

      const summary = topGap
        ? Site.h('div', { class: 'w-feedback ok', style: 'margin-top:8px;', 'aria-live': 'polite' },
            `Largest onset-to-course jump in "${activeSys}": ${topGap.name} climbs from ${topGap.onset}% at onset to ${topGap.course}% throughout disease course (+${topGap.course - topGap.onset} percentage points).`
          )
        : null;

      const legend = Site.h('div', { class: 'go-legend' },
        Site.h('span', {}, Site.h('span', { class: 'go-swatch onset' }), 'At disease onset (%)'),
        Site.h('span', {}, Site.h('span', { class: 'go-swatch course' }), 'Throughout disease course (%)')
      );

      const list = Site.h('div', { class: 'go-bars' },
        ...filtered.map((r) => {
          const wCourse = Math.max(0, Math.min(100, r.course));
          const wOnset = Math.max(0, Math.min(100, r.onset));
          return Site.h('div', { class: 'go-row' },
            Site.h('div', { class: 'go-label' },
              r.name,
              Site.h('span', { class: 'go-sys' }, r.sys)
            ),
            Site.h('div', { class: 'go-track', role: 'img', 'aria-label': `${r.name}: ${r.onset}% onset, ${r.course}% course` },
              Site.h('span', { class: 'go-course', style: `width:${wCourse}%` }),
              Site.h('span', { class: 'go-onset', style: `width:${wOnset}%` })
            ),
            Site.h('div', { class: 'go-vals' }, `${r.onset}% → ${r.course}% (+${r.course - r.onset})`)
          );
        })
      );

      goRoot.innerHTML = '';
      goRoot.appendChild(barHead);
      if (summary) goRoot.appendChild(summary);
      goRoot.appendChild(legend);
      goRoot.appendChild(list);
    };

    render();
  }

  /* =========================================================================
     5. GPA Induction, Maintenance & Organ-Specific Simulator
     ========================================================================= */
  const grRoot = document.querySelector('#w-gpa-regimen-builder .w-body');
  if (grRoot) {
    let phase = 'induction';
    let severity = 'severe';
    let relapsing = false;
    let flags = {
      fulminant: false,
      cr57: false,
      antigbm: false,
      fertility: false,
      renal: false,
      avacopan: false
    };

    const toggleFlag = (k) => { flags[k] = !flags[k]; render(); };

    const addBlock = (parent, cls, title, body) => {
      parent.appendChild(Site.h('div', { class: 'gr-block' + (cls ? ' ' + cls : '') },
        Site.h('strong', {}, title + ': '),
        body
      ));
    };

    const render = () => {
      const phaseBtns = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Treatment phase' },
        ...[['induction', 'Induction'], ['maintenance', 'Maintenance'], ['organ', 'Organ-Specific / Biologics']].map(([k, lab]) =>
          Site.h('button', { type: 'button', 'aria-pressed': String(phase === k), onClick: () => { phase = k; render(); } }, lab)
        )
      );

      const left = Site.h('div', {},
        Site.h('p', { class: 'gr-group-title' }, 'Phase'),
        phaseBtns
      );

      if (phase === 'induction') {
        left.appendChild(Site.h('p', { class: 'gr-group-title' }, 'Disease Severity'));
        left.appendChild(Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Severity' },
          Site.h('button', { type: 'button', 'aria-pressed': String(severity === 'severe'), onClick: () => { severity = 'severe'; render(); } }, 'Severe (incl. active GN)'),
          Site.h('button', { type: 'button', 'aria-pressed': String(severity === 'nonsevere'), onClick: () => { severity = 'nonsevere'; render(); } }, 'Nonsevere')
        ));

        left.appendChild(Site.h('p', { class: 'gr-group-title' }, 'Disease Status'));
        left.appendChild(Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Status' },
          Site.h('button', { type: 'button', 'aria-pressed': String(!relapsing), onClick: () => { relapsing = false; render(); } }, 'Newly diagnosed'),
          Site.h('button', { type: 'button', 'aria-pressed': String(relapsing), onClick: () => { relapsing = true; render(); } }, 'Relapsing disease')
        ));

        left.appendChild(Site.h('p', { class: 'gr-group-title' }, 'Clinical Modifiers'));
        const mods = [
          ['fulminant', 'RPGN Cr >4.0 mg/dL or ventilated alveolar hemorrhage'],
          ['cr57', 'Active GN with Cr >5.7 mg/dL'],
          ['antigbm', 'Anti-GBM autoantibody co-positive'],
          ['fertility', 'Fertility / bladder toxicity concern'],
          ['renal', 'Renal insufficiency (clearance)'],
          ['avacopan', 'Glucocorticoid-sparing candidate (avacopan)']
        ];
        mods.forEach(([k, lab]) => {
          const inp = Site.h('input', { type: 'checkbox', checked: flags[k] ? 'checked' : null });
          inp.addEventListener('change', () => toggleFlag(k));
          left.appendChild(Site.h('label', { class: 'w-check' }, inp, Site.h('span', {}, lab)));
        });
      } else if (phase === 'maintenance') {
        left.appendChild(Site.h('p', { class: 'gr-group-title' }, 'Clinical Modifiers'));
        const mods = [
          ['renal', 'Renal insufficiency (avoid MTX)'],
          ['relapsing', 'Prior relapse / significant organ damage']
        ];
        mods.forEach(([k, lab]) => {
          const inp = Site.h('input', {
            type: 'checkbox',
            checked: (k === 'relapsing' ? relapsing : flags[k]) ? 'checked' : null
          });
          inp.addEventListener('change', () => {
            if (k === 'relapsing') { relapsing = !relapsing; render(); }
            else toggleFlag(k);
          });
          left.appendChild(Site.h('label', { class: 'w-check' }, inp, Site.h('span', {}, lab)));
        });
      } else {
        left.appendChild(Site.h('p', { class: 'w-note' }, 'Select Organ-Specific / Biologics to review non-immunosuppressive local care, TMP-SMX limits, and failed biologic trials.'));
      }

      const right = Site.h('div', { class: 'w-out', 'aria-live': 'polite' });

      if (phase === 'induction') {
        if (severity === 'severe') {
          let primary = 'Cyclophosphamide OR rituximab + glucocorticoids (consider adjunctive avacopan).';
          if (flags.fulminant && flags.fertility) {
            primary = 'Individualize carefully: daily oral cyclophosphamide (2 mg/kg/d) + glucocorticoids may be favored for RPGN with Cr >4.0 mg/dL or mechanically ventilated alveolar hemorrhage, weighed against rituximab (375 mg/m² weekly × 4 wk), which avoids cyclophosphamide’s bladder toxicity and infertility risks (pulse methylprednisolone 1000 mg daily × 3 d has been used for life-threatening disease).';
          } else if (flags.fulminant) {
            primary = 'Daily oral cyclophosphamide (2 mg/kg/d) + glucocorticoids may be favored in RPGN with Cr >4.0 mg/dL or pulmonary hemorrhage requiring mechanical ventilation (pulse methylprednisolone 1000 mg daily × 3 d has been used for life-threatening disease).';
          } else if (relapsing && flags.fertility) {
            primary = 'Rituximab 375 mg/m² weekly × 4 weeks + glucocorticoids — statistically superior to cyclophosphamide in the RCT that enrolled relapsing disease, and avoids cyclophosphamide’s bladder toxicity and infertility risks.';
          } else if (relapsing) {
            primary = 'Rituximab 375 mg/m² weekly × 4 weeks + glucocorticoids — statistically superior to cyclophosphamide in the RCT that enrolled relapsing disease.';
          } else if (flags.fertility) {
            primary = 'Rituximab 375 mg/m² weekly × 4 weeks + glucocorticoids avoids cyclophosphamide’s bladder toxicity and infertility risks (overall adverse events were similar in both RCTs).';
          }
          addBlock(right, 'good', 'Primary Induction', primary);
          addBlock(right, '', 'Glucocorticoid & Induction Dosing', 'Historical prednisone 1 mg/kg/d × 1 mo then taper; reduced-dose regimen was noninferior with lower serious infection. Oral CYC 2 mg/kg/d (lower relapse vs IV 15 mg/kg × 3 q2wk then q3wk); RTX 375 mg/m² weekly × 4 wk. No evidence to date that combining CYC + RTX improves efficacy; raises concern for additive toxicity (especially infection).');
          if (flags.avacopan) {
            addBlock(right, '', 'Avacopan (C5aR inhibitor)', 'Higher sustained remission at 52 weeks vs prednisone with similar serious adverse events; allows markedly lower glucocorticoid exposure and rapid withdrawal.');
          }
          if (flags.antigbm) {
            addBlock(right, 'warn', 'Plasma Exchange Required', 'SHOULD be used for anti-GBM co-positivity (Chap. 326). Separate concurrent plasma exchange and rituximab by ≥48 hours to avoid removing rituximab.');
          } else if (flags.cr57) {
            addBlock(right, 'warn', 'Plasma Exchange Nuance', 'Large RCT showed no benefit on composite ESRD/death. Meta-analysis showed improved renal function at Cr >5.7 mg/dL BUT increased risk of serious infection.');
          }
          if (flags.renal) {
            addBlock(right, 'warn', 'Renal Adjustment', 'Cyclophosphamide is renally eliminated — consider dosage reduction in renal insufficiency. Monitor CBC q1–2 wk throughout CYC.');
          }
          addBlock(right, '', 'Prophylaxis', 'TMP-SMX (or alternative) for P. jirovecii during induction with glucocorticoids + another immunosuppressant.');
        } else {
          addBlock(right, 'good', 'Nonsevere Induction & Maintenance', 'Methotrexate or mycophenolate mofetil + glucocorticoids (often lower starting dose). Rituximab can also be used weighing risks and benefits.');
          addBlock(right, 'bad', 'Avoid / No Data', 'Cyclophosphamide is rarely, if ever, justified in nonsevere GPA. No published studies to date support avacopan in nonsevere disease.');
          if (flags.renal) {
            addBlock(right, 'warn', 'Renal Insufficiency Alert', 'Methotrexate is renally eliminated and CONTRAINDICATED in renal insufficiency.');
          }
        }
      } else if (phase === 'maintenance') {
        addBlock(right, 'good', 'Stop CYC at 3–6 Months', 'Switch to maintenance: Rituximab (500 mg × 2 doses, then 500 mg q6mo) had a lower relapse rate than azathioprine 2 mg/kg/d (after either CYC or RTX induction). Note: in that rituximab-induction trial, 1000 mg q4mo was not associated with longer sustained remission after discontinuation.');
        addBlock(right, '', 'Alternative RCT Agents', flags.renal
          ? 'Azathioprine 2 mg/kg/d (TPMT assay first) or MMF 1000 mg twice daily (higher relapse vs AZA). AVOID methotrexate in renal insufficiency.'
          : 'Azathioprine 2 mg/kg/d (TPMT assay first) OR methotrexate (15 mg/wk SC/PO, +2.5 mg q2wk to 20–25 mg/wk + folate) — similar toxicity & relapse. MMF 1000 mg BID if unable to take AZA/MTX or relapsed (higher relapse vs AZA).');
        addBlock(right, relapsing ? 'warn' : '', 'Duration & Tapering', relapsing
          ? 'Usually ≥2 years minimum. Patients with significant organ damage or history of relapse may benefit from longer-term maintenance. Beyond 2 years, weigh hypogammaglobulinemia risk with rituximab individually.'
          : 'Optimal duration uncertain (prednisone 5 mg/d risk vs benefit unclear). Usually ≥2 years minimum; individualize continuing vs tapering over 6–12 months.');
      } else {
        addBlock(right, 'good', 'Sinonasal Disease', 'Local care with moisturization and humidification for disrupted mucociliary barrier. TMP-SMX may help disease ISOLATED to sinonasal tissues — never use alone for active GPA involving other organs.');
        addBlock(right, 'good', 'Subglottic Stenosis', 'Frequently scars; responds optimally to nonmedical intervention with dilation and glucocorticoid injection.');
        addBlock(right, 'bad', 'Biologics Shown NOT Effective', 'Etanercept (TNF inhibitor): should not be used. Belimumab (anti-BLyS): no added benefit to AZA. Abatacept (CTLA4-Ig): failed to reduce relapse/worsening in nonsevere relapsing GPA.');
        addBlock(right, 'bad', 'Never Irradiate', 'Upper-airway lesions in GPA must NEVER be irradiated.');
      }

      grRoot.innerHTML = '';
      grRoot.appendChild(Site.h('div', { class: 'gr-grid' }, left, right));
    };

    render();
  }
});
