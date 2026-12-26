/* Interactive Slide Lab widgets for ch360-s3 (Introduction to the Immune System, Part 3). */
Site.ready(() => {
  const { h, esc } = Site;

  function setPressedGroup(container, activeBtn) {
    container.querySelectorAll('button').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn === activeBtn ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------
   * Widget 1: CD4+ Helper & Regulatory T-Cell Subset Explorer
   * ------------------------------------------------------------------ */
  (function initThExplorer() {
    const body = document.querySelector('#w-th-explorer .w-body');
    if (!body) return;

    const subsets = [
      {
        id: 'th1',
        label: 'TH1',
        title: 'TH1 CD4+ Helper T Cells',
        driver: 'Commonly: myeloid DCs secreting IL-12',
        cytokines: 'IFN-γ (plus IL-2 in delayed-type hypersensitivity)',
        role: 'Central role in intracellular killing; helps generate cytotoxic T cells and some opsonizing antibodies; mediates delayed-type hypersensitivity responses.',
        examples: 'Intracellular viruses and bacteria such as HIV-1 and M. tuberculosis.',
        feedback: 'Limited by TH2-derived IL-4 and IL-10.',
        tone: 'var(--accent)',
        soft: 'var(--accent-soft)',
        inhibit: false,
        target: 'Macrophages & CTLs'
      },
      {
        id: 'th2',
        label: 'TH2',
        title: 'TH2 CD4+ Helper T Cells',
        driver: 'Commonly: plasmacytoid DCs secreting IFN-α',
        cytokines: 'IL-4, IL-10 (plus IL-5 and IL-6 in antiallergen IgE help)',
        role: 'Primary role in regulatory humoral immunity, specific Ig production, and antibody isotype switching.',
        examples: 'Extracellular encapsulated bacteria (e.g., S. pneumoniae), certain parasite infections, and allergen-driven IgE.',
        feedback: 'Produces IL-4 and IL-10 to limit proinflammatory TH1 responses.',
        tone: 'var(--info)',
        soft: 'var(--info-soft)',
        inhibit: 'TH1',
        target: 'B Cells & Switching'
      },
      {
        id: 'th17',
        label: 'TH17',
        title: 'TH17 CD4+ Helper T Cells',
        driver: 'Differentiation driven by IL-12 / IL-23 (targeted in therapy)',
        cytokines: 'IL-17, IL-22, and IL-26',
        role: 'Defense against extracellular bacteria and fungi, particularly at mucosal surfaces.',
        examples: 'Autoimmune inflammatory disorders including psoriasis, ulcerative colitis, and psoriatic arthritis.',
        feedback: 'IL-12/23 and IL-17 monoclonal antibodies treat licensed autoimmune indications.',
        tone: 'var(--warn)',
        soft: 'var(--warn-soft)',
        inhibit: false,
        target: 'Mucosal Defense'
      },
      {
        id: 'th9',
        label: 'TH9',
        title: 'TH9 CD4+ Helper T Cells',
        driver: 'Defined by IL-9 secretion',
        cytokines: 'IL-9',
        role: 'Implicated in atopic, inflammatory mucosal, and antitumor immune responses.',
        examples: 'Atopic disease, inflammatory bowel disease, and antitumor immunity.',
        feedback: 'Distinct effector subset highlighted in Fig. 360-2.',
        tone: 'var(--accent)',
        soft: 'var(--accent-soft)',
        inhibit: false,
        target: 'Atopy, IBD & Tumor'
      },
      {
        id: 'tfh',
        label: 'TFH',
        title: 'T Follicular Helper (TFH) Cells',
        driver: 'Reside in B-cell germinal centers',
        cytokines: 'IL-21',
        role: 'Crucial for providing the necessary signals to B cells in germinal centers to undergo maturation and affinity maturation.',
        examples: 'High-affinity antibody generation in lymph node and spleen B-cell follicles.',
        feedback: 'Pairs with TCR and CD40 ligand engagement on B cells.',
        tone: 'var(--info)',
        soft: 'var(--info-soft)',
        inhibit: false,
        target: 'GC B Cells'
      },
      {
        id: 'tfh13',
        label: 'TFH13',
        title: 'TFH13 Subset',
        driver: 'Activated in response to allergens',
        cytokines: 'IL-4, IL-5, and IL-13',
        role: 'Key role in allergen responses that induce IgE and postulated to mediate anaphylaxis reactions.',
        examples: 'Allergen-induced IgE and anaphylaxis.',
        feedback: 'Allergen-induced IgE arms mast cells and basophils via high-affinity IgE receptors (FcεRI).',
        tone: 'var(--bad)',
        soft: 'var(--bad-soft)',
        inhibit: false,
        target: 'IgE & Anaphylaxis'
      },
      {
        id: 'treg',
        label: 'Treg',
        title: 'CD4 and CD8 Regulatory T Cells (Tregs)',
        driver: 'Induced by immature DCs (and gut ILC APCs, likely ILC3)',
        cytokines: 'IL-10 (surface CD25 / IL-2R α chain)',
        role: 'Suppress both T- and B-cell responses; maintain self-tolerance and limit microbe-response magnitude/duration to prevent host injury.',
        examples: 'Loss causes thyroiditis, adrenalitis, oophoritis (mice) and plays a role in IBD; Leishmania induces skin Tregs to evade clearance.',
        feedback: 'Active suppression of both T- and B-cell arms.',
        tone: 'var(--good)',
        soft: 'var(--good-soft)',
        inhibit: 'T & B',
        target: 'Self-Tolerance'
      }
    ];

    const controls = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select CD4 helper or Treg subset' });
    const out = h('div', { class: 'w-out', 'aria-live': 'polite' });
    const svgWrap = h('div');

    function render(item) {
      svgWrap.innerHTML =
        '<svg class="w-svg" viewBox="0 0 420 192" role="img" aria-label="Signaling diagram for ' + esc(item.label) + '">' +
        '<defs>' +
        '<marker id="th-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M0 1 L10 5 L0 9 z" fill="var(--line-strong)"/>' +
        '</marker>' +
        '</defs>' +
        '<rect x="10" y="54" width="110" height="58" rx="2" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.5"/>' +
        '<text x="65" y="76" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">DC / Cue</text>' +
        '<text x="65" y="94" text-anchor="middle" font-size="9.5" fill="var(--muted)">PAMP / TLR</text>' +
        '<path d="M120 83 H150" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#th-arr)"/>' +
        '<rect x="154" y="42" width="112" height="82" rx="2" fill="' + item.soft + '" stroke="' + item.tone + '" stroke-width="2.5"/>' +
        '<text x="210" y="75" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">' + esc(item.label) + '</text>' +
        '<text x="210" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink-soft)">Active subset</text>' +
        '<path d="M266 83 H296" stroke="var(--line-strong)" stroke-width="1.8" marker-end="url(#th-arr)"/>' +
        '<rect x="300" y="54" width="110" height="58" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>' +
        '<text x="355" y="77" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Outcome</text>' +
        '<text x="355" y="94" text-anchor="middle" font-size="9.5" fill="var(--ink-soft)">' + esc(item.target) + '</text>' +
        (item.inhibit
          ? '<path d="M210 124 V156 H112 V146" fill="none" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
            '<line x1="104" y1="146" x2="120" y2="146" stroke="var(--bad)" stroke-width="2.2"/>' +
            '<text x="210" y="175" text-anchor="middle" font-size="10" font-weight="600" fill="var(--bad)">Suppresses / limits ' + esc(item.inhibit) + ' responses</text>'
          : '<text x="210" y="162" text-anchor="middle" font-size="10" fill="var(--muted)">Positive effector &amp; cytokine signaling</text>') +
        '<text x="210" y="22" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">Source: Chapter 360 (Fig. 360-2 &amp; Table 360-7)</text>' +
        '</svg>';

      out.innerHTML =
        '<div class="w-big">' + esc(item.title) + '</div>' +
        '<p class="w-note"><strong>Driver / context:</strong> ' + esc(item.driver) + '</p>' +
        '<p class="w-note"><strong>Key cytokines / markers:</strong> ' + esc(item.cytokines) + '</p>' +
        '<p class="w-note"><strong>Primary role:</strong> ' + esc(item.role) + '</p>' +
        '<p class="w-note"><strong>Examples:</strong> ' + esc(item.examples) + '</p>' +
        '<p class="w-note"><strong>Regulation note:</strong> ' + esc(item.feedback) + '</p>';
    }

    subsets.forEach((item, idx) => {
      const btn = h('button', {
        type: 'button',
        'aria-pressed': idx === 0 ? 'true' : 'false',
        onclick: () => {
          setPressedGroup(controls, btn);
          render(item);
        }
      }, item.label);
      controls.appendChild(btn);
    });

    const grid = h('div', { class: 'w-grid' }, svgWrap, out);
    body.append(controls, grid);
    render(subsets[0]);
  })();

  /* ------------------------------------------------------------------
   * Widget 2: HEV Emigration Cascade & Tissue-Homing Explorer
   * ------------------------------------------------------------------ */
  (function initHevCascade() {
    const body = document.querySelector('#w-hevs-cascade .w-body');
    if (!body) return;

    const stages = [
      {
        num: 1,
        label: '1 · Rolling',
        time: 'Few seconds (stages 1–3 total)',
        title: 'Stage 1: Attachment and Rolling',
        molecules: 'L-selectin (LECAM-1, LAM-1, CD62L)',
        detail: 'Lymphocytes leave flowing blood in a postcapillary venule and roll along HEV endothelial cells, slowing transit time so activation can occur.',
        x: 74,
        y: 58,
        shed: false
      },
      {
        num: 2,
        label: '2 · Activation',
        time: 'Few seconds (stages 1–3 total)',
        title: 'Stage 2: Firm Adhesion & Chemokine Activation',
        molecules: 'IL-8 family, PAF, LTB<sub>4</sub>, C5a; HEV SLC (CCL21) & ELC (CCL19) → sheds L-selectin, upregulates CD11b/18 (MAC-1) or CD11a/18 (LFA-1)',
        detail: 'Chemoattractants and endothelial cytokines induce a conformational change enabling firm attachment.',
        x: 174,
        y: 66,
        shed: true
      },
      {
        num: 3,
        label: '3 · Arrest',
        time: 'Few seconds (stages 1–3 total)',
        title: 'Stage 3: Sticking and Arrest',
        molecules: 'LFA-1 (α<sub>L</sub>β<sub>2</sub> integrin; printed “a1β2”) ↔ ICAM-1 on HEVs',
        detail: 'High-affinity integrin ligation locks the lymphocyte onto the HEV endothelial surface before transmigration.',
        x: 274,
        y: 72,
        shed: true
      },
      {
        num: 4,
        label: '4 · Migration',
        time: '~10 min',
        title: 'Stage 4: Transendothelial Migration & Penetration',
        molecules: 'HEV CD44, glycocalyx (ECM), and matrix metalloproteases (MMPs)',
        detail: 'Cell crosses the endothelial junction (Fig. 360-10); matrix metalloproteases appear to be required to digest the nonfibrillar-collagen basement membrane for penetration into extravascular sites.',
        x: 368,
        y: 122,
        shed: true
      }
    ];

    const destinations = [
      {
        id: 'pln',
        label: 'Peripheral LN',
        pair: 'L-selectin ↔ PNAd',
        note: 'Glycoprotein HEV ligands collectively termed peripheral node addressin (PNAd).'
      },
      {
        id: 'pp-naive',
        label: 'Peyer’s Patch · Naïve',
        pair: 'L-selectin (primary for naïve)',
        note: 'For migration to mucosal Peyer’s patch lymphoid aggregates, naïve lymphocytes primarily use L-selectin.'
      },
      {
        id: 'pp-mem',
        label: 'Peyer’s Patch · Memory',
        pair: 'α4β7 integrin ↔ MAdCAM-1',
        note: 'Primary pathway for memory lymphocytes homing to intestinal Peyer’s patch HEVs.'
      },
      {
        id: 'inflamed',
        label: 'Inflamed Organs · Memory',
        pair: 'α4β1 (CD49d/CD29, VLA-4) ↔ VCAM-1',
        note: 'Key initial interaction of memory lymphocytes with HEVs across multiple inflamed organs.'
      }
    ];

    const stageBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'HEV emigration stage' });
    const homeBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Lymphocyte homing destination' });
    const svgWrap = h('div');
    const out = h('div', { class: 'w-out', 'aria-live': 'polite' });

    let activeStage = stages[0];
    let activeDest = destinations[0];

    function draw() {
      const s = activeStage;
      const d = activeDest;
      const pct = s.num <= 3 ? 12 : 100;
      const stageCircles = stages.map((st) => {
        const isOn = st.num === s.num;
        const fill = isOn ? 'var(--accent-soft)' : 'var(--surface)';
        const stroke = isOn ? 'var(--accent)' : 'var(--line-strong)';
        return (
          '<g>' +
          '<circle cx="' + st.x + '" cy="' + st.y + '" r="' + (isOn ? 16 : 12) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isOn ? 2.6 : 1.3) + '"/>' +
          '<text x="' + st.x + '" y="' + (st.y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">' + st.num + '</text>' +
          '</g>'
        );
      }).join('');

      svgWrap.innerHTML =
        '<svg class="w-svg" viewBox="0 0 440 172" role="img" aria-label="High endothelial venule four-stage emigration diagram">' +
        '<rect x="6" y="8" width="428" height="78" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1"/>' +
        '<text x="16" y="24" font-size="9.5" font-weight="600" fill="var(--muted)">BLOOD VESSEL LUMEN (POSTCAPILLARY HEV)</text>' +
        '<rect x="6" y="86" width="428" height="16" fill="var(--info-soft)" stroke="var(--info)" stroke-width="1"/>' +
        '<text x="16" y="97.5" font-size="8.5" font-weight="600" fill="var(--info)">HEV ENDOTHELIUM · CD44 / GLYCOCALYX</text>' +
        '<rect x="6" y="102" width="428" height="6" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="0.8" stroke-dasharray="4 2"/>' +
        '<rect x="6" y="108" width="428" height="56" fill="var(--surface)" stroke="var(--line)" stroke-width="1"/>' +
        '<text x="16" y="154" font-size="9.5" font-weight="600" fill="var(--muted)">EXTRAVASCULAR TISSUE (MMPs DIGEST COLLAGEN BM)</text>' +
        '<path d="M88 60 L160 66 L260 72 Q335 76 358 112" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        stageCircles +
        (s.shed
          ? '<text x="174" y="40" text-anchor="middle" font-size="8.5" fill="var(--bad)">L-selectin shed</text>'
          : '<text x="74" y="34" text-anchor="middle" font-size="8.5" fill="var(--ink-soft)">L-selectin slows cell</text>') +
        '<text x="368" y="68" text-anchor="middle" font-size="9" font-weight="600" fill="var(--accent)">' + (s.num === 4 ? '~10 min' : 'Few sec') + '</text>' +
        '</svg>';

      out.innerHTML =
        '<div class="w-big">' + esc(s.title) + '</div>' +
        '<p class="w-note"><strong>Timescale:</strong> ' + esc(s.time) + '</p>' +
        '<div class="meter" aria-hidden="true"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>' +
        '<p class="w-note"><strong>Key molecules:</strong> ' + esc(s.molecules).replace(/&lt;sub&gt;/g, '<sub>').replace(/&lt;\/sub&gt;/g, '</sub>') + '</p>' +
        '<p class="w-note">' + esc(s.detail) + '</p>' +
        '<p class="w-note" style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px;"><strong>Selected homing pair (' + esc(d.label) + '):</strong> ' + esc(d.pair) + ' — ' + esc(d.note) + '</p>';
    }

    stages.forEach((st, idx) => {
      const btn = h('button', {
        type: 'button',
        'aria-pressed': idx === 0 ? 'true' : 'false',
        onclick: () => {
          activeStage = st;
          setPressedGroup(stageBtns, btn);
          draw();
        }
      }, st.label);
      stageBtns.appendChild(btn);
    });

    destinations.forEach((dest, idx) => {
      const btn = h('button', {
        type: 'button',
        'aria-pressed': idx === 0 ? 'true' : 'false',
        onclick: () => {
          activeDest = dest;
          setPressedGroup(homeBtns, btn);
          draw();
        }
      }, dest.label);
      homeBtns.appendChild(btn);
    });

    const labRow1 = h('p', { class: 'w-note' }, h('strong', {}, '1. Select emigration stage:'));
    const labRow2 = h('p', { class: 'w-note' }, h('strong', {}, '2. Select tissue-homing destination:'));
    const grid = h('div', { class: 'w-grid' }, svgWrap, out);
    body.append(labRow1, stageBtns, labRow2, homeBtns, grid);
    draw();
  })();

  /* ------------------------------------------------------------------
   * Widget 3: Complement Deficiency Pathway Matcher (Table 360-12)
   * ------------------------------------------------------------------ */
  (function initComplementLab() {
    const body = document.querySelector('#w-complement-lab .w-body');
    if (!body) return;

    const rows = [
      { id: 'c1q', tier: 'classic', label: 'Clq, Clr, Cls, C4', diseases: 'Immune-complex syndromesᵃ, pyogenic infections', tags: ['ic', 'pyogenic'] },
      { id: 'c2', tier: 'classic', label: 'C2', diseases: 'Immune-complex syndromesᵃ, few with pyogenic infections', tags: ['ic', 'pyogenic'] },
      { id: 'c1inh', tier: 'classic', label: 'C1 inhibitor', diseases: 'Rare immune-complex disease, few with pyogenic infections', tags: ['ic', 'pyogenic'] },
      { id: 'c3', tier: 'alt', label: 'C3', diseases: 'Immune-complex syndromesᵃ, pyogenic infections', tags: ['ic', 'pyogenic'] },
      { id: 'd', tier: 'alt', label: 'D', diseases: 'Pyogenic infections', tags: ['pyogenic'] },
      { id: 'prop', tier: 'alt', label: 'Properdin', diseases: 'Neisseria infections', tags: ['neisseria'] },
      { id: 'i', tier: 'alt', label: 'I', diseases: 'Pyogenic infections', tags: ['pyogenic'] },
      { id: 'h', tier: 'alt', label: 'H', diseases: 'Hemolytic-uremic syndrome', tags: ['hus'] },
      { id: 'c58', tier: 'mac', label: 'C5, C6, C7, C8', diseases: 'Recurrent Neisseria infections, immune-complex disease', tags: ['neisseria', 'ic'] },
      { id: 'c9', tier: 'mac', label: 'C9', diseases: 'Rare Neisseria infections', tags: ['neisseria'] }
    ];

    const syndromes = [
      { id: 'ic', label: 'Immune-complex syndromesᵃ' },
      { id: 'pyogenic', label: 'Pyogenic infections' },
      { id: 'neisseria', label: 'Neisseria infections' },
      { id: 'hus', label: 'Hemolytic-uremic syndrome' }
    ];

    const modeBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Lookup mode' });
    const pickBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select component or syndrome' });
    const svgWrap = h('div');
    const out = h('div', { class: 'w-out', 'aria-live': 'polite' });

    let mode = 'syndrome';
    let selectedId = 'neisseria';

    function draw() {
      const matched = mode === 'component'
        ? rows.filter((r) => r.id === selectedId)
        : rows.filter((r) => r.tags.includes(selectedId));

      const tiers = { classic: false, alt: false, mac: false };
      matched.forEach((m) => { tiers[m.tier] = true; });

      const boxStyle = (on) =>
        'fill="' + (on ? 'var(--accent-soft)' : 'var(--surface)') + '" ' +
        'stroke="' + (on ? 'var(--accent)' : 'var(--line-strong)') + '" ' +
        'stroke-width="' + (on ? '2.5' : '1.2') + '"';

      svgWrap.innerHTML =
        '<svg class="w-svg" viewBox="0 0 380 186" role="img" aria-label="Complement pathway tier highlighting">' +
        '<rect x="14" y="12" width="352" height="44" rx="2" ' + boxStyle(tiers.classic) + '/>' +
        '<text x="190" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Classic Pathway' + (tiers.classic ? ' [MATCH]' : '') + '</text>' +
        '<text x="190" y="46" text-anchor="middle" font-size="9.5" fill="var(--ink-soft)">Clq, Clr, Cls, C4 · C2 · C1 inhibitor</text>' +
        '<path d="M190 56 V68" stroke="var(--line-strong)" stroke-width="1.6"/>' +
        '<rect x="14" y="68" width="352" height="48" rx="2" ' + boxStyle(tiers.alt) + '/>' +
        '<text x="190" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">C3 and Alternative Pathway C3' + (tiers.alt ? ' [MATCH]' : '') + '</text>' +
        '<text x="190" y="105" text-anchor="middle" font-size="9.5" fill="var(--ink-soft)">C3 · D · Properdin · I · H</text>' +
        '<path d="M190 116 V128" stroke="var(--line-strong)" stroke-width="1.6"/>' +
        '<rect x="14" y="128" width="352" height="44" rx="2" ' + boxStyle(tiers.mac) + '/>' +
        '<text x="190" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Membrane Attack Complex' + (tiers.mac ? ' [MATCH]' : '') + '</text>' +
        '<text x="190" y="162" text-anchor="middle" font-size="9.5" fill="var(--ink-soft)">C5, C6, C7, C8 · C9</text>' +
        '</svg>';

      const listHtml = matched.map((r) =>
        '<li><strong>' + esc(r.label) + ':</strong> ' + esc(r.diseases) + '</li>'
      ).join('');

      const heading = mode === 'component'
        ? (matched[0] ? matched[0].label : 'Select component')
        : ((syndromes.find((s) => s.id === selectedId) || {}).label || 'Syndrome matches');

      out.innerHTML =
        '<div class="w-big">' + esc(heading) + '</div>' +
        '<p class="w-note">' + matched.length + ' matching Table 360-12 row' + (matched.length === 1 ? '' : 's') + ':</p>' +
        '<ul style="margin:6px 0 8px 18px;padding:0;">' + listHtml + '</ul>' +
        '<p class="w-note">ᵃImmune-complex syndromes include systemic lupus erythematosus (SLE) and SLE-like syndromes, glomerulonephritis, and vasculitis syndromes.</p>' +
        '<p class="w-note">Note: Labels above match Table 360-12 as printed (<em>Clq/Clr/Cls</em> for C1q/C1r/C1s; C1 inhibitor deficiency also causes hereditary angioedema — see corrections above).</p>';
    }

    function rebuildPicks() {
      pickBtns.innerHTML = '';
      const list = mode === 'component' ? rows : syndromes;
      if (!list.some((x) => x.id === selectedId)) selectedId = list[0].id;
      list.forEach((item) => {
        const btn = h('button', {
          type: 'button',
          'aria-pressed': item.id === selectedId ? 'true' : 'false',
          onclick: () => {
            selectedId = item.id;
            setPressedGroup(pickBtns, btn);
            draw();
          }
        }, item.label.replace('ᵃ', ''));
        pickBtns.appendChild(btn);
      });
    }

    [
      { id: 'syndrome', label: 'Filter by disease' },
      { id: 'component', label: 'Pick component' }
    ].forEach((m) => {
      const btn = h('button', {
        type: 'button',
        'aria-pressed': m.id === mode ? 'true' : 'false',
        onclick: () => {
          mode = m.id;
          setPressedGroup(modeBtns, btn);
          rebuildPicks();
          draw();
        }
      }, m.label);
      modeBtns.appendChild(btn);
    });

    const grid = h('div', { class: 'w-grid' }, svgWrap, out);
    body.append(modeBtns, pickBtns, grid);
    rebuildPicks();
    draw();
  })();

  /* ------------------------------------------------------------------
   * Widget 4: Immune Defect Clinical Triage Cases
   * ------------------------------------------------------------------ */
  (function initImmuneTriage() {
    const body = document.querySelector('#w-immune-triage .w-body');
    if (!body) return;

    const arms = [
      { id: 'humoral', label: 'Humoral (B cells)' },
      { id: 'cellular', label: 'Cell-mediated (T cells)' },
      { id: 'phagocyte', label: 'Phagocytic cells' },
      { id: 'comp-early', label: 'Early complement / C3' },
      { id: 'comp-late', label: 'Late complement (MAC) / Properdin' }
    ];

    const cases = [
      {
        stem: 'A young adult has repeated bacterial pneumonia and sinusitis episodes, with cultures repeatedly isolating S. pneumoniae and Haemophilus influenzae.',
        answer: 'humoral',
        explain: 'Antibody (B-cell) deficiencies result in recurrent bacterial infections, frequently with encapsulated organisms such as S. pneumoniae and Haemophilus influenzae (Chap. 362). In contrast, viral/mycobacterial/fungal infections suggest cellular defects.'
      },
      {
        stem: 'A patient presents with recurrent cutaneous abscesses and skin infections most often yielding Staphylococcus aureus.',
        answer: 'phagocyte',
        explain: 'Disorders of phagocyte function (macrophages and polymorphonuclear leukocytes) frequently manifest as recurrent skin infections, often due to Staphylococcus aureus (Chap. 67).'
      },
      {
        stem: 'A patient develops severe, recurrent viral, mycobacterial, and fungal infections—the classic infection spectrum seen in an extreme form in AIDS.',
        answer: 'cellular',
        explain: 'Defects in cell-mediated immunity (T cells, monocytes) generally cause viral, mycobacterial, and fungal infections, with AIDS representing an extreme example (Chap. 208).'
      },
      {
        stem: 'A patient experiences three episodes of invasive Neisseria infection without lupus-like rashes, glomerulonephritis, or vasculitis.',
        answer: 'comp-late',
        explain: 'Deficiencies of late membrane attack complex components (C5, C6, C7, C8, and rarely C9) and properdin are characteristically linked to Neisseria infections (Table 360-12).'
      },
      {
        stem: 'A patient develops an SLE-like immune-complex syndrome with glomerulonephritis alongside recurrent pyogenic bacterial infections.',
        answer: 'comp-early',
        explain: 'Early classic pathway deficiencies (C1q, C1r, C1s, C4, C2) and C3 deficiency impair immune-complex clearance and predispose to both immune-complex syndromes (SLE/SLE-like, glomerulonephritis, vasculitis) and pyogenic infections (Table 360-12).'
      }
    ];

    let idx = 0;
    const answers = {};

    const topRow = h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;' });
    const progressText = h('span', { class: 'w-note' });
    const meterWrap = h('div', { class: 'meter', 'aria-hidden': 'true' }, h('i', { style: 'width:0%' }));
    const meterFill = meterWrap.firstElementChild;
    const stemEl = h('p', { style: 'font-weight:600;margin:10px 0;' });
    const btnGroup = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select most likely immune defect' });
    const fb = h('div', { 'aria-live': 'polite' });
    const navRow = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;' });

    function scoreCount() {
      let right = 0;
      cases.forEach((c, i) => {
        if (answers[i] === c.answer) right += 1;
      });
      return right;
    }

    function draw() {
      const c = cases[idx];
      const chosen = answers[idx];
      const answeredTotal = Object.keys(answers).length;
      const pct = Math.max(0, Math.min(100, Math.round((answeredTotal / cases.length) * 100)));

      progressText.textContent = 'Case ' + (idx + 1) + ' of ' + cases.length + ' · Score: ' + scoreCount() + '/' + answeredTotal + ' answered';
      meterFill.style.width = pct + '%';
      stemEl.textContent = c.stem;

      btnGroup.innerHTML = '';
      arms.forEach((arm) => {
        const b = h('button', {
          type: 'button',
          'aria-pressed': chosen === arm.id ? 'true' : 'false',
          onclick: () => {
            answers[idx] = arm.id;
            draw();
          }
        }, arm.label);
        btnGroup.appendChild(b);
      });

      fb.innerHTML = '';
      if (chosen) {
        const ok = chosen === c.answer;
        const box = h('div', { class: 'w-feedback ' + (ok ? 'ok' : 'no') },
          h('strong', {}, ok ? 'Correct match. ' : 'Not the best fit. '),
          c.explain
        );
        fb.appendChild(box);
      } else {
        fb.appendChild(h('p', { class: 'w-note' }, 'Choose the single best immune component based on the clinical syndrome.'));
      }

      navRow.innerHTML = '';
      const prevBtn = h('button', {
        type: 'button',
        class: 'btn',
        onclick: () => { if (idx > 0) { idx -= 1; draw(); } }
      }, '← Previous');
      prevBtn.disabled = idx === 0;
      const nextBtn = h('button', {
        type: 'button',
        class: 'btn primary',
        onclick: () => { if (idx < cases.length - 1) { idx += 1; draw(); } }
      }, 'Next case →');
      nextBtn.disabled = idx === cases.length - 1;
      const resetBtn = h('button', {
        type: 'button',
        class: 'btn',
        onclick: () => {
          Object.keys(answers).forEach((k) => delete answers[k]);
          idx = 0;
          draw();
        }
      }, 'Reset cases');
      navRow.append(prevBtn, nextBtn, resetBtn);
    }

    topRow.append(progressText);
    body.append(topRow, meterWrap, stemEl, btnGroup, fb, navRow);
    draw();
  })();
});
