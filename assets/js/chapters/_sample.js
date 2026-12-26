/* Sample page Slide Lab widgets (design verification specimen for Part 11).
   Demonstrates the three core reusable patterns:
   1. #w-complement-lab   — interactive slider + pathway toggle + reactive SVG diagram
   2. #w-criteria-check   — interactive clinical checklist with threshold meter
   3. #w-case-decision    — interactive clinical vignette decision walkthrough
*/
Site.ready(() => {
  /* ------------------------------------------------- 1. Complement Slide Lab */
  const lab = document.querySelector('#w-complement-lab');
  if (lab) {
    const c3 = lab.querySelector('#cl-c3');
    const c4 = lab.querySelector('#cl-c4');
    const c3Out = lab.querySelector('#cl-c3-out');
    const c4Out = lab.querySelector('#cl-c4-out');
    const title = lab.querySelector('#cl-verdict');
    const note = lab.querySelector('#cl-note');
    const bar = lab.querySelector('#cl-bar');
    const pathBtns = Array.from(lab.querySelectorAll('[data-pathway]'));
    const svgC1 = lab.querySelector('#svg-node-classical');
    const svgAlt = lab.querySelector('#svg-node-alt');
    const svgC3 = lab.querySelector('#svg-node-c3');
    const svgMac = lab.querySelector('#svg-node-mac');

    let pathway = 'classical';

    const update = () => {
      const v3 = Math.max(0, Number(c3.value) || 0);
      const v4 = Math.max(0, Number(c4.value) || 0);
      c3Out.textContent = v3 + ' mg/dL';
      c4Out.textContent = v4 + ' mg/dL';

      const lowC3 = v3 < 80;
      const lowC4 = v4 < 16;

      let verdict = 'Normal Profile';
      let msg = 'Serum C3 and C4 sit inside reference bounds. Evaluate alternative non-complement-consuming mechanisms.';
      let pct = 100;

      if (lowC3 && lowC4) {
        verdict = 'Classical Pathway Consumption';
        msg = 'Both C3 and C4 are depressed — typical of immune-complex activation (e.g., active lupus nephritis, cryoglobulinemia, or post-infectious states).';
        pct = 28;
      } else if (lowC3 && !lowC4) {
        verdict = 'Alternative Pathway Consumption';
        msg = 'Isolated low C3 with preserved C4 points toward alternative-pathway activation (e.g., C3 glomerulopathy, atypical HUS, or dense-deposit disease).';
        pct = 52;
      } else if (!lowC3 && lowC4) {
        verdict = 'Early Classical / C1-INH Pattern';
        msg = 'Isolated low C4 with normal C3 suggests early classical activation, hereditary angioedema (C1-inhibitor deficiency), or null C4 alleles.';
        pct = 60;
      }

      if (pathway === 'lectin' && lowC4) {
        msg += ' Lectin pathway activation (MBL/MASP-2) also cleaves C4 and C2 without requiring antibody–C1q binding.';
      }

      title.textContent = verdict;
      note.textContent = msg;
      bar.style.width = Math.max(8, Math.min(100, pct)) + '%';

      const setNode = (el, active) => {
        if (!el) return;
        el.setAttribute('fill', active ? 'var(--bad-soft)' : 'var(--surface)');
        el.setAttribute('stroke', active ? 'var(--bad)' : 'var(--line-strong)');
      };

      setNode(svgC1, (pathway === 'classical' || pathway === 'lectin') && lowC4);
      setNode(svgAlt, pathway === 'alternative' && lowC3);
      setNode(svgC3, lowC3);
      setNode(svgMac, lowC3 && lowC4);
    };

    pathBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        pathway = btn.dataset.pathway || 'classical';
        pathBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        update();
      });
    });

    c3.addEventListener('input', update);
    c4.addEventListener('input', update);
    update();
  }

  /* ------------------------------------------- 2. Interactive Checklist Lab */
  const chk = document.querySelector('#w-criteria-check');
  if (chk) {
    const boxes = Array.from(chk.querySelectorAll('input[type="checkbox"]'));
    const out = chk.querySelector('#cc-score');
    const verdict = chk.querySelector('#cc-verdict');
    const bar = chk.querySelector('#cc-bar');
    const reset = chk.querySelector('#cc-reset');

    const calc = () => {
      let pts = 0;
      boxes.forEach((b) => { if (b.checked) pts += Number(b.dataset.pts) || 1; });
      const pct = Math.max(0, Math.min(100, Math.round((pts / 8) * 100)));
      out.textContent = `${pts} / 8 pts`;
      bar.style.width = pct + '%';
      if (pts >= 4) {
        verdict.textContent = 'High suspicion — proceed to targeted serology & biopsy review (placeholder threshold ≥ 4 pts).';
        verdict.className = 'w-feedback ok';
      } else {
        verdict.textContent = `Below threshold (${pts} pts). Consider mimickers such as infection, drug reaction, or non-inflammatory pain.`;
        verdict.className = 'w-feedback';
      }
    };

    boxes.forEach((b) => b.addEventListener('change', calc));
    if (reset) {
      reset.addEventListener('click', () => {
        boxes.forEach((b) => { b.checked = false; });
        calc();
      });
    }
    calc();
  }

  /* ------------------------------------------- 3. Case Decision Walkthrough */
  const cs = document.querySelector('#w-case-decision');
  if (cs) {
    const opts = Array.from(cs.querySelectorAll('[data-choice]'));
    const fb = cs.querySelector('#cd-feedback');
    const answers = {
      a: {
        ok: false,
        text: 'Delaying imaging or assuming viral arthralgia risks missing an early complement-consuming immune-complex disorder. Check baseline urinalysis, C3/C4, and targeted autoantibodies first.'
      },
      b: {
        ok: true,
        text: 'Correct reasoning: recurrent mucosal/serosal features plus low C3/C4 with active urine sediment warrant urgent urinalysis with microscopy, complement levels, anti-dsDNA, and nephrology coordination.'
      },
      c: {
        ok: false,
        text: 'Empiric high-dose pulse steroid before confirming infection exclusion and tissue diagnosis can mask sepsis and blur renal histology.'
      }
    };

    opts.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.choice;
        const a = answers[key];
        if (!a) return;
        opts.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        fb.hidden = false;
        fb.className = 'w-feedback ' + (a.ok ? 'ok' : 'no');
        fb.textContent = a.text;
      });
    });
  }
});
