/* Interactive Slide Lab widgets for ch380-s1: IgG4-Related Disease
   1. #w-organ-explorer   — Filterable Table 380-1 organ clue & mimic explorer
   2. #w-prozone-lab      — Qualitative nephelometry & prozone effect simulator
   3. #w-histology-sorter — Supports vs mitigates against biopsy classifier
   4. #w-management-case  — 3-scenario management decision walkthrough
*/
Site.ready(() => {
  const esc = Site.esc;

  /* --------------------------------------- 1. Organ-System Clue Explorer */
  (() => {
    const body = document.querySelector('#w-organ-explorer .w-body');
    if (!body) return;

    const CLUES = [
      { id: 'all', label: 'All (14)' },
      { id: 'mass', label: 'Mass / pseudotumor' },
      { id: 'allergy', label: 'Allergic / eosinophilic' },
      { id: 'jaundice', label: 'Jaundice / obstructive' },
      { id: 'endo', label: 'Endocrine' },
      { id: 'vascular', label: 'Vascular / fibrotic' },
      { id: 'incidental', label: 'Incidental imaging' },
      { id: 'complement', label: 'Hypocomplementemia' }
    ];

    const ORGANS = [
      {
        name: 'Orbits & periorbital',
        tags: ['mass'],
        features: 'Painless eyelid or periocular swelling; orbital pseudotumor; dacryoadenitis; dacryocystitis; orbital myositis; mass lesions extending into the pterygopalatine fossa and infiltrating along the trigeminal nerve.',
        imaging: 'MRI orbits: enhancement and enlargement of extraocular muscles (Fig. 380-2A).',
        note: 'Classic supraorbital lacrimal swelling (Fig. 380-1A) is part of the Mikulicz’s disease spectrum.'
      },
      {
        name: 'Ears, nose & sinuses',
        tags: ['allergy'],
        features: 'Nasal polyps, asthma, allergic rhinitis, peripheral eosinophilia; nasal obstruction, rhinorrhea, anosmia, chronic sinusitis; occasional bone-destructive lesions.',
        imaging: 'Bright sinus mucosal thickening can accompany orbital MRI (Fig. 380-2A).',
        note: 'Occasional destructive bone lesions in sinuses, head, and middle ear can mimic granulomatosis with polyangiitis.'
      },
      {
        name: 'Salivary glands',
        tags: ['mass'],
        features: 'Submandibular and/or parotid gland enlargement (isolated bilateral submandibular involvement more common); minor salivary glands sometimes involved.',
        imaging: 'Bilateral submandibular mass lesions below the mandible (Fig. 380-1B).',
        note: 'Previously regarded as Mikulicz’s disease (once thought a subset of Sjögren’s syndrome). Head-and-neck sex ratio nears 1:1.'
      },
      {
        name: 'Meninges',
        tags: ['mass'],
        features: 'Headache, radiculopathy, cranial nerve palsies, or spinal cord compression symptoms; tendency to form mass lesions.',
        imaging: 'MRI shows marked thickening and enhancement of dura, e.g., skull base anterior to pons and tentorium cerebelli (Fig. 380-2B).',
        note: 'Biopsy of hypertrophic pachymeningitis shows the same hallmark histopathology as internal organs (Fig. 380-3).'
      },
      {
        name: 'Hypothalamus & pituitary',
        tags: ['mass', 'endo'],
        features: 'Anterior pituitary hormone deficiency, central diabetes insipidus, or both.',
        imaging: 'Thickened pituitary stalk or mass on the stalk, pituitary gland swelling, or mass within the pituitary.',
        note: 'Consider IgG4-RD when pituitary mass or stalk thickening pairs with systemic fibroinflammatory clues.'
      },
      {
        name: 'Lymph nodes',
        tags: ['incidental'],
        features: 'Generalized lymphadenopathy or localized disease adjacent to an affected organ; nodes are generally 1–2 cm in diameter and nontender.',
        imaging: 'Can be generalized or localized adjacent to an affected organ.',
        note: 'Can remain asymptomatic for years without evolution—watchful waiting with monitoring is prudent when isolated.'
      },
      {
        name: 'Thyroid gland',
        tags: ['mass', 'vascular'],
        features: 'Riedel’s thyroiditis; fibrosing variant of Hashimoto’s thyroiditis.',
        imaging: 'Mass-like fibrous thyroid enlargement can prompt concern for malignancy.',
        note: 'Some patients undergo thyroidectomy before IgG4-RD is recognized.'
      },
      {
        name: 'Lungs',
        tags: ['mass', 'incidental', 'vascular'],
        features: 'Asymptomatic or cough, hemoptysis, dyspnea, pleural effusion, chest discomfort. Four main syndromes: inflammatory pseudotumor, paravertebral mass (often over several vertebrae), central airway disease, localized/diffuse interstitial pneumonia.',
        imaging: 'Severe nodular thickening of visceral or parietal pleura with diffuse sclerosing inflammation, sometimes pleural effusion.',
        note: 'Obliterative arteritis occurs in some organs, particularly the lung (though venous obliteration is more common overall).'
      },
      {
        name: 'Aorta',
        tags: ['vascular', 'incidental'],
        features: 'Asymptomatic on radiologic studies; surprise finding at elective aortic surgery; aortic dissection. Syndromes: lymphoplasmacytic aortitis (thoracic/abdominal), dissection, periaortitis/periarteritis, inflammatory abdominal aneurysm.',
        imaging: 'Periaortic inflammation and aortic wall thickening/aneurysm or dissection.',
        note: 'Can cause aneurysms and dissections. Longstanding high-biomarker disease also carries risk for coronary arteritis.'
      },
      {
        name: 'Retroperitoneum',
        tags: ['vascular', 'incidental'],
        features: 'Backache, lower abdominal pain, lower extremity edema, hydronephrosis from ureteral entrapment, or asymptomatic.',
        imaging: 'Classic appearance: periaortic inflammation extending caudally to involve the iliac vessels.',
        note: 'Substantial fibrosis often develops before diagnosis; serum IgG4 is often normal, likely reflecting an advanced fibrotic stage.'
      },
      {
        name: 'Kidneys',
        tags: ['mass', 'incidental', 'complement'],
        features: 'Tubulointerstitial nephritis; membranous glomerulonephritis in a small minority; asymptomatic tumoral lesions (typically multiple and bilateral).',
        imaging: 'Multiple bilateral tumoral lesions may be found incidentally on radiologic studies.',
        note: 'Strongly associated with hypocomplementemia. Renal atrophy is frequent after tubulointerstitial nephritis even despite immunosuppression; distinguish IgG4-related membranous glomerulonephropathy from idiopathic membranous glomerulonephropathy.'
      },
      {
        name: 'Pancreas',
        tags: ['mass', 'jaundice', 'endo'],
        features: 'Type 1 autoimmune pancreatitis: mild abdominal pain, weight loss, acute obstructive jaundice mimicking pancreatic adenocarcinoma; 20–50% present with acute glucose intolerance.',
        imaging: 'Diffuse (“sausage-shaped pancreas”) or segmental enlargement with loss of normal lobularity; mass raises cancer suspicion.',
        note: 'Weight loss reflects exocrine pancreatic failure. Thorough workup may reveal subclinical extrapancreatic disease; some patients undergo modified Whipple procedures for suspected malignancy before IgG4-RD is identified.'
      },
      {
        name: 'Biliary tree & liver',
        tags: ['jaundice', 'endo'],
        features: 'Obstructive jaundice associated with autoimmunity in most cases; weight loss, steatorrhea, abdominal pain, new-onset diabetes mellitus.',
        imaging: 'IgG4-related sclerosing cholangitis mimicking primary sclerosing cholangitis and cholangiocarcinoma.',
        note: 'Mimics primary sclerosing cholangitis and cholangiocarcinoma. Undiagnosed or undertreated disease can cause hepatic failure within months.'
      },
      {
        name: 'Other organs',
        tags: ['mass', 'vascular'],
        features: 'Gallbladder, liver (mass), breast (pseudotumor), prostate (prostatism), pericardium (constrictive pericarditis), mesentery (sclerosing mesenteritis), mediastinum (fibrosing mediastinitis), skin (erythematous or flesh-colored papules), peripheral nerve (perineural inflammation).',
        imaging: 'Variable organ-specific masses or sclerosing thickening.',
        note: 'Remember sites rarely affected: brain parenchyma, joints, bone marrow, and bowel mucosa.'
      }
    ];

    let activeClue = 'all';
    let selectedName = 'Pancreas';

    body.innerHTML = `
      <div class="w-choices oe-clues" role="group" aria-label="Filter organs by bedside clue"></div>
      <div class="oe-count w-note" aria-live="polite"></div>
      <div class="w-choices oe-organs" role="group" aria-label="Select an organ site"></div>
      <div class="w-out oe-detail" aria-live="polite"></div>
    `;

    const clueWrap = body.querySelector('.oe-clues');
    const countEl = body.querySelector('.oe-count');
    const organWrap = body.querySelector('.oe-organs');
    const detailEl = body.querySelector('.oe-detail');

    const getVisible = () => activeClue === 'all'
      ? ORGANS
      : ORGANS.filter((o) => o.tags.includes(activeClue));

    const renderDetail = (org) => {
      if (!org) return;
      detailEl.innerHTML = `
        <div class="w-big">${esc(org.name)}</div>
        <p class="oe-row"><strong>Major features (Table 380-1):</strong> ${esc(org.features)}</p>
        <p class="oe-row"><strong>Radiologic / visual clue:</strong> ${esc(org.imaging)}</p>
        <p class="oe-row oe-trap"><strong>Clinical mimic &amp; pearl:</strong> ${esc(org.note)}</p>
      `;
    };

    const renderOrgans = () => {
      const list = getVisible();
      if (!list.some((o) => o.name === selectedName)) {
        selectedName = list[0] ? list[0].name : ORGANS[0].name;
      }
      countEl.textContent = `Showing ${list.length} of ${ORGANS.length} organ entries from Table 380-1.`;
      organWrap.innerHTML = list.map((o) => `
        <button type="button" class="w-chip" data-organ="${esc(o.name)}" aria-pressed="${o.name === selectedName}">${esc(o.name)}</button>
      `).join('');

      organWrap.querySelectorAll('[data-organ]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedName = btn.dataset.organ || selectedName;
          organWrap.querySelectorAll('[data-organ]').forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          const found = ORGANS.find((o) => o.name === selectedName);
          renderDetail(found);
        });
      });

      renderDetail(ORGANS.find((o) => o.name === selectedName));
    };

    clueWrap.innerHTML = CLUES.map((c) => `
      <button type="button" data-clue="${esc(c.id)}" aria-pressed="${c.id === activeClue}">${esc(c.label)}</button>
    `).join('');

    clueWrap.querySelectorAll('[data-clue]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeClue = btn.dataset.clue || 'all';
        clueWrap.querySelectorAll('[data-clue]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderOrgans();
      });
    });

    renderOrgans();
  })();

  /* --------------------------------- 2. Nephelometry & Prozone Simulator */
  (() => {
    const body = document.querySelector('#w-prozone-lab .w-body');
    if (!body) return;

    body.innerHTML = `
      <div class="w-grid">
        <div>
          <div class="w-row">
            <label for="pz-true">True serum IgG4 (relative to ULN)</label>
            <output id="pz-true-out" for="pz-true" class="pz-num">32× ULN</output>
            <input id="pz-true" type="range" min="0.5" max="40" value="32" step="0.5">
          </div>
          <div class="w-choices" role="group" aria-label="Laboratory assay handling">
            <button type="button" data-mode="undiluted" aria-pressed="true">Undiluted sample</button>
            <button type="button" data-mode="diluted" aria-pressed="false">Diluted sample (corrected)</button>
          </div>
          <div class="w-out" aria-live="polite" style="margin-top:12px;">
            <div class="w-big" id="pz-status">Spuriously normal (Prozone!)</div>
            <div class="meter"><i id="pz-bar" style="width:12%"></i></div>
            <p class="w-note" id="pz-readout">Reported nephelometry signal: low / falsely reassuring</p>
            <p class="w-note" id="pz-msg" style="margin-top:8px;"></p>
          </div>
        </div>
        <div>
          <svg class="w-svg" id="pz-svg" viewBox="0 0 360 198" role="img" aria-label="Illustrative nephelometry precipitin curve showing prozone hook effect at extreme IgG4 excess">
            <line x1="40" y1="164" x2="342" y2="164" stroke="var(--line-strong)" stroke-width="1.5"/>
            <line x1="40" y1="18" x2="40" y2="164" stroke="var(--line-strong)" stroke-width="1.5"/>
            <line x1="40" y1="139" x2="342" y2="139" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="4 3"/>
            <text x="340" y="133" text-anchor="end" font-size="10.5" fill="var(--warn)">Upper limit of normal (1×)</text>
            <path id="pz-curve" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
            <line id="pz-drop" x1="0" y1="0" x2="0" y2="164" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 3"/>
            <circle id="pz-dot" cx="120" cy="80" r="6" fill="var(--bad)" stroke="var(--surface)" stroke-width="2"/>
            <text x="40" y="183" font-size="11" fill="var(--muted)">0</text>
            <text x="115" y="183" text-anchor="middle" font-size="11" fill="var(--muted)">10×</text>
            <text x="191" y="183" text-anchor="middle" font-size="11" fill="var(--muted)">20×</text>
            <text x="266" y="183" text-anchor="middle" font-size="11" fill="var(--muted)">30×</text>
            <text x="342" y="183" text-anchor="end" font-size="11" fill="var(--muted)">40× ULN</text>
            <text x="15" y="92" font-size="11" fill="var(--muted)" transform="rotate(-90 15 92)" text-anchor="middle">Measured signal</text>
          </svg>
          <p class="w-note" style="margin-top:6px;">Illustrative bell curve (exact hook threshold varies by lab assay). The book notes serum IgG4 can reach 30–40× ULN in multiorgan disease and that dilution corrects the prozone artifact.</p>
        </div>
      </div>
    `;

    const slider = body.querySelector('#pz-true');
    const out = body.querySelector('#pz-true-out');
    const modeBtns = Array.from(body.querySelectorAll('[data-mode]'));
    const status = body.querySelector('#pz-status');
    const bar = body.querySelector('#pz-bar');
    const readout = body.querySelector('#pz-readout');
    const msg = body.querySelector('#pz-msg');
    const curveEl = body.querySelector('#pz-curve');
    const dotEl = body.querySelector('#pz-dot');
    const dropEl = body.querySelector('#pz-drop');

    let mode = 'undiluted';

    /* Conceptual nephelometry curve: rises linearly at low-to-moderate values, peaks ~8x,
       then hooks downward into antigen excess when undiluted. */
    const rawSignal = (x) => {
      if (x <= 1) return x * 0.18;
      if (x <= 8) return 0.18 + (x - 1) * (0.82 / 7);
      const decay = Math.exp(-0.088 * (x - 8));
      return Math.max(0.06, 0.06 + 0.94 * decay);
    };

    const drawCurve = () => {
      const pts = [];
      for (let i = 0; i <= 80; i += 1) {
        const xVal = 0.5 + (i / 80) * 39.5;
        const ySig = mode === 'diluted'
          ? Math.min(1, 0.18 * (xVal <= 1 ? xVal : 1) + (xVal > 1 ? Math.min(0.82, ((xVal - 1) / 39) * 0.82) : 0))
          : rawSignal(xVal);
        const px = 40 + (xVal / 40) * 302;
        const py = 164 - Math.max(0, Math.min(1, ySig)) * 138;
        pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      curveEl.setAttribute('d', pts.join(' '));
      curveEl.setAttribute('stroke', mode === 'diluted' ? 'var(--good)' : 'var(--accent)');
    };

    const update = () => {
      const xVal = Math.max(0.5, Math.min(40, Number(slider.value) || 0.5));
      out.textContent = `${xVal.toFixed(xVal % 1 === 0 ? 0 : 1)}× ULN`;
      drawCurve();

      const ySig = mode === 'diluted'
        ? Math.min(1, 0.18 * (xVal <= 1 ? xVal : 1) + (xVal > 1 ? Math.min(0.82, ((xVal - 1) / 39) * 0.82) : 0))
        : rawSignal(xVal);

      const px = 40 + (xVal / 40) * 302;
      const py = 164 - Math.max(0, Math.min(1, ySig)) * 138;
      dotEl.setAttribute('cx', px.toFixed(1));
      dotEl.setAttribute('cy', py.toFixed(1));
      dropEl.setAttribute('x1', px.toFixed(1));
      dropEl.setAttribute('x2', px.toFixed(1));
      dropEl.setAttribute('y1', py.toFixed(1));

      const pct = Math.max(0, Math.min(100, Math.round(ySig * 100)));
      bar.style.width = pct + '%';

      const inTrueNormal = xVal <= 1;
      const inHookZone = mode === 'undiluted' && xVal >= 18;
      const looksNormal = ySig <= 0.21;

      if (inTrueNormal) {
        dotEl.setAttribute('fill', 'var(--info)');
        status.textContent = 'True Normal Serum IgG4';
        readout.textContent = `Assay band: within normal range (≤ 1× ULN) · ${mode}`;
        msg.textContent = 'Approximately 30% of IgG4-RD patients have genuinely normal serum IgG4 despite classic histology—often with fewer organs involved or advanced fibrotic retroperitoneal disease.';
      } else if (mode === 'undiluted' && xVal > 8 && looksNormal) {
        dotEl.setAttribute('fill', 'var(--bad)');
        status.textContent = 'Spuriously Normal (Prozone Effect!)';
        readout.textContent = 'Assay band: falsely pushed below ULN by extreme antigen excess';
        msg.textContent = 'Danger: patients with the highest serum IgG4 (up to 30–40× ULN) face the greatest risk of multiorgan disease and end-organ injury. Request laboratory dilution to unmask the true value.';
      } else if (inHookZone) {
        dotEl.setAttribute('fill', 'var(--warn)');
        status.textContent = 'Falsely Attenuated Reading (Prozone Risk)';
        readout.textContent = 'Assay band: signal hooking downward despite high true IgG4';
        msg.textContent = 'Extreme IgG4 excess depresses the undiluted nephelometry readout. When clinical features strongly suggest IgG4-RD, dilute the serum sample in the lab.';
      } else if (mode === 'diluted') {
        dotEl.setAttribute('fill', 'var(--good)');
        status.textContent = xVal >= 10 ? 'Unmasked: Markedly Elevated IgG4' : 'Accurate: Elevated IgG4';
        readout.textContent = `Assay band: tracks true level (~${xVal.toFixed(xVal % 1 === 0 ? 0 : 1)}× ULN) after dilution`;
        msg.textContent = 'Laboratory dilution moves antigen concentration back onto the linear assay zone, preventing false reassurance in high-risk multiorgan IgG4-RD.';
      } else {
        dotEl.setAttribute('fill', 'var(--accent)');
        status.textContent = 'Elevated Serum IgG4 Detected';
        readout.textContent = `Assay band: elevated (${xVal.toFixed(xVal % 1 === 0 ? 0 : 1)}× ULN range)`;
        msg.textContent = 'Serum IgG4 typically declines swiftly after therapy starts, though it may stay above normal during remission; steadily rising levels after a response warn of flare risk.';
      }
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode || 'undiluted';
        modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        update();
      });
    });

    slider.addEventListener('input', update);
    update();
  })();

  /* ------------------------------------ 3. Biopsy Feature Classifier Lab */
  (() => {
    const body = document.querySelector('#w-histology-sorter .w-body');
    if (!body) return;

    const ITEMS = [
      {
        text: 'Dense lymphoplasmacytic infiltrate in a swirling, basket-weave (“storiform”) pattern',
        answer: 'support',
        explain: 'Hallmark feature of IgG4-RD across affected organs (Fig. 380-3). Named from the Latin storea (“woven mat”).'
      },
      {
        text: 'Intense neutrophilic infiltration',
        answer: 'against',
        explain: 'Uncommon in IgG4-RD; when detected, it mitigates against the diagnosis.'
      },
      {
        text: 'Obliterative phlebitis (vein lumen obliterated by inflammatory infiltrate and fibrosis)',
        answer: 'support',
        explain: 'A venous hallmark underscoring IgG4-RD’s vascular tropism as a variable-vessel vasculitis.'
      },
      {
        text: 'Granulomatous inflammation',
        answer: 'against',
        explain: 'Granulomatous inflammation mitigates against IgG4-RD and points toward mimics (e.g., granulomatosis with polyangiitis).'
      },
      {
        text: 'Obliterative arteritis seen in a lung biopsy',
        answer: 'support',
        explain: 'Venous obliteration is more common overall, but obliterative arteritis is well observed in some organs—particularly the lung.'
      },
      {
        text: 'Fibrinoid necrosis',
        answer: 'against',
        explain: 'Fibrinoid necrosis is uncommon in IgG4-RD and argues strongly against the diagnosis.'
      },
      {
        text: 'Mild-to-moderate eosinophilic infiltrate with lymphoid follicles and germinal centers',
        answer: 'support',
        explain: 'Frequently observed in IgG4-RD; B cells organize in germinal centers with CD19+, CD138+, IgG4+ plasma cells radiating outward.'
      },
      {
        text: 'Leukocytoclasis',
        answer: 'against',
        explain: 'Leukocytoclasis is uncommon in IgG4-RD and mitigates against classifying the lesion as IgG4-RD.'
      },
      {
        text: 'Infiltrate aggregating around ductal structures inside a salivary gland',
        answer: 'support',
        explain: 'When IgG4-RD affects glands, the lymphoplasmacytic infiltrate characteristically aggregates around ductal structures.'
      },
      {
        text: 'Multinucleated giant cells',
        answer: 'against',
        explain: 'Multinucleated giant cells are among the five textbook findings that mitigate against IgG4-RD.'
      },
      {
        text: 'Relatively acellular, late fibrotic tissue with elevated IgG4:total IgG ratio and storiform pattern',
        answer: 'support',
        explain: 'In longstanding fibrotic lesions, the IgG4:total IgG ratio and pattern of fibrosis outweigh the raw IgG4+ cell count per HPF.'
      },
      {
        text: 'CD4+ T cells distributed diffusely throughout the lesion as the most abundant cell type',
        answer: 'support',
        explain: 'Unlike B cells (in germinal centers), CD4+ T cells distribute diffusely and generally represent the most abundant cell type.'
      }
    ];

    let idx = 0;
    let correct = 0;
    let answered = false;

    const render = () => {
      const done = idx >= ITEMS.length;
      const pct = Math.max(0, Math.min(100, Math.round((idx / ITEMS.length) * 100)));

      if (done) {
        body.innerHTML = `
          <div class="w-out" aria-live="polite">
            <div class="w-big">Session Complete: ${correct} / ${ITEMS.length} correct</div>
            <div class="meter"><i style="width:100%"></i></div>
            <p class="w-note" style="margin-top:8px;">Core rule: no matter how strongly histopathology and immunohistochemistry favor IgG4-RD, pathology findings alone are <strong>never sufficient</strong> for diagnosis—always integrate clinical, serologic, and radiologic data.</p>
            <div style="margin-top:12px;"><button type="button" class="btn primary" id="hs-restart">Run classifier again</button></div>
          </div>
        `;
        const r = body.querySelector('#hs-restart');
        if (r) r.addEventListener('click', () => { idx = 0; correct = 0; answered = false; render(); });
        return;
      }

      const item = ITEMS[idx];
      body.innerHTML = `
        <div class="hs-top w-note">Finding ${idx + 1} of ${ITEMS.length} · Score: ${correct}</div>
        <div class="meter" style="margin:6px 0 12px;"><i style="width:${pct}%"></i></div>
        <div class="w-out">
          <p class="hs-prompt"><strong>${esc(item.text)}</strong></p>
          <div class="w-choices" role="group" aria-label="Classify biopsy finding">
            <button type="button" data-ans="support" aria-pressed="false">Supports IgG4-RD</button>
            <button type="button" data-ans="against" aria-pressed="false">Mitigates against IgG4-RD</button>
          </div>
          <div class="w-feedback" id="hs-fb" hidden aria-live="polite"></div>
          <div class="hs-actions" style="margin-top:10px;" hidden id="hs-next-wrap">
            <button type="button" class="btn primary" id="hs-next">${idx + 1 < ITEMS.length ? 'Next finding' : 'See final score'}</button>
          </div>
        </div>
      `;

      const btns = Array.from(body.querySelectorAll('[data-ans]'));
      const fb = body.querySelector('#hs-fb');
      const nextWrap = body.querySelector('#hs-next-wrap');
      const nextBtn = body.querySelector('#hs-next');

      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const pick = btn.dataset.ans;
          const ok = pick === item.answer;
          if (ok) correct += 1;
          btns.forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
            b.disabled = true;
          });
          fb.hidden = false;
          fb.className = 'w-feedback ' + (ok ? 'ok' : 'no');
          fb.textContent = (ok ? 'Correct. ' : 'Not quite. ') + item.explain;
          nextWrap.hidden = false;
          nextBtn.focus();
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          idx += 1;
          answered = false;
          render();
        });
      }
    };

    render();
  })();

  /* ------------------------------------ 4. Management Decision Walkthrough */
  (() => {
    const body = document.querySelector('#w-management-case .w-body');
    if (!body) return;

    const CASES = [
      {
        id: 'nodes',
        tab: '1. Indolent Nodes',
        stem: 'A 56-year-old man has incidental nontender 1–2 cm generalized lymphadenopathy. Biopsy fits IgG4-RD. Cross-sectional imaging shows no pancreatic, biliary, renal, aortic, or sinus disease, and serum IgG4 is stable.',
        options: [
          { id: 'a', label: 'Prednisone 40 mg/d tapered over 2–3 months', ok: false, why: 'Not every manifestation needs immediate therapy. Unnecessary glucocorticoids expose middle-aged/elderly patients to high steroid morbidity when disease is indolent.' },
          { id: 'b', label: 'Watchful waiting with ongoing clinical and serologic monitoring', ok: true, why: 'Correct. IgG4-related lymphadenopathy can remain asymptomatic for years without evolution. Monitoring stays essential because serious organ disease can emerge—especially if serum IgG4 persistently rises.' },
          { id: 'c', label: 'Rituximab 1 g IV × 2 doses (~15 days apart)', ok: false, why: 'Rituximab is second-line therapy for relapsing or glucocorticoid-resistant disease, not indicated for stable, isolated, asymptomatic lymphadenopathy.' }
        ]
      },
      {
        id: 'aip',
        tab: '2. New Type 1 AIP',
        stem: 'A 65-year-old man presents with painless obstructive jaundice, weight loss, new-onset diabetes mellitus, and a “sausage-shaped pancreas” on imaging. Malignancy has been excluded, and serum IgG4 is markedly elevated.',
        options: [
          { id: 'a', label: 'Watchful waiting for 12 months before treating', ok: false, why: 'Vital organ involvement must be treated aggressively; untreated pancreatic/biliary disease risks permanent pancreatic dysfunction and hepatic failure.' },
          { id: 'b', label: 'Prednisone 40 mg/d, tapered to off or 5 mg/d within 2–3 months', ok: true, why: 'Correct. Glucocorticoids are first-line therapy (extrapolated from type 1 AIP). Response is usually swift and striking—though prolonged steroid-free remissions are uncommon and diabetes/comorbidities heighten toxicity risk.' },
          { id: 'c', label: 'Conventional steroid-sparing agent monotherapy first', ok: false, why: 'Few data support the utility of conventional glucocorticoid-sparing agents in IgG4-RD.' }
        ]
      },
      {
        id: 'relapse',
        tab: '3. Relapsing Cholangitis',
        stem: 'A 61-year-old man with IgG4-related sclerosing cholangitis responded briskly to initial prednisone 40 mg/d, but jaundice recurs with steadily rising serum IgG4 during the taper.',
        options: [
          { id: 'a', label: 'Stop all immunosuppression and observe', ok: false, why: 'Undiagnosed or undertreated IgG4-related sclerosing cholangitis can progress to hepatic failure within months.' },
          { id: 'b', label: 'Long-term high-dose prednisone alone indefinitely', ok: false, why: 'This carries high glucocorticoid-induced morbidity in a middle-aged/elderly population without offering durable steroid-free remission.' },
          { id: 'c', label: 'B-cell depletion with rituximab (two 1 g IV doses, ~15 days apart)', ok: true, why: 'Correct. Rituximab is an excellent second-line therapy for relapsing or glucocorticoid-resistant disease. It swiftly lowers serum IgG4 and exerts documented effects on CD4+ cytotoxic T cells.' }
        ]
      }
    ];

    let activeIdx = 0;
    const solved = new Set();

    body.innerHTML = `
      <div class="w-choices mc-tabs" role="group" aria-label="Choose clinical scenario"></div>
      <div class="w-note mc-status" aria-live="polite" style="margin:6px 0 10px;"></div>
      <div class="w-out mc-panel"></div>
    `;

    const tabWrap = body.querySelector('.mc-tabs');
    const statusEl = body.querySelector('.mc-status');
    const panelEl = body.querySelector('.mc-panel');

    const renderPanel = () => {
      const c = CASES[activeIdx];
      statusEl.textContent = `Scenarios solved: ${solved.size} of ${CASES.length}`;
      panelEl.innerHTML = `
        <p class="mc-stem"><strong>${esc(c.stem)}</strong></p>
        <div class="w-choices mc-opts" role="group" aria-label="Management options">
          ${c.options.map((o) => `<button type="button" data-opt="${esc(o.id)}" aria-pressed="false">${esc(o.label)}</button>`).join('')}
        </div>
        <div class="w-feedback" id="mc-fb" hidden aria-live="polite"></div>
      `;

      const optBtns = Array.from(panelEl.querySelectorAll('[data-opt]'));
      const fb = panelEl.querySelector('#mc-fb');

      optBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = c.options.find((o) => o.id === btn.dataset.opt);
          if (!picked) return;
          optBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          fb.hidden = false;
          fb.className = 'w-feedback ' + (picked.ok ? 'ok' : 'no');
          fb.textContent = picked.why;
          if (picked.ok) {
            solved.add(c.id);
            statusEl.textContent = `Scenarios solved: ${solved.size} of ${CASES.length}`;
            renderTabs();
          }
        });
      });
    };

    const renderTabs = () => {
      tabWrap.innerHTML = CASES.map((c, i) => `
        <button type="button" data-case="${i}" aria-pressed="${i === activeIdx}">${esc(c.tab)}${solved.has(c.id) ? ' ✓' : ''}</button>
      `).join('');
      tabWrap.querySelectorAll('[data-case]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.dataset.case) || 0;
          renderTabs();
          renderPanel();
        });
      });
    };

    renderTabs();
    renderPanel();
  })();
});
