/* Interactive Slide Lab widgets for Ch 377: Inflammatory Myopathies
   1. #w-subtype-classifier      — 5-subtype pattern filter & muscle compartment SVG map
   2. #w-dm-msa-lab             — DM myositis-specific autoantibody (MSA) phenotype matrix
   3. #w-biopsy-matcher         — Histopathology, MRI, & clinical pattern matcher
   4. #w-steroid-taper-lab      — Prednisone dosing/taper calculator + Flare vs Steroid Myopathy
   5. #w-management-walkthrough — 4-case choose-the-next-step clinical walkthrough
*/
Site.ready(() => {
  /* =========================================================================
     1. Inflammatory Myopathy Pattern Classifier & Biopsy Compartment Map
     ========================================================================= */
  const sc = document.querySelector('#w-subtype-classifier');
  if (sc) {
    const body = sc.querySelector('.w-body');
    const clues = [
      { id: 'rash', label: 'Rash (yes / sometimes)' },
      { id: 'ibmPattern', label: 'Age >50 · finger flexors & quads' },
      { id: 'highCK', label: 'CK >10× normal' },
      { id: 'mildCK', label: 'CK normal or mildly ↑ (<10×)' },
      { id: 'ild', label: 'ILD associated' },
      { id: 'cancer', label: 'Malignancy risk' },
      { id: 'statin', label: 'Statin / anti-HMGCR link' },
      { id: 'refractory', label: 'No / minimal IS response' }
    ];

    const subtypes = [
      {
        code: 'DM',
        name: 'Dermatomyositis',
        sexAge: 'F > M · Childhood and adult',
        rash: 'Yes (heliotrope, Gottron, V/shawl)',
        weakness: 'Proximal > distal (or amyopathic/hypomyopathic)',
        ck: 'Normal or increased (up to 50× normal or higher)',
        msa: 'Anti-Mi-2, anti-MDA5, anti-TIF1-γ, anti-NXP-2, anti-SAE',
        biopsy: 'Perimysial & perivascular infiltrate; perifascicular atrophy (~50%); MxA & IFN-1 proteins; MAC on capillaries',
        infiltrate: 'CD4+ plasmacytoid dendritic cells, B cells, macrophages',
        isResp: 'Yes (first-line steroids; ProDERM-validated IVIG)',
        assoc: 'Myocarditis, ILD, malignancy (~15% in 2–3 yr), vasculitis, other CTDs',
        flags: ['rash', 'highCK', 'mildCK', 'ild', 'cancer'],
        compartment: 'dm'
      },
      {
        code: 'PM',
        name: 'Polymyositis',
        sexAge: 'F > M · Adult (idiopathic form rare)',
        rash: 'No',
        weakness: 'Proximal > distal, symmetric',
        ck: 'Always elevated in uncontrolled PM (up to 50× or higher)',
        msa: 'No DM-specific MSAs; biopsy mandatory to exclude IBM',
        biopsy: 'Endomysial & perivascular inflammation; ubiquitous MHC-1 expression',
        infiltrate: 'CD8+ T cells, macrophages, plasma cells',
        isResp: 'Yes (usually lifelong immunotherapy)',
        assoc: 'Myocarditis, ILD, other CTDs (cancer risk noted in prose; older series may have included misdiagnosed cases)',
        flags: ['highCK', 'ild', 'cancer'],
        compartment: 'pm'
      },
      {
        code: 'IMNM',
        name: 'Immune-Mediated Necrotizing Myopathy',
        sexAge: 'M = F · Children and adults',
        rash: 'No',
        weakness: 'Proximal > distal; acute or insidious',
        ck: 'Markedly elevated (>10× normal or higher)',
        msa: 'Anti-HMGCR (statin or non-statin) or anti-SRP',
        biopsy: 'Scattered necrotic/regenerating fibers; minimal infiltrate; MHC-I & MAC on sarcolemma of nonnecrotic fibers',
        infiltrate: 'Macrophages confined to necrotic fibers (myophagocytosis)',
        isResp: 'Yes (anti-HMGCR often IVIG; anti-SRP & seronegative often refractory / aggressive or triple therapy)',
        assoc: 'Malignancy, CTD, statin exposure (anti-HMGCR)',
        flags: ['highCK', 'cancer', 'statin'],
        compartment: 'imnm'
      },
      {
        code: 'ASyS',
        name: 'Antisynthetase Syndrome',
        sexAge: 'F > M · Children and adults',
        rash: 'Sometimes (mechanic hands, erythematous rash)',
        weakness: 'Proximal > distal',
        ck: 'Elevated (>10× normal or higher)',
        msa: 'Aminoacyl-tRNA synthetase Abs (25–35% of IM; Jo-1 commonest)',
        biopsy: 'Perimysial fragmentation (alkaline phosphatase red); perifascicular necrosis; MHC-I, HLA-DR, MAC on sarcolemma',
        infiltrate: 'CD4+ dendritic cells, B cells, macrophages',
        isResp: 'Yes (ILD often needs early rituximab or MMF)',
        assoc: 'Nonerosive arthritis, ILD, Raynaud’s, mechanic hands, fever (no clear malignancy increase)',
        flags: ['rash', 'highCK', 'ild'],
        compartment: 'asys'
      },
      {
        code: 'IBM',
        name: 'Inclusion Body Myositis',
        sexAge: 'M > F · Older adults (>50 years)',
        rash: 'No',
        weakness: 'Proximal & distal; finger/wrist flexors & knee extensors (often asymmetric)',
        ck: 'Normal or mildly elevated (usually <10× normal)',
        msa: 'Anti-cN-1A (1/3 to >2/3); LGL flow cytometry & reduced CD4/CD8 ratio',
        biopsy: 'Endomysial CD8+ invasion; MHC-I/HLA-DR; rimmed vacuoles (absent 20–30%); p62, LC3, TDP-43; COX− fibers; 15–18 nm EM filaments (Table 377-1)',
        infiltrate: 'CD8+ T cells (CD57+ KLRG1+), macrophages, plasma cells, myeloid DCs, LGLs',
        isResp: 'None or minimal (PT/OT & swallowing therapy)',
        assoc: 'Granular lymphocytic leukemia/lymphocytosis, sarcoidosis, sicca/Sjögren’s',
        flags: ['ibmPattern', 'mildCK', 'refractory'],
        compartment: 'ibm'
      }
    ];

    const selected = new Set();
    let activeCode = 'DM';

    const buildSvg = (type) => {
      const captionMap = {
        dm: 'DM: Perimysium & capillaries (MxA gradient, perifascicular atrophy)',
        pm: 'PM: Endomysial CD8+ infiltrate around nonnecrotic fibers',
        imnm: 'IMNM: Scattered necrotic fibers with macrophage phagocytosis, sparse infiltrate',
        asys: 'ASyS: Fragmented alkaline phosphatase+ perimysium & perifascicular necrosis',
        ibm: 'IBM: Endomysial invasion + rimmed vacuoles, p62+, & COX-negative fibers'
      };
      const isDM = type === 'dm';
      const isPM = type === 'pm';
      const isIMNM = type === 'imnm';
      const isASYS = type === 'asys';
      const isIBM = type === 'ibm';

      const perimysiumFill = isDM ? 'var(--accent-soft)' : isASYS ? 'var(--bad-soft)' : 'var(--surface-2)';
      const perimysiumStroke = isDM ? 'var(--accent)' : isASYS ? 'var(--bad)' : 'var(--line-strong)';
      const perimysiumDash = isASYS ? 'stroke-dasharray="6 4"' : '';

      const fibers = [
        { cx: 78, cy: 62, r: 19, rim: true },
        { cx: 126, cy: 58, r: 18, rim: true },
        { cx: 176, cy: 58, r: 19, rim: true },
        { cx: 226, cy: 58, r: 18, rim: true },
        { cx: 274, cy: 62, r: 19, rim: true },
        { cx: 74, cy: 108, r: 21, rim: true },
        { cx: 124, cy: 104, r: 22, rim: false },
        { cx: 176, cy: 104, r: 22, rim: false },
        { cx: 228, cy: 104, r: 22, rim: false },
        { cx: 278, cy: 108, r: 21, rim: true }
      ];

      const fiberSvg = fibers.map((f, idx) => {
        let r = f.r;
        let fill = 'var(--surface)';
        let stroke = 'var(--line-strong)';
        let extra = '';

        if (isDM && f.rim) {
          r = f.r - 5;
          fill = 'var(--accent-soft)';
          stroke = 'var(--accent)';
        } else if (isASYS && f.rim) {
          fill = idx % 2 === 0 ? 'var(--bad-soft)' : 'var(--warn-soft)';
          stroke = 'var(--bad)';
          extra = `<circle cx="${f.cx}" cy="${f.cy}" r="${Math.max(3, r - 8)}" fill="none" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="3 2"/>`;
        } else if (isIMNM && (idx === 1 || idx === 6 || idx === 8)) {
          fill = 'var(--bad-soft)';
          stroke = 'var(--bad)';
          extra = `<circle cx="${f.cx - 4}" cy="${f.cy - 2}" r="3" fill="var(--bad)"/><circle cx="${f.cx + 5}" cy="${f.cy + 3}" r="3" fill="var(--bad)"/>`;
        } else if (isIBM && (idx === 2 || idx === 6)) {
          fill = 'var(--warn-soft)';
          stroke = 'var(--warn)';
          extra = `<rect x="${f.cx - 6}" y="${f.cy - 4}" width="12" height="8" rx="2" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>`;
        } else if (isIBM && idx === 7) {
          fill = 'var(--surface-2)';
          stroke = 'var(--muted)';
          extra = `<text x="${f.cx}" y="${f.cy + 3.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink)">COX-</text>`;
        } else if (isPM && idx === 7) {
          stroke = 'var(--info)';
          fill = 'var(--info-soft)';
        }

        return `<circle cx="${f.cx}" cy="${f.cy}" r="${Math.max(4, r)}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>${extra}`;
      }).join('');

      const dots = [];
      if (isDM || isASYS) {
        [[56, 36], [150, 32], [250, 34], [302, 82], [46, 134], [190, 144]].forEach(([x, y]) => {
          dots.push(`<circle cx="${x}" cy="${y}" r="4" fill="${isDM ? 'var(--accent)' : 'var(--bad)'}"/>`);
        });
        dots.push(`<rect x="142" y="137" width="72" height="14" rx="2" fill="var(--surface)" stroke="${isDM ? 'var(--accent)' : 'var(--bad)'}" stroke-width="1.5"/>`);
        dots.push(`<text x="178" y="147.5" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink)">capillary</text>`);
      }
      if (isPM || isIBM) {
        [[151, 83], [152, 122], [199, 86], [202, 118], [100, 102], [252, 100]].forEach(([x, y]) => {
          dots.push(`<circle cx="${x}" cy="${y}" r="3.8" fill="var(--info)"/>`);
        });
      }

      return `
        <svg class="w-svg" viewBox="0 0 360 198" role="img" aria-label="${Site.esc(captionMap[type])}">
          <rect x="26" y="24" width="308" height="134" rx="3" fill="${perimysiumFill}" stroke="${perimysiumStroke}" stroke-width="2" ${perimysiumDash}/>
          <rect x="48" y="38" width="264" height="96" rx="3" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/>
          ${fiberSvg}
          ${dots.join('')}
          <text x="180" y="17" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink-soft)">Outer perimysium &amp; vessels · inner endomysium</text>
          <text x="180" y="182" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">${Site.esc(captionMap[type])}</text>
        </svg>`;
    };

    const render = () => {
      const activeClues = Array.from(selected);
      const matches = subtypes.filter((s) => activeClues.every((c) => s.flags.includes(c)));
      const matchCodes = new Set(matches.map((m) => m.code));
      if (!matchCodes.has(activeCode) && matches.length > 0) {
        activeCode = matches[0].code;
      }
      const cur = subtypes.find((s) => s.code === activeCode) || subtypes[0];

      body.innerHTML = `
        <p class="w-note" style="margin-top:0;">Tap bedside clues to filter the 5 major IM subtypes, then click any subtype card to inspect its Table 377-1 profile and dominant biopsy compartment.</p>
        <div class="sc-chips" role="group" aria-label="Filter inflammatory myopathies by clinical clue">
          ${clues.map((c) => `<button type="button" data-clue="${c.id}" aria-pressed="${selected.has(c.id)}">${Site.esc(c.label)}</button>`).join('')}
          ${selected.size ? '<button type="button" class="btn" id="sc-reset">Reset filters</button>' : ''}
        </div>
        <p class="w-note" aria-live="polite"><strong>${matches.length} of 5</strong> subtypes match selected clues${selected.size ? '' : ' (showing all)'}.</p>
        <div class="sc-list">
          ${subtypes.map((s) => {
            const isHit = matchCodes.has(s.code);
            const isAct = s.code === cur.code;
            const cls = ['sc-card', isHit ? (selected.size ? 'sc-hit' : '') : 'sc-dim', isAct ? 'sc-active' : ''].filter(Boolean).join(' ');
            return `<button type="button" class="${cls}" data-code="${s.code}" aria-pressed="${isAct}">
              <span class="sc-card-code">${s.code}</span>
              <span class="sc-card-name">${Site.esc(s.name)}</span>
              <span class="sc-card-tag">${isHit ? (selected.size ? 'Match' : 'Select') : 'Excluded by filter'}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="sc-detail">
          <div>
            ${buildSvg(cur.compartment)}
          </div>
          <div class="w-out" aria-live="polite">
            <div class="w-big">${Site.esc(cur.code)} · ${Site.esc(cur.name)}</div>
            <ul class="sc-kv">
              <li><strong>Sex / Onset:</strong> ${Site.esc(cur.sexAge)}</li>
              <li><strong>Rash:</strong> ${Site.esc(cur.rash)}</li>
              <li><strong>Weakness:</strong> ${Site.esc(cur.weakness)}</li>
              <li><strong>CK:</strong> ${Site.esc(cur.ck)}</li>
              <li><strong>Autoantibodies:</strong> ${Site.esc(cur.msa)}</li>
              <li><strong>Biopsy:</strong> ${Site.esc(cur.biopsy)}</li>
              <li><strong>Infiltrate:</strong> ${Site.esc(cur.infiltrate)}</li>
              <li><strong>IS Response:</strong> ${Site.esc(cur.isResp)}</li>
              <li><strong>Associated:</strong> ${Site.esc(cur.assoc)}</li>
            </ul>
          </div>
        </div>
      `;

      body.querySelectorAll('[data-clue]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.clue;
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          render();
        });
      });
      const reset = body.querySelector('#sc-reset');
      if (reset) {
        reset.addEventListener('click', () => {
          selected.clear();
          render();
        });
      }
      body.querySelectorAll('[data-code]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCode = btn.dataset.code;
          render();
        });
      });
    };

    render();
  }

  /* =========================================================================
     2. DM Myositis-Specific Autoantibody (MSA) Phenotype Explorer
     ========================================================================= */
  const msa = document.querySelector('#w-dm-msa-lab');
  if (msa) {
    const body = msa.querySelector('.w-body');
    const items = [
      {
        id: 'mi2',
        label: 'Anti-Mi-2',
        full: 'Anti–Mi-2 (CHD4/NuRD complex)',
        prevText: '15–20% of DM',
        metricLabel: 'Prevalence in DM (upper bound)',
        metricValue: '15–20%',
        barPct: 20,
        badge: 'Favorable Prognosis',
        riskCls: 'msa-risk-good',
        clinical: 'Acute onset, florid rash, and prominent proximal weakness.',
        ck: 'Not separately specified; CK is elevated in 70–80% of DM overall.',
        ild: 'Not a hallmark feature in this chapter profile.',
        cancer: 'Not specifically flagged for cancer in this chapter (unlike anti-TIF1-γ, anti-NXP-2, anti-SAE).',
        prognosis: 'Good response to therapy and favorable prognosis. Mechanism note: antibodies may enter myonuclei and inhibit CHD4/NuRD.'
      },
      {
        id: 'mda5',
        label: 'Anti-MDA5',
        full: 'Anti–MDA5 (melanoma differentiation-associated gene 5)',
        prevText: '10–20% DM · up to 65% CADM',
        metricLabel: 'Share of clinically amyopathic DM (upper bound)',
        metricValue: 'up to 65%',
        barPct: 65,
        badge: 'High ILD Risk',
        riskCls: 'msa-risk-high',
        clinical: 'Palmar rash, severe ischemic skin ulcerations; strongly enriched in clinically amyopathic DM.',
        ck: 'Often normal or minimal muscle disease in clinically amyopathic DM (up to 65% anti-MDA5+).',
        ild: 'Rapidly progressive ILD — urgent pulmonary vigilance required.',
        cancer: 'Not specifically flagged for cancer in this chapter; major concern is rapidly progressive ILD.',
        prognosis: 'High-morbidity pulmonary phenotype; compare ILD severity sharply with anti-SAE (usually mild).'
      },
      {
        id: 'tif1',
        label: 'Anti-TIF1-γ',
        full: 'Anti–TIF1-γ (p155)',
        prevText: 'Cancer-DM: 70% sens · 89% spec',
        metricLabel: 'Sensitivity for adult cancer-associated DM',
        metricValue: '70% (89% specificity)',
        barPct: 70,
        badge: 'Cancer Alert',
        riskCls: 'msa-risk-high',
        clinical: 'Strongly flags adult cancer-associated dermatomyositis.',
        ck: 'Not separately specified; CK is elevated in 70–80% of DM overall.',
        ild: 'Not the signature feature (unlike anti-MDA5).',
        cancer: '89% specificity and 70% sensitivity for adult cancer-associated DM.',
        prognosis: 'Enhanced vigilance and screening for underlying malignancy is critical.'
      },
      {
        id: 'nxp2',
        label: 'Anti-NXP-2',
        full: 'Anti–NXP-2 (nuclear matrix protein 2)',
        prevText: 'Up to 17% of DM',
        metricLabel: 'Prevalence in DM (upper bound)',
        metricValue: 'up to 17%',
        barPct: 17,
        badge: 'Calcinosis / Cancer',
        riskCls: 'msa-risk-warn',
        clinical: 'Calcinosis, subcutaneous edema, distal weakness, and dysphagia.',
        ck: 'Not separately specified; CK is elevated in 70–80% of DM overall.',
        ild: 'Not highlighted as a hallmark feature.',
        cancer: 'Associated with underlying malignancy.',
        prognosis: 'Screen carefully for dysphagia/aspiration, calcinosis, and cancer.'
      },
      {
        id: 'sae',
        label: 'Anti-SAE',
        full: 'Anti–SAE (SUMO activating enzyme)',
        prevText: '1.5–8% of DM · 14–57% cancer',
        metricLabel: 'Underlying cancer rate in anti-SAE DM (upper bound)',
        metricValue: '14–57% (prevalence 1.5–8%)',
        barPct: 57,
        badge: 'Cancer / Mild ILD',
        riskCls: 'msa-risk-warn',
        clinical: 'Most manifest initially with skin rash alone.',
        ck: 'CK often normal; ~1/3 have elevated serum aldolase.',
        ild: 'ILD can occur, but unlike anti-MDA5 amyopathic DM it is usually mild.',
        cancer: 'Associated with underlying cancer in 14–57% of patients.',
        prognosis: 'Check serum aldolase if CK is normal and pursue malignancy screening.'
      }
    ];

    let activeId = 'mi2';

    const draw = () => {
      const cur = items.find((x) => x.id === activeId) || items[0];
      const w = Math.max(0, Math.min(100, cur.barPct));
      body.innerHTML = `
        <p class="w-note" style="margin-top:0;">Select a DM-specific autoantibody to inspect its cited statistic, CK/aldolase pattern, ILD severity, and cancer risk (Ch. 377 text). Note: each bar plots the distinct metric labeled above it—not a shared axis across antibodies.</p>
        <div class="msa-tabs" role="group" aria-label="DM autoantibodies">
          ${items.map((it) => `<button type="button" data-msa="${it.id}" aria-pressed="${it.id === cur.id}">${Site.esc(it.label)}</button>`).join('')}
        </div>
        <div class="msa-panel ${cur.riskCls}" aria-live="polite">
          <div class="msa-head">
            <h5 class="msa-name">${Site.esc(cur.full)}</h5>
            <span class="msa-prev">${Site.esc(cur.badge)} · ${Site.esc(cur.prevText)}</span>
          </div>
          <p class="w-note" style="margin:0 0 4px;"><strong>${Site.esc(cur.metricLabel)}:</strong> ${Site.esc(cur.metricValue)}</p>
          <div class="meter" role="img" aria-label="${Site.esc(cur.metricLabel)}: ${Site.esc(cur.metricValue)}"><i style="width:${w}%"></i></div>
          <div class="msa-grid">
            <div class="msa-cell"><strong>Clinical Phenotype</strong><span>${Site.esc(cur.clinical)}</span></div>
            <div class="msa-cell"><strong>CK &amp; Aldolase</strong><span>${Site.esc(cur.ck)}</span></div>
            <div class="msa-cell"><strong>ILD Severity</strong><span>${Site.esc(cur.ild)}</span></div>
            <div class="msa-cell"><strong>Malignancy Link</strong><span>${Site.esc(cur.cancer)}</span></div>
          </div>
          <p class="w-note" style="margin:10px 0 0;"><strong>Takeaway:</strong> ${Site.esc(cur.prognosis)}</p>
        </div>
      `;
      body.querySelectorAll('[data-msa]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.msa;
          draw();
        });
      });
    };
    draw();
  }

  /* =========================================================================
     3. Myositis Histopathology & MRI Pattern Matcher
     ========================================================================= */
  const bm = document.querySelector('#w-biopsy-matcher');
  if (bm) {
    const body = bm.querySelector('.w-body');
    const qs = [
      {
        label: 'Slide 1',
        stem: 'Muscle biopsy shows small, dark basophilic fibers along the edge of fascicles bordering disrupted perimysium, plus intense superficial-to-deep brown MxA staining and capillary MxA positivity.',
        opts: ['Dermatomyositis (DM)', 'Antisynthetase syndrome (ASyS)', 'Polymyositis (PM)', 'Inclusion body myositis (IBM)'],
        ans: 0,
        ok: 'Correct — perifascicular atrophy plus MxA gradient and capillary staining (Fig. 377-2) are signatures of DM driven by type I IFN (IFN-β).',
        no: 'Not quite. ASyS also affects the perifascicular border, but features red alkaline phosphatase–positive perimysial fragmentation and HLA-DR (IFN-γ) rather than the classic MxA gradient.'
      },
      {
        label: 'MRI 2',
        stem: 'Axial STIR MRI of both thighs in a patient with elevated CK shows intense bright edema symmetrically concentrated in the anterior midline rectus femoris muscles, while vastus medialis/lateralis are less prominent.',
        opts: ['Inclusion body myositis (IBM)', 'Polymyositis (PM) — acute edema pattern (Fig. 377-3)', 'Steroid myopathy', 'Fibromyalgia'],
        ans: 1,
        ok: 'Correct — bright STIR edema centered on rectus femoris (Fig. 377-3) contrasts directly with IBM, which selectively targets vastus medialis/lateralis with sparing of rectus femoris.',
        no: 'Look closely at which thigh muscle is affected: IBM selectively hits vastus medialis and lateralis while sparing rectus femoris (Fig. 377-7F–G).'
      },
      {
        label: 'Slide 3',
        stem: 'CK is 18× normal. Biopsy shows scattered pale necrotic fibers containing small dark cells undergoing phagocytosis, minimal inflammatory infiltrate around intact fibers, and sarcolemmal MAC on scattered nonnecrotic fibers.',
        opts: ['Dermatomyositis (DM)', 'Inclusion body myositis (IBM)', 'Immune-mediated necrotizing myopathy (IMNM)', 'Chronic neurogenic denervation'],
        ans: 2,
        ok: 'Correct — paucicellular multifocal necrosis with macrophages confined to myophagocytosis (Fig. 377-5) defines IMNM (check anti-HMGCR and anti-SRP).',
        no: 'Remember the key contrast: in PM and IBM, endomysial CD8+ T cells surround intact nonnecrotic fibers; in IMNM, inflammatory cells are sparse and confined to dying fibers.'
      },
      {
        label: 'Slide 4',
        stem: 'Biopsy from a patient with arthritis, Raynaud’s, and honeycombing on chest CT shows frayed, edematous perimysial connective tissue staining bright red on alkaline phosphatase, perifascicular necrosis, and sarcolemmal HLA-DR.',
        opts: ['Polymyositis (PM)', 'Antisynthetase syndrome (ASyS)', 'Dermatomyositis (DM)', 'Toxic statin myopathy'],
        ans: 1,
        ok: 'Correct — bright red alkaline phosphatase perimysial fragmentation, perifascicular necrosis, and HLA-DR (IFN-γ axis) are the classic triad of ASyS (Fig. 377-6).',
        no: 'DM shows more perifascicular atrophy and MxA (type I IFN), whereas alkaline phosphatase–red fragmented perimysium + HLA-DR signals ASyS.'
      },
      {
        label: 'Slide 5',
        stem: 'Biopsy of a 65-year-old man with weak finger flexors shows endomysial CD8+ CD57+ KLRG1+ T cells invading nonnecrotic fibers, NO rimmed vacuoles, pale COX-negative fibers, and discrete cytoplasmic p62 aggregates.',
        opts: ['Polymyositis (PM) — IBM excluded by absent vacuoles', 'Steroid myopathy', 'Inclusion body myositis (IBM)', 'Anti-Mi-2 dermatomyositis'],
        ans: 2,
        ok: 'Correct — rimmed vacuoles are absent in 20–30% of IBM biopsies. COX-negative mitochondrial fibers and p62 inclusions (Fig. 377-8) confirm IBM alongside the finger flexor/quadriceps pattern.',
        no: 'Classic trap! Absent rimmed vacuoles do NOT exclude IBM (missing in 20–30% of cases). COX-negative fibers and p62 inclusions separate IBM from PM.'
      }
    ];

    let idx = 0;
    const picks = {};

    const draw = () => {
      const q = qs[idx];
      const chosen = picks[idx];
      const solved = Object.keys(picks).filter((k) => picks[k] === qs[k].ans).length;
      const done = Object.keys(picks).length;

      body.innerHTML = `
        <div class="bm-nav" role="group" aria-label="Choose pathology or MRI case">
          ${qs.map((it, i) => {
            const mark = picks[i] === undefined ? '' : picks[i] === it.ans ? ' ✓' : ' ×';
            return `<button type="button" data-bm-nav="${i}" aria-pressed="${i === idx}">${Site.esc(it.label)}${mark}</button>`;
          }).join('')}
        </div>
        <p class="w-note" style="margin-top:0;">Score: <strong>${solved} / ${qs.length}</strong> correct (${done} attempted).</p>
        <div class="bm-stem">${Site.esc(q.stem)}</div>
        <div class="bm-opts" role="group" aria-label="Diagnosis options">
          ${q.opts.map((opt, oi) => `<button type="button" data-bm-opt="${oi}" aria-pressed="${chosen === oi}">${String.fromCharCode(65 + oi)}. ${Site.esc(opt)}</button>`).join('')}
        </div>
        ${chosen !== undefined ? `<div class="w-feedback ${chosen === q.ans ? 'ok' : 'no'}" aria-live="polite">${Site.esc(chosen === q.ans ? q.ok : q.no)}</div>` : '<p class="w-note">Select an option to check your biopsy/MRI localization.</p>'}
      `;

      body.querySelectorAll('[data-bm-nav]').forEach((b) => {
        b.addEventListener('click', () => {
          idx = Number(b.dataset.bmNav);
          draw();
        });
      });
      body.querySelectorAll('[data-bm-opt]').forEach((b) => {
        b.addEventListener('click', () => {
          picks[idx] = Number(b.dataset.bmOpt);
          draw();
        });
      });
    };
    draw();
  }

  /* =========================================================================
     4. Prednisone Taper Planner & Relapse vs Steroid Myopathy Lab
     ========================================================================= */
  const st = document.querySelector('#w-steroid-taper-lab');
  if (st) {
    const body = st.querySelector('.w-body');
    let mode = 'taper';
    let wt = 70;
    let mult = 1.0;
    let interval = 2;
    let severe = false;

    const disc = {
      timing: 'high',
      ck: 'normal',
      cush: 'yes',
      emg: 'quiet'
    };

    const buildTaperSvg = (points) => {
      const W = 360;
      const H = 156;
      const padL = 40;
      const padR = 14;
      const padT = 22;
      const padB = 30;
      const maxWk = Math.max(1, points[points.length - 1].wk);
      const maxDose = Math.max(20, points[0].dose);
      const xOf = (wk) => padL + (wk / maxWk) * (W - padL - padR);
      const yOf = (d) => H - padB - (d / maxDose) * (H - padT - padB);

      let pathD = '';
      points.forEach((p, i) => {
        const x = Math.round(xOf(p.wk));
        const y = Math.round(yOf(p.dose));
        if (i === 0) pathD += `M${x} ${y}`;
        else {
          const prevY = Math.round(yOf(points[i - 1].dose));
          pathD += ` L${x} ${prevY} L${x} ${y}`;
        }
      });

      const y20 = Math.round(yOf(20));
      const y10 = Math.round(yOf(10));

      return `
        <svg class="w-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Prednisone step-down taper curve after high-dose plateau">
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--line-strong)" stroke-width="1.2"/>
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--line-strong)" stroke-width="1.2"/>
          <line x1="${padL}" y1="${y20}" x2="${W - padR}" y2="${y20}" stroke="var(--warn)" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="${padL}" y1="${y10}" x2="${W - padR}" y2="${y10}" stroke="var(--good)" stroke-width="1" stroke-dasharray="4 3"/>
          <path d="${pathD}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
          <text x="${padL - 6}" y="${padT + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${maxDose}</text>
          <text x="${padL - 6}" y="${y20 + 3.5}" text-anchor="end" font-size="10" fill="var(--warn)">20</text>
          <text x="${padL - 6}" y="${y10 + 3.5}" text-anchor="end" font-size="10" fill="var(--good)">10</text>
          <text x="${padL}" y="${H - 10}" text-anchor="start" font-size="10" fill="var(--muted)">Wk 0 (post-plateau)</text>
          <text x="${W - padR}" y="${H - 10}" text-anchor="end" font-size="10" fill="var(--muted)">Wk ${maxWk} (≤10 mg goal)</text>
          <text x="${W - padR}" y="${padT - 6}" text-anchor="end" font-size="10" fill="var(--ink-soft)">Slow to 2.5 mg steps at 20 mg</text>
        </svg>`;
    };

    const calcTaper = () => {
      const raw = Math.round(wt * mult * 10) / 10;
      const capped = Math.min(100, Math.round(raw));
      const startDose = Math.max(10, Math.min(100, Math.round(capped / 5) * 5));
      const pts = [{ wk: 0, dose: startDose }];
      let d = startDose;
      let wk = 0;
      while (d > 20) {
        d = Math.max(20, d - 5);
        wk += interval;
        pts.push({ wk, dose: d });
      }
      while (d > 10) {
        d = Math.max(10, d - 2.5);
        wk += interval;
        pts.push({ wk, dose: d });
      }
      return {
        raw,
        startDose,
        pts,
        totalTaperWk: wk,
        fastSteps: Math.max(0, Math.ceil((startDose - 20) / 5)),
        slowSteps: Math.max(0, Math.ceil((Math.min(20, startDose) - 10) / 2.5))
      };
    };

    const updateTaperReadout = () => {
      const res = calcTaper();
      const wtOut = body.querySelector('#st-wt-out');
      const kpiStart = body.querySelector('#st-kpi-start');
      const kpiFast = body.querySelector('#st-kpi-fast');
      const kpiSlow = body.querySelector('#st-kpi-slow');
      const kpiSpan = body.querySelector('#st-kpi-span');
      const svgWrap = body.querySelector('#st-svg-wrap');
      const sevWrap = body.querySelector('#st-sev-wrap');
      const noteEl = body.querySelector('#st-calc-note');
      if (wtOut) wtOut.textContent = `${wt} kg`;
      if (kpiStart) kpiStart.textContent = `${res.startDose} mg/d`;
      if (kpiFast) kpiFast.textContent = String(res.fastSteps);
      if (kpiSlow) kpiSlow.textContent = String(res.slowSteps);
      if (kpiSpan) kpiSpan.textContent = `${res.totalTaperWk} wk`;
      if (svgWrap) svgWrap.innerHTML = buildTaperSvg(res.pts);
      if (sevWrap) {
        sevWrap.innerHTML = severe
          ? '<div class="w-feedback no" style="margin-bottom:8px;">First give <strong>IV methylprednisolone 1 g daily × 3 days</strong> before starting oral prednisone (and consider concurrent second-line therapy).</div>'
          : '';
      }
      if (noteEl) {
        noteEl.textContent = `Exact calculation: ${wt} × ${mult} = ${res.raw} mg/d${res.raw > 100 ? ' → capped at 100 mg/d' : ''} (rounded to nearest 5 mg step for taper plot). Typical adult start is 60 mg daily, held 3–6 months until strength normalizes or plateaus before tapering.`;
      }
    };

    const draw = () => {
      if (mode === 'taper') {
        const res = calcTaper();

        body.innerHTML = `
          <div class="st-mode" role="group" aria-label="Steroid lab mode">
            <button type="button" data-st-mode="taper" aria-pressed="true">Prednisone Dose &amp; Taper</button>
            <button type="button" data-st-mode="disc" aria-pressed="false">Relapse vs Steroid Myopathy</button>
          </div>
          <div class="st-grid">
            <div>
              <div class="w-row">
                <label for="st-wt">Patient weight (kg)</label>
                <output id="st-wt-out" for="st-wt">${wt} kg</output>
                <input id="st-wt" type="range" min="40" max="110" step="5" value="${wt}">
              </div>
              <p class="w-note" style="margin:6px 0 4px;">Starting factor (book range 0.75–1.5 mg/kg, max 100 mg/d):</p>
              <div class="w-choices" role="group" aria-label="Starting mg per kg">
                ${[0.75, 1.0, 1.25, 1.5].map((m) => `<button type="button" data-st-mult="${m}" aria-pressed="${mult === m}">${m} mg/kg</button>`).join('')}
              </div>
              <p class="w-note" style="margin:8px 0 4px;">Taper interval (book range every 2–4 weeks):</p>
              <div class="w-choices" role="group" aria-label="Taper interval">
                <button type="button" data-st-int="2" aria-pressed="${interval === 2}">Every 2 weeks</button>
                <button type="button" data-st-int="4" aria-pressed="${interval === 4}">Every 4 weeks</button>
              </div>
              <label class="w-check" style="margin-top:8px;">
                <input type="checkbox" id="st-severe" ${severe ? 'checked' : ''}>
                <span>Severe weakness, ILD, or myocarditis present</span>
              </label>
            </div>
            <div class="w-out" aria-live="polite">
              <div class="st-readout">
                <div class="st-kpi"><span>Start (cap 100)</span><b id="st-kpi-start">${res.startDose} mg/d</b></div>
                <div class="st-kpi"><span>5 mg steps</span><b id="st-kpi-fast">${res.fastSteps}</b></div>
                <div class="st-kpi"><span>2.5 mg steps</span><b id="st-kpi-slow">${res.slowSteps}</b></div>
                <div class="st-kpi"><span>Taper span</span><b id="st-kpi-span">${res.totalTaperWk} wk</b></div>
              </div>
              <div id="st-sev-wrap">${severe ? '<div class="w-feedback no" style="margin-bottom:8px;">First give <strong>IV methylprednisolone 1 g daily × 3 days</strong> before starting oral prednisone (and consider concurrent second-line therapy).</div>' : ''}</div>
              <div id="st-svg-wrap">${buildTaperSvg(res.pts)}</div>
              <p class="w-note" id="st-calc-note" style="margin:6px 0 0;">Exact calculation: ${wt} × ${mult} = ${res.raw} mg/d${res.raw > 100 ? ' → capped at 100 mg/d' : ''} (rounded to nearest 5 mg step for taper plot). Typical adult start is 60 mg daily, held 3–6 months until strength normalizes or plateaus before tapering.</p>
            </div>
          </div>
        `;

        const wtEl = body.querySelector('#st-wt');
        if (wtEl) {
          wtEl.addEventListener('input', () => {
            wt = Math.max(40, Math.min(110, Number(wtEl.value) || 70));
            updateTaperReadout();
          });
        }
        body.querySelectorAll('[data-st-mult]').forEach((b) => b.addEventListener('click', () => {
          mult = Number(b.dataset.stMult);
          body.querySelectorAll('[data-st-mult]').forEach((btn) => btn.setAttribute('aria-pressed', String(Number(btn.dataset.stMult) === mult)));
          updateTaperReadout();
        }));
        body.querySelectorAll('[data-st-int]').forEach((b) => b.addEventListener('click', () => {
          interval = Number(b.dataset.stInt);
          body.querySelectorAll('[data-st-int]').forEach((btn) => btn.setAttribute('aria-pressed', String(Number(btn.dataset.stInt) === interval)));
          updateTaperReadout();
        }));
        const sevEl = body.querySelector('#st-severe');
        if (sevEl) sevEl.addEventListener('change', () => {
          severe = sevEl.checked;
          updateTaperReadout();
        });
      } else {
        const steroidScore =
          (disc.timing === 'high' ? 1 : 0) +
          (disc.ck === 'normal' ? 1 : 0) +
          (disc.cush === 'yes' ? 1 : 0) +
          (disc.emg === 'quiet' ? 1 : 0);
        const relapseScore =
          (disc.timing === 'taper' ? 1 : 0) +
          (disc.ck === 'rising' ? 1 : 0) +
          (disc.emg === 'active' ? 1 : 0);

        let verdict = 'Mixed Pattern — Reassess Carefully';
        let cls = 'w-feedback';
        let msg = 'Features split between steroid myopathy and myositis relapse. Adjust based primarily on the objective clinical exam and consider repeating EMG or reviewing CK trajectory.';
        if (steroidScore >= 3) {
          verdict = 'Favors Steroid Myopathy';
          cls = 'w-feedback ok';
          msg = `${steroidScore}/4 steroid-myopathy features present (high-dose onset, normal CK, cushingoid excess, no EMG irritability). Avoid reflexively increasing prednisone—reassess using the objective clinical exam.`;
        } else if (relapseScore >= 2 && steroidScore <= 1) {
          verdict = 'Favors Myositis Relapse';
          cls = 'w-feedback no';
          msg = `${relapseScore}/3 relapse features present (weakness during taper, increasing CK, abnormal spontaneous EMG activity). Adjust immunotherapy guided primarily by the objective clinical exam.`;
        }

        body.innerHTML = `
          <div class="st-mode" role="group" aria-label="Steroid lab mode">
            <button type="button" data-st-mode="taper" aria-pressed="false">Prednisone Dose &amp; Taper</button>
            <button type="button" data-st-mode="disc" aria-pressed="true">Relapse vs Steroid Myopathy</button>
          </div>
          <p class="w-note" style="margin-top:0;">Toggle the patient’s bedside features to differentiate steroid myopathy from myositis relapse (Harrison’s Ch. 377 Glucocorticoids guidance).</p>
          <div class="st-disc-grid">
            <div class="st-field">
              <span class="st-field-label">When weakness started</span>
              <div class="st-pair">
                <button type="button" data-d-k="timing" data-d-v="high" aria-pressed="${disc.timing === 'high'}">On high dose</button>
                <button type="button" data-d-k="timing" data-d-v="taper" aria-pressed="${disc.timing === 'taper'}">During taper</button>
              </div>
            </div>
            <div class="st-field">
              <span class="st-field-label">Serum CK trend</span>
              <div class="st-pair">
                <button type="button" data-d-k="ck" data-d-v="normal" aria-pressed="${disc.ck === 'normal'}">Normal CK</button>
                <button type="button" data-d-k="ck" data-d-v="rising" aria-pressed="${disc.ck === 'rising'}">Increasing CK</button>
              </div>
            </div>
            <div class="st-field">
              <span class="st-field-label">Ecchymoses / “moon facies”</span>
              <div class="st-pair">
                <button type="button" data-d-k="cush" data-d-v="yes" aria-pressed="${disc.cush === 'yes'}">Present</button>
                <button type="button" data-d-k="cush" data-d-v="no" aria-pressed="${disc.cush === 'no'}">Absent</button>
              </div>
            </div>
            <div class="st-field">
              <span class="st-field-label">EMG membrane irritability</span>
              <div class="st-pair">
                <button type="button" data-d-k="emg" data-d-v="quiet" aria-pressed="${disc.emg === 'quiet'}">Absent</button>
                <button type="button" data-d-k="emg" data-d-v="active" aria-pressed="${disc.emg === 'active'}">Spontaneous activity</button>
              </div>
            </div>
          </div>
          <div class="${cls}" aria-live="polite"><strong>${Site.esc(verdict)}:</strong> ${Site.esc(msg)}</div>
        `;

        body.querySelectorAll('[data-d-k]').forEach((b) => b.addEventListener('click', () => {
          disc[b.dataset.dK] = b.dataset.dV;
          draw();
        }));
      }

      body.querySelectorAll('[data-st-mode]').forEach((b) => b.addEventListener('click', () => {
        mode = b.dataset.stMode;
        draw();
      }));
    };

    draw();
  }

  /* =========================================================================
     5. Choose the Next Step: Clinical Management Walkthrough
     ========================================================================= */
  const mw = document.querySelector('#w-management-walkthrough');
  if (mw) {
    const body = mw.querySelector('.w-body');
    const cases = [
      {
        tag: 'Case 1 · Severe DM + ILD',
        vignette: 'A 52-year-old woman presents with Gottron papules, dysphagia, severe proximal weakness (MRC 3/5), and newly diagnosed interstitial lung disease on CT.',
        opts: [
          'IV methylprednisolone × 3 d, oral prednisone, plus second-line agent (e.g., MMF)',
          'Oral prednisone 20 mg/d alone with reassessment in 6 months',
          'Azathioprine monotherapy alone, checking strength at 6 weeks',
          'Withhold immunotherapy because dysphagia indicates steroid-refractory IBM'
        ],
        ans: 0,
        ok: 'Best next step — severe weakness or organ involvement (ILD, myocarditis) calls for IV methylprednisolone 1 g daily × 3 days prior to oral prednisone, plus up-front second-line therapy. Mycophenolate mofetil is the second-line agent of choice in myositis with ILD.',
        no: 'Not ideal. Severe weakness + ILD requires pulse IV methylprednisolone first plus up-front second-line therapy (with MMF favored for ILD). Azathioprine alone takes 6–18 months, and dysphagia also occurs in DM.'
      },
      {
        tag: 'Case 2 · Statin-Exposed Anti-HMGCR IMNM',
        vignette: 'A 63-year-old man on atorvastatin develops symmetric proximal weakness and CK 16× normal. Stopping the statin 10 weeks ago brought no improvement. Serum anti-HMGCR antibodies are strongly positive.',
        opts: [
          'Observe off statins for 6 months because toxic myopathy resolves slowly',
          'Start IVIG monotherapy (or triple therapy if refractory) and screen for cancer',
          'Start a complement inhibitor guided by sarcolemmal MAC deposition',
          'Reassure him that anti-HMGCR IMNM carries no malignancy risk'
        ],
        ans: 1,
        ok: 'Best next step — anti-HMGCR IMNM does not resolve upon statin cessation, often responds to IVIG monotherapy (2 g/kg over 2–5 d monthly × ≥3 mo), and warrants malignancy workup. Note that refractory IMNM may need prednisone + methotrexate + IVIG (or rituximab).',
        no: 'Careful — unlike toxic statin myopathy, anti-HMGCR IMNM progresses without immunotherapy; a complement inhibitor trial failed in both anti-HMGCR and anti-SRP IMNM; and cancer screening should be performed.'
      },
      {
        tag: 'Case 3 · Refractory Asymmetric Weakness (>50 yr)',
        vignette: 'A 68-year-old man diagnosed with “polymyositis” 1 year ago has progressed despite prednisone 60 mg/d + methotrexate. Exam shows asymmetric ventral forearm atrophy, weak finger flexors, medial thigh hollowing, and CK 2.5× normal.',
        opts: [
          'Double prednisone to 120 mg/d and initiate monthly IV cyclophosphamide',
          'Escalate subcutaneous methotrexate to 50 mg/week indefinitely',
          'Reassess for IBM (repeat biopsy, cN-1A), taper steroids, and start PT/OT',
          'Check serum complement C3/C4 and initiate oral tacrolimus twice daily'
        ],
        ans: 2,
        ok: 'Best next step — nonresponse to high-dose prednisone plus finger flexor/quadriceps atrophy and CK <10× strongly indicates IBM. Avoid prolonged toxic immunosuppression; confirm diagnosis and shift care to PT, OT, and swallowing therapy.',
        no: 'Do not escalate immunosuppression without questioning the diagnosis. Nonresponse to high-dose prednisone warrants reconsidering IBM/dystrophy and repeating biopsy; IBM does not respond to immunotherapy.'
      },
      {
        tag: 'Case 4 · Anti-PD-1 Checkpoint Myositis',
        vignette: 'Two cycles after starting anti-PD-1 therapy for melanoma, a 64-year-old man develops acute neck and thigh pain/weakness plus diplopia, ptosis, and dysphagia.',
        opts: [
          'Continue anti-PD-1 because checkpoint myositis is usually self-limited',
          'Prescribe oral colchicine and repeat serum CK in 3 months',
          'Perform empiric esophageal dilation as initial first-line management',
          'Stop ICI, evaluate CK/AChR/myocarditis, and give steroids or IVIG'
        ],
        ans: 3,
        ok: 'Best next step — checkpoint inhibitor myositis presents after 1–2 cycles and can co-occur with both myocarditis and myasthenia gravis. Stop the ICI, check CK + AChR/slow RNS, evaluate for myocarditis, and treat concurrently with glucocorticoids or IVIG.',
        no: 'Incorrect — continuing anti-PD-1 risks worsening myositis, myocarditis, and coexisting myasthenia gravis (dysphagia, dysarthria, diplopia). Prompt cessation plus concurrent glucocorticoids or IVIG is essential.'
      }
    ];

    let cIdx = 0;
    const answers = {};

    const draw = () => {
      const c = cases[cIdx];
      const pick = answers[cIdx];
      const score = Object.keys(answers).filter((k) => answers[k] === cases[k].ans).length;

      body.innerHTML = `
        <div class="mw-cases" role="group" aria-label="Choose clinical case">
          ${cases.map((it, i) => {
            const mark = answers[i] === undefined ? '' : answers[i] === it.ans ? ' ✓' : ' ×';
            return `<button type="button" data-mw-case="${i}" aria-pressed="${i === cIdx}">Case ${i + 1}${mark}</button>`;
          }).join('')}
        </div>
        <div class="mw-meta">${Site.esc(c.tag)} · Solved: ${score}/${cases.length}</div>
        <div class="mw-vignette">${Site.esc(c.vignette)}</div>
        <div class="mw-opts" role="group" aria-label="Management options">
          ${c.opts.map((opt, oi) => `<button type="button" data-mw-opt="${oi}" aria-pressed="${pick === oi}">${String.fromCharCode(65 + oi)}. ${Site.esc(opt)}</button>`).join('')}
        </div>
        ${pick !== undefined ? `<div class="w-feedback ${pick === c.ans ? 'ok' : 'no'}" aria-live="polite">${Site.esc(pick === c.ans ? c.ok : c.no)}</div>` : '<p class="w-note">Choose the single best next step to reveal Harrison’s reasoning.</p>'}
      `;

      body.querySelectorAll('[data-mw-case]').forEach((b) => b.addEventListener('click', () => {
        cIdx = Number(b.dataset.mwCase);
        draw();
      }));
      body.querySelectorAll('[data-mw-opt]').forEach((b) => b.addEventListener('click', () => {
        answers[cIdx] = Number(b.dataset.mwOpt);
        draw();
      }));
    };
    draw();
  }
});
