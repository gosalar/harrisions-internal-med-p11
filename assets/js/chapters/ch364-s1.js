/* Widgets for ch364-s1 (Anaphylaxis — Part 11 Slide Labs). */
Site.ready(() => {
  /* --------------------------------------- 1. Mediator Circuit Explorer */
  const medLab = document.querySelector('#w-mediator-lab');
  if (medLab) {
    const btns = Array.from(medLab.querySelectorAll('[data-med]'));
    const title = medLab.querySelector('#med-title');
    const source = medLab.querySelector('#med-source');
    const effect = medLab.querySelector('#med-effect');

    const nodes = {
      pre: medLab.querySelector('#m-src-pre'),
      aa: medLab.querySelector('#m-src-aa'),
      casc: medLab.querySelector('#m-mid-casc'),
      pah: medLab.querySelector('#m-mid-pah'),
      skin: medLab.querySelector('#m-org-skin'),
      air: medLab.querySelector('#m-org-air'),
      vasc: medLab.querySelector('#m-org-vasc')
    };

    const data = {
      histamine: {
        title: 'Histamine',
        source: 'Preformed granule · Mast cells & basophils',
        effect: 'Rapidly released upon degranulation. Produces flushing, urticaria, pruritus, and—in high concentrations—hypotension and tachycardia.',
        active: ['pre', 'skin', 'vasc']
      },
      proteases: {
        title: 'Tryptase & Chymase',
        source: 'Preformed granule proteases · Mast cells',
        effect: 'Activate complement and coagulation pathways, generating anaphylatoxins (C3a, C5a) and activating the kallikrein-kinin system that regulates blood pressure and vascular permeability. Tryptase also serves as the key diagnostic biomarker (peaks 60–90 min).',
        active: ['pre', 'casc', 'vasc']
      },
      proteoglycans: {
        title: 'Heparin, Chondroitin Sulfate & TNF-α',
        source: 'Preformed granule matrix & cytokine · Mast cells',
        effect: 'Stored alongside histamine and proteases inside preformed mast cell granules and rapidly released into surrounding tissue during degranulation. Overall mediator actions at target tissues are likely additive or synergistic.',
        active: ['pre', 'skin', 'air', 'vasc']
      },
      cyslt: {
        title: 'Cysteinyl Leukotrienes',
        source: 'Arachidonic acid–derived lipid · Mast cells, basophils & eosinophils',
        effect: 'Drive bronchoconstriction and increased microvascular permeability, contributing to lower-airway obstruction and intravascular fluid shift.',
        active: ['aa', 'air', 'vasc']
      },
      pgd2: {
        title: 'Prostaglandin D₂ (PGD₂)',
        source: 'Arachidonic acid–derived lipid · Mast cells, basophils & eosinophils',
        effect: 'Causes bronchoconstriction, increased microvascular permeability, and cutaneous flushing—and attracts eosinophils and basophils to the site of mast cell activation.',
        active: ['aa', 'skin', 'air', 'vasc']
      },
      paf: {
        title: 'Platelet-Activating Factor (PAF) & PAF-AH',
        source: 'Arachidonic acid–derived lipid · Mast cells, basophils & eosinophils',
        effect: 'Serum PAF levels correlate with anaphylaxis severity and are inversely proportional to constitutive PAF acetylhydrolase (PAF-AH), which is necessary for PAF inactivation.',
        active: ['aa', 'pah', 'vasc']
      }
    };

    const select = (key) => {
      const d = data[key];
      if (!d) return;
      title.textContent = d.title;
      source.textContent = d.source;
      effect.textContent = d.effect;
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.med === key)));
      Object.entries(nodes).forEach(([id, el]) => {
        if (!el) return;
        const on = d.active.includes(id);
        el.setAttribute('fill', on ? 'var(--accent-soft)' : 'var(--surface)');
        el.setAttribute('stroke', on ? 'var(--accent)' : 'var(--line-strong)');
        el.setAttribute('stroke-width', on ? '2.6' : '1.8');
      });
    };

    btns.forEach((b) => b.addEventListener('click', () => select(b.dataset.med)));
    select('histamine');
  }

  /* ----------------------------------- 2. Trigger Mechanism Sorter */
  const sorter = document.querySelector('#w-mechanism-sorter');
  if (sorter) {
    const items = [
      {
        prompt: 'A woman with ovarian cancer develops hypotension and urticaria during her 15th lifetime infusion of carboplatin.',
        cat: 'ige',
        why: 'Carboplatin induces classic IgE-mediated sensitization with repeated exposure (27% incidence after ≥7 infusions; 46% after ≥15 infusions).'
      },
      {
        prompt: 'A patient undergoing general anesthesia develops flushing and bronchospasm minutes after the first lifetime dose of a neuromuscular blocking drug (NMBD).',
        cat: 'mrgprx2',
        why: 'NMBDs activate MRGPRX2—a G protein–coupled receptor highly expressed on skin mast cells—causing direct non-IgE degranulation without prior sensitization.'
      },
      {
        prompt: 'An ovarian cancer patient reacts on her first infusion of Cremophor-solubilized paclitaxel; switching to albumin-bound paclitaxel (Abraxane) avoids the reaction.',
        cat: 'cascade',
        why: 'Polyethoxylated castor oil (Cremophor) activates the complement cascade in vitro, triggering complement-dependent histamine release from mast cells and basophils.'
      },
      {
        prompt: 'A diner develops flushing, oropharyngeal angioedema, nausea, and lightheadedness after eating broiled mackerel; serum tryptase is normal.',
        cat: 'exog',
        why: 'Scombroid poisoning delivers exogenous histamine formed by bacterial histidine decarboxylase in improperly stored histidine-rich fish (not destroyed by baking or broiling).'
      },
      {
        prompt: 'A patient from Tennessee with multiple Amblyomma americanum tick bites develops anaphylaxis 4 hours after eating beef.',
        cat: 'ige',
        why: 'Alpha-gal syndrome (AGS) is mediated by anti-alpha-1,3-galactose IgE, causing delayed-onset (3–6 h) anaphylaxis to mammalian meat (beef, lamb, pork).'
      },
      {
        prompt: 'A patient with hereditary angioedema receives a subcutaneous injection of icatibant and develops a marked local injection-site wheal and erythema.',
        cat: 'mrgprx2',
        why: 'Icatibant (a bradykinin-2 receptor antagonist) triggers direct mast cell activation via MRGPRX2, explaining its frequent local injection-site reactions.'
      },
      {
        prompt: 'In 2008, clustered patients in Europe and North America experienced acute anaphylaxis after IV unfractionated heparin from contaminated lots.',
        cat: 'cascade',
        why: 'Oversulfated chondroitin sulfate (OSCS) contaminant activated the contact activation system, generating bradykinin plus anaphylatoxins C3a and C5a.'
      },
      {
        prompt: 'A patient receiving a quinolone antibiotic for the first time develops rapid hives and hypotension indistinguishable from classic allergy.',
        cat: 'mrgprx2',
        why: 'Quinolones (alongside NMBDs and icatibant) act through MRGPRX2 to directly activate skin mast cells without requiring prior IgE sensitization.'
      }
    ];

    const countEl = sorter.querySelector('#ms-count');
    const scoreEl = sorter.querySelector('#ms-score');
    const promptEl = sorter.querySelector('#ms-prompt');
    const fbEl = sorter.querySelector('#ms-feedback');
    const nextBtn = sorter.querySelector('#ms-next');
    const resetBtn = sorter.querySelector('#ms-reset');
    const catBtns = Array.from(sorter.querySelectorAll('[data-cat]'));

    let idx = 0;
    let right = 0;
    let answered = 0;
    let locked = false;

    const render = () => {
      const item = items[idx];
      countEl.textContent = `Case ${idx + 1} of ${items.length}`;
      scoreEl.textContent = `Score: ${right} / ${answered}`;
      promptEl.textContent = item.prompt;
      fbEl.hidden = true;
      fbEl.className = 'w-feedback';
      fbEl.textContent = '';
      nextBtn.hidden = true;
      locked = false;
      catBtns.forEach((b) => {
        b.setAttribute('aria-pressed', 'false');
        b.disabled = false;
      });
    };

    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const item = items[idx];
        const ok = btn.dataset.cat === item.cat;
        locked = true;
        answered += 1;
        if (ok) right += 1;
        catBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        scoreEl.textContent = `Score: ${right} / ${answered}`;
        fbEl.hidden = false;
        fbEl.className = 'w-feedback ' + (ok ? 'ok' : 'no');
        fbEl.textContent = (ok ? 'Correct: ' : 'Not this pathway: ') + item.why;
        if (idx < items.length - 1) {
          nextBtn.hidden = false;
          nextBtn.textContent = 'Next trigger →';
        } else {
          nextBtn.hidden = true;
          fbEl.textContent += ` Finished all ${items.length} cases (${right}/${items.length} correct).`;
        }
      });
    });

    nextBtn.addEventListener('click', () => {
      if (idx < items.length - 1) {
        idx += 1;
        render();
        if (catBtns[0]) catBtns[0].focus();
      }
    });

    resetBtn.addEventListener('click', () => {
      idx = 0;
      right = 0;
      answered = 0;
      render();
    });

    render();
  }

  /* ------------------------------ 3. Tryptase "20% + 2" Calculator */
  const tCalc = document.querySelector('#w-tryptase-calc');
  if (tCalc) {
    const bstIn = tCalc.querySelector('#tr-bst');
    const acuteIn = tCalc.querySelector('#tr-acute');
    const timeIn = tCalc.querySelector('#tr-time');
    const bstOut = tCalc.querySelector('#tr-bst-out');
    const acuteOut = tCalc.querySelector('#tr-acute-out');
    const timeOut = tCalc.querySelector('#tr-time-out');
    const threshEl = tCalc.querySelector('#tr-thresh');
    const deltaEl = tCalc.querySelector('#tr-delta');
    const verdictEl = tCalc.querySelector('#tr-verdict');
    const markerLine = tCalc.querySelector('#tr-marker-line');
    const markerDot = tCalc.querySelector('#tr-marker-dot');
    const markerLabel = tCalc.querySelector('#tr-marker-label');
    const presetBtns = Array.from(tCalc.querySelectorAll('[data-preset]'));

    const presets = {
      low: { bst: 3, acute: 7, time: 75 },
      hat: { bst: 14, acute: 17, time: 90 },
      late: { bst: 5, acute: 10, time: 330 },
      early: { bst: 4, acute: 12, time: 30 }
    };

    const draw = () => {
      const bst = Math.max(0, Number(bstIn.value) || 0);
      const acute = Math.max(0, Number(acuteIn.value) || 0);
      const mins = Math.max(0, Math.min(360, Number(timeIn.value) || 0));

      const threshold = Math.round((bst * 1.2 + 2) * 100) / 100;
      const delta = Math.round((acute - threshold) * 100) / 100;
      const dispDelta = Math.abs(delta) < 0.005 ? 0 : delta;

      bstOut.textContent = `${bst.toFixed(1)} ng/mL`;
      acuteOut.textContent = `${acute.toFixed(1)} ng/mL`;
      timeOut.textContent = `${mins} min`;
      threshEl.textContent = `${threshold.toFixed(1)} ng/mL`;
      deltaEl.textContent = `${dispDelta >= 0 ? '+' : ''}${dispDelta.toFixed(1)} ng/mL`;

      const x = Math.max(24, Math.min(356, 24 + (mins / 360) * (356 - 24)));
      if (markerLine) {
        markerLine.setAttribute('x1', x.toFixed(1));
        markerLine.setAttribute('x2', x.toFixed(1));
      }
      if (markerDot) {
        markerDot.setAttribute('cx', x.toFixed(1));
      }
      if (markerLabel) {
        const clampedTextX = Math.max(62, Math.min(318, x));
        markerLabel.setAttribute('x', clampedTextX.toFixed(1));
        markerLabel.textContent = `Draw: ${mins} min`;
      }

      let windowNote = '';
      if (mins < 60) {
        windowNote = ' Sample is within the histamine window (<1 h) and early for tryptase peak (60–90 min).';
      } else if (mins <= 90) {
        windowNote = ' Sample hits the optimal serum tryptase peak (60–90 min); histamine window (<1 h) has closed.';
      } else if (mins <= 300) {
        windowNote = ' Sample remains inside the measurable serum tryptase window (up to 5 h); histamine (<1 h) is expired.';
      } else {
        windowNote = ' Warning: draw is beyond 5 h (300 min), exceeding the measurable serum tryptase window—a normal value cannot exclude mast cell activation.';
      }

      if (acute + 1e-9 >= threshold) {
        verdictEl.className = 'w-feedback ok';
        verdictEl.textContent = `Diagnostic for acute mast cell activation: ${acute.toFixed(1)} ng/mL meets/exceeds the “20% + 2” cutoff of ${threshold.toFixed(1)} ng/mL (1.2 × ${bst.toFixed(1)} + 2).` + windowNote;
      } else {
        verdictEl.className = 'w-feedback no';
        verdictEl.textContent = `Below diagnostic threshold: ${acute.toFixed(1)} ng/mL is below ${threshold.toFixed(1)} ng/mL (1.2 × ${bst.toFixed(1)} + 2). Consider timing, exogenous histamine (scombroid), or non-MC mimics.` + windowNote;
      }
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        if (!p) return;
        bstIn.value = String(p.bst);
        acuteIn.value = String(p.acute);
        timeIn.value = String(p.time);
        presetBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        draw();
      });
    });

    const clearPresets = () => {
      presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      draw();
    };

    bstIn.addEventListener('input', clearPresets);
    acuteIn.addEventListener('input', clearPresets);
    timeIn.addEventListener('input', clearPresets);
    draw();
  }

  /* ---------------------------- 4. Acute Management Walkthrough */
  const walk = document.querySelector('#w-acute-walkthrough');
  if (walk) {
    const steps = [
      {
        stem: 'Step 1 (T = 4 min): A 58-year-old man on a beta blocker develops generalized urticaria, hoarseness, wheezing, and hypotension minutes after a yellowjacket sting. What is the single best immediate action?',
        options: [
          {
            label: 'A. Administer IM epinephrine 0.3–0.5 mL of 1:1000 (1 mg/mL) immediately',
            ok: true,
            why: 'Correct. IM epinephrine 0.3–0.5 mL of 1:1000 (1 mg/mL) is the treatment of first choice, providing both α- and β-adrenergic vasoconstriction, bronchial smooth-muscle relaxation, and attenuation of venular permeability. Delaying past 20 min is a risk factor for poor outcomes.'
          },
          {
            label: 'B. Give IV antihistamine and glucocorticoid first, then reassess in 20 min',
            ok: false,
            why: 'Antihistamines and glucocorticoids are ancillary agents useful once hemodynamically stable. Failure to give epinephrine within the first 20 min increases the risk of poor clinical outcomes.'
          },
          {
            label: 'C. Start nasal oxygen alone and observe for spontaneous resolution',
            ok: false,
            why: 'Severe, even fatal complications can occur within minutes. Oxygen alone does not reverse hypotension, laryngeal edema, or enhanced venular permeability.'
          }
        ]
      },
      {
        stem: 'Step 2 (T = 12 min): After one IM dose of epinephrine, hypotension persists (intractable hypotension) and wheezing remains severe. Remember his daily beta blocker. What should you do next?',
        options: [
          {
            label: 'A. Stop epinephrine because the first dose did not reverse hypotension',
            ok: false,
            why: 'A single dose may be insufficient in a severe reaction—especially when beta blockers attenuate epinephrine’s response. Repeat dosing is indicated.'
          },
          {
            label: 'B. Repeat IM epinephrine (5–20 min interval) and escalate to IV fluids and vasopressors for intractable hypotension',
            ok: true,
            why: 'Correct. Repeat IM epinephrine at 5- to 20-min intervals as needed for severe reactions, and add IV fluids and vasopressor agents in the acute medical setting when intractable hypotension occurs.'
          },
          {
            label: 'C. Switch entirely to nebulized albuterol until blood pressure recovers',
            ok: false,
            why: 'Nebulized albuterol may help bronchospasm, but it does not treat intractable hypotension or attenuate vascular permeability.'
          }
        ]
      },
      {
        stem: 'Step 3 (T = 16 min): Despite nasal catheter oxygen and nebulized albuterol, stridor worsens and progressive hypoxia develops. What is mandatory now?',
        options: [
          {
            label: 'A. Continue nasal oxygen and repeat oral antihistamines',
            ok: false,
            why: 'Mechanical laryngeal/epiglottic angioedema and severe airway obstruction cannot be overcome with nasal catheter oxygen alone.'
          },
          {
            label: 'B. Endotracheal intubation or tracheostomy for oxygen delivery',
            ok: true,
            why: 'Correct. While oxygen via nasal catheter or with nebulized albuterol may help initially, either endotracheal intubation or a tracheostomy is mandatory for oxygen delivery if progressive hypoxia develops.'
          },
          {
            label: 'C. Wait for serum tryptase results before intervening on the airway',
            ok: false,
            why: 'Anaphylaxis is a clinical emergency where death from hypoxia occurs in minutes; tryptase peaks at 60–90 min and never delays resuscitation.'
          }
        ]
      },
      {
        stem: 'Step 4 (Stabilized): Hemodynamics and oxygenation have stabilized, though pruritic urticaria and mild residual wheezing remain. How do you complete acute care and plan ahead?',
        options: [
          {
            label: 'A. Use ancillary antihistamines, glucocorticoids, and bronchodilators; monitor for biphasic return; review beta-blocker alternative & baseline tryptase/VIT workup',
            ok: true,
            why: 'Correct. Ancillary agents treat urticaria/angioedema and bronchospasm once hemodynamically stable. About 10–20% of episodes are biphasic (returning about an hour or longer after initial resolution). Because this was severe sting-induced anaphylaxis, check baseline tryptase (screen for systemic mastocytosis), evaluate for VIT, and consider an alternative antihypertensive to his beta blocker.'
          },
          {
            label: 'B. Discharge immediately because symptoms resolved once and rarely return',
            ok: false,
            why: 'Approximately 10–20% of anaphylactic episodes are biphasic, returning about an hour or longer after initial resolution.'
          },
          {
            label: 'C. Tell him to avoid bees only; no follow-up testing or antihypertensive review is needed',
            ok: false,
            why: 'Severe Hymenoptera anaphylaxis with hypotension is the most common initial presentation of underlying systemic mastocytosis (check baseline tryptase), warrants formal evaluation for VIT, and warrants reviewing beta-blocker use.'
          }
        ]
      }
    ];

    const pills = Array.from(walk.querySelectorAll('.walk-pill'));
    const stemEl = walk.querySelector('#aw-stem');
    const choicesEl = walk.querySelector('#aw-choices');
    const fbEl = walk.querySelector('#aw-feedback');
    const nextBtn = walk.querySelector('#aw-next');
    const resetBtn = walk.querySelector('#aw-reset');

    let stepIdx = 0;

    const renderStep = () => {
      const s = steps[stepIdx];
      pills.forEach((p, i) => {
        p.className = 'walk-pill' + (i === stepIdx ? ' active' : i < stepIdx ? ' done' : '');
      });
      stemEl.textContent = s.stem;
      fbEl.hidden = true;
      fbEl.className = 'w-feedback';
      fbEl.textContent = '';
      nextBtn.hidden = true;
      choicesEl.innerHTML = '';

      s.options.forEach((opt) => {
        const btn = Site.h('button', { type: 'button', 'aria-pressed': 'false' }, opt.label);
        btn.addEventListener('click', () => {
          Array.from(choicesEl.querySelectorAll('button')).forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          fbEl.hidden = false;
          fbEl.className = 'w-feedback ' + (opt.ok ? 'ok' : 'no');
          fbEl.textContent = opt.why;
          if (opt.ok && stepIdx < steps.length - 1) {
            nextBtn.hidden = false;
          }
        });
        choicesEl.appendChild(btn);
      });
    };

    nextBtn.addEventListener('click', () => {
      if (stepIdx < steps.length - 1) {
        stepIdx += 1;
        renderStep();
        const firstOpt = choicesEl.querySelector('button');
        if (firstOpt) firstOpt.focus();
      }
    });

    resetBtn.addEventListener('click', () => {
      stepIdx = 0;
      renderStep();
    });

    renderStep();
  }
});
