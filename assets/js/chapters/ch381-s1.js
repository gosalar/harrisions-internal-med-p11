/* Widgets for ch381-s1: Familial Mediterranean Fever and Other Hereditary Autoinflammatory Diseases
   Five Slide Lab widgets grounded strictly in section.md and Table 381-1:
   1. #w-pyrin-axis             — Pyrin & NLRP3 Inflammasome Convergence Explorer (SVG + paired buttons)
   2. #w-hrf-sorter             — Hereditary Recurrent Fever Bedside Filter (Table 381-1 matcher)
   3. #w-amyloid-risk           — AA Amyloidosis Risk Factor & Surveillance Check
   4. #w-colchicine-lab         — FMF Management & Colchicine Safety Walkthrough (4 scenarios)
   5. #w-autoinflam-classifier  — Monogenic Autoinflammatory Syndrome Family Sorter (10 syndromes)
*/
Site.ready(() => {
  const esc = (s) => (Site.esc ? Site.esc(String(s)) : String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

  /* ------------------------------------------------ 1. Pyrin / NLRP3 Map */
  const pyrinRoot = document.querySelector('#w-pyrin-axis .w-body');
  if (pyrinRoot) {
    const NODES = {
      rhoa: {
        short: 'RhoA / Toxins',
        title: 'RhoA GTPase & Bacterial Toxins',
        gene: 'Host defense upstream switch',
        normal: 'Active membrane-bound RhoA GTPase regulates leukocyte cytoskeletal assembly and keeps the pyrin inflammasome restrained.',
        mutant: 'Certain bacterial toxins block leukocyte cytoskeletal assembly by inactivating RhoA GTPase—physiologically triggering pyrin inflammasome activation as part of host defense.',
        syndrome: 'Shared physiologic trigger upstream of both FMF (pyrin) and HIDS/MKD (MVK)'
      },
      mvk: {
        short: 'MVK / GGPP',
        title: 'Mevalonate Kinase (MVK) Pathway',
        gene: 'MVK / 12q24 (Recessive)',
        normal: 'Synthesizes cholesterol and nonsterol isoprenoids, including geranylgeranyl pyrophosphate, needed for proper RhoA GTPase localization to the cell membrane.',
        mutant: 'Enzyme deficiency depletes geranylgeranyl pyrophosphate → RhoA mislocalizes and is inactivated → consequent activation of the pyrin inflammasome.',
        syndrome: 'HIDS / MKD (urinary mevalonate markedly elevated during attacks)'
      },
      pyrin: {
        short: 'Pyrin (MEFV)',
        title: 'Pyrin Protein & Pyrin Inflammasome',
        gene: 'MEFV / 16p13.3 (781 aa, ~95 kDa; N-terminal 92-aa PYRIN domain)',
        normal: 'Expressed in granulocytes, eosinophils, monocytes, dendritic cells, and synovial and peritoneal fibroblasts; interacts via its PYRIN domain with an intermediary adaptor protein.',
        mutant: 'FMF-associated mutations are gain-of-function at the molecular level, reducing the threshold for pyrin inflammasome activation (dosage effect; rare dominant alleles).',
        syndrome: 'Familial Mediterranean fever (FMF)'
      },
      pstpip1: {
        short: 'PSTPIP1 (PAPA)',
        title: 'PSTPIP1 Noncanonical Pyrin Trigger',
        gene: 'PSTPIP1 (Dominant)',
        normal: 'Regulates cytoskeletal and inflammasome protein interactions without unprovoked pyrin firing.',
        mutant: 'Dominantly inherited PSTPIP1 mutations lead to noncanonical activation of the pyrin inflammasome.',
        syndrome: 'PAPA syndrome (sterile pyogenic arthritis, pyoderma gangrenosum, cystic acne)'
      },
      nlrp3: {
        short: 'NLRP3 (CAPS)',
        title: 'NLRP3 (Cryopyrin) Inflammasome',
        gene: 'NLRP3 (formerly CIAS1) / 1q44 (Dominant or somatic mosaic)',
        normal: 'Carries an N-terminal PYRIN domain; mouse macrophages lacking cryopyrin show decreased IL-1β release to certain gram-positive bacteria, bacterial RNA, and MSU crystals.',
        mutant: 'Peripheral blood leukocytes release increased IL-1β upon in vitro stimulation; ~1/3 of clinical NOMID patients harbor somatic NLRP3 mosaicism.',
        syndrome: 'FCAS → MWS → NOMID (CAPS); rarely Schnitzler’s syndrome'
      },
      effector: {
        short: 'Caspase-1 / IL-1β',
        title: 'Caspase-1, Cytokines & Pyroptosis',
        gene: 'Convergent Inflammasome Output',
        normal: 'Nucleation of either the pyrin or NLRP3 inflammasome activates caspase-1 (IL-1β–converting enzyme) for regulated host defense.',
        mutant: 'Excessive IL-1β and IL-18 secretion plus gasdermin d-mediated cell death (pyroptosis) drive episodic fever, sterile serositis, and sustained SAA elevation (amyloid risk).',
        syndrome: 'Target of IL-1 inhibitors: canakinumab, rilonacept, anakinra'
      }
    };

    const order = ['rhoa', 'mvk', 'pyrin', 'pstpip1', 'nlrp3', 'effector'];
    let mode = 'mutant';
    let active = 'pyrin';

    pyrinRoot.innerHTML = `
      <div class="w-grid">
        <div class="pa-svg-wrap">
          <div class="w-choices" role="group" aria-label="Signaling state" style="margin-bottom:10px;">
            <button type="button" data-pa-mode="normal" aria-pressed="false">Normal Host Defense</button>
            <button type="button" data-pa-mode="mutant" aria-pressed="true">Disease State (Mutant)</button>
          </div>
          <svg class="w-svg" viewBox="0 0 320 302" role="img" aria-label="Interactive pathway diagram connecting RhoA, MVK, PSTPIP1, Pyrin, NLRP3, and Caspase-1 effector output">
            <defs>
              <marker id="pa-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,0 L8,4 L0,8 z" fill="var(--line-strong)"/>
              </marker>
            </defs>
            <path d="M55 72 V96 H97 V112" fill="none" stroke="var(--line-strong)" stroke-width="1.6" marker-end="url(#pa-arrow)"/>
            <path d="M160 72 V96 H97" fill="none" stroke="var(--line-strong)" stroke-width="1.6"/>
            <path d="M265 72 V96 H154 V112" fill="none" stroke="var(--line-strong)" stroke-width="1.6" marker-end="url(#pa-arrow)"/>
            <path d="M97 178 V204 H140 V222" fill="none" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#pa-arrow)"/>
            <path d="M253 178 V204 H180 V222" fill="none" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#pa-arrow)"/>

            <g class="pa-svg-node" data-pa-node="rhoa" role="button" tabindex="0" aria-label="Select RhoA and bacterial toxins">
              <rect x="6" y="10" width="98" height="62" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>
              <text x="55" y="37" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">RhoA GTPase</text>
              <text x="55" y="54" text-anchor="middle" font-size="10" fill="var(--muted)">Bacterial toxins</text>
            </g>
            <g class="pa-svg-node" data-pa-node="mvk" role="button" tabindex="0" aria-label="Select MVK and HIDS pathway">
              <rect x="111" y="10" width="98" height="62" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>
              <text x="160" y="37" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">MVK / GGPP</text>
              <text x="160" y="54" text-anchor="middle" font-size="10" fill="var(--muted)">HIDS / MKD</text>
            </g>
            <g class="pa-svg-node" data-pa-node="pstpip1" role="button" tabindex="0" aria-label="Select PSTPIP1 and PAPA pathway">
              <rect x="216" y="10" width="98" height="62" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.8"/>
              <text x="265" y="37" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">PSTPIP1</text>
              <text x="265" y="54" text-anchor="middle" font-size="10" fill="var(--muted)">PAPA (noncanon.)</text>
            </g>

            <g class="pa-svg-node" data-pa-node="pyrin" role="button" tabindex="0" aria-label="Select Pyrin inflammasome">
              <rect x="10" y="114" width="174" height="64" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
              <text x="97" y="142" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">Pyrin Inflammasome</text>
              <text x="97" y="160" text-anchor="middle" font-size="10" fill="var(--muted)">MEFV · 92-aa PYRIN domain</text>
            </g>
            <g class="pa-svg-node" data-pa-node="nlrp3" role="button" tabindex="0" aria-label="Select NLRP3 cryopyrin inflammasome">
              <rect x="196" y="114" width="114" height="64" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
              <text x="253" y="142" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">NLRP3</text>
              <text x="253" y="160" text-anchor="middle" font-size="10" fill="var(--muted)">Cryopyrin · CAPS</text>
            </g>

            <g class="pa-svg-node" data-pa-node="effector" role="button" tabindex="0" aria-label="Select Caspase-1 effector complex">
              <rect x="24" y="224" width="272" height="64" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
              <text x="160" y="252" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">Caspase-1 → IL-1β, IL-18 &amp; Pyroptosis</text>
              <text x="160" y="270" text-anchor="middle" font-size="10" fill="var(--muted)">Gasdermin d-mediated cell death</text>
            </g>
          </svg>
          <div class="w-choices" role="group" aria-label="Inspect pathway node" style="margin-top:8px;">
            ${order.map((k) => `<button type="button" data-pa-btn="${k}" aria-pressed="${k === active}">${esc(NODES[k].short)}</button>`).join('')}
          </div>
        </div>
        <div class="w-out" aria-live="polite" id="pa-out"></div>
      </div>
    `;

    const out = pyrinRoot.querySelector('#pa-out');
    const modeBtns = Array.from(pyrinRoot.querySelectorAll('[data-pa-mode]'));
    const nodeBtns = Array.from(pyrinRoot.querySelectorAll('[data-pa-btn]'));
    const svgNodes = Array.from(pyrinRoot.querySelectorAll('[data-pa-node]'));

    const render = () => {
      const info = NODES[active];
      if (!info || !out) return;
      const isMutant = mode === 'mutant';
      out.innerHTML = `
        <div class="w-big">${esc(info.title)}</div>
        <p class="w-note" style="margin:4px 0 6px;"><b>State:</b> ${isMutant ? 'Disease State (Reduced Threshold / Activated)' : 'Normal Host Defense'}</p>
        <ul class="pa-kv">
          <li><b>Gene / Motif:</b> ${esc(info.gene)}</li>
          <li><b>${isMutant ? 'Pathologic Effect' : 'Physiologic Role'}:</b> ${esc(isMutant ? info.mutant : info.normal)}</li>
          <li><b>Clinical Link:</b> ${esc(info.syndrome)}</li>
        </ul>
      `;

      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.paMode === mode)));
      nodeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.paBtn === active)));
      svgNodes.forEach((g) => {
        const key = g.dataset.paNode;
        const rect = g.querySelector('rect');
        if (!rect) return;
        const isSel = key === active;
        if (isSel) {
          rect.setAttribute('fill', isMutant ? 'var(--bad-soft)' : 'var(--accent-soft)');
          rect.setAttribute('stroke', isMutant ? 'var(--bad)' : 'var(--accent)');
          rect.setAttribute('stroke-width', '2.5');
        } else {
          rect.setAttribute('fill', 'var(--surface)');
          rect.setAttribute('stroke', 'var(--line-strong)');
          rect.setAttribute('stroke-width', '1.6');
        }
        g.setAttribute('aria-pressed', String(isSel));
      });
    };

    modeBtns.forEach((b) => b.addEventListener('click', () => { mode = b.dataset.paMode || 'mutant'; render(); }));
    nodeBtns.forEach((b) => b.addEventListener('click', () => { active = b.dataset.paBtn || 'pyrin'; render(); }));
    svgNodes.forEach((g) => {
      const pick = () => { active = g.dataset.paNode || 'pyrin'; render(); };
      g.addEventListener('click', pick);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });
    render();
  }

  /* ------------------------------------- 2. Table 381-1 Bedside Filter */
  const hrfRoot = document.querySelector('#w-hrf-sorter .w-body');
  if (hrfRoot) {
    const SYNDROMES = [
      {
        id: 'fmf',
        name: 'FMF',
        gene: 'MEFV / 16p13.3 · Pyrin',
        inh: 'Recessive or dominant (see footnote a)',
        inhKey: ['recessive', 'dominant'],
        len: '1–3 days',
        lenKey: ['1-3'],
        skin: 'Erysipeloid erythema',
        skinKey: ['erysipeloid'],
        serosa: 'Pleurisy, peritonitis; asymptomatic pericardial effusions',
        eyesCns: 'Eyes/ears uncommon; aseptic meningitis rare',
        organKeys: [],
        amyloid: 'Most common in M694V homozygotes',
        tx: 'Oral colchicine prophylaxis, IL-1 inhibitors for refractory cases'
      },
      {
        id: 'traps',
        name: 'TRAPS',
        gene: 'TNFRSF1A / 12p13 · p55 TNF receptor',
        inh: 'Dominant',
        inhKey: ['dominant'],
        len: 'Often >7 days',
        lenKey: ['gt7'],
        skin: 'Centrifugally migrating erythema',
        skinKey: ['migratory'],
        serosa: 'Pleurisy, peritonitis, pericarditis',
        eyesCns: 'Periorbital edema, conjunctivitis; headache',
        organKeys: ['ocular', 'amyloid15'],
        amyloid: '~15% of cases, most often cysteine mutations, T50M',
        tx: 'Glucocorticoids, IL-1 inhibitors, etanercept'
      },
      {
        id: 'hids',
        name: 'HIDS / MKD',
        gene: 'MVK / 12q24 · Mevalonate kinase',
        inh: 'Recessive',
        inhKey: ['recessive'],
        len: '3–7 days',
        lenKey: ['3-7'],
        skin: 'Diffuse maculopapular rash; oral ulcers',
        skinKey: ['maculopapular'],
        serosa: 'Abdominal pain, but seldom peritonitis; pleurisy, pericarditis uncommon',
        eyesCns: 'Eyes/ears uncommon; headache',
        organKeys: [],
        amyloid: 'Sometimes associated with V377I/I268T MVK genotype',
        tx: 'NSAIDs for fever; IL-1 inhibitors'
      },
      {
        id: 'mws',
        name: 'MWS',
        gene: 'NLRP3 / 1q44 · NLRP3 (cryopyrin)',
        inh: 'Dominant',
        inhKey: ['dominant'],
        len: '1–2 days',
        lenKey: ['1-3'],
        skin: 'Diffuse urticaria-like rash',
        skinKey: ['urticaria'],
        serosa: 'Abdominal pain; pleurisy, pericarditis rare',
        eyesCns: 'Conjunctivitis, episcleritis, optic disc edema; sensorineural hearing loss; headache',
        organKeys: ['ocular', 'hearing', 'amyloid15'],
        amyloid: '~25% of cases',
        tx: 'Canakinumab, rilonacept, anakinra'
      },
      {
        id: 'fcas',
        name: 'FCAS',
        gene: 'NLRP3 / 1q44 · NLRP3 (cryopyrin)',
        inh: 'Dominant',
        inhKey: ['dominant'],
        len: 'Minutes–3 days',
        lenKey: ['min-3', '1-3'],
        skin: 'Cold-induced urticaria-like rash',
        skinKey: ['cold-urticaria', 'urticaria'],
        serosa: 'Rare',
        eyesCns: 'Conjunctivitis; headache',
        organKeys: ['ocular'],
        amyloid: 'Uncommon',
        tx: 'Canakinumab, rilonacept, anakinra'
      },
      {
        id: 'nomid',
        name: 'NOMID',
        gene: 'NLRP3 / 1q44 · NLRP3 (cryopyrin)',
        inh: 'Most commonly de novo mutations; somatic mosaicism in a significant minority',
        inhKey: ['denovo'],
        len: 'Continuous, with flares',
        lenKey: ['continuous'],
        skin: 'Diffuse urticaria-like rash',
        skinKey: ['urticaria'],
        serosa: 'Rare',
        eyesCns: 'Conjunctivitis, uveitis, optic disc edema, blindness, sensorineural hearing loss; aseptic meningitis, seizures',
        organKeys: ['ocular', 'hearing', 'meningitis'],
        amyloid: 'Late complication',
        tx: 'Anakinra'
      }
    ];

    hrfRoot.innerHTML = `
      <p class="w-note" style="margin:0 0 8px;">Filter Table 381-1 syndromes by bedside clues, or try a preset pattern:</p>
      <div class="hrf-presets" role="group" aria-label="Bedside clue presets">
        <button type="button" class="btn" data-preset="clear">Clear filters</button>
        <button type="button" class="btn" data-preset="fmf">1–3 d + erysipeloid rash</button>
        <button type="button" class="btn" data-preset="traps">&gt;7 d + periorbital edema</button>
        <button type="button" class="btn" data-preset="hids">3–7 d + oral ulcers</button>
        <button type="button" class="btn" data-preset="fcas">Cold-induced urticaria</button>
        <button type="button" class="btn" data-preset="snhl">Hearing loss + urticaria</button>
      </div>
      <div class="hrf-controls">
        <div class="hrf-field">
          <label for="hrf-len">Attack length</label>
          <select id="hrf-len" class="w-select">
            <option value="all">Any duration</option>
            <option value="min-3">Minutes–3 days</option>
            <option value="1-3">1–3 days (incl. 1–2 d)</option>
            <option value="3-7">3–7 days</option>
            <option value="gt7">Often &gt;7 days</option>
            <option value="continuous">Continuous, with flares</option>
          </select>
        </div>
        <div class="hrf-field">
          <label for="hrf-skin">Cutaneous clue</label>
          <select id="hrf-skin" class="w-select">
            <option value="all">Any rash / none</option>
            <option value="erysipeloid">Erysipeloid erythema</option>
            <option value="migratory">Centrifugally migrating erythema</option>
            <option value="maculopapular">Maculopapular / oral ulcers</option>
            <option value="urticaria">Urticaria-like rash</option>
            <option value="cold-urticaria">Cold-induced urticaria-like</option>
          </select>
        </div>
        <div class="hrf-field">
          <label for="hrf-inh">Inheritance</label>
          <select id="hrf-inh" class="w-select">
            <option value="all">Any inheritance</option>
            <option value="recessive">Recessive</option>
            <option value="dominant">Dominant</option>
            <option value="denovo">De novo / somatic mosaicism</option>
          </select>
        </div>
        <div class="hrf-field">
          <label for="hrf-org">Eyes, ears, CNS &amp; amyloid</label>
          <select id="hrf-org" class="w-select">
            <option value="all">Any</option>
            <option value="ocular">Ocular inflammation / edema</option>
            <option value="hearing">Sensorineural hearing loss</option>
            <option value="meningitis">Prominent aseptic meningitis / seizures</option>
            <option value="amyloid15">Amyloidosis ~15%–25% cited</option>
          </select>
        </div>
      </div>
      <div class="w-out" aria-live="polite" id="hrf-summary"></div>
      <div class="hrf-cards" id="hrf-grid"></div>
    `;

    const selLen = hrfRoot.querySelector('#hrf-len');
    const selSkin = hrfRoot.querySelector('#hrf-skin');
    const selInh = hrfRoot.querySelector('#hrf-inh');
    const selOrg = hrfRoot.querySelector('#hrf-org');
    const summary = hrfRoot.querySelector('#hrf-summary');
    const grid = hrfRoot.querySelector('#hrf-grid');

    const render = () => {
      const fLen = selLen.value;
      const fSkin = selSkin.value;
      const fInh = selInh.value;
      const fOrg = selOrg.value;

      const matches = SYNDROMES.map((s) => {
        const okLen = fLen === 'all' || s.lenKey.includes(fLen);
        const okSkin = fSkin === 'all' || s.skinKey.includes(fSkin);
        const okInh = fInh === 'all' || s.inhKey.includes(fInh);
        const okOrg = fOrg === 'all' || s.organKeys.includes(fOrg);
        return { s, ok: okLen && okSkin && okInh && okOrg };
      });

      const count = matches.filter((m) => m.ok).length;
      const names = matches.filter((m) => m.ok).map((m) => m.s.name).join(', ');
      summary.innerHTML = count > 0
        ? `<b>${count} of 6 matching:</b> ${esc(names)}`
        : '<b>0 of 6 matching</b> — widen one filter (remember Table 381-1 summarizes prototypical presentations).';

      grid.innerHTML = matches.map(({ s, ok }) => `
        <div class="hrf-item" data-match="${ok}">
          <div class="hrf-item-top">
            <h5>${esc(s.name)}</h5>
            <span class="hrf-tag">${ok ? 'MATCH' : 'Excluded'}</span>
          </div>
          <p><b>Gene:</b> ${esc(s.gene)}</p>
          <p><b>Inheritance:</b> ${esc(s.inh)}</p>
          <p><b>Length:</b> ${esc(s.len)}</p>
          <p><b>Skin:</b> ${esc(s.skin)}</p>
          <p><b>Serosa:</b> ${esc(s.serosa)}</p>
          <p><b>Eyes/CNS:</b> ${esc(s.eyesCns)}</p>
          <p><b>Amyloidosis:</b> ${esc(s.amyloid)}</p>
          <p><b>Tx:</b> ${esc(s.tx)}</p>
        </div>
      `).join('');
    };

    hrfRoot.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        selLen.value = 'all'; selSkin.value = 'all'; selInh.value = 'all'; selOrg.value = 'all';
        if (p === 'fmf') { selLen.value = '1-3'; selSkin.value = 'erysipeloid'; }
        if (p === 'traps') { selLen.value = 'gt7'; selOrg.value = 'ocular'; }
        if (p === 'hids') { selLen.value = '3-7'; selSkin.value = 'maculopapular'; }
        if (p === 'fcas') { selSkin.value = 'cold-urticaria'; }
        if (p === 'snhl') { selSkin.value = 'urticaria'; selOrg.value = 'hearing'; }
        render();
      });
    });
    [selLen, selSkin, selInh, selOrg].forEach((el) => el.addEventListener('change', render));
    render();
  }

  /* -------------------------------------- 3. AA Amyloidosis Risk Check */
  const amRoot = document.querySelector('#w-amyloid-risk .w-body');
  if (amRoot) {
    const FACTORS = [
      'M694V homozygous genotype',
      'Positive family history (independent of FMF mutational status)',
      'SAA1 genotype risk',
      'Male gender',
      'Noncompliance with colchicine or IL-1 inhibitory therapy',
      'National origin (amyloid risk paralleling infant mortality rate)'
    ];
    let prot = 'none';

    amRoot.innerHTML = `
      <div class="w-grid">
        <div>
          <p class="w-note" style="margin:0 0 8px;">Check risk factors present from Chapter 381:</p>
          ${FACTORS.map((f, i) => `<label class="w-check"><input type="checkbox" data-ar="${i}"><span>${esc(f)}</span></label>`).join('')}
          <div class="ar-trigger">
            <span class="ar-trigger-label">Urinalysis proteinuria status:</span>
            <div class="w-choices" role="group" aria-label="Proteinuria timing">
              <button type="button" data-prot="none" aria-pressed="true">None</button>
              <button type="button" data-prot="flare" aria-pressed="false">During acute flare only</button>
              <button type="button" data-prot="between" aria-pressed="false">Between attacks</button>
            </div>
          </div>
          <div style="margin-top:10px;"><button type="button" class="btn" id="ar-reset">Reset</button></div>
        </div>
        <div class="w-out" aria-live="polite" id="ar-out">
          <div class="w-big" id="ar-score">0 / 6 risk factors</div>
          <div class="meter"><i id="ar-bar" style="width:0%"></i></div>
          <div class="w-feedback" id="ar-fb"></div>
        </div>
      </div>
    `;

    const boxes = Array.from(amRoot.querySelectorAll('[data-ar]'));
    const protBtns = Array.from(amRoot.querySelectorAll('[data-prot]'));
    const score = amRoot.querySelector('#ar-score');
    const bar = amRoot.querySelector('#ar-bar');
    const fb = amRoot.querySelector('#ar-fb');
    const reset = amRoot.querySelector('#ar-reset');

    const draw = () => {
      const n = boxes.filter((b) => b.checked).length;
      const pct = Math.max(0, Math.min(100, Math.round((n / FACTORS.length) * 100)));
      score.textContent = `${n} / ${FACTORS.length} risk factors`;
      bar.style.width = pct + '%';

      let msg = '';
      let cls = 'w-feedback';
      if (prot === 'between') {
        cls = 'w-feedback no';
        msg = 'Action required — Suspect systemic AA amyloidosis (proteinuria between attacks). Renal or rectal biopsy is used most often to establish the diagnosis.';
      } else if (prot === 'flare') {
        cls = 'w-feedback ok';
        msg = 'Transient albuminuria and hematuria may be seen during acute FMF attacks themselves. Recheck urinalysis between attacks rather than diagnosing amyloidosis solely from a flare specimen.';
      } else if (n > 0) {
        cls = 'w-feedback';
        msg = `${n} chapter risk factor${n === 1 ? '' : 's'} checked. Maintain daily oral colchicine prophylaxis (or IL-1 blockade if refractory/intolerant) and monitor for proteinuria between attacks.`;
      } else {
        msg = 'No risk factors selected. Daily colchicine prevents amyloidosis in compliant patients.';
      }
      fb.className = cls;
      fb.textContent = msg;
      protBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.prot === prot)));
    };

    boxes.forEach((b) => b.addEventListener('change', draw));
    protBtns.forEach((b) => b.addEventListener('click', () => { prot = b.dataset.prot || 'none'; draw(); }));
    if (reset) {
      reset.addEventListener('click', () => {
        boxes.forEach((b) => { b.checked = false; });
        prot = 'none';
        draw();
      });
    }
    draw();
  }

  /* ----------------------------------- 4. Colchicine Management Walkthrough */
  const colRoot = document.querySelector('#w-colchicine-lab .w-body');
  if (colRoot) {
    const CASES = [
      {
        label: '1. GI Intolerance',
        stem: 'A 28-year-old adult with newly diagnosed FMF starts oral colchicine 1.8 mg once daily and develops bloating, abdominal cramps, and diarrhea after meals containing milk. What is the best next step?',
        opts: [
          { id: 'a', ok: false, text: 'Stop daily prophylaxis and switch to intermittent colchicine only at the onset of attacks.', why: 'Intermittent dosing at attack onset is not as effective as daily prophylaxis and is of unproven value in preventing AA amyloidosis.' },
          { id: 'b', ok: true, text: 'Start at a low dose and gradually advance as tolerated, split the daily dose, add simethicone for flatulence, and avoid dairy products.', why: 'Correct. These four steps directly address colchicine-induced bloating, cramps, lactose intolerance, and diarrhea while preserving daily amyloid-preventing prophylaxis.' },
          { id: 'c', ok: false, text: 'Proceed directly to bone marrow transplantation because of early GI side effects.', why: 'Bone marrow transplantation has been suggested only for refractory FMF, and its risk-benefit ratio is usually regarded as unacceptable.' }
        ]
      },
      {
        label: '2. Pregnancy',
        stem: 'A woman with well-controlled FMF on daily oral colchicine 1.2 mg/d becomes pregnant and asks whether she must discontinue colchicine immediately due to the risk of trisomy 21.',
        opts: [
          { id: 'a', ok: true, text: 'Usually continue colchicine during pregnancy after counseling that miscarriage risk from FMF attacks is thought to outweigh fetal risk.', why: 'Correct. Although colchicine taken by either parent at conception may cause a small increase in trisomy 21 (Down’s syndrome) risk, colchicine is usually continued during pregnancy because miscarriage risk from FMF attacks outweighs any effect on fetal development.' },
          { id: 'b', ok: false, text: 'Counsel that only maternal use at conception carries any trisomy 21 concern, so paternal use needs no discussion.', why: 'Incorrect: the chapter specifies that if taken by either parent at the time of conception, colchicine may cause a small increase in trisomy 21 risk.' },
          { id: 'c', ok: false, text: 'Stop colchicine completely throughout pregnancy and give IV colchicine if an attack occurs.', why: 'Stopping prophylaxis raises attack/miscarriage risk, and IV colchicine carries severe, sometimes fatal toxicity when combined with oral therapy.' }
        ]
      },
      {
        label: '3. Post-Transplant / Acute Flare',
        stem: 'A 62-year-old FMF patient who received a renal transplant for AA amyloidosis is taking cyclosporine and daily oral colchicine. He develops proximal muscle weakness and an acute flare; someone suggests IV colchicine.',
        opts: [
          { id: 'a', ok: false, text: 'Administer IV colchicine immediately to bypass hepatic metabolism.', why: 'Dangerous error. Intravenous colchicine must not be administered to patients already taking oral colchicine because severe, sometimes fatal toxicity has been observed.' },
          { id: 'b', ok: false, text: 'Raise the oral colchicine dose above 1.8 mg/d while keeping cyclosporine unchanged.', why: 'Worsens toxicity. Cyclosporine inhibits hepatic excretion of colchicine via MDR1, and elderly patients with renal insufficiency are vulnerable to colchicine myoneuropathy (proximal weakness and elevated CK).' },
          { id: 'c', ok: true, text: 'Refuse IV colchicine, check CK for colchicine myoneuropathy, and recognize cyclosporine MDR1 inhibition of hepatic colchicine excretion.', why: 'Correct. Both renal insufficiency/age (myoneuropathy + elevated CK) and cyclosporine inhibition of MDR1 hepatic excretion drive severe colchicine toxicity—and IV colchicine is strictly avoided during oral therapy.' }
        ]
      },
      {
        label: '4. Refractory FMF',
        stem: 'Despite maximal tolerated daily oral colchicine, a patient continues to have frequent disabling FMF attacks. Which injectable IL-1 inhibitor holds FDA approval for colchicine-refractory FMF based on a phase 3 RCT?',
        opts: [
          { id: 'a', ok: false, text: 'Daily subcutaneous anakinra (FDA approved based on a large phase 3 placebo-controlled trial).', why: 'Careful on evidence tier: the chapter reports substantial anecdotal experience with daily SC anakinra (including reducing established amyloid in some cases), whereas FDA approval for FMF comes from the monthly canakinumab phase 3 trial.' },
          { id: 'b', ok: true, text: 'Monthly subcutaneous canakinumab (monoclonal anti-IL-1β antibody).', why: 'Correct. Based on a randomized placebo-controlled phase 3 trial, monthly subcutaneous canakinumab received FDA approval for FMF; weekly SC rilonacept reduced attacks in a small RCT, and daily SC anakinra has substantial anecdotal support.' },
          { id: 'c', ok: false, text: 'Monoclonal anti-TNF antibody therapy.', why: 'Monoclonal anti-TNF antibodies are not approved for refractory FMF (and must actually be avoided in TRAPS because they may exacerbate attacks).' }
        ]
      }
    ];

    let idx = 0;
    let picked = {};

    colRoot.innerHTML = `
      <div class="cl-tabs" role="group" aria-label="Choose FMF clinical scenario">
        ${CASES.map((c, i) => `<button type="button" class="btn" data-cl-tab="${i}" aria-pressed="${i === 0}">${esc(c.label)}</button>`).join('')}
      </div>
      <div class="cl-stem" id="cl-stem"></div>
      <div class="cl-opts" id="cl-opts" role="group" aria-label="Management choices"></div>
      <div class="w-feedback" id="cl-fb" hidden aria-live="polite"></div>
    `;

    const tabs = Array.from(colRoot.querySelectorAll('[data-cl-tab]'));
    const stemEl = colRoot.querySelector('#cl-stem');
    const optsEl = colRoot.querySelector('#cl-opts');
    const fbEl = colRoot.querySelector('#cl-fb');

    const draw = () => {
      const c = CASES[idx];
      if (!c) return;
      tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === idx)));
      stemEl.textContent = c.stem;
      const choiceId = picked[idx];
      optsEl.innerHTML = c.opts.map((o) => `
        <button type="button" class="btn${choiceId === o.id ? ' primary' : ''}" data-cl-opt="${o.id}" aria-pressed="${choiceId === o.id}">${esc(o.text)}</button>
      `).join('');

      const sel = c.opts.find((o) => o.id === choiceId);
      if (sel) {
        fbEl.hidden = false;
        fbEl.className = 'w-feedback ' + (sel.ok ? 'ok' : 'no');
        fbEl.textContent = (sel.ok ? '✓ ' : '✗ ') + sel.why;
      } else {
        fbEl.hidden = true;
        fbEl.textContent = '';
      }

      optsEl.querySelectorAll('[data-cl-opt]').forEach((b) => {
        b.addEventListener('click', () => {
          picked[idx] = b.dataset.clOpt;
          draw();
        });
      });
    };

    tabs.forEach((t) => {
      t.addEventListener('click', () => {
        idx = Number(t.dataset.clTab) || 0;
        draw();
      });
    });
    draw();
  }

  /* -------------------------------- 5. Autoinflammatory Family Sorter */
  const acRoot = document.querySelector('#w-autoinflam-classifier .w-body');
  if (acRoot) {
    const CATS = [
      { id: 'inflamm', label: 'Inflammasomopathy' },
      { id: 'ifn', label: 'Type I Interferonopathy' },
      { id: 'rel', label: 'Relopathy (NF-κB / Cell Death)' },
      { id: 'other', label: 'DADA2 / VEXAS (Other)' }
    ];

    const ITEMS = [
      { name: 'PAPA syndrome (PSTPIP1)', clue: 'Dominant; trauma-induced sterile pyogenic arthritis, severe pyoderma gangrenosum, cystic acne at puberty.', cat: 'inflamm', note: 'Noncanonical activation of the pyrin inflammasome; arthritis often responds to IL-1 inhibition.' },
      { name: 'STING-associated vasculopathy (TMEM173)', clue: 'De novo germline gain-of-function; severe vasculopathy and pulmonary fibrosis.', cat: 'ifn', note: 'Constitutive activation of STING (double-stranded DNA sensor) drives excessive type I interferon.' },
      { name: 'Blau’s syndrome (NOD2 / CARD15)', clue: 'Gain-of-function; granulomatous dermatitis, uveitis, and arthritis (distinct variants link to Crohn’s).', cat: 'rel', note: 'NOD2/CARD15 senses bacterial products and induces NF-κB activation.' },
      { name: 'NLRC4 syndrome', clue: 'Dominant; infantile enterocolitis, recurrent macrophage activation syndrome, or cold urticaria.', cat: 'inflamm', note: 'Activates the NLRC4 inflammasome, raising IL-1 and IL-18 production.' },
      { name: 'COPA syndrome (COPA)', clue: 'Loss-of-function; diffuse alveolar hemorrhage or interstitial lung disease, arthritis, glomerulopathy.', cat: 'ifn', note: 'Impairs retrograde Golgi-to-ER transport needed to inactivate STING → type I interferon excess.' },
      { name: 'OTULIN / TNFAIP3 / RELA / SHARPIN / RIPK1', clue: 'Ubiquitin ligases/deubiquitinases causing panniculitis, Behçet’s-like ulcers, arthritis, or organomegaly.', cat: 'rel', note: 'Relopathies regulate NF-κB activation or TNF-induced cell death.' },
      { name: 'CANDLE syndrome', clue: 'Mendelian or digenic proteasome mutations; chronic atypical neutrophilic dermatosis, lipodystrophy, fever.', cat: 'ifn', note: 'A proteasome-linked class of type I interferonopathy.' },
      { name: 'ROSAH syndrome (ALPK1)', clue: 'Dominant gain-of-function; retinal dystrophy, optic nerve edema, splenomegaly, anhidrosis, headaches.', cat: 'rel', note: 'ALPK1 encodes a kinase sensing bacterial seven-carbon sugars to activate NF-κB.' },
      { name: 'DADA2 (ADA2)', clue: 'Recessive loss-of-function (Middle East founder mutation); livedoid rash, early lacunar strokes, PAN.', cat: 'other', note: 'Mechanism remains to be fully established; TNF inhibitors are highly effective in preventing strokes.' },
      { name: 'VEXAS syndrome (E1 enzyme)', clue: 'Myeloid-restricted somatic X-linked mutation (~1 in 4000 men >50); relapsing polychondritis, Sweet’s, MDS.', cat: 'other', note: 'Essential ubiquitylation enzyme mutation causing vacuoles, adult-onset autoinflammation, and vasculitis.' }
    ];

    const STORE_KEY = 'ch381.classifier.solved';
    let solved = {};
    try {
      const saved = Site.store && Site.store.get ? Site.store.get(STORE_KEY, null) : null;
      if (saved && typeof saved === 'object') solved = saved;
    } catch (e) { /* storage optional */ }

    let current = 0;
    let lastAttempt = null;

    acRoot.innerHTML = `
      <div class="ac-head">
        <span class="ac-progress" id="ac-prog">0 / ${ITEMS.length} classified</span>
        <button type="button" class="btn" id="ac-reset">Reset progress</button>
      </div>
      <div class="meter" style="margin-bottom:12px;"><i id="ac-bar" style="width:0%"></i></div>
      <div class="ac-card" id="ac-card"></div>
      <div class="w-choices" role="group" aria-label="Classify this syndrome">
        ${CATS.map((c) => `<button type="button" data-ac-cat="${c.id}" aria-pressed="false">${esc(c.label)}</button>`).join('')}
      </div>
      <div class="w-feedback" id="ac-fb" hidden aria-live="polite"></div>
      <div class="ac-nav">
        <button type="button" class="btn" id="ac-prev">← Previous</button>
        <button type="button" class="btn primary" id="ac-next">Next syndrome →</button>
      </div>
      <div class="ac-list" id="ac-pills" aria-label="Syndrome completion status"></div>
    `;

    const prog = acRoot.querySelector('#ac-prog');
    const bar = acRoot.querySelector('#ac-bar');
    const card = acRoot.querySelector('#ac-card');
    const fb = acRoot.querySelector('#ac-fb');
    const pills = acRoot.querySelector('#ac-pills');
    const catBtns = Array.from(acRoot.querySelectorAll('[data-ac-cat]'));

    const save = () => {
      try { if (Site.store && Site.store.set) Site.store.set(STORE_KEY, solved); } catch (e) { /* ignore */ }
    };

    const draw = () => {
      const item = ITEMS[current];
      const doneCount = ITEMS.filter((_, i) => Boolean(solved[i])).length;
      const pct = Math.max(0, Math.min(100, Math.round((doneCount / ITEMS.length) * 100)));
      prog.textContent = `${doneCount} / ${ITEMS.length} classified`;
      bar.style.width = pct + '%';

      card.innerHTML = `
        <h5>${current + 1}. ${esc(item.name)}</h5>
        <p>${esc(item.clue)}</p>
      `;

      const isSolved = Boolean(solved[current]);
      catBtns.forEach((b) => {
        const chosen = (isSolved && b.dataset.acCat === item.cat) || (lastAttempt && lastAttempt.idx === current && lastAttempt.cat === b.dataset.acCat);
        b.setAttribute('aria-pressed', String(Boolean(chosen)));
      });

      if (isSolved) {
        const catName = (CATS.find((c) => c.id === item.cat) || {}).label || '';
        fb.hidden = false;
        fb.className = 'w-feedback ok';
        fb.textContent = `✓ ${catName}: ${item.note}`;
      } else if (lastAttempt && lastAttempt.idx === current && !lastAttempt.ok) {
        fb.hidden = false;
        fb.className = 'w-feedback no';
        fb.textContent = '✗ Not that family — match the defective pathway (inflammasome vs type I IFN/STING/proteasome vs NF-κB/ubiquitin vs DADA2/VEXAS).';
      } else {
        fb.hidden = true;
        fb.textContent = '';
      }

      pills.innerHTML = ITEMS.map((it, i) => {
        const state = i === current ? 'active' : (solved[i] ? 'ok' : '');
        const short = it.name.split(' ')[0];
        return `<button type="button" class="ac-pill" data-ac-jump="${i}" data-state="${state}">${i + 1}. ${esc(short)}${solved[i] ? ' ✓' : ''}</button>`;
      }).join('');

      pills.querySelectorAll('[data-ac-jump]').forEach((p) => {
        p.addEventListener('click', () => {
          current = Number(p.dataset.acJump) || 0;
          lastAttempt = null;
          draw();
        });
      });
    };

    catBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const pick = b.dataset.acCat;
        const ok = pick === ITEMS[current].cat;
        lastAttempt = { idx: current, cat: pick, ok };
        if (ok) {
          solved[current] = true;
          save();
        }
        draw();
      });
    });

    acRoot.querySelector('#ac-prev').addEventListener('click', () => {
      current = (current - 1 + ITEMS.length) % ITEMS.length;
      lastAttempt = null;
      draw();
    });
    acRoot.querySelector('#ac-next').addEventListener('click', () => {
      current = (current + 1) % ITEMS.length;
      lastAttempt = null;
      draw();
    });
    acRoot.querySelector('#ac-reset').addEventListener('click', () => {
      solved = {};
      lastAttempt = null;
      save();
      draw();
    });
    draw();
  }
});
