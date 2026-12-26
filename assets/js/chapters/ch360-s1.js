/* Slide Lab interactive widgets for ch360-s1 (Introduction to the Immune System).
 * Strictly uses window.Site helpers and CSS custom properties so light/dark modes match. */
Site.ready(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}, text) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined) el.setAttribute(k, String(v));
    }
    if (text !== undefined) el.textContent = text;
    return el;
  };

  /* Helper: set aria-pressed across a button group */
  const setPressed = (group, targetBtn) => {
    group.forEach((b) => b.setAttribute('aria-pressed', b === targetBtn ? 'true' : 'false'));
  };

  /* =====================================================================
   * WIDGET 1: PRR Compartment & Ligand Classifier (Table 360-3)
   * ===================================================================== */
  const initPrrMatcher = () => {
    const root = document.querySelector('#w-prr-matcher .w-body');
    if (!root) return;

    const PRRS = [
      { id: 'TLR1', fam: 'TLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'Triacyl lipoprotein', origin: 'Bacteria' },
      { id: 'TLR2', fam: 'TLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'Lipoprotein', origin: 'Bacteria, viruses, parasite, self' },
      { id: 'TLR3', fam: 'TLR', loc: 'Endolysosome', glyph: '◈', ligand: 'dsRNA', origin: 'Virus' },
      { id: 'TLR4', fam: 'TLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'LPS', origin: 'Bacteria, viruses, self' },
      { id: 'TLR5', fam: 'TLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'Flagellin', origin: 'Bacteria' },
      { id: 'TLR6', fam: 'TLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'Diacyl lipoprotein', origin: 'Bacteria, viruses' },
      { id: 'TLR7 (human TLR8)', fam: 'TLR', loc: 'Endolysosome', glyph: '◈', ligand: 'ssRNA', origin: 'Virus, bacteria, self' },
      { id: 'TLR9', fam: 'TLR', loc: 'Endolysosome', glyph: '◈', ligand: 'CpG-DNA', origin: 'Virus, bacteria, protozoa, self' },
      { id: 'TLR10', fam: 'TLR', loc: 'Endolysosome', glyph: '◈', ligand: 'Unknown', origin: 'Unknown' },
      { id: 'TLR11', fam: 'TLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'Profilin-like molecule', origin: 'Protozoa' },
      { id: 'RIG-I', fam: 'RLR', loc: 'Cytoplasm', glyph: '⬡', ligand: 'Short dsRNA, triphosphate dsRNA', origin: 'RNA viruses, DNA virus' },
      { id: 'MDA5', fam: 'RLR', loc: 'Cytoplasm', glyph: '⬡', ligand: 'Long dsRNA', origin: 'RNA viruses (Picornaviridae)' },
      { id: 'LGP2', fam: 'RLR', loc: 'Cytoplasm', glyph: '⬡', ligand: 'Unknown', origin: 'RNA viruses' },
      { id: 'NOD1', fam: 'NLR', loc: 'Cytoplasm', glyph: '⬡', ligand: 'iE-DAP', origin: 'Bacteria' },
      { id: 'NOD2', fam: 'NLR', loc: 'Cytoplasm', glyph: '⬡', ligand: 'MDP', origin: 'Bacteria' },
      { id: 'Dectin-1', fam: 'CLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'β²-Glucan (as printed; see correction: β-glucans)', origin: 'Fungi' },
      { id: 'Dectin-2', fam: 'CLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'β²-Glucan (as printed; see correction: α-mannans)', origin: 'Fungi' },
      { id: 'MINCLE', fam: 'CLR', loc: 'Plasma membrane', glyph: '◉', ligand: 'SAP130', origin: 'Self, fungi' }
    ];

    const CHALLENGES = [
      { prompt: 'Bacterial lipopolysaccharide (LPS) outside the cell', loc: 'Plasma membrane', fam: 'TLR', ans: 'TLR4 (with CD14 and LPS-binding protein); origin: bacteria, viruses, self.' },
      { prompt: 'Viral double-stranded RNA (dsRNA) inside an endosome', loc: 'Endolysosome', fam: 'TLR', ans: 'TLR3; the sole TLR signaling strictly via TRIF (no MYD88).' },
      { prompt: 'Short dsRNA or 5′-triphosphate dsRNA free in host cytoplasm', loc: 'Cytoplasm', fam: 'RLR', ans: 'RIG-I (RLR family); origin: RNA viruses, DNA virus.' },
      { prompt: 'Long viral dsRNA (e.g., Picornaviridae) in the cytoplasm', loc: 'Cytoplasm', fam: 'RLR', ans: 'MDA5 (RLR family). Note: IFIH1 (MDA5) GoF also causes AGS 7 and Singleton-Merten syndrome 1 (Table 360-4).' },
      { prompt: 'Bacterial muramyl dipeptide (MDP) inside the cytoplasm', loc: 'Cytoplasm', fam: 'NLR', ans: 'NOD2 (NLR family); NOD1 senses bacterial iE-DAP in the same compartment.' },
      { prompt: 'CpG-DNA from viruses, bacteria, protozoa, or self inside endosomes', loc: 'Endolysosome', fam: 'TLR', ans: 'TLR9; signals via MYD88 in the endolysosome.' },
      { prompt: 'Fungal cell-wall polysaccharide detected at the cell surface (printed as β²-glucan in Table 360-3)', loc: 'Plasma membrane', fam: 'CLR', ans: 'Dectin-1 and Dectin-2 (CLRs at the plasma membrane; see correction below Table 360-3: Dectin-1 recognizes β-glucans and Dectin-2 recognizes α-mannans).' },
      { prompt: 'Bacterial flagellin on the exterior of a host cell', loc: 'Plasma membrane', fam: 'TLR', ans: 'TLR5 (plasma membrane TLR); signals through MYD88.' },
      { prompt: 'Protozoal profilin-like molecule at the cell surface', loc: 'Plasma membrane', fam: 'TLR', ans: 'TLR11 (plasma membrane TLR).' },
      { prompt: 'SAP130 released from damaged self-cells or fungi', loc: 'Plasma membrane', fam: 'CLR', ans: 'MINCLE (C-type lectin receptor at the plasma membrane).' }
    ];

    let famFilter = 'All';
    let locFilter = 'All';
    let qIdx = 0;
    let pickLoc = null;
    let pickFam = null;
    let score = 0;
    let attempted = 0;

    root.innerHTML = '';

    const modeBar = Site.h('div', { class: 'w-choices prr-modes', role: 'group', 'aria-label': 'PRR lab mode' });
    const btnExplore = Site.h('button', { type: 'button', 'aria-pressed': 'true' }, 'Explore (18 PRRs)');
    const btnSort = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, 'Ligand Sort Check');
    modeBar.append(btnExplore, btnSort);

    const explorePane = Site.h('div', { class: 'prr-pane' });
    const sortPane = Site.h('div', { class: 'prr-pane', hidden: true });
    root.append(modeBar, explorePane, sortPane);

    /* Explore pane */
    const famRow = Site.h('div', { class: 'prr-filter-row' });
    const famLabel = Site.h('span', { class: 'prr-flabel' }, 'Family');
    const famBtnsWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter by PRR family' });
    const famBtns = ['All', 'TLR', 'RLR', 'NLR', 'CLR'].map((f) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': f === 'All' ? 'true' : 'false' }, f);
      b.addEventListener('click', () => {
        famFilter = f;
        setPressed(famBtns, b);
        renderCards();
      });
      return b;
    });
    famBtnsWrap.append(...famBtns);
    famRow.append(famLabel, famBtnsWrap);

    const locRow = Site.h('div', { class: 'prr-filter-row' });
    const locLabel = Site.h('span', { class: 'prr-flabel' }, 'Compartment');
    const locBtnsWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Filter by cellular compartment' });
    const locBtns = ['All', 'Plasma membrane', 'Endolysosome', 'Cytoplasm'].map((l) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': l === 'All' ? 'true' : 'false' }, l);
      b.addEventListener('click', () => {
        locFilter = l;
        setPressed(locBtns, b);
        renderCards();
      });
      return b;
    });
    locBtnsWrap.append(...locBtns);
    locRow.append(locLabel, locBtnsWrap);

    const countEl = Site.h('p', { class: 'w-note prr-count', 'aria-live': 'polite' });
    const cardGrid = Site.h('div', { class: 'prr-grid' });
    explorePane.append(famRow, locRow, countEl, cardGrid);

    const renderCards = () => {
      const matches = PRRS.filter((p) => (famFilter === 'All' || p.fam === famFilter) && (locFilter === 'All' || p.loc === locFilter));
      countEl.textContent = `Showing ${matches.length} of ${PRRS.length} PRRs from Table 360-3 (◉ Plasma membrane · ◈ Endolysosome · ⬡ Cytoplasm).`;
      cardGrid.innerHTML = '';
      if (matches.length === 0) {
        cardGrid.append(Site.h('p', { class: 'w-note prr-empty' }, 'No PRRs in Table 360-3 combine that family and compartment. Try resetting one filter to All.'));
        return;
      }
      matches.forEach((p) => {
        const card = Site.h(
          'div',
          { class: 'prr-card', 'data-loc': p.loc.toLowerCase().replace(/\s+/g, '-') },
          Site.h('div', { class: 'prr-card-top' },
            Site.h('span', { class: 'prr-fam' }, p.fam),
            Site.h('span', { class: 'prr-loc' }, `${p.glyph} ${p.loc}`)
          ),
          Site.h('div', { class: 'prr-name' }, p.id),
          Site.h('div', { class: 'prr-detail' }, Site.h('strong', {}, 'Ligand: '), p.ligand),
          Site.h('div', { class: 'prr-detail' }, Site.h('strong', {}, 'Origin: '), p.origin)
        );
        cardGrid.append(card);
      });
    };

    /* Sort Check pane */
    const scoreLine = Site.h('p', { class: 'w-note prr-score', 'aria-live': 'polite' });
    const promptBox = Site.h('div', { class: 'w-out prr-prompt' });
    const locPickRow = Site.h('div', { class: 'prr-filter-row' });
    const locPickWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Choose compartment' });
    const famPickRow = Site.h('div', { class: 'prr-filter-row' });
    const famPickWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Choose PRR family' });
    const actionRow = Site.h('div', { class: 'prr-actions' });
    const checkBtn = Site.h('button', { type: 'button', class: 'btn primary' }, 'Check Classification');
    const nextBtn = Site.h('button', { type: 'button', class: 'btn' }, 'Next Ligand');
    const fbEl = Site.h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });

    const locPickBtns = ['Plasma membrane', 'Endolysosome', 'Cytoplasm'].map((l) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, l);
      b.addEventListener('click', () => {
        pickLoc = l;
        setPressed(locPickBtns, b);
      });
      return b;
    });
    const famPickBtns = ['TLR', 'RLR', 'NLR', 'CLR'].map((f) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, f);
      b.addEventListener('click', () => {
        pickFam = f;
        setPressed(famPickBtns, b);
      });
      return b;
    });

    locPickWrap.append(...locPickBtns);
    locPickRow.append(Site.h('span', { class: 'prr-flabel' }, '1. Compartment'), locPickWrap);
    famPickWrap.append(...famPickBtns);
    famPickRow.append(Site.h('span', { class: 'prr-flabel' }, '2. PRR Family'), famPickWrap);
    actionRow.append(checkBtn, nextBtn);
    sortPane.append(scoreLine, promptBox, locPickRow, famPickRow, actionRow, fbEl);

    const renderChallenge = () => {
      const c = CHALLENGES[qIdx];
      pickLoc = null;
      pickFam = null;
      locPickBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      famPickBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      fbEl.hidden = true;
      fbEl.className = 'w-feedback';
      fbEl.textContent = '';
      promptBox.innerHTML = '';
      promptBox.append(
        Site.h('span', { class: 'prr-flabel' }, `Ligand ${qIdx + 1} of ${CHALLENGES.length}`),
        Site.h('div', { class: 'w-big prr-q' }, c.prompt)
      );
      scoreLine.textContent = `Score: ${score} / ${attempted} exact classifications.`;
    };

    checkBtn.addEventListener('click', () => {
      const c = CHALLENGES[qIdx];
      if (!pickLoc || !pickFam) {
        fbEl.hidden = false;
        fbEl.className = 'w-feedback no';
        fbEl.textContent = 'Select both a cellular compartment and a PRR family first.';
        return;
      }
      const ok = pickLoc === c.loc && pickFam === c.fam;
      attempted += 1;
      if (ok) score += 1;
      fbEl.hidden = false;
      fbEl.className = ok ? 'w-feedback ok' : 'w-feedback no';
      fbEl.textContent = ok
        ? `Correct — ${c.loc} · ${c.fam}. ${c.ans}`
        : `Not quite (you picked ${pickLoc} · ${pickFam}). Answer: ${c.loc} · ${c.fam}. ${c.ans}`;
      scoreLine.textContent = `Score: ${score} / ${attempted} exact classifications.`;
    });

    nextBtn.addEventListener('click', () => {
      qIdx = (qIdx + 1) % CHALLENGES.length;
      renderChallenge();
    });

    btnExplore.addEventListener('click', () => {
      setPressed([btnExplore, btnSort], btnExplore);
      explorePane.hidden = false;
      sortPane.hidden = true;
    });
    btnSort.addEventListener('click', () => {
      setPressed([btnExplore, btnSort], btnSort);
      explorePane.hidden = true;
      sortPane.hidden = false;
      if (!promptBox.textContent) renderChallenge();
    });

    renderCards();
    renderChallenge();
  };

  /* =====================================================================
   * WIDGET 2: Interactive TLR Signaling Circuit (Figure 360-1)
   * ===================================================================== */
  const initTlrPathway = () => {
    const root = document.querySelector('#w-tlr-pathway .w-body');
    if (!root) return;

    const TLRS = {
      tlr4: {
        label: 'TLR4 (+ CD14)',
        comp: 'Plasma membrane',
        ligand: 'LPS (lipopolysaccharide)',
        adapters: 'MYD88 + TIRAP AND TRAM + TRIF',
        output: 'Inflammatory cytokines/chemokines (NF-κB/MAPK) + IFN-β (IRF3)',
        note: 'Uniquely engages BOTH the MYD88/TIRAP branch (via IRAK/TRAF-6 → MAPK & NF-κB) and the MYD88-independent TRAM/TRIF branch (driving IRF3 → IFN-β and late NF-κB).',
        nodes: ['n-tlr4', 'n-tirap', 'n-myd88', 'n-tram', 'n-trif', 'n-irak', 'n-mapk', 'n-nfkb', 'n-irf3', 'n-cyt', 'n-ifnb'],
        edges: ['e-tlr4-tirap', 'e-tirap-myd88', 'e-tlr4-tram', 'e-tram-trif', 'e-myd88-irak', 'e-irak-mapk', 'e-irak-nfkb', 'e-trif-irf3', 'e-trif-nfkb', 'e-nfkb-cyt', 'e-irf3-ifnb']
      },
      tlr2: {
        label: 'TLR1/2/6',
        comp: 'Plasma membrane',
        ligand: 'Triacylated lipopeptides (TLR2/1); diacylated lipopeptides (TLR2/6)',
        adapters: 'TIRAP + MYD88',
        output: 'Inflammatory cytokines and/or chemokines (NF-κB/MAPK)',
        note: 'The TLR2 subfamily (TLR1, TLR2, TLR6) partners with TIRAP and MYD88 to signal through IRAK and TRAF-6 to MAPK and NF-κB.',
        nodes: ['n-tlr2', 'n-tirap', 'n-myd88', 'n-irak', 'n-mapk', 'n-nfkb', 'n-cyt'],
        edges: ['e-tlr2-tirap', 'e-tirap-myd88', 'e-myd88-irak', 'e-irak-mapk', 'e-irak-nfkb', 'e-nfkb-cyt']
      },
      tlr5: {
        label: 'TLR5 / TLR10 / TLR11',
        comp: 'Plasma membrane',
        ligand: 'Flagellin (TLR5; Fig. 360-1 also labels TLR11 with flagellin, whereas Table 360-3 lists a protozoal profilin-like molecule); Unknown (TLR10)',
        adapters: 'MYD88',
        output: 'Inflammatory cytokines and/or chemokines (NF-κB/MAPK)',
        note: 'Signal through MYD88 (without TIRAP or TRIF in Fig. 360-1) to activate IRAK/TRAF-6, MAPK, and NF-κB.',
        nodes: ['n-tlr5', 'n-myd88', 'n-irak', 'n-mapk', 'n-nfkb', 'n-cyt'],
        edges: ['e-tlr5-myd88', 'e-myd88-irak', 'e-irak-mapk', 'e-irak-nfkb', 'e-nfkb-cyt']
      },
      tlr79: {
        label: 'TLR7/8 & TLR9',
        comp: 'Endosome',
        ligand: 'ssRNA (TLR7 or TLR8); CpG-DNA (TLR9)',
        adapters: 'MYD88',
        output: 'Inflammatory cytokines and/or chemokines (NF-κB/MAPK)',
        note: 'Endosomal nucleic-acid sensors that signal via MYD88 → IRAK/TRAF-6 → MAPK and NF-κB. Note Table 360-4: TLR7 GoF drives monogenic SLE 17.',
        nodes: ['n-tlr79', 'n-myd88', 'n-irak', 'n-mapk', 'n-nfkb', 'n-cyt'],
        edges: ['e-tlr79-myd88', 'e-myd88-irak', 'e-irak-mapk', 'e-irak-nfkb', 'e-nfkb-cyt']
      },
      tlr3: {
        label: 'TLR3',
        comp: 'Endosome',
        ligand: 'dsRNA (viral double-strand RNA)',
        adapters: 'TRIF ONLY (MYD88-independent)',
        output: 'IFN-β (IRF3) and inflammatory cytokines/chemokines (NF-κB)',
        note: 'The sole TLR exception: TLR3 does NOT engage MYD88. It signals exclusively via TRIF to drive IRF3 translocation (IFN-β) and NF-κB.',
        nodes: ['n-tlr3', 'n-trif', 'n-irf3', 'n-nfkb', 'n-ifnb', 'n-cyt'],
        edges: ['e-tlr3-trif', 'e-trif-irf3', 'e-trif-nfkb', 'e-irf3-ifnb', 'e-nfkb-cyt']
      }
    };

    root.innerHTML = '';

    const choices = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select TLR signaling pathway' });
    const btnMap = {};
    Object.entries(TLRS).forEach(([k, info]) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': k === 'tlr4' ? 'true' : 'false' }, info.label);
      b.addEventListener('click', () => select(k));
      btnMap[k] = b;
      choices.append(b);
    });

    /* Build responsive SVG schematic strictly with CSS vars */
    const svg = svgEl('svg', { class: 'w-svg tlr-svg', viewBox: '0 0 640 278', role: 'img', 'aria-label': 'Interactive TLR signaling schematic showing plasma membrane and endosomal sensors routing through TIRAP, MYD88, TRAM, and TRIF to NF-kappa B, MAPK, and IRF3.' });

    /* Compartment bands */
    svg.append(
      svgEl('rect', { x: 8, y: 8, width: 158, height: 154, rx: 2, class: 'tlr-band' }),
      svgEl('text', { x: 16, y: 24, class: 'tlr-band-label' }, 'PLASMA MEMBRANE'),
      svgEl('rect', { x: 8, y: 170, width: 158, height: 100, rx: 2, class: 'tlr-band' }),
      svgEl('text', { x: 16, y: 186, class: 'tlr-band-label' }, 'ENDOSOME'),
      svgEl('rect', { x: 472, y: 8, width: 160, height: 262, rx: 2, class: 'tlr-band tlr-nuc' }),
      svgEl('text', { x: 552, y: 24, 'text-anchor': 'middle', class: 'tlr-band-label' }, 'NUCLEUS (DASHED)')
    );

    const edges = [
      ['e-tlr4-tirap', 'M158 51 H188 V66 H204'],
      ['e-tlr2-tirap', 'M158 95 H188 V76 H204'],
      ['e-tlr4-tram', 'M158 56 H178 V200 H204'],
      ['e-tirap-myd88', 'M246 89 V108'],
      ['e-tlr5-myd88', 'M158 139 H188 V126 H204'],
      ['e-tlr79-myd88', 'M158 206 H192 V136 H204'],
      ['e-tram-trif', 'M246 218 V229'],
      ['e-tlr3-trif', 'M158 248 H204'],
      ['e-myd88-irak', 'M288 126 H316'],
      ['e-irak-mapk', 'M402 114 H424 V72 H436'],
      ['e-irak-nfkb', 'M402 134 H436'],
      ['e-trif-nfkb', 'M288 236 H414 V152 H436'],
      ['e-trif-irf3', 'M288 246 H436'],
      ['e-nfkb-cyt', 'M470 144 H488'],
      ['e-irf3-ifnb', 'M470 242 H488']
    ];
    const edgeEls = {};
    edges.forEach(([id, d]) => {
      const isDash = id === 'e-nfkb-cyt' || id === 'e-irf3-ifnb';
      const p = svgEl('path', { id, d, class: isDash ? 'tlr-edge tlr-dash' : 'tlr-edge' });
      edgeEls[id] = p;
      svg.append(p);
    });

    const nodeDefs = [
      { id: 'n-tlr4', x: 18, y: 34, w: 140, h: 34, t1: 'TLR4 (+ CD14)', t2: 'LPS', pick: 'tlr4' },
      { id: 'n-tlr2', x: 18, y: 78, w: 140, h: 34, t1: 'TLR1 / TLR2 / TLR6', t2: 'Lipopeptides', pick: 'tlr2' },
      { id: 'n-tlr5', x: 18, y: 122, w: 140, h: 34, t1: 'TLR5 · 10 · 11', t2: 'Flagellin / unknown', pick: 'tlr5' },
      { id: 'n-tlr79', x: 18, y: 192, w: 140, h: 30, t1: 'TLR7/8 · TLR9', t2: 'ssRNA / CpG-DNA', pick: 'tlr79' },
      { id: 'n-tlr3', x: 18, y: 230, w: 140, h: 32, t1: 'TLR3 (no MYD88)', t2: 'dsRNA', pick: 'tlr3' },
      { id: 'n-tirap', x: 204, y: 55, w: 84, h: 34, t1: 'TIRAP', t2: 'Adapter' },
      { id: 'n-myd88', x: 204, y: 108, w: 84, h: 36, t1: 'MYD88', t2: 'Adapter' },
      { id: 'n-tram', x: 204, y: 184, w: 84, h: 34, t1: 'TRAM', t2: 'Adapter' },
      { id: 'n-trif', x: 204, y: 228, w: 84, h: 34, t1: 'TRIF', t2: 'Adapter' },
      { id: 'n-irak', x: 316, y: 108, w: 70, h: 38, t1: 'IRAK /', t2: 'TRAF-6' },
      { id: 'n-mapk', x: 392, y: 52, w: 78, h: 38, t1: 'MAPK', t2: 'Signaling' },
      { id: 'n-nfkb', x: 392, y: 124, w: 78, h: 38, t1: 'NF-κB', t2: 'Factor' },
      { id: 'n-irf3', x: 392, y: 224, w: 78, h: 38, t1: 'IRF3', t2: 'Factor' },
      { id: 'n-cyt', x: 488, y: 118, w: 132, h: 52, t1: 'Inflammatory', t2: 'cytokines / chemokines' },
      { id: 'n-ifnb', x: 488, y: 218, w: 132, h: 48, t1: 'IFN-β', t2: 'Antiviral response' }
    ];

    edgeEls['e-irak-nfkb'].setAttribute('d', 'M351 146 V174 H431 V162');
    edgeEls['e-trif-nfkb'].setAttribute('d', 'M288 236 H376 V150 H392');
    edgeEls['e-trif-irf3'].setAttribute('d', 'M288 245 H392');
    edgeEls['e-irak-mapk'].setAttribute('d', 'M351 108 V71 H392');
    edgeEls['e-nfkb-cyt'].setAttribute('d', 'M470 143 H488');
    edgeEls['e-irf3-ifnb'].setAttribute('d', 'M470 242 H488');

    const nodeEls = {};
    nodeDefs.forEach((n) => {
      const g = svgEl('g', { class: 'tlr-node', id: n.id });
      g.append(
        svgEl('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 2 }),
        svgEl('text', { x: n.x + n.w / 2, y: n.y + (n.h < 34 ? 13 : 15), 'text-anchor': 'middle', class: 'tlr-t1' }, n.t1),
        svgEl('text', { x: n.x + n.w / 2, y: n.y + (n.h < 34 ? 25 : 28), 'text-anchor': 'middle', class: 'tlr-t2' }, n.t2)
      );
      nodeEls[n.id] = g;
      svg.append(g);
    });

    const readout = Site.h('div', { class: 'w-out tlr-readout', 'aria-live': 'polite' });
    root.append(choices, svg, readout);

    const select = (key) => {
      const info = TLRS[key];
      if (!info) return;
      Object.entries(btnMap).forEach(([k, b]) => b.setAttribute('aria-pressed', k === key ? 'true' : 'false'));
      Object.entries(nodeEls).forEach(([id, el]) => {
        el.classList.toggle('is-active', info.nodes.includes(id));
        el.classList.toggle('is-dim', !info.nodes.includes(id));
      });
      Object.entries(edgeEls).forEach(([id, el]) => {
        el.classList.toggle('is-active', info.edges.includes(id));
        el.classList.toggle('is-dim', !info.edges.includes(id));
      });
      readout.innerHTML = '';
      readout.append(
        Site.h('div', { class: 'w-big' }, `${info.label} · ${info.comp}`),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Ligand(s): '), info.ligand),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Adapter(s): '), info.adapters),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Output: '), info.output),
        Site.h('p', { class: 'w-note' }, info.note)
      );
    };

    select('tlr4');
  };

  /* =====================================================================
   * WIDGET 3: ILC Lineage & Adaptive Mirror Lab (Fig. 360-3 & Table 360-6)
   * ===================================================================== */
  const initIlcMatcher = () => {
    const root = document.querySelector('#w-ilc-matcher .w-body');
    if (!root) return;

    const ILCS = {
      nk: {
        name: 'NK Cell',
        tag: 'Type 1 Cytotoxic',
        tf: 'T-bet, Eomes (path: NFIL3 → Id2/TOX/TCF-1 → ETS1 → T-bet/Eomes)',
        path: ['CLP', 'CILP', 'NKP', 'NK'],
        nodes: ['i-clp', 'i-cilp', 'i-nkp', 'i-nk'],
        edges: ['ie-clp-cilp', 'ie-cilp-nkp', 'ie-nkp-nk'],
        mediators: 'IFN-γ, granzymes, perforin, TNF-α (Table 360-6 & Fig. 360-3B)',
        role: 'Kills intracellular pathogen-infected host cells (viruses) and tumor cells with low self-MHC class I; expresses inhibitory KIRs (ITIM) & activating receptors.',
        mirror: 'CD8+ cytotoxic T lymphocyte (CTL)'
      },
      ilc1: {
        name: 'ILC1',
        tag: 'Type 1 Helper-like',
        tf: 'T-bet, NFIL3, RUNX3 (plus Id2, TOX, TCF-1, GATA3, PLZF along CHILP → ILCP; human precursors also include non-ILCP origins)',
        path: ['CLP', 'CILP', 'CHILP', 'ILCP', 'ILC1'],
        nodes: ['i-clp', 'i-cilp', 'i-chilp', 'i-ilcp', 'i-ilc1'],
        edges: ['ie-clp-cilp', 'ie-cilp-chilp', 'ie-chilp-ilcp', 'ie-ilcp-ilc1'],
        mediators: 'IFN-γ (weakly cytotoxic per Table 360-6)',
        role: 'First line of defense against intracellular pathogens such as viruses, bacteria, and tumors; recruits CD4 TH1 T cells.',
        mirror: 'CD4+ TH1 lymphocyte'
      },
      ilc2: {
        name: 'ILC2',
        tag: 'Type 2 Immunity',
        tf: 'GATA3, RORα, Bcl11b (from ILCP)',
        path: ['CLP', 'CILP', 'CHILP', 'ILCP', 'ILC2'],
        nodes: ['i-clp', 'i-cilp', 'i-chilp', 'i-ilcp', 'i-ilc2'],
        edges: ['ie-clp-cilp', 'ie-cilp-chilp', 'ie-chilp-ilcp', 'ie-ilcp-ilc2'],
        mediators: 'IL-4, IL-5, IL-13, IL-9, amphiregulin (AREG)',
        role: 'Responds to large extracellular parasites/helminths and allergens; repairs damaged tissues via amphiregulin; recruits CD4 TH2 T cells.',
        mirror: 'CD4+ TH2 lymphocyte'
      },
      ilc3: {
        name: 'ILC3',
        tag: 'Type 3 Immunity',
        tf: 'RORγt, AHR (from ILCP)',
        path: ['CLP', 'CILP', 'CHILP', 'ILCP', 'ILC3'],
        nodes: ['i-clp', 'i-cilp', 'i-chilp', 'i-ilcp', 'i-ilc3'],
        edges: ['ie-clp-cilp', 'ie-cilp-chilp', 'ie-chilp-ilcp', 'ie-ilcp-ilc3'],
        mediators: 'IL-22, IL-17, GM-CSF, lymphotoxin',
        role: 'Combats extracellular bacteria and fungi and regulates gut microbiome tolerance (RORγt+ ILCs induce peripheral Tregs); recruits CD4 TH17 T cells.',
        mirror: 'CD4+ TH17 lymphocyte'
      },
      lti: {
        name: 'LTi Cell',
        tag: 'Lymphoid Organogenesis',
        tf: 'RORγt, TOX, Id2 (from LTiP)',
        path: ['CLP', 'CILP', 'CHILP', 'LTiP', 'LTi'],
        nodes: ['i-clp', 'i-cilp', 'i-chilp', 'i-ltip', 'i-lti'],
        edges: ['ie-clp-cilp', 'ie-cilp-chilp', 'ie-chilp-ltip', 'ie-ltip-lti'],
        mediators: 'RANK, lymphotoxin, TNF, IL-17, IL-22 (Fig. 360-3B)',
        role: 'Critical for formation of secondary lymphoid structures (lymph nodes and Peyer’s patches in the gut) during fetal development.',
        mirror: 'No direct CD4 subset mirror (organogenesis niche)'
      }
    };

    const SCENARIOS = [
      { text: 'During embryogenesis, stromal cues trigger lymph node and Peyer’s patch formation via lymphotoxin.', ans: 'lti', why: 'LTi cells (from CHILP → LTiP, dependent on RORγt) produce lymphotoxin for secondary lymphoid organogenesis.' },
      { text: 'A tumor cell loses surface HLA class I and is destroyed rapidly via perforin and granzymes without antibodies.', ans: 'nk', why: 'NK cells (from NKP, T-bet/Eomes) mirror CD8 CTLs and kill low–MHC class I targets when inhibitory KIR signals drop.' },
      { text: 'Large extracellular helminth triggers rapid IL-5/IL-13 secretion and amphiregulin-mediated tissue repair.', ans: 'ilc2', why: 'ILC2s (GATA3/RORα/Bcl11b) mirror CD4 TH2 cells, countering helminths/allergens and promoting repair via amphiregulin.' },
      { text: 'Extracellular bacteria and fungi at mucosal barriers trigger IL-17 and IL-22 secretion; also linked to peripheral Treg induction against commensals.', ans: 'ilc3', why: 'ILC3s (RORγt/AHR) mirror CD4 TH17 cells and defend against extracellular bacteria and fungi while helping maintain gut tolerance.' },
      { text: 'Tissue-resident, weakly cytotoxic lymphocyte produces IFN-γ as a first-line defense against intracellular viruses and recruits TH1 cells.', ans: 'ilc1', why: 'ILC1s (T-bet) mirror CD4 TH1 cells, secreting IFN-γ in response to intracellular pathogens and tumors.' }
    ];

    let sIdx = 0;

    root.innerHTML = '';

    const modeBar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'ILC lab mode' });
    const btnExplore = Site.h('button', { type: 'button', 'aria-pressed': 'true' }, 'Lineage Explorer');
    const btnQuiz = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, 'Scenario Sort');
    modeBar.append(btnExplore, btnQuiz);

    const explorePane = Site.h('div', { class: 'ilc-pane' });
    const quizPane = Site.h('div', { class: 'ilc-pane', hidden: true });
    root.append(modeBar, explorePane, quizPane);

    const selector = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select ILC lineage' });
    const selBtns = {};
    Object.entries(ILCS).forEach(([k, info]) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': k === 'nk' ? 'true' : 'false' }, info.name);
      b.addEventListener('click', () => selectIlc(k));
      selBtns[k] = b;
      selector.append(b);
    });

    const svg = svgEl('svg', { class: 'w-svg ilc-svg', viewBox: '0 0 620 156', role: 'img', 'aria-label': 'ILC differentiation tree from CLP through CILP to NKP (NK) and CHILP to LTiP (LTi) and ILCP (ILC1, ILC2, ILC3).' });
    const iEdges = [
      ['ie-clp-cilp', 'M76 78 H114'],
      ['ie-cilp-nkp', 'M184 68 H210 V32 H234'],
      ['ie-nkp-nk', 'M304 32 H486'],
      ['ie-cilp-chilp', 'M184 86 H210 V102 H234'],
      ['ie-chilp-ltip', 'M304 92 H334 V70 H358'],
      ['ie-ltip-lti', 'M428 70 H486'],
      ['ie-chilp-ilcp', 'M304 112 H334 V120 H358'],
      ['ie-ilcp-ilc1', 'M428 110 H456 V100 H486'],
      ['ie-ilcp-ilc2', 'M428 120 H486'],
      ['ie-ilcp-ilc3', 'M428 130 H456 V140 H486']
    ];
    const iEdgeEls = {};
    iEdges.forEach(([id, d]) => {
      const p = svgEl('path', { id, d, class: 'ilc-edge' });
      iEdgeEls[id] = p;
      svg.append(p);
    });

    const iNodes = [
      { id: 'i-clp', x: 10, y: 60, w: 66, h: 36, t: 'CLP' },
      { id: 'i-cilp', x: 114, y: 60, w: 70, h: 36, t: 'CILP' },
      { id: 'i-nkp', x: 234, y: 14, w: 70, h: 36, t: 'NKP' },
      { id: 'i-nk', x: 486, y: 14, w: 120, h: 34, t: 'NK Cell', pick: 'nk' },
      { id: 'i-chilp', x: 234, y: 84, w: 70, h: 36, t: 'CHILP' },
      { id: 'i-ltip', x: 358, y: 52, w: 70, h: 34, t: 'LTiP' },
      { id: 'i-lti', x: 486, y: 54, w: 120, h: 28, t: 'LTi Cell', pick: 'lti' },
      { id: 'i-ilcp', x: 358, y: 102, w: 70, h: 36, t: 'ILCP' },
      { id: 'i-ilc1', x: 486, y: 86, w: 120, h: 22, t: 'ILC1', pick: 'ilc1' },
      { id: 'i-ilc2', x: 486, y: 110, w: 120, h: 22, t: 'ILC2', pick: 'ilc2' },
      { id: 'i-ilc3', x: 486, y: 134, w: 120, h: 20, t: 'ILC3', pick: 'ilc3' }
    ];
    const iNodeEls = {};
    iNodes.forEach((n) => {
      const g = svgEl('g', { class: 'ilc-node', id: n.id });
      g.append(
        svgEl('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 2 }),
        svgEl('text', { x: n.x + n.w / 2, y: n.y + n.h / 2 + 4, 'text-anchor': 'middle', class: 'ilc-label' }, n.t)
      );
      iNodeEls[n.id] = g;
      svg.append(g);
    });

    const outBox = Site.h('div', { class: 'w-out ilc-readout', 'aria-live': 'polite' });
    const jumpNote = Site.h('p', { class: 'w-note' }, 'Full transcription factor cascade and effector diagram: ', Site.h('a', { href: '#fig-360-3' }, 'jump to Figure 360-3 below'), '.');
    explorePane.append(selector, svg, outBox, jumpNote);

    const selectIlc = (key) => {
      const info = ILCS[key];
      if (!info) return;
      Object.entries(selBtns).forEach(([k, b]) => b.setAttribute('aria-pressed', k === key ? 'true' : 'false'));
      Object.entries(iNodeEls).forEach(([id, el]) => {
        el.classList.toggle('is-active', info.nodes.includes(id));
        el.classList.toggle('is-dim', !info.nodes.includes(id));
      });
      Object.entries(iEdgeEls).forEach(([id, el]) => {
        el.classList.toggle('is-active', info.edges.includes(id));
        el.classList.toggle('is-dim', !info.edges.includes(id));
      });
      outBox.innerHTML = '';
      outBox.append(
        Site.h('div', { class: 'w-big' }, `${info.name} · ${info.tag}`),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Path (Fig. 360-3A): '), info.path.join(' → ')),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Transcription factors: '), info.tf),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Mediators: '), info.mediators),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Adaptive mirror: '), info.mirror),
        Site.h('p', { class: 'w-note' }, info.role)
      );
    };

    /* Scenario Sort pane */
    const sPrompt = Site.h('div', { class: 'w-out' });
    const sChoices = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Match scenario to ILC subset' });
    const sFb = Site.h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
    const sNext = Site.h('button', { type: 'button', class: 'btn' }, 'Next Scenario');
    const sBtns = Object.entries(ILCS).map(([k, info]) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, info.name);
      b.addEventListener('click', () => {
        setPressed(sBtns, b);
        const sc = SCENARIOS[sIdx];
        const ok = k === sc.ans;
        sFb.hidden = false;
        sFb.className = ok ? 'w-feedback ok' : 'w-feedback no';
        sFb.textContent = (ok ? 'Correct! ' : `Answer: ${ILCS[sc.ans].name}. `) + sc.why;
      });
      return b;
    });
    sChoices.append(...sBtns);
    quizPane.append(sPrompt, sChoices, sFb, Site.h('div', { class: 'prr-actions' }, sNext));

    const renderScenario = () => {
      const sc = SCENARIOS[sIdx];
      sBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      sFb.hidden = true;
      sPrompt.innerHTML = '';
      sPrompt.append(
        Site.h('span', { class: 'prr-flabel' }, `Scenario ${sIdx + 1} of ${SCENARIOS.length}`),
        Site.h('div', { class: 'w-big prr-q' }, sc.text)
      );
    };
    sNext.addEventListener('click', () => {
      sIdx = (sIdx + 1) % SCENARIOS.length;
      renderScenario();
    });

    btnExplore.addEventListener('click', () => {
      setPressed([btnExplore, btnQuiz], btnExplore);
      explorePane.hidden = false;
      quizPane.hidden = true;
    });
    btnQuiz.addEventListener('click', () => {
      setPressed([btnExplore, btnQuiz], btnQuiz);
      explorePane.hidden = true;
      quizPane.hidden = false;
    });

    selectIlc('nk');
    renderScenario();
  };

  /* =====================================================================
   * WIDGET 4: Complement Pathway Convergence Circuit
   * ===================================================================== */
  const initComplementCascade = () => {
    const root = document.querySelector('#w-complement-cascade .w-body');
    if (!root) return;

    const ARMS = {
      classic: {
        title: 'Classic Activation Pathway',
        trigger: 'Antigen/antibody immune complexes binding to C1q',
        steps: 'Immune complex → C1q, C1r, C1s → C4, C2 → C3 cleavage → C5–C9 (MAC)',
        link: 'Links the innate and adaptive immune systems via specific antibody in the immune complex.',
        nodes: ['c-classic', 'c-c3', 'c-mac', 'c-out-clr', 'c-out-inf', 'c-out-lys'],
        edges: ['ce-classic-c3', 'ce-c3-mac', 'ce-mac-clr', 'ce-mac-inf', 'ce-mac-lys']
      },
      mbl: {
        title: 'MBL (Collectin) Activation Pathway',
        trigger: 'Microbes with terminal mannose groups (bacteria & viruses)',
        steps: 'Mannose surface → MBL + MASP1 & MASP2 → C4 activation → C3 cleavage → C5–C9 (MAC)',
        link: 'Substitutes MBL-associated serine proteases (MASPs) 1 and 2 for C1q, C1r, and C1s to activate C4.',
        nodes: ['c-mbl', 'c-c3', 'c-mac', 'c-out-clr', 'c-out-inf', 'c-out-lys'],
        edges: ['ce-mbl-c3', 'ce-c3-mac', 'ce-mac-clr', 'ce-mac-inf', 'ce-mac-lys']
      },
      alt: {
        title: 'Alternative Activation Pathway',
        trigger: 'Microbes, “altered self” (tumor cells), or IgA (IgA nephropathy)',
        steps: 'Direct C3 binding → Factor D, C3, & Factor B → C3 cleavage → C5–C9 (MAC)',
        link: 'Antibody-independent initiation; in IgA nephropathy, IgA activates this pathway, causing glomerular damage and decreased renal function.',
        nodes: ['c-alt', 'c-c3', 'c-mac', 'c-out-clr', 'c-out-inf', 'c-out-lys'],
        edges: ['ce-alt-c3', 'ce-c3-mac', 'ce-mac-clr', 'ce-mac-inf', 'ce-mac-lys']
      },
      terminal: {
        title: 'Final Common Terminal Pathway (MAC)',
        trigger: 'C3 cleavage from ANY of the three initiating pathways',
        steps: 'C3 cleavage → C5 → C6 → C7 → C8 → C9 (Membrane Attack Complex)',
        link: 'Physically inserts into target cell or bacterial membranes and lyses them.',
        nodes: ['c-c3', 'c-mac', 'c-out-lys'],
        edges: ['ce-c3-mac', 'ce-mac-lys']
      },
      opsonize: {
        title: 'Consequence 1 · Clearance & Opsonization',
        trigger: 'Cleavage products: C1q, C4, C3',
        steps: 'Target surface coating (antibody + C3 fragments) → phagocytosis',
        link: 'Facilitates microbe or damaged cell clearance; neutrophils bind C3b via CD35.',
        nodes: ['c-c3', 'c-out-clr'],
        edges: ['ce-mac-clr']
      },
      inflam: {
        title: 'Consequence 2 · Inflammation (Anaphylatoxins)',
        trigger: 'Cleavage products: C3a, C5a',
        steps: 'Anaphylatoxin release → basophil/granulocyte activation & inflammatory amplification',
        link: 'Basophils express surface receptors for C3a and C5a, directly effecting mediator release.',
        nodes: ['c-c3', 'c-mac', 'c-out-inf'],
        edges: ['ce-c3-mac', 'ce-mac-inf']
      }
    };

    const TRIGGERS = [
      { prompt: 'Glomerular IgA deposits in IgA nephropathy', ans: 'alt', why: 'IgA activates the alternative complement pathway (factor D, C3, factor B).' },
      { prompt: 'Terminal mannose residues on bacteria or viruses', ans: 'mbl', why: 'Mannose-binding lectin (MBL) uses MASP1 and MASP2 instead of C1q/r/s to activate C4.' },
      { prompt: 'Circulating antigen/antibody immune complexes', ans: 'classic', why: 'Immune complexes bind C1q to initiate the classic pathway (C1, C4, C2 → C3).' }
    ];

    let tIdx = 0;

    root.innerHTML = '';

    const bar = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Inspect complement pathway or consequence' });
    const btnMap = {};
    [
      ['classic', 'Classic (C1q)'],
      ['mbl', 'MBL (MASP1/2)'],
      ['alt', 'Alternative (B/D)'],
      ['terminal', 'Terminal (C5–C9)'],
      ['opsonize', 'Clearance (C1q/C4/C3)'],
      ['inflam', 'Inflammation (C3a/C5a)']
    ].forEach(([k, label]) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': k === 'classic' ? 'true' : 'false' }, label);
      b.addEventListener('click', () => selectArm(k));
      btnMap[k] = b;
      bar.append(b);
    });

    const svg = svgEl('svg', { class: 'w-svg comp-svg', viewBox: '0 0 600 248', role: 'img', 'aria-label': 'Complement pathway convergence schematic showing Classic, MBL, and Alternative pathways converging on C3 cleavage and C5-C9 membrane attack complex.' });
    const cEdges = [
      ['ce-classic-c3', 'M98 62 V84 H300 V94'],
      ['ce-mbl-c3', 'M300 62 V94'],
      ['ce-alt-c3', 'M502 62 V84 H300 V94'],
      ['ce-c3-mac', 'M300 134 V150'],
      ['ce-mac-clr', 'M220 134 H98 V192'],
      ['ce-mac-inf', 'M300 184 V192'],
      ['ce-mac-lys', 'M380 184 H502 V192']
    ];
    const cEdgeEls = {};
    cEdges.forEach(([id, d]) => {
      const p = svgEl('path', { id, d, class: 'comp-edge' });
      cEdgeEls[id] = p;
      svg.append(p);
    });

    const cNodes = [
      { id: 'c-classic', x: 14, y: 12, w: 168, h: 50, t1: 'CLASSIC PATHWAY', t2: 'Immune complex → C1q, C4, C2', pick: 'classic' },
      { id: 'c-mbl', x: 216, y: 12, w: 168, h: 50, t1: 'MBL PATHWAY', t2: 'Mannose → MASP1/2 → C4', pick: 'mbl' },
      { id: 'c-alt', x: 418, y: 12, w: 168, h: 50, t1: 'ALTERNATIVE PATHWAY', t2: 'Microbe/IgA → B, D, C3', pick: 'alt' },
      { id: 'c-c3', x: 170, y: 94, w: 260, h: 40, t1: 'C3 CLEAVAGE & ACTIVATION', t2: 'Central convergence hub (all 3 arms)' },
      { id: 'c-mac', x: 150, y: 150, w: 300, h: 34, t1: 'TERMINAL: C5 → C6 → C7 → C8 → C9 (MAC)', t2: '', pick: 'terminal' },
      { id: 'c-out-clr', x: 14, y: 192, w: 168, h: 46, t1: 'CLEARANCE', t2: 'C1q, C4, C3 opsonization', pick: 'opsonize' },
      { id: 'c-out-inf', x: 216, y: 192, w: 168, h: 46, t1: 'INFLAMMATION', t2: 'Anaphylatoxins C3a, C5a', pick: 'inflam' },
      { id: 'c-out-lys', x: 418, y: 192, w: 168, h: 46, t1: 'LYSIS', t2: 'Membrane attack complex', pick: 'terminal' }
    ];
    const cNodeEls = {};
    cNodes.forEach((n) => {
      const g = svgEl('g', { class: 'comp-node', id: n.id });
      g.append(svgEl('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 2 }));
      if (n.t2) {
        g.append(
          svgEl('text', { x: n.x + n.w / 2, y: n.y + 20, 'text-anchor': 'middle', class: 'comp-t1' }, n.t1),
          svgEl('text', { x: n.x + n.w / 2, y: n.y + 36, 'text-anchor': 'middle', class: 'comp-t2' }, n.t2)
        );
      } else {
        g.append(svgEl('text', { x: n.x + n.w / 2, y: n.y + 21, 'text-anchor': 'middle', class: 'comp-t1' }, n.t1));
      }
      cNodeEls[n.id] = g;
      svg.append(g);
    });

    const outBox = Site.h('div', { class: 'w-out tlr-readout', 'aria-live': 'polite' });

    /* Mini trigger check */
    const checkBox = Site.h('div', { class: 'comp-check' });
    const trigLabel = Site.h('p', { class: 'tlr-meta' });
    const trigBtnsWrap = Site.h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Guess initiating complement pathway' });
    const trigFb = Site.h('div', { class: 'w-feedback', hidden: true, 'aria-live': 'polite' });
    const trigNext = Site.h('button', { type: 'button', class: 'btn' }, 'Next Trigger');
    const trigBtns = [
      ['classic', 'Classic'],
      ['mbl', 'MBL'],
      ['alt', 'Alternative']
    ].map(([k, lbl]) => {
      const b = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, lbl);
      b.addEventListener('click', () => {
        setPressed(trigBtns, b);
        const tr = TRIGGERS[tIdx];
        const ok = k === tr.ans;
        trigFb.hidden = false;
        trigFb.className = ok ? 'w-feedback ok' : 'w-feedback no';
        trigFb.textContent = (ok ? 'Correct — ' : `Not quite (answer: ${ARMS[tr.ans].title}). `) + tr.why;
        selectArm(tr.ans);
      });
      return b;
    });
    trigBtnsWrap.append(...trigBtns);
    checkBox.append(
      Site.h('span', { class: 'prr-flabel' }, 'Quick Trigger Check'),
      trigLabel,
      trigBtnsWrap,
      trigFb,
      Site.h('div', { class: 'prr-actions' }, trigNext)
    );

    const renderTrigger = () => {
      const tr = TRIGGERS[tIdx];
      trigBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      trigFb.hidden = true;
      trigLabel.innerHTML = '';
      trigLabel.append(Site.h('strong', {}, `Trigger ${tIdx + 1}/${TRIGGERS.length}: `), tr.prompt);
    };
    trigNext.addEventListener('click', () => {
      tIdx = (tIdx + 1) % TRIGGERS.length;
      renderTrigger();
    });

    const selectArm = (key) => {
      const info = ARMS[key];
      if (!info) return;
      Object.entries(btnMap).forEach(([k, b]) => b.setAttribute('aria-pressed', k === key ? 'true' : 'false'));
      Object.entries(cNodeEls).forEach(([id, el]) => {
        el.classList.toggle('is-active', info.nodes.includes(id));
        el.classList.toggle('is-dim', !info.nodes.includes(id));
      });
      Object.entries(cEdgeEls).forEach(([id, el]) => {
        el.classList.toggle('is-active', info.edges.includes(id));
        el.classList.toggle('is-dim', !info.edges.includes(id));
      });
      outBox.innerHTML = '';
      outBox.append(
        Site.h('div', { class: 'w-big' }, info.title),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Initiator / Effectors: '), info.trigger),
        Site.h('p', { class: 'tlr-meta' }, Site.h('strong', {}, 'Cascade: '), info.steps),
        Site.h('p', { class: 'w-note' }, info.link)
      );
    };

    root.append(bar, svg, outBox, checkBox);
    selectArm('classic');
    renderTrigger();
  };

  initPrrMatcher();
  initTlrPathway();
  initIlcMatcher();
  initComplementCascade();
});
