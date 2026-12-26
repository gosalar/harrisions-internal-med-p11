/* Widgets for ch362-s1: Primary Immune Deficiency Diseases */
Site.ready(() => {
  'use strict';

  const makeEl = (tag, attrs, ...kids) => Site.h(tag, attrs || {}, ...kids);

  /* =====================================================================
     Widget 1: Infection Pattern -> Immune Arm & First-Line Tests
     ===================================================================== */
  (function initWorkupMatcher() {
    const body = document.querySelector('#w-workup-matcher .w-body');
    if (!body) return;

    const patterns = [
      {
        id: 'resp',
        label: 'Respiratory (bronchi, sinuses)',
        arm: 'Defective antibody response (B-cell ID)',
        clue: 'Recurrent infections of the bronchi and sinuses mostly suggest impaired humoral immunity.',
        tests: [
          'Serum immunoglobulin levels: IgG, IgA, IgM (Table 362-2)',
          'Lymphocyte phenotype: T and B lymphocyte counts (for agammaglobulinemia)',
          'Personal & multi-generation family history + lymphoid organ exam'
        ],
        next: 'Proceed to specific testing—notably gene panel resequencing and/or whole exome/genome sequencing—for definitive diagnosis.'
      },
      {
        id: 'invasive',
        label: 'Invasive bacterial infections',
        arm: 'Complement, innate signaling, asplenia, or antibody defect',
        clue: 'Invasive bacterial infections span four mechanisms: complement deficiencies, innate signaling defects (e.g., IRAK4/MYD88), asplenia, or defective antibody responses.',
        tests: [
          'CH50 and AP50 (classic and alternative complement pathways)',
          'Blood smear for Howell-Jolly bodies + abdominal ultrasonography (spleen size)',
          'Serum IgG, IgA, IgM and lymphocyte phenotyping'
        ],
        next: 'If conventional PID screening is unrevealing in early-onset S. pneumoniae/S. aureus sepsis, evaluate IRAK4/MYD88 or NEMO/IKK-γ via genetic testing.'
      },
      {
        id: 'tcell',
        label: 'Viral / Candida / opportunistic',
        arm: 'Impaired T-cell immunity',
        clue: 'Viral infections, recurrent Candida infections, and opportunistic infections generally point to impaired T-cell immunity (e.g., SCID, DiGeorge’s syndrome).',
        tests: [
          'Age-adjusted lymphocyte count (normal <3 mo: 3000–9000/μL; adults: 1500–2500/μL)',
          'Lymphocyte phenotype (T and B lymphocyte counts) and serum IgE',
          'Chest x-ray: thymic shadow (SCID, DiGeorge’s) and costochondral junctions (ADA deficiency)'
        ],
        next: 'Note Table 362-2 eosinophilia clue for WAS and hyper-IgE syndrome, and bone x-ray metaphyseal ends for cartilage hair hypoplasia.'
      },
      {
        id: 'abscess',
        label: 'Skin & deep-seated abscesses',
        arm: 'Innate immune defect (e.g., CGD) or AD hyper-IgE',
        clue: 'Skin infections (such as folliculitis) and deep-seated abscesses primarily reflect innate immune defects such as CGD, though AD hyper-IgE syndrome can also present this way.',
        tests: [
          'Dihydrorhodamine fluorescence (DHR) or nitroblue tetrazolium (NBT) assay (ROS by PMNs)',
          'Serum IgE and CBC differential for eosinophilia (hyper-IgE syndrome, WAS)'
        ],
        next: 'Confirm genetic defect (gp91phox, p22phox, p47phox, p67phox, p40phox, or CYBC1 in CGD) and screen for sterile obstructive granulomas.'
      },
      {
        id: 'nopuss',
        label: 'Pus-free tissue infections',
        arm: 'SCN vs LAD (separate immediately on CBC)',
        clue: 'Absence of pus is a hallmark of both SCN (neutrophil production/survival block) and LAD (neutrophil trafficking/adhesion block).',
        tests: [
          'CBC neutrophil count: ↓ (<500 PMN/μL) in SCN vs ↑↑ (>30,000/μL) in LAD',
          'Bone marrow exam in SCN (promyelocytic arrest)',
          'Immunofluorescence and functional β2 integrin assays in LAD'
        ],
        next: 'Delayed umbilical cord loss, poor wound healing, or bleeding (LAD III) points to LAD; 3-week periodicity suggests cyclic ELANE-related SCN.'
      }
    ];

    body.innerHTML = '';

    const grid = makeEl('div', { class: 'w-grid' });
    const left = makeEl('div');
    const choices = makeEl('div', { class: 'w-choices', role: 'group', 'aria-label': 'Clinical infection pattern' });
    const right = makeEl('div', { class: 'w-out', 'aria-live': 'polite' });

    const armTag = makeEl('span', { class: 'tag wm-tag' });
    const armTitle = makeEl('div', { class: 'w-big wm-title' });
    const clueP = makeEl('p', { class: 'wm-clue' });
    const listHead = makeEl('p', { class: 'wm-subhead' }, 'Priority Table 362-2 / initial evaluation:');
    const ul = makeEl('ul', { class: 'wm-list' });
    const nextP = makeEl('p', { class: 'w-note wm-next' });

    right.append(armTag, armTitle, clueP, listHead, ul, nextP);

    const buttons = [];
    const render = (id) => {
      const p = patterns.find((x) => x.id === id) || patterns[0];
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.dataset.id === p.id ? 'true' : 'false');
      });
      armTag.textContent = 'Suspected Defect Arm';
      armTitle.textContent = p.arm;
      clueP.textContent = p.clue;
      ul.innerHTML = '';
      p.tests.forEach((t) => ul.append(makeEl('li', null, t)));
      nextP.textContent = p.next;
    };

    patterns.forEach((p) => {
      const btn = makeEl('button', { type: 'button', 'data-id': p.id, 'aria-pressed': 'false' }, p.label);
      btn.addEventListener('click', () => render(p.id));
      buttons.push(btn);
      choices.append(btn);
    });

    left.append(
      makeEl('p', { class: 'w-note' }, 'Choose the dominant clinical pattern to match the suspected arm and Table 362-2 screening panel:'),
      choices
    );
    grid.append(left, right);
    body.append(grid);
    render(patterns[0].id);
  })();

  /* =====================================================================
     Widget 2: Myeloid Differentiation & Blockade Atlas (mirrors Fig 362-1)
     ===================================================================== */
  (function initPhagocyteAtlas() {
    const body = document.querySelector('#w-phagocyte-atlas .w-body');
    if (!body) return;

    const nodes = [
      {
        id: 'scn',
        label: 'SCN',
        full: 'Severe Congenital Neutropenia (SCN)',
        zone: 'Bone Marrow · Promyelocyte → Myelocyte',
        genes: 'AD (most frequent), AR, XL; 21 genes including ELANE (50%), GFI1, HAX1; gain-of-function WASP (X-linked + monocytopenia)',
        clue: 'PMN <500/μL (may cycle every 3 weeks), interface bacterial & visceral fungal infections, absence of pus.',
        dx: 'Bone marrow examination showing block at the promyelocytic stage; genetic testing.',
        tx: 'Hygiene/dental care, TMP/SMX prophylaxis, SC G-CSF (watch for ELANE refractoriness → HSCT and AML risk via somatic G-CSFR mutation).',
        prompt: 'Infant with <500 PMN/μL, oral ulcers, rapidly spreading pus-free cellulitis, and promyelocytic arrest on bone marrow exam.'
      },
      {
        id: 'whim',
        label: 'WHIM',
        full: 'WHIM Syndrome (SCN with migration defect)',
        zone: 'Bone Marrow → Blood release',
        genes: 'Gain-of-function mutation of chemokine receptor CXCR4 (moesin deficiency is another SCN-with-migration defect).',
        clue: 'Warts, hypogammaglobulinemia, infections, and myelokathexis (neutrophil migration/release defect).',
        dx: 'Clinical triad + neutropenia/myelokathexis and CXCR4 genetic testing.',
        tx: 'Part of the spectrum of SCN conditions associated with additional leukocyte migration defects.',
        prompt: 'Neutropenia paired with warts, hypogammaglobulinemia, myelokathexis, and a gain-of-function CXCR4 mutation.'
      },
      {
        id: 'gata2',
        label: 'GATA2',
        full: 'GATA2 Deficiency (DCML / mono-MAC)',
        zone: 'Blood / Tissue · Monocyte → Dendritic cell arm',
        genes: 'Dominant mutation in transcription factor GATA2.',
        clue: 'Monocytopenia with DC, B, and NK deficiency; nontuberculous mycobacteria, viral & bacterial infections; lymphedema, MDS, and AML.',
        dx: 'Lymphoid/monocyte phenotyping and GATA2 sequencing.',
        tx: 'HSCT indicated because of life-threatening infections and malignant (MDS/AML) risk.',
        prompt: 'Monocytopenia with absent dendritic, B, and NK cells, lymphedema, and evolving myelodysplasia / AML.'
      },
      {
        id: 'lad',
        label: 'LAD I–III',
        full: 'Leukocyte Adhesion Deficiency (LAD I, II, III)',
        zone: 'Blood → Tissue · Adhesion & Migration',
        genes: 'Autosomal recessive: LAD I (β2 integrin), LAD II (fucose transporter / selectin rolling), LAD III (kindlin / Fermt 3 integrin affinity).',
        clue: 'Pus-free infections, delayed umbilical cord loss, impaired wound healing, massive hyperleukocytosis (>30,000/μL granulocytes); bleeding in LAD III.',
        dx: 'Immunofluorescence and functional assays for β2 integrin.',
        tx: 'HSCT for severe forms (gene therapy under study); anti-IL-17A antibody mitigates inflammation.',
        prompt: 'Pus-free skin infection, delayed umbilical cord loss, granulocytes >30,000/μL, and mucosal bleeding.'
      },
      {
        id: 'cgd',
        label: 'CGD',
        full: 'Chronic Granulomatous Disease (CGD)',
        zone: 'Tissue · Phagocytosis → ROS Killing (PMN & Macrophage)',
        genes: '~70% XL recessive, ~30% autosomal; NADPH oxidase (gp91phox, p22phox), adapters (p47phox, p67phox, p40phox), or CYBC1.',
        clue: 'Catalase-positive bacteria (S. aureus, Serratia), B. cepacia, Aspergillus; deep abscesses + sterile obstructive granulomas (bladder, pylorus, colitis).',
        dx: 'DHR fluorescence or NBT assay showing absent/low ROS production by PMNs/monocytes.',
        tx: 'TMP/SMX + daily itraconazole prophylaxis; antibiotics + glucocorticoids for liver abscesses; HSCT curative (case-by-case).',
        prompt: 'Deep hepatic abscess from Serratia/S. aureus, Aspergillus pneumonia, and bladder-obstructing sterile granulomas.'
      },
      {
        id: 'msmd',
        label: 'MSMD',
        full: 'Mendelian Susceptibility to Mycobacterial Disease (MSMD)',
        zone: 'Tissue · Macrophage Intracellular Killing (IFN-γ axis)',
        genes: 'Dominant or recessive: IL-12p40, IL-12R β1/β2, IFN-γ R1/R2, TYK2, STAT1, IRF8, ISG515 (printed typo for ISG15; see Correction).',
        clue: 'Narrow vulnerability to tuberculous and nontuberculous mycobacteria; also Salmonella (especially IL-12/IL-12R defects).',
        dx: 'Suspect in any persistent mycobacterial infection; genetic evaluation of IL-12–IFN-γ axis.',
        tx: 'IFN-γ may bypass IL-12/IL-12R deficiency; HSCT for the most severe cases (e.g., complete IFN-γR deficiency).',
        prompt: 'Selective disseminated nontuberculous mycobacteria and recurrent Salmonella with normal DHR and CBC.'
      }
    ];

    const svgNS = 'http://www.w3.org/2000/svg';
    const sv = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      if (attrs) Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
      if (text !== undefined) el.textContent = text;
      return el;
    };

    body.innerHTML = '';

    let mode = 'explore';
    let selectedId = 'scn';
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = {};

    // Top mode switch
    const modeRow = makeEl('div', { class: 'w-choices pa-modes', role: 'group', 'aria-label': 'Atlas mode' });
    const btnExplore = makeEl('button', { type: 'button', 'aria-pressed': 'true' }, 'Explore Pathway');
    const btnChallenge = makeEl('button', { type: 'button', 'aria-pressed': 'false' }, 'Pinpoint the Block (0/6)');
    modeRow.append(btnExplore, btnChallenge);

    // SVG schematic
    const svg = sv('svg', {
      class: 'w-svg pa-svg',
      viewBox: '0 0 680 264',
      role: 'img',
      'aria-label': 'Interactive schematic of phagocyte differentiation across Bone Marrow, Blood, and Tissue with six PID blockade positions.'
    });

    // Three compartment backgrounds
    svg.append(
      sv('rect', { x: 4, y: 4, width: 274, height: 256, fill: 'var(--warn-soft)', stroke: 'var(--line)', 'stroke-width': 1 }),
      sv('rect', { x: 280, y: 4, width: 108, height: 256, fill: 'var(--bad-soft)', stroke: 'var(--line)', 'stroke-width': 1 }),
      sv('rect', { x: 390, y: 4, width: 286, height: 256, fill: 'var(--accent-soft)', stroke: 'var(--line)', 'stroke-width': 1 }),
      sv('text', { x: 141, y: 24, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--ink)' }, 'Bone Marrow'),
      sv('text', { x: 334, y: 24, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--ink)' }, 'Blood'),
      sv('text', { x: 533, y: 24, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--ink)' }, 'Tissue')
    );

    const drawCell = (cx, cy, r, label, sub) => {
      svg.append(sv('circle', { cx, cy, r, fill: 'var(--surface)', stroke: 'var(--line-strong)', 'stroke-width': 1.5 }));
      if (sub) {
        svg.append(
          sv('text', { x: cx, y: cy - 3, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 600, fill: 'var(--ink)' }, label),
          sv('text', { x: cx, y: cy + 9, 'text-anchor': 'middle', 'font-size': 9.5, fill: 'var(--ink-soft)' }, sub)
        );
      } else {
        svg.append(sv('text', { x: cx, y: cy + 4, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 600, fill: 'var(--ink)' }, label));
      }
    };

    // Connecting arrows
    const arrow = (d) => svg.append(sv('path', { d, fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 1.6 }));
    arrow('M52 126 H64');
    arrow('M100 126 H112');
    arrow('M148 110 L162 78 H168');
    arrow('M148 142 L162 182 H168');
    arrow('M196 78 H212');
    arrow('M240 78 H258');
    arrow('M286 78 H312');
    arrow('M358 78 H420'); // Adhesion/Migration
    arrow('M482 78 H564'); // Phagocytosis -> Killing (PMN)
    arrow('M204 182 H242');
    arrow('M276 182 H310');
    arrow('M358 176 L418 150'); // Monocyte -> DC
    arrow('M358 190 L418 214'); // Monocyte -> Macrophage
    arrow('M482 214 H564'); // Macrophage killing

    // Cells
    drawCell(34, 126, 18, 'HSC');
    drawCell(82, 126, 18, 'CMP');
    drawCell(130, 126, 18, 'GM', 'prog');
    drawCell(182, 78, 16, 'MB');
    drawCell(226, 78, 17, 'Pro', 'myelo');
    drawCell(272, 78, 16, 'myelo');
    drawCell(334, 78, 22, 'PMN');
    drawCell(452, 78, 28, 'Phago-', 'cytosis');
    drawCell(596, 78, 30, 'Killing', 'ROS');

    drawCell(186, 182, 17, 'Mono', 'blast');
    drawCell(259, 182, 17, 'Pro', 'mono');
    drawCell(334, 182, 24, 'Mono-', 'cyte');
    svg.append(
      sv('rect', { x: 422, y: 132, width: 108, height: 28, rx: 2, fill: 'var(--surface)', stroke: 'var(--line-strong)', 'stroke-width': 1.2 }),
      sv('text', { x: 476, y: 150, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 600, fill: 'var(--ink)' }, 'Dendritic cells')
    );
    drawCell(452, 214, 28, 'Macro-', 'phage');
    drawCell(596, 214, 30, 'Killing', 'ROS');

    // Labels for arrows
    svg.append(
      sv('text', { x: 392, y: 66, 'text-anchor': 'middle', 'font-size': 9.5, 'font-weight': 600, fill: 'var(--ink-soft)' }, 'Adhesion'),
      sv('text', { x: 392, y: 94, 'text-anchor': 'middle', 'font-size': 9.5, 'font-weight': 600, fill: 'var(--ink-soft)' }, 'Migration')
    );

    // Interactive PID blockade markers (clickable rects inside SVG)
    const pinDefs = [
      { id: 'scn', x: 205, y: 108, w: 42, h: 20, bar: 'M247 64 V92' },
      { id: 'whim', x: 251, y: 108, w: 42, h: 20, bar: 'M293 64 V92' },
      { id: 'lad', x: 368, y: 108, w: 42, h: 20, bar: 'M368 64 V92' },
      { id: 'gata2', x: 398, y: 162, w: 50, h: 20, bar: 'M394 148 V164' },
      { id: 'cgd', x: 502, y: 108, w: 42, h: 20, bar: 'M511 64 V92 M511 200 V228' },
      { id: 'msmd', x: 502, y: 234, w: 46, h: 20, bar: 'M511 200 V228' }
    ];

    const pinEls = {};
    pinDefs.forEach((p) => {
      const node = nodes.find((n) => n.id === p.id);
      const g = sv('g', { class: 'pa-pin' });
      const barPath = sv('path', { d: p.bar, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.4 });
      const rect = sv('rect', { x: p.x, y: p.y, width: p.w, height: p.h, rx: 2, fill: 'var(--surface)', stroke: 'var(--line-strong)', 'stroke-width': 1.5 });
      const txt = sv('text', { x: p.x + p.w / 2, y: p.y + 13.5, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, fill: 'var(--ink)' }, p.id === 'lad' ? 'LAD' : p.id.toUpperCase());
      g.append(barPath, rect, txt);
      const activate = () => handlePick(p.id);
      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
      svg.append(g);
      pinEls[p.id] = { g, rect, txt, barPath };
    });

    // Accessible button strip below SVG (guarantees ≥44px touch targets!)
    const chipRow = makeEl('div', { class: 'w-choices pa-chips', role: 'group', 'aria-label': 'Select PID blockade node' });
    const chips = {};
    nodes.forEach((n) => {
      const b = makeEl('button', { type: 'button', 'aria-pressed': 'false' }, n.label);
      b.addEventListener('click', () => handlePick(n.id));
      chips[n.id] = b;
      chipRow.append(b);
    });

    const panel = makeEl('div', { class: 'w-out pa-panel', 'aria-live': 'polite' });

    const updateHighlight = (activeId, statusMap) => {
      nodes.forEach((n) => {
        const isSel = mode === 'explore' ? n.id === activeId : Boolean(statusMap && statusMap[n.id]);
        const p = pinEls[n.id];
        if (mode === 'explore') {
          p.rect.setAttribute('fill', n.id === activeId ? 'var(--accent)' : 'var(--surface)');
          p.rect.setAttribute('stroke', n.id === activeId ? 'var(--accent)' : 'var(--line-strong)');
          p.rect.setAttribute('stroke-width', n.id === activeId ? '2.2' : '1.4');
          p.txt.setAttribute('fill', n.id === activeId ? 'var(--on-accent)' : 'var(--ink)');
          p.barPath.setAttribute('stroke', n.id === activeId ? 'var(--accent)' : 'var(--ink-soft)');
          chips[n.id].setAttribute('aria-pressed', n.id === activeId ? 'true' : 'false');
        } else {
          const st = statusMap ? statusMap[n.id] : null;
          p.rect.setAttribute('fill', st === 'ok' ? 'var(--good)' : st === 'no' ? 'var(--bad)' : 'var(--surface)');
          p.rect.setAttribute('stroke', st === 'ok' ? 'var(--good)' : st === 'no' ? 'var(--bad)' : 'var(--line-strong)');
          p.txt.setAttribute('fill', st ? 'var(--on-accent)' : 'var(--ink)');
          p.barPath.setAttribute('stroke', st === 'ok' ? 'var(--good)' : 'var(--ink-soft)');
          chips[n.id].setAttribute('aria-pressed', isSel ? 'true' : 'false');
        }
      });
    };

    const renderExplore = () => {
      const n = nodes.find((x) => x.id === selectedId) || nodes[0];
      updateHighlight(n.id, null);
      panel.innerHTML = '';
      panel.append(
        makeEl('span', { class: 'tag' }, n.zone),
        makeEl('div', { class: 'w-big' }, n.full),
        makeEl('p', null, makeEl('strong', null, 'Genetics: '), n.genes),
        makeEl('p', null, makeEl('strong', null, 'Clues: '), n.clue),
        makeEl('p', null, makeEl('strong', null, 'Diagnosis: '), n.dx),
        makeEl('p', { class: 'w-note' }, makeEl('strong', null, 'Management: '), n.tx)
      );
    };

    const renderChallenge = () => {
      const cur = nodes[quizIdx];
      const rec = quizAnswered[cur.id];
      const statusMap = {};
      if (rec) {
        statusMap[rec.picked] = rec.ok ? 'ok' : 'no';
        if (!rec.ok) statusMap[cur.id] = 'ok';
      }
      updateHighlight(null, statusMap);

      panel.innerHTML = '';
      panel.append(
        makeEl('span', { class: 'tag' }, 'Challenge ' + (quizIdx + 1) + ' of ' + nodes.length + ' · Score ' + quizScore + '/' + nodes.length),
        makeEl('p', { class: 'pa-prompt' }, makeEl('strong', null, 'Clue: '), cur.prompt)
      );

      if (!rec) {
        panel.append(makeEl('p', { class: 'w-note' }, 'Select the matching blockade button above (or its marker on larger screens).'));
      } else {
        const fb = makeEl(
          'div',
          { class: 'w-feedback ' + (rec.ok ? 'ok' : 'no') },
          rec.ok
            ? 'Correct — ' + cur.full + '. ' + cur.dx
            : 'Not quite — that clue matches ' + cur.full + ' (' + cur.zone + '). ' + cur.genes
        );
        panel.append(fb);
      }

      const nav = makeEl('div', { class: 'pa-nav' });
      const prev = makeEl('button', { type: 'button', class: 'btn', disabled: quizIdx === 0 ? 'disabled' : null }, 'Previous');
      const next = makeEl('button', { type: 'button', class: 'btn primary' }, quizIdx === nodes.length - 1 ? 'Restart' : 'Next clue');
      prev.addEventListener('click', () => {
        if (quizIdx > 0) {
          quizIdx -= 1;
          renderChallenge();
        }
      });
      next.addEventListener('click', () => {
        if (quizIdx === nodes.length - 1) {
          quizIdx = 0;
          quizScore = 0;
          quizAnswered = {};
          btnChallenge.textContent = 'Pinpoint the Block (0/6)';
        } else {
          quizIdx += 1;
        }
        renderChallenge();
      });
      nav.append(prev, next);
      panel.append(nav);
    };

    function handlePick(id) {
      if (mode === 'explore') {
        selectedId = id;
        renderExplore();
      } else {
        const cur = nodes[quizIdx];
        if (quizAnswered[cur.id]) return;
        const ok = id === cur.id;
        quizAnswered[cur.id] = { picked: id, ok };
        if (ok) quizScore += 1;
        btnChallenge.textContent = 'Pinpoint the Block (' + quizScore + '/6)';
        renderChallenge();
      }
    }

    btnExplore.addEventListener('click', () => {
      mode = 'explore';
      btnExplore.setAttribute('aria-pressed', 'true');
      btnChallenge.setAttribute('aria-pressed', 'false');
      renderExplore();
    });
    btnChallenge.addEventListener('click', () => {
      mode = 'challenge';
      btnExplore.setAttribute('aria-pressed', 'false');
      btnChallenge.setAttribute('aria-pressed', 'true');
      renderChallenge();
    });

    body.append(modeRow, svg, chipRow, panel);
    renderExplore();
  })();

  /* =====================================================================
     Widget 3: Bedside Innate PID Walkthrough (6 Cases)
     ===================================================================== */
  (function initWalkthrough() {
    const body = document.querySelector('#w-innate-walkthrough .w-body');
    if (!body) return;

    const cases = [
      {
        title: 'Case 1 · Pus-free newborn omphalitis',
        stem: 'A newborn presents with rapidly spreading periorificial cellulitis without pus. CBC shows PMN 180/μL. Which step both confirms the typical marrow lesion and identifies the riskiest G-CSF-treated genotype?',
        options: [
          'DHR assay; check for CYBC1 deficiency',
          'Bone marrow exam (promyelocytic block); check ELANE (50% of SCN, G-CSF-refractory & AML risk)',
          'Immunofluorescence for β2 integrin; start anti-IL-17A',
          'CH50 and AP50; start twice-daily penicillin'
        ],
        ans: 1,
        ok: 'Correct. SCN requires bone marrow examination (typical promyelocytic arrest). ELANE accounts for 50% of cases and carries two G-CSF caveats: refractoriness (requiring HSCT) and AML risk linked to somatic gain-of-function G-CSF receptor mutations.',
        no: 'PMN <500/μL with absent pus indicates SCN, not LAD (↑↑ granulocytes), CGD (DHR), or complement deficiency (CH50/AP50). Diagnose via bone marrow exam (promyelocytic arrest) and evaluate ELANE.'
      },
      {
        title: 'Case 2 · Delayed cord loss with bleeding',
        stem: 'A 5-week-old has poor wound healing, delayed umbilical cord separation, pus-free skin ulcers, WBC 38,000/μL (mostly granulocytes), and unexpected bleeding after heel stick. Which defect matches this presentation?',
        options: [
          'LAD I (β2 integrin gene mutation)',
          'LAD II (fucose transporter / selectin rolling defect)',
          'LAD III (kindlin / Fermt 3 defect)',
          'GATA2 deficiency (DCML / mono-MAC)'
        ],
        ans: 2,
        ok: 'Correct. Massive hyperleukocytosis (>30,000/μL) with pus-free infections and delayed cord loss points to LAD. Bleeding specifically flags LAD III (kindlin / Fermt 3), as described in the text.',
        no: 'Look at the bleeding clue paired with >30,000/μL granulocytes and delayed cord loss: LAD III (kindlin/Fermt 3) adds platelet dysfunction/bleeding, unlike LAD I (β2 integrin) or LAD II (fucose transporter). GATA2 presents with monocytopenia, not granulocytosis.'
      },
      {
        title: 'Case 3 · Folliculitis & liver abscess',
        stem: 'An 8-year-old with recurrent S. aureus folliculitis and an abnormal DHR assay develops a pyogenic liver abscess plus gastric outlet obstruction from a sterile granuloma. Which acute treatment best addresses the liver abscess?',
        options: [
          'Antibiotics (intracellular-penetrating) together with glucocorticoids',
          'Daily oral itraconazole monotherapy',
          'Subcutaneous G-CSF alone',
          'Repeated splenectomy and pneumococcal vaccination'
        ],
        ans: 0,
        ok: 'Correct. In CGD, liver abscesses are best managed by administering antibiotics together with glucocorticoids (steroid-sensitive inflammatory/granulomatous lesions), alongside long-term prophylaxis with TMP/SMX and daily itraconazole.',
        no: 'CGD bacterial infections require intracellular-penetrating combination antibiotics, and liver abscesses specifically benefit from adding glucocorticoids. Itraconazole prevents/treats fungal disease, not bacterial abscesses alone.'
      },
      {
        title: 'Case 4 · Mycobacteria & Salmonella',
        stem: 'A child has persistent disseminated nontuberculous mycobacterial infection and also experienced Salmonella bacteremia. Routine CBC, Ig levels, DHR, and CH50/AP50 are normal. Which axis failed and what cytokine can bypass an IL-12/IL-12R block?',
        options: [
          'Complement alternative pathway; properdin replacement',
          'TLR-3 / Unc93b pathway; oral penicillin',
          'IL-12–IFN-γ axis (MSMD); treatment with IFN-γ',
          'NADPH oxidase complex; daily TMP/SMX'
        ],
        ans: 2,
        ok: 'Correct. Persistent mycobacteria plus Salmonella strongly point to MSMD—particularly IL-12/IL-12R deficiency—where exogenous IFN-γ may efficiently bypass the upstream signaling block. HSCT is reserved for the most severe cases.',
        no: 'The narrow combination of mycobacterial disease and Salmonella points specifically to the IL-12–IFN-γ axis (MSMD), not complement (Neisseria), TLR-3 (herpes simplex encephalitis), or CGD (catalase-positive deep abscesses).'
      },
      {
        title: 'Case 5 · Early invasive pneumococcus',
        stem: 'A toddler suffers recurrent early-onset invasive Streptococcus pneumoniae infections, yet CBC, IgG/A/M, lymphocyte subsets, DHR, CH50, AP50, and splenic ultrasound are all normal. What is the leading diagnosis and trajectory?',
        options: [
          'Isolated congenital asplenia; worsens sharply after puberty',
          'Recessive IRAK4 or MYD88 deficiency; susceptibility tends to decrease after the first few years of life',
          'Complete IFN-γR1 deficiency; restricted to Aspergillus',
          'NEMO/IKK-γ deficiency; limited strictly to herpes simplex encephalitis'
        ],
        ans: 1,
        ok: 'Correct. Early-onset invasive S. pneumoniae (or S. aureus) with normal conventional PID screening characterizes recessive IRAK4 or MYD88 adaptor deficiency. Susceptibility appears to decrease after the first few years of life, perhaps as adaptive immunity matures.',
        no: 'Normal splenic ultrasound rules out asplenia, IFN-γR1 causes disseminated mycobacteria, and NEMO/IKK-γ causes complex pyogenic + mycobacterial susceptibility rather than sparing routine screens in this isolated pattern.'
      },
      {
        title: 'Case 6 · Isolated HSV encephalitis',
        stem: 'A previously healthy 5-year-old develops herpes simplex encephalitis with no prior invasive bacterial or fungal history. Which pathway defect should be investigated?',
        options: [
          'C1q, C1r, C1s, C4, or C2 classic complement pathway',
          'Elastase 2 (ELANE) or HAX1 premature precursor death',
          'Ribosomal protein SA mutation',
          'Unc93b, TLR-3, TRIF, TBK1, or TRAF3 (impaired type I IFN production)'
        ],
        ans: 3,
        ok: 'Correct. Very specific susceptibility to herpes simplex encephalitis occurs with Unc93b, TLR-3, TRIF, TBK1, or TRAF3 deficiency—all disrupting type I IFN production in response to viral nucleic acids.',
        no: 'Selective herpes simplex encephalitis without bacterial infections points cleanly to the TLR-3 / Unc93b / TRIF / TBK1 / TRAF3 axis impairing type I IFN, not classic complement (bacterial/SLE), ELANE (SCN), or ribosomal protein SA (isolated asplenia).'
      }
    ];

    body.innerHTML = '';

    let idx = 0;
    const answers = {}; // caseIdx -> optionIdx

    const tabs = makeEl('div', { class: 'w-choices iw-tabs', role: 'group', 'aria-label': 'Select clinical case' });
    const scoreBadge = makeEl('span', { class: 'tag iw-score' }, 'Solved: 0 / ' + cases.length);
    const stemEl = makeEl('p', { class: 'iw-stem' });
    const optList = makeEl('div', { class: 'iw-opts' });
    const fbEl = makeEl('div', { 'aria-live': 'polite' });
    const navRow = makeEl('div', { class: 'pa-nav' });
    const prevBtn = makeEl('button', { type: 'button', class: 'btn' }, 'Previous case');
    const nextBtn = makeEl('button', { type: 'button', class: 'btn primary' }, 'Next case');
    navRow.append(prevBtn, nextBtn);

    const tabBtns = cases.map((c, i) => {
      const b = makeEl('button', { type: 'button', 'aria-pressed': i === 0 ? 'true' : 'false' }, 'Case ' + (i + 1));
      b.addEventListener('click', () => {
        idx = i;
        draw();
      });
      tabs.append(b);
      return b;
    });

    const updateScore = () => {
      let okCount = 0;
      Object.keys(answers).forEach((k) => {
        const ci = Number(k);
        if (answers[ci] === cases[ci].ans) okCount += 1;
      });
      scoreBadge.textContent = 'Score: ' + okCount + ' / ' + cases.length + ' · Attempted: ' + Object.keys(answers).length;
    };

    const draw = () => {
      const c = cases[idx];
      const picked = answers[idx];
      tabBtns.forEach((b, i) => {
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
        const label = 'Case ' + (i + 1);
        b.textContent = answers[i] === undefined ? label : answers[i] === cases[i].ans ? label + ' ✓' : label + ' ×';
      });
      updateScore();

      stemEl.innerHTML = '';
      stemEl.append(makeEl('strong', null, c.title + ' — '), c.stem);

      optList.innerHTML = '';
      c.options.forEach((opt, oi) => {
        const cls = ['btn', 'iw-opt'];
        if (picked !== undefined) {
          if (oi === c.ans) cls.push('iw-right');
          else if (oi === picked) cls.push('iw-wrong');
        }
        const b = makeEl('button', {
          type: 'button',
          class: cls.join(' '),
          'aria-pressed': picked === oi ? 'true' : 'false',
          disabled: picked !== undefined ? 'disabled' : null
        }, String.fromCharCode(65 + oi) + '. ' + opt);
        b.addEventListener('click', () => {
          answers[idx] = oi;
          draw();
        });
        optList.append(b);
      });

      fbEl.innerHTML = '';
      if (picked !== undefined) {
        const ok = picked === c.ans;
        fbEl.append(makeEl('div', { class: 'w-feedback ' + (ok ? 'ok' : 'no') }, ok ? c.ok : c.no));
      }

      prevBtn.disabled = idx === 0;
      nextBtn.textContent = idx === cases.length - 1 ? 'Back to Case 1' : 'Next case';
    };

    prevBtn.addEventListener('click', () => {
      if (idx > 0) {
        idx -= 1;
        draw();
      }
    });
    nextBtn.addEventListener('click', () => {
      idx = idx === cases.length - 1 ? 0 : idx + 1;
      draw();
    });

    body.append(tabs, scoreBadge, stemEl, optList, fbEl, navRow);
    draw();
  })();

  /* =====================================================================
     Widget 4: CH50 & AP50 Complement Pathway Explorer
     ===================================================================== */
  (function initComplementLab() {
    const body = document.querySelector('#w-complement-lab .w-body');
    if (!body) return;

    const defects = [
      {
        id: 'classic',
        label: 'Classic (C1q/r/s, C4, C2)',
        ch50: 'Profoundly impaired',
        ap50: 'Normal',
        chLow: true,
        apLow: false,
        pathogens: 'Tissue-invasive or respiratory tract bacterial infections.',
        auto: 'Yes — predisposes to autoimmune diseases, notably SLE (Chap. 368).',
        prev: 'Appropriate vaccinations and daily oral penicillin.',
        node: 'svg-c-classic',
        detail: 'Measure individual classic-pathway components (C1q, C1r, C1s, C4, C2) once CH50 is profoundly impaired.'
      },
      {
        id: 'c3',
        label: 'C3 or Factor I',
        ch50: 'Profoundly impaired',
        ap50: 'Profoundly impaired',
        chLow: true,
        apLow: true,
        pathogens: 'Same bacterial vulnerability as classic pathway (tissue-invasive and respiratory tract infections).',
        auto: 'Not emphasized in this section (autoimmunity is specifically highlighted for classic-pathway and lytic-phase deficiencies).',
        prev: 'Appropriate vaccinations and daily oral penicillin.',
        node: 'svg-c-c3',
        detail: 'Factor I regulates C3 consumption; its absence leads to secondary C3 deficiency and impairs C3b opsonization across all pathways.'
      },
      {
        id: 'lectin',
        label: 'Lectin (Ficolin-3)',
        ch50: 'Normal',
        ap50: 'Normal',
        chLow: false,
        apLow: false,
        pathogens: 'Very rare deficiency recently reported to predispose to bacterial infections.',
        auto: 'Not noted in this section for ficolin-3.',
        prev: 'Appropriate vaccinations and daily oral penicillin as part of complement-defect prevention.',
        node: 'svg-c-lectin',
        detail: 'Neither standard CH50 nor AP50 directly screens the lectin pathway (ficolin-3); specific testing is needed if suspected.'
      },
      {
        id: 'alt',
        label: 'Alternative (Factor D, Properdin)',
        ch50: 'Normal',
        ap50: 'Profoundly impaired',
        chLow: false,
        apLow: true,
        pathogens: 'Invasive Neisseria infections.',
        auto: 'Not highlighted in this section for factor D / properdin.',
        prev: 'Appropriate vaccinations and daily oral penicillin.',
        node: 'svg-c-alt',
        detail: 'Normal CH50 paired with profoundly impaired AP50 points directly to the alternative pathway — measure factor D and properdin.'
      },
      {
        id: 'lytic',
        label: 'Lytic Phase (C5–C8, C9)',
        ch50: 'Profoundly impaired',
        ap50: 'Profoundly impaired',
        chLow: true,
        apLow: true,
        pathogens: 'Systemic Neisseria infections (C9 to a lesser extent than C5–C8).',
        auto: 'Yes — lytic-phase deficiencies may predispose to autoimmune diseases, notably SLE.',
        prev: 'Appropriate vaccinations and daily oral penicillin.',
        node: 'svg-c-lytic',
        detail: 'Both assays depend on the shared terminal lytic complex; measure C5, C6, C7, C8, and C9 when both CH50 and AP50 are profoundly impaired.'
      }
    ];

    const svgNS = 'http://www.w3.org/2000/svg';
    const sv = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      if (attrs) Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
      if (text !== undefined) el.textContent = text;
      return el;
    };

    body.innerHTML = '';

    const choices = makeEl('div', { class: 'w-choices', role: 'group', 'aria-label': 'Select complement deficiency' });
    const grid = makeEl('div', { class: 'w-grid' });
    const left = makeEl('div');
    const right = makeEl('div', { class: 'w-out', 'aria-live': 'polite' });

    const svg = sv('svg', {
      class: 'w-svg',
      viewBox: '0 0 380 210',
      role: 'img',
      'aria-label': 'Complement cascade showing Classic, Lectin, and Alternative pathways converging on C3b opsonization and C5-C9 lytic complex.'
    });

    const nodeRects = {};
    const addBox = (id, x, y, w, h, line1, line2) => {
      const g = sv('g');
      const r = sv('rect', { x, y, width: w, height: h, rx: 2, fill: 'var(--surface)', stroke: 'var(--line-strong)', 'stroke-width': 1.6 });
      const t1 = sv('text', { x: x + w / 2, y: y + (line2 ? 19 : h / 2 + 4), 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: 'var(--ink)' }, line1);
      g.append(r, t1);
      if (line2) g.append(sv('text', { x: x + w / 2, y: y + 34, 'text-anchor': 'middle', 'font-size': 10, fill: 'var(--ink-soft)' }, line2));
      svg.append(g);
      nodeRects[id] = { r, t1 };
    };

    addBox('svg-c-classic', 8, 12, 114, 46, 'Classic', 'C1q, r, s, C4, C2');
    addBox('svg-c-lectin', 133, 12, 114, 46, 'Lectin', 'Ficolin-3');
    addBox('svg-c-alt', 258, 12, 114, 46, 'Alternative', 'Factor D, Properdin');
    svg.append(sv('path', { d: 'M65 58 V76 H315 V58 M190 58 V92', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 1.6 }));
    addBox('svg-c-c3', 98, 92, 184, 44, 'C3 / Factor I Hub', 'C3b opsonization');
    svg.append(sv('path', { d: 'M190 136 V154', fill: 'none', stroke: 'var(--line-strong)', 'stroke-width': 1.6 }));
    addBox('svg-c-lytic', 82, 154, 216, 44, 'Lytic Phase', 'C5, C6, C7, C8, C9');

    const meterRow = makeEl('div', { class: 'cl-assays' });
    const chBox = makeEl('div', { class: 'cl-assay' });
    const chLab = makeEl('span', { class: 'tag' }, 'CH50 (Classic)');
    const chVal = makeEl('strong', { class: 'cl-val' });
    chBox.append(chLab, chVal);

    const apBox = makeEl('div', { class: 'cl-assay' });
    const apLab = makeEl('span', { class: 'tag' }, 'AP50 (Alternative)');
    const apVal = makeEl('strong', { class: 'cl-val' });
    apBox.append(apLab, apVal);
    meterRow.append(chBox, apBox);

    const titleEl = makeEl('div', { class: 'w-big' });
    const pathEl = makeEl('p');
    const autoEl = makeEl('p');
    const prevEl = makeEl('p');
    const detailEl = makeEl('p', { class: 'w-note' });

    right.append(titleEl, meterRow, pathEl, autoEl, prevEl, detailEl);
    left.append(svg);
    grid.append(left, right);

    const btns = [];
    const render = (id) => {
      const d = defects.find((x) => x.id === id) || defects[0];
      btns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === d.id ? 'true' : 'false'));
      Object.keys(nodeRects).forEach((nid) => {
        const hit = nid === d.node;
        nodeRects[nid].r.setAttribute('fill', hit ? 'var(--bad-soft)' : 'var(--surface)');
        nodeRects[nid].r.setAttribute('stroke', hit ? 'var(--bad)' : 'var(--line-strong)');
        nodeRects[nid].r.setAttribute('stroke-width', hit ? '2.4' : '1.5');
        nodeRects[nid].r.setAttribute('stroke-dasharray', hit ? '5 3' : 'none');
      });

      titleEl.textContent = d.label;
      chVal.textContent = d.chLow ? '↓ ' + d.ch50 : '✓ ' + d.ch50;
      chBox.className = 'cl-assay ' + (d.chLow ? 'is-low' : 'is-ok');
      apVal.textContent = d.apLow ? '↓ ' + d.ap50 : '✓ ' + d.ap50;
      apBox.className = 'cl-assay ' + (d.apLow ? 'is-low' : 'is-ok');

      pathEl.innerHTML = '';
      pathEl.append(makeEl('strong', null, 'Infection risk: '), d.pathogens);
      autoEl.innerHTML = '';
      autoEl.append(makeEl('strong', null, 'Autoimmunity (SLE): '), d.auto);
      prevEl.innerHTML = '';
      prevEl.append(makeEl('strong', null, 'Prevention: '), d.prev);
      detailEl.textContent = d.detail;
    };

    defects.forEach((d) => {
      const b = makeEl('button', { type: 'button', 'data-id': d.id, 'aria-pressed': 'false' }, d.label);
      b.addEventListener('click', () => render(d.id));
      btns.push(b);
      choices.append(b);
    });

    body.append(choices, grid);
    render(defects[0].id);
  })();
});
