/* Chapter 366 · Mastocytosis — Slide Lab widgets (Part 11) */
Site.ready(() => {
  const { h, esc } = Site;

  const setPressed = (buttons, active) => {
    buttons.forEach((btn) => btn.setAttribute('aria-pressed', btn === active ? 'true' : 'false'));
  };

  /* -------------------------------------------------------------------------
   * 1. #w-variant-atlas — Consensus Classification & Prognosis Spectrum
   * ----------------------------------------------------------------------- */
  (() => {
    const mount = document.querySelector('#w-variant-atlas .va-mount');
    if (!mount) return;

    const variants = [
      {
        id: 'mpcm', group: 'CM', short: 'MPCM', label: 'Maculopapular cutaneous mastocytosis (MPCM)',
        tone: 'good', badge: 'Normal life expectancy',
        extent: 'Skin only (no internal organ infiltrates)',
        hallmark: 'Reddish-brown macules, papules, or plaques; Darier’s sign; polymorphic vs monomorphic (<2 cm) forms.',
        skin: '100% (defines CM); polymorphic usually resolves spontaneously before adolescence',
        prognosis: 'Normal life expectancy. Pediatric CM→ISM progression ~10% overall (higher in monomorphic <2 cm, DCM, or hematologic abnormalities).',
        x: 30, col: 'var(--good)'
      },
      {
        id: 'mastocytoma', group: 'CM', short: 'Mastocytoma', label: 'Solitary mastocytoma of skin',
        tone: 'good', badge: 'Normal life expectancy',
        extent: 'Skin only (generally solitary elevated lesion)',
        hallmark: 'Yellow, brown, or red elevated lesion (few mm to several cm); rubbing may trigger flushing and urticaria.',
        skin: '100% (solitary lesion; biopsy optional if classic)',
        prognosis: 'Normal life expectancy; visceral involvement is usually lacking and spontaneous resolution before adolescence is common.',
        x: 78, col: 'var(--good)'
      },
      {
        id: 'dcm', group: 'CM', short: 'DCM', label: 'Diffuse cutaneous mastocytosis',
        tone: 'warn', badge: 'Normal life expectancy · higher symptom risk',
        extent: 'Skin only (diffuse mast cell infiltration)',
        hallmark: 'No distinct lesions: generalized thickening, “peau d’orange” appearance, bullae formation; skin biopsy required.',
        skin: '100% (diffuse); more severe early GI irritation & vascular collapse',
        prognosis: 'Normal life expectancy in CM, but high MC burden raises risk (~10% pediatric CM→ISM progression group).',
        x: 126, col: 'var(--warn)'
      },
      {
        id: 'ism', group: 'SM', short: 'ISM', label: 'Indolent systemic mastocytosis (ISM)',
        tone: 'good', badge: 'Normal life expectancy · >70% of adult SM',
        extent: 'Extracutaneous (most often bone marrow)',
        hallmark: 'Meets SM criteria without organ dysfunction (C findings), associated hematologic disease, or MCL.',
        skin: '≥80% of adult patients',
        prognosis: 'Normal life expectancy; uncommon progression to advanced SM (~5% lifetime risk).',
        x: 184, col: 'var(--good)'
      },
      {
        id: 'ssm', group: 'SM', short: 'SSM', label: 'Smoldering systemic mastocytosis',
        tone: 'warn', badge: 'Intermediate prognosis · ≥2 B findings',
        extent: 'Extracutaneous with high MC burden (BM >30%, tryptase >200 ng/mL)',
        hallmark: '≥2 B findings in the absence of any C findings, SM-AHNMD, or ASM.',
        skin: 'May be present (exact figure not separately stated)',
        prognosis: 'Intermediate prognosis; monitor for hematologic disease or C findings.',
        x: 234, col: 'var(--warn)'
      },
      {
        id: 'sm-ahnmd', group: 'SM', short: 'SM-AHNMD', label: 'SM with associated clonal hematologic non–mast cell lineage disease (SM-AHNMD)',
        tone: 'warn', badge: 'Prognosis set by AHNMD',
        extent: 'Extracutaneous SM + clonal non–mast cell lineage hematologic disorder',
        hallmark: 'Associated disorder ranges from dysmyelopoiesis to leukemia; additional myeloid gene mutations common in advanced SM.',
        skin: '<50% of patients',
        prognosis: 'Determined by the nature of the non–mast cell hematologic component.',
        x: 288, col: 'var(--warn)'
      },
      {
        id: 'asm', group: 'SM', short: 'ASM', label: 'Aggressive systemic mastocytosis (ASM)',
        tone: 'bad', badge: 'Poor prognosis · ≥1 C finding',
        extent: 'Multi-organ infiltration (liver, spleen, gut, bone, bone marrow)',
        hallmark: 'One or more C findings attributable to high tissue MC infiltration (Table 366-2).',
        skin: '<50% of patients',
        prognosis: 'Poor prognosis; first-line targeted TKI therapy (e.g., avapritinib) or cytoreduction.',
        x: 342, col: 'var(--bad)'
      },
      {
        id: 'mcl', group: 'SM', short: 'MCL', label: 'Mast cell leukemia (MCL)',
        tone: 'bad', badge: 'Rarest SM · invariably fatal at present',
        extent: 'Peripheral blood and/or bone marrow',
        hallmark: 'Circulating metachromatic atypical MCs; aleukemic form if >20% high-grade immature MCs in nonspicular BM smear.',
        skin: 'Not separately stated in chapter text',
        prognosis: 'Poor / invariably fatal at present; combination chemotherapy appropriate for frank leukemias.',
        x: 392, col: 'var(--bad)'
      },
      {
        id: 'mcs', group: 'MCS', short: 'MCS', label: 'Mast cell sarcoma (MCS)',
        tone: 'bad', badge: 'Rare solid malignant tumor',
        extent: 'Localized invasive solid mass',
        hallmark: 'Rare solid mast cell tumor with malignant invasive features.',
        skin: 'Solid tumor presentation (separate from CM/SM)',
        prognosis: 'Malignant invasive tumor (distinct consensus category in Table 366-1).',
        x: 444, col: 'var(--bad)'
      }
    ];

    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      return node;
    };

    const svgWrap = h('div', { class: 'va-svg-wrap' });
    const svg = svgEl('svg', {
      class: 'w-svg',
      viewBox: '0 0 474 106',
      role: 'img',
      'aria-label': 'Mastocytosis classification spectrum from cutaneous mastocytosis to systemic mastocytosis and mast cell sarcoma'
    });
    svg.appendChild(svgEl('rect', { x: 10, y: 8, width: 138, height: 20, rx: 2, fill: 'var(--info-soft)', stroke: 'var(--info)', 'stroke-width': 1 }));
    svg.appendChild(svgEl('rect', { x: 158, y: 8, width: 258, height: 20, rx: 2, fill: 'var(--accent-soft)', stroke: 'var(--accent)', 'stroke-width': 1 }));
    svg.appendChild(svgEl('rect', { x: 422, y: 8, width: 44, height: 20, rx: 2, fill: 'var(--bad-soft)', stroke: 'var(--bad)', 'stroke-width': 1 }));

    const addText = (x, y, txt, size, weight, fill) => {
      const t = svgEl('text', { x, y, 'text-anchor': 'middle', 'font-size': size, 'font-weight': weight, fill });
      t.textContent = txt;
      svg.appendChild(t);
    };
    addText(79, 22, 'CM · Skin only', 10, 600, 'var(--ink)');
    addText(287, 22, 'SM · Extracutaneous (5 variants)', 10, 600, 'var(--ink)');
    addText(444, 22, 'MCS', 10, 600, 'var(--ink)');

    svg.appendChild(svgEl('line', { x1: 24, y1: 60, x2: 450, y2: 60, stroke: 'var(--line-strong)', 'stroke-width': 2 }));
    const lblL = svgEl('text', { x: 14, y: 98, 'font-size': 9.5, fill: 'var(--muted)' });
    lblL.textContent = 'Lower organ risk / indolent';
    svg.appendChild(lblL);
    const lblR = svgEl('text', { x: 460, y: 98, 'text-anchor': 'end', 'font-size': 9.5, fill: 'var(--muted)' });
    lblR.textContent = 'Invasive / organ damage / fatal';
    svg.appendChild(lblR);

    const nodeMap = {};
    const btnMap = {};
    variants.forEach((v) => {
      const g = svgEl('g', { class: 'va-node' });
      const shortNode = { mpcm: 'MPCM', mastocytoma: 'Masto', dcm: 'DCM', ism: 'ISM', ssm: 'SSM', 'sm-ahnmd': 'AHNMD', asm: 'ASM', mcl: 'MCL', mcs: 'MCS' };
      const rect = svgEl('rect', {
        x: v.x - 19, y: 46, width: 38, height: 28, rx: 2,
        fill: 'var(--surface)', stroke: v.col, 'stroke-width': 2
      });
      const txt = svgEl('text', {
        x: v.x, y: 63, 'text-anchor': 'middle', 'font-size': 7.5, 'font-weight': 600, fill: 'var(--ink)'
      });
      txt.textContent = shortNode[v.id] || v.short;
      g.appendChild(rect);
      g.appendChild(txt);
      svg.appendChild(g);
      nodeMap[v.id] = { rect, txt, data: v };
    });
    svgWrap.appendChild(svg);

    const strip = h('div', { class: 'va-strip', role: 'group', 'aria-label': 'Select mastocytosis variant' });
    variants.forEach((v) => {
      const btn = h('button', { type: 'button', class: 'va-btn', 'aria-pressed': 'false', 'data-vid': v.id }, v.short);
      btnMap[v.id] = btn;
      strip.appendChild(btn);
    });

    const detail = h('div', { class: 'va-detail', 'aria-live': 'polite' });

    const selectVariant = (id) => {
      const v = variants.find((item) => item.id === id) || variants[3];
      Object.values(btnMap).forEach((b) => b.setAttribute('aria-pressed', b.dataset.vid === v.id ? 'true' : 'false'));
      Object.values(nodeMap).forEach(({ rect, txt, data }) => {
        const active = data.id === v.id;
        rect.setAttribute('fill', active ? data.col : 'var(--surface)');
        rect.setAttribute('stroke-width', active ? '2.5' : '1.8');
        txt.setAttribute('fill', active ? 'var(--bg)' : 'var(--ink)');
      });

      detail.innerHTML =
        `<span class="va-pill ${esc(v.tone)}">${esc(v.badge)}</span>` +
        `<h4 style="margin:2px 0 6px">${esc(v.label)}</h4>` +
        `<div class="va-meta">` +
        `<div class="va-kv"><span>Tissue Extent</span><strong>${esc(v.extent)}</strong></div>` +
        `<div class="va-kv"><span>Skin Lesions</span><strong>${esc(v.skin)}</strong></div>` +
        `</div>` +
        `<p style="margin:10px 0 6px"><strong>Defining feature:</strong> ${esc(v.hallmark)}</p>` +
        `<p style="margin:0;color:var(--ink-soft)"><strong>Prognosis:</strong> ${esc(v.prognosis)}</p>`;
    };

    Object.entries(btnMap).forEach(([id, btn]) => {
      btn.addEventListener('click', () => selectVariant(id));
    });

    mount.appendChild(svgWrap);
    mount.appendChild(strip);
    mount.appendChild(detail);
    selectVariant('ism');
  })();

  /* -------------------------------------------------------------------------
   * 2. #w-bc-grader — Table 366-2 B & C Findings Subtype Evaluator
   * ----------------------------------------------------------------------- */
  (() => {
    const mount = document.querySelector('#w-bc-grader .bc-mount');
    if (!mount) return;

    const presets = {
      ism: {
        label: 'Preset: Classic ISM',
        bmPct: 10, tryptase: 48, vaf: 2,
        b2: false, b3: false,
        anc: 3800, hb: 13.6, plt: 245000,
        c2: false, c3: false, c4: false, c5: false, osteoTrap: false
      },
      ssmTrap: {
        label: 'Preset: SSM + Osteoporosis Trap',
        bmPct: 35, tryptase: 240, vaf: 14,
        b2: false, b3: true,
        anc: 3100, hb: 13.2, plt: 210000,
        c2: false, c3: false, c4: false, c5: false, osteoTrap: true
      },
      asm: {
        label: 'Preset: Aggressive SM',
        bmPct: 50, tryptase: 310, vaf: 24,
        b2: true, b3: true,
        anc: 2400, hb: 9.1, plt: 78000,
        c2: true, c3: false, c4: false, c5: false, osteoTrap: false
      }
    };

    const presetBar = h('div', { class: 'bc-presets', role: 'group', 'aria-label': 'Load sample patient profile' });
    const presetBtns = {};
    Object.entries(presets).forEach(([key, p]) => {
      const btn = h('button', { type: 'button', class: 'preset-btn', 'aria-pressed': 'false', 'data-preset': key }, p.label);
      presetBtns[key] = btn;
      presetBar.appendChild(btn);
    });

    const mkNum = (id, label, min, max, step, val) => {
      const inp = h('input', { id, type: 'number', min: String(min), max: String(max), step: String(step), value: String(val), inputmode: 'decimal' });
      const wrap = h('div', { class: 'bc-field' }, h('label', { for: id }, label), inp);
      return { wrap, inp };
    };

    const bmPct = mkNum('bc-bm', 'BM MC % (>30%)', 0, 100, 1, 10);
    const tryptase = mkNum('bc-tryp', 'Basal tryptase ng/mL (>200)', 0, 1000, 5, 48);
    const vaf = mkNum('bc-vaf', 'KIT D816V VAF % (>10%)', 0, 100, 1, 2);

    const mkChk = (id, text) => {
      const inp = h('input', { id, type: 'checkbox' });
      const lab = h('label', { class: 'w-check', for: id }, inp, h('span', {}, text));
      return { lab, inp };
    };

    const b2 = mkChk('bc-b2', 'B2: Hypercellular BM with dysmyelopoiesis (no C-level cytopenia or WHO MDS/MPN)');
    const b3 = mkChk('bc-b3', 'B3: Palpable hepatomegaly, splenomegaly, or lymphadenopathy (>2 cm on CT/US) without organ dysfunction');

    const anc = mkNum('bc-anc', 'ANC /μL (<1000)', 0, 20000, 100, 3800);
    const hb = mkNum('bc-hb', 'Hb g/dL (<10)', 2, 20, 0.1, 13.6);
    const plt = mkNum('bc-plt', 'PLT /μL (<100,000)', 0, 600000, 5000, 245000);

    const c2 = mkChk('bc-c2', 'C2: Hepatomegaly with ascites and impaired liver function');
    const c3 = mkChk('bc-c3', 'C3: Palpable splenomegaly with associated hypersplenism');
    const c4 = mkChk('bc-c4', 'C4: Malabsorption with hypoalbuminemia and weight loss');
    const c5 = mkChk('bc-c5', 'C5: Large area(s) of osteolysis with pathologic fractures');
    const osteoTrap = mkChk('bc-osteo', 'Trap check: Osteoporosis alone on DXA (no osteolytic lesions)');

    const left = h('div', {},
      h('div', { class: 'bc-subhead' }, 'B Findings · High Burden & Organomegaly (need ≥2, 0 C for SSM)'),
      h('div', { class: 'bc-num-grid' }, bmPct.wrap, tryptase.wrap, vaf.wrap),
      b2.lab,
      b3.lab,
      h('div', { class: 'bc-subhead' }, 'C Findings · Organ Dysfunction (need ≥1 for ASM)'),
      h('div', { class: 'bc-num-grid' }, anc.wrap, hb.wrap, plt.wrap),
      c2.lab,
      c3.lab,
      c4.lab,
      c5.lab,
      h('div', { class: 'bc-trap' }, osteoTrap.lab)
    );

    const out = h('div', { class: 'bc-summary', 'aria-live': 'polite' });
    const grid = h('div', { class: 'w-grid' }, left, out);

    const numVal = (inp, fallback) => {
      const raw = inp.value.trim();
      if (raw === '') return fallback;
      const v = Number(raw);
      return Number.isFinite(v) && v >= 0 ? v : fallback;
    };

    const render = () => {
      const bmV = numVal(bmPct.inp, 0);
      const trV = numVal(tryptase.inp, 0);
      const vafV = numVal(vaf.inp, 0);
      const ancV = numVal(anc.inp, 9999);
      const hbV = numVal(hb.inp, 14);
      const pltV = numVal(plt.inp, 250000);

      const b1Hits = [];
      if (bmV > 30) b1Hits.push(`BM MC ${bmV}% (>30%)`);
      if (trV > 200) b1Hits.push(`tryptase ${trV} ng/mL (>200)`);
      if (vafV > 10) b1Hits.push(`KIT D816V VAF ${vafV}% (>10%)`);
      const hasB1 = b1Hits.length > 0;

      const bList = [];
      if (hasB1) bList.push(`B1 satisfied: ${b1Hits.join('; ')}`);
      if (b2.inp.checked) bList.push('B2 satisfied: Hypercellular BM with dysmyelopoiesis');
      if (b3.inp.checked) bList.push('B3 satisfied: Organomegaly / LAD >2 cm without dysfunction');

      const c1Hits = [];
      if (ancV < 1000) c1Hits.push(`ANC ${ancV}/μL (<1000)`);
      if (hbV < 10) c1Hits.push(`Hb ${hbV.toFixed(1)} g/dL (<10)`);
      if (pltV < 100000) c1Hits.push(`PLT ${Math.round(pltV).toLocaleString()}/μL (<100,000)`);
      const hasC1 = c1Hits.length > 0;

      const cList = [];
      if (hasC1) cList.push(`C1 satisfied: ${c1Hits.join('; ')}`);
      if (c2.inp.checked) cList.push('C2 satisfied: Hepatomegaly with ascites & impaired liver function');
      if (c3.inp.checked) cList.push('C3 satisfied: Palpable splenomegaly with hypersplenism');
      if (c4.inp.checked) cList.push('C4 satisfied: Malabsorption with hypoalbuminemia & weight loss');
      if (c5.inp.checked) cList.push('C5 satisfied: Large osteolytic lesion(s) with pathologic fractures');

      let tone = 'good';
      let tag = 'ISM · Normal life expectancy';
      let title = 'Indolent Systemic Mastocytosis (ISM)';
      let body = 'Neither ≥2 B findings nor any C finding is present (assuming no AHNMD or MCL).';

      if (cList.length >= 1) {
        tone = 'bad';
        tag = 'ASM · Poor prognosis';
        title = 'Aggressive Systemic Mastocytosis (ASM)';
        body = `${cList.length} C finding${cList.length === 1 ? '' : 's'} present (≥1 required if reasonably attributable to high tissue MC infiltration). Consider targeted TKI therapy (e.g., avapritinib).`;
      } else if (bList.length >= 2) {
        tone = 'warn';
        tag = 'SSM · Intermediate prognosis';
        title = 'Smoldering Systemic Mastocytosis (SSM)';
        body = `${bList.length} B findings and 0 C findings. Meets Table 366-2 criteria for SSM (requires ≥2 B findings with no C findings, SM-AHNMD, or ASM).`;
      }

      const meterPct = cList.length >= 1 ? 100 : Math.min(80, Math.round((bList.length / 3) * 80));
      const trapHtml = osteoTrap.inp.checked && !c5.inp.checked
        ? `<div class="w-feedback no" style="margin-top:10px"><strong>Osteoporosis trap:</strong> Osteoporosis alone without large osteolytic lesions does <em>not</em> satisfy C criterion #5${cList.length >= 1 ? ' (ASM is already met by another C finding).' : ' and does not upstage to ASM.'}</div>`
        : '';

      const items = [...bList, ...cList];
      const listHtml = items.length
        ? `<ul class="bc-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
        : '<p class="w-note" style="margin-top:8px">No B or C findings triggered.</p>';

      out.innerHTML =
        `<span class="bc-status-tag ${tone}">${esc(tag)}</span>` +
        `<div class="w-big" style="font-size:1.15rem">${esc(title)}</div>` +
        `<div class="bc-counts"><span>B findings: <strong>${bList.length} / 3</strong></span><span>C findings: <strong>${cList.length} / 5</strong></span></div>` +
        `<div class="meter"><i style="width:${Math.max(0, meterPct)}%"></i></div>` +
        `<p class="w-note" style="margin-top:8px">${esc(body)}</p>` +
        trapHtml +
        listHtml;
    };

    const loadPreset = (key) => {
      const p = presets[key];
      if (!p) return;
      bmPct.inp.value = String(p.bmPct);
      tryptase.inp.value = String(p.tryptase);
      vaf.inp.value = String(p.vaf);
      b2.inp.checked = p.b2;
      b3.inp.checked = p.b3;
      anc.inp.value = String(p.anc);
      hb.inp.value = String(p.hb);
      plt.inp.value = String(p.plt);
      c2.inp.checked = p.c2;
      c3.inp.checked = p.c3;
      c4.inp.checked = p.c4;
      c5.inp.checked = p.c5;
      osteoTrap.inp.checked = p.osteoTrap;
      setPressed(Object.values(presetBtns), presetBtns[key]);
      render();
    };

    Object.entries(presetBtns).forEach(([key, btn]) => {
      btn.addEventListener('click', () => loadPreset(key));
    });

    [bmPct, tryptase, vaf, anc, hb, plt].forEach((f) => {
      f.inp.addEventListener('input', () => {
        Object.values(presetBtns).forEach((b) => b.setAttribute('aria-pressed', 'false'));
        render();
      });
    });
    [b2, b3, c2, c3, c4, c5, osteoTrap].forEach((c) => {
      c.inp.addEventListener('change', () => {
        Object.values(presetBtns).forEach((b) => b.setAttribute('aria-pressed', 'false'));
        render();
      });
    });

    mount.appendChild(presetBar);
    mount.appendChild(grid);
    loadPreset('ssmTrap');
  })();

  /* -------------------------------------------------------------------------
   * 3. #w-sm-criteria — Table 366-3 Diagnostic Criteria + WDSM / MMAS Lab
   * ----------------------------------------------------------------------- */
  (() => {
    const mount = document.querySelector('#w-sm-criteria .sc-mount');
    if (!mount) return;

    const presets = {
      ism: {
        label: 'Classic ISM',
        major: true, morph: true, pheno: true, kit: true, tryptase: 42, mca: true, wdsm: false
      },
      wdsm: {
        label: 'WDSM (Atypical)',
        major: true, morph: false, pheno: true, kit: true, tryptase: 36, mca: false, wdsm: true
      },
      mmas: {
        label: 'MMAS (Sub-Threshold)',
        major: false, morph: true, pheno: false, kit: true, tryptase: 14, mca: true, wdsm: false
      },
      neg: {
        label: 'Not Met',
        major: false, morph: false, pheno: false, kit: false, tryptase: 12, mca: false, wdsm: false
      }
    };

    const presetBar = h('div', { class: 'sc-presets', role: 'group', 'aria-label': 'Load diagnostic scenario' });
    const presetBtns = {};
    Object.entries(presets).forEach(([k, p]) => {
      const b = h('button', { type: 'button', class: 'preset-btn', 'aria-pressed': 'false' }, p.label);
      presetBtns[k] = b;
      presetBar.appendChild(b);
    });

    const mkChk = (id, mainText, subText) => {
      const inp = h('input', { id, type: 'checkbox' });
      const textWrap = h('span', {}, mainText, subText ? h('span', { class: 'sc-check-note' }, subText) : null);
      return { lab: h('label', { class: 'w-check', for: id }, inp, textWrap), inp };
    };

    const maj = mkChk('sc-maj', 'Major: Multifocal dense MC infiltrates (>15 MCs/aggregate)', 'Bone marrow or other extracutaneous tissue');
    const mMorph = mkChk('sc-m1', 'Minor 1: Abnormal MC morphology (>25%)', 'Spindle shape or atypical immature morphology');
    const mPheno = mkChk('sc-m2', 'Minor 2: Aberrant phenotype (CD25, CD2, or CD30)', 'WDSM lacks aberrant CD25/CD2 (may express CD30)');
    const mKit = mkChk('sc-m3', 'Minor 3: Activating KIT mutation (D816V or other)', 'Peripheral blood, bone marrow, or extracutaneous organ');
    const mMca = mkChk('sc-mca', 'Clinical context: Recurrent MCA / hypotensive anaphylaxis', 'Relevant if clonal marker is present without full SM criteria');

    const trypOut = h('output', { id: 'sc-tryp-out', for: 'sc-tryp' }, '14 ng/mL');
    const trypInp = h('input', { id: 'sc-tryp', type: 'range', min: '0', max: '260', step: '2', value: '14' });
    const trypRow = h('div', { class: 'w-row', style: 'margin-top:8px' },
      h('label', { for: 'sc-tryp' }, 'Minor 4: Total serum tryptase (>20 ng/mL)'),
      trypOut,
      trypInp
    );

    const left = h('div', {},
      h('div', { class: 'sc-subhead' }, 'Major Criterion'),
      maj.lab,
      h('div', { class: 'sc-subhead' }, 'Minor Criteria (Table 366-3)'),
      mMorph.lab,
      mPheno.lab,
      mKit.lab,
      trypRow,
      h('div', { class: 'sc-subhead' }, 'Clinical Context'),
      mMca.lab
    );

    const out = h('div', { class: 'sc-summary', 'aria-live': 'polite' });
    const grid = h('div', { class: 'w-grid' }, left, out);

    let activePreset = 'mmas';
    const render = () => {
      const tr = Math.max(0, Number(trypInp.value) || 0);
      trypOut.textContent = `${tr} ng/mL`;
      const hasMaj = maj.inp.checked;
      const minorFlags = [mMorph.inp.checked, mPheno.inp.checked, mKit.inp.checked, tr > 20];
      const minorCount = minorFlags.filter(Boolean).length;

      const metMajMin = hasMaj && minorCount >= 1;
      const metThreeMin = minorCount >= 3;
      const isSM = metMajMin || metThreeMin;

      let tone = 'info';
      let tag = 'Does Not Meet SM Criteria';
      let title = 'Criteria Not Fulfilled';
      let explain = 'Diagnosis of SM requires either 1 major + 1 minor criterion OR 3 minor criteria (Table 366-3).';

      if (isSM) {
        tone = 'good';
        tag = 'SM Criteria Met';
        title = 'Systemic Mastocytosis Confirmed';
        const via = metMajMin && metThreeMin
          ? 'both pathways (1 Major + ≥1 Minor, and ≥3 Minor)'
          : metMajMin
            ? `1 Major + ${minorCount} Minor criterion${minorCount === 1 ? '' : 'a'}`
            : `${minorCount} Minor criteria (no Major required)`;
        explain = `Positive via ${via}. Next step: check Table 366-2 B/C findings to classify ISM, SSM, or ASM, and exclude SM-AHNMD or MCL.`;
      } else if (mKit.inp.checked && mMca.inp.checked) {
        tone = 'warn';
        tag = 'Clonal · Sub-Threshold';
        title = 'Consider Monoclonal Mast Cell Activation Syndrome';
        explain = 'Recurrent symptoms of mast cell activation (especially hypotensive syncope/anaphylaxis) with clonal evidence (e.g., KIT D816V) but without full SM diagnostic criteria.';
      }

      const b1Note = tr > 200
        ? `<div class="w-feedback no" style="margin-top:8px"><strong>High burden alert:</strong> Basal serum tryptase &gt;200 ng/mL also fulfills <strong>B finding #1</strong> in Table 366-2.</div>`
        : '';

      const wdsmNote = activePreset === 'wdsm' && isSM
        ? `<div class="w-feedback ok" style="margin-top:8px"><strong>WDSM pattern:</strong> Mature round, fully granulated MCs lack CD25/CD2 and <i>KIT</i> D816V in most patients, but may show CD30 expression and atypical non-D816V <i>KIT</i> mutations (often childhood-onset skin disease).</div>`
        : '';

      const diffNote = !isSM && tr > 20
        ? `<p class="w-note" style="margin-top:8px">Elevated baseline tryptase without SM criteria? Remember to consider <strong>hereditary α-tryptasemia</strong> (autosomal dominant extra-allelic copies at <i>TPSAB1</i>) in the differential.</p>`
        : '';

      out.innerHTML =
        `<span class="sc-status-tag ${tone}">${esc(tag)}</span>` +
        `<div class="w-big" style="font-size:1.12rem">${esc(title)}</div>` +
        `<div class="sc-counts"><span>Major: <strong>${hasMaj ? '1 / 1' : '0 / 1'}</strong></span><span>Minor: <strong>${minorCount} / 4</strong></span></div>` +
        `<div class="meter"><i style="width:${Math.max(0, isSM ? 100 : Math.min(80, (hasMaj ? 40 : 0) + minorCount * 20))}%"></i></div>` +
        `<p class="w-note" style="margin-top:8px">${esc(explain)}</p>` +
        b1Note +
        wdsmNote +
        diffNote;
    };

    const loadPreset = (k) => {
      const p = presets[k];
      if (!p) return;
      activePreset = k;
      maj.inp.checked = p.major;
      mMorph.inp.checked = p.morph;
      mPheno.inp.checked = p.pheno;
      mKit.inp.checked = p.kit;
      trypInp.value = String(p.tryptase);
      mMca.inp.checked = p.mca;
      setPressed(Object.values(presetBtns), presetBtns[k]);
      render();
    };

    Object.entries(presetBtns).forEach(([k, b]) => b.addEventListener('click', () => loadPreset(k)));
    [maj, mMorph, mPheno, mKit, mMca].forEach((c) => {
      c.inp.addEventListener('change', () => {
        activePreset = 'custom';
        Object.values(presetBtns).forEach((b) => b.setAttribute('aria-pressed', 'false'));
        render();
      });
    });
    trypInp.addEventListener('input', () => {
      activePreset = 'custom';
      Object.values(presetBtns).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      render();
    });

    mount.appendChild(presetBar);
    mount.appendChild(grid);
    loadPreset('mmas');
  })();

  /* -------------------------------------------------------------------------
   * 4. #w-mgmt-stepwise — Stepwise Therapy & Drug Trap Decision Walkthrough
   * ----------------------------------------------------------------------- */
  (() => {
    const mount = document.querySelector('#w-mgmt-stepwise .ms-mount');
    if (!mount) return;

    const cases = [
      {
        tab: '1. Lower GI',
        stem: 'A 39-year-old woman with ISM takes an H<sub>1</sub> antihistamine and a PPI. Flushing and heartburn are controlled, but crampy lower abdominal pain and diarrhea persist.',
        opts: [
          'Add oral cromolyn sodium',
          'Start imatinib',
          'Add aspirin immediately',
          'Replace H<sub>1</sub> blocker with venom immunotherapy'
        ],
        ans: 0,
        ok: 'Correct. Oral cromolyn sodium is targeted for diarrhea and abdominal pain caused by increased lower GI motility from mast cell mediators.',
        no: 'Not the best choice. For persistent lower GI diarrhea and crampy abdominal pain, the chapter directs oral cromolyn sodium (aspirin targets severe flushing in NSAID-tolerant patients; imatinib fails in <i>KIT</i> D816V).'
      },
      {
        tab: '2. Flushing + NSAID',
        stem: 'A 48-year-old man with ISM has severe flushing despite H<sub>1</sub> antihistamine therapy. Last year he experienced vascular collapse after taking an over-the-counter NSAID for knee pain.',
        opts: [
          'Start aspirin to block prostaglandin D<sub>2</sub> synthesis',
          'Avoid aspirin because he is not NSAID-tolerant',
          'Switch directly to combination chemotherapy',
          'Give systemic glucocorticoids as first-line flushing prophylaxis'
        ],
        ans: 1,
        ok: 'Correct. Aspirin can block PGD<sub>2</sub> for severe flushing, but only in patients known to be tolerant of NSAIDs. NSAIDs are one of the two most common anaphylaxis triggers in SM.',
        no: 'Dangerous choice. Aspirin is restricted to patients known to be tolerant of NSAIDs because NSAIDs frequently precipitate anaphylaxis in SM. Combination chemotherapy is for frank leukemias, and glucocorticoids alleviate malabsorption.'
      },
      {
        tab: '3. Venom Sting',
        stem: 'A 54-year-old man with ISM had hypotensive syncope after a wasp sting. He asks whether carrying self-injectable epinephrine alone is sufficient long-term management.',
        opts: [
          'Yes—avoiding bees plus epinephrine is the only recommended step',
          'Give oral cromolyn sodium before outdoor activity',
          'Test for venom-specific IgE and start lifelong venom immunotherapy if positive (plus epinephrine)',
          'Schedule stem cell transplantation to prevent repeat reactions'
        ],
        ans: 2,
        ok: 'Correct. Patients with a history of systemic Hymenoptera venom reaction should be evaluated for venom-specific IgE and placed on lifelong venom immunotherapy if positive, alongside self-injectable epinephrine.',
        no: 'Incomplete or inappropriate. Hymenoptera stings are a top anaphylaxis trigger: evaluate for venom-specific IgE and initiate lifelong venom immunotherapy if positive, in addition to prescribing self-injectable epinephrine.'
      },
      {
        tab: '4. KIT D816V ASM',
        stem: 'A 60-year-old woman with <i>KIT</i> D816V–positive ASM has Hb 9.2 g/dL, PLT 80,000/μL, and weight loss from malabsorption. Which tyrosine kinase inhibitor choice matches current first-line management?',
        opts: [
          'Imatinib as first-line TKI',
          'High-dose H<sub>2</sub> antihistamine alone',
          'Aspirin monotherapy',
          'Targeted TKI such as avapritinib'
        ],
        ans: 3,
        ok: 'Correct. Targeted TKIs such as avapritinib are now considered first-line for advanced SM or refractory symptoms in ISM. Imatinib is ineffective in most cases because <i>KIT</i> D816V mediates resistance.',
        no: 'Incorrect. Imatinib is not effective in most cases because the D816V <i>KIT</i> mutation mediates resistance. Targeted TKIs such as avapritinib are first-line for advanced SM (midostaurin, IFN-α, and cladribine are other cytoreductive options; systemic glucocorticoids help alleviate malabsorption).'
      }
    ];

    const state = { idx: 0, chosen: Array(cases.length).fill(null) };

    const progress = h('div', { class: 'ms-progress', 'aria-live': 'polite' });
    const tabs = h('div', { class: 'ms-tabs', role: 'group', 'aria-label': 'Management scenarios' });
    const caseBox = h('div', { class: 'ms-case' });
    const optsBox = h('div', { class: 'ms-opts', role: 'group', 'aria-label': 'Management choices' });
    const fb = h('div', { class: 'w-feedback', hidden: 'hidden', 'aria-live': 'polite' });
    const nextBtn = h('button', { type: 'button', class: 'btn primary' }, 'Next scenario');
    const resetBtn = h('button', { type: 'button', class: 'btn' }, 'Reset walkthrough');
    const actions = h('div', { class: 'ms-actions' }, nextBtn, resetBtn);

    const tabBtns = cases.map((c, i) => {
      const b = h('button', { type: 'button', class: 'ms-tab', 'aria-pressed': 'false' }, c.tab);
      b.addEventListener('click', () => {
        state.idx = i;
        draw();
      });
      tabs.appendChild(b);
      return b;
    });

    const draw = () => {
      const c = cases[state.idx];
      const answered = state.chosen.filter((x) => x !== null).length;
      const right = state.chosen.filter((x, i) => x === cases[i].ans).length;
      progress.textContent = `Scenario ${state.idx + 1} of ${cases.length} · Score: ${right} / ${answered} answered`;

      tabBtns.forEach((b, i) => {
        b.setAttribute('aria-pressed', i === state.idx ? 'true' : 'false');
        const mark = state.chosen[i] === null ? '' : state.chosen[i] === cases[i].ans ? ' ✓' : ' ✗';
        b.textContent = cases[i].tab + mark;
      });

      caseBox.innerHTML = c.stem;
      optsBox.innerHTML = '';
      const pick = state.chosen[state.idx];
      c.opts.forEach((opt, oi) => {
        const cls = ['ms-opt'];
        if (pick !== null && oi === pick) {
          cls.push(oi === c.ans ? 'is-right' : 'is-wrong');
        } else if (pick !== null && oi === c.ans) {
          cls.push('is-right');
        }
        const btn = h('button', {
          type: 'button',
          class: cls.join(' '),
          'aria-pressed': pick === oi ? 'true' : 'false'
        });
        btn.innerHTML = opt;
        btn.addEventListener('click', () => {
          state.chosen[state.idx] = oi;
          draw();
        });
        optsBox.appendChild(btn);
      });

      if (pick === null) {
        fb.hidden = true;
        fb.className = 'w-feedback';
        fb.textContent = '';
      } else {
        fb.hidden = false;
        const ok = pick === c.ans;
        fb.className = ok ? 'w-feedback ok' : 'w-feedback no';
        fb.innerHTML = ok ? c.ok : c.no;
      }

      nextBtn.textContent = state.idx < cases.length - 1 ? 'Next scenario' : 'Back to scenario 1';
    };

    nextBtn.addEventListener('click', () => {
      state.idx = (state.idx + 1) % cases.length;
      draw();
    });
    resetBtn.addEventListener('click', () => {
      state.idx = 0;
      state.chosen = Array(cases.length).fill(null);
      draw();
    });

    mount.appendChild(progress);
    mount.appendChild(tabs);
    mount.appendChild(caseBox);
    mount.appendChild(optsBox);
    mount.appendChild(fb);
    mount.appendChild(actions);
    draw();
  })();
});
