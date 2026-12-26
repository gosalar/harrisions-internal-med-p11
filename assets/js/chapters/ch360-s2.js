/* Interactive Slide Lab widgets for ch360-s2 (CYTOKINES).
   Every fact, ligand, cut-off, and pathway comes directly from section.md. */
Site.ready(() => {
  const esc = Site.esc || ((s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  )));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  /* =========================================================================
     1. NK-Cell Target Encounter & Receptor-Family Explorer (Fig. 360-4, Table 360-9)
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-nk-encounter .w-body');
    if (!body) return;

    const FAMILIES = {
      ik: {
        title: 'Inhibitory KIR',
        motif: 'ITIM, Src phosphatases',
        receptors: 'KIR2DL1, KIR2DL2, KIR2DL3, KIR3DL1, KIR3DL2, KIR2DL4, KIR2DL5',
        ligands: 'Conserved epitopes on HLA I (“KIR ligands”): HLA-C2 (Lys80), HLA-C1 (Asp80), HLA-B/HLA-A carrying Bw4, HLA-A*03/A*11 + specific peptides, HLA-G (KIR2DL4), CD155 (KIR2DL5).',
        note: 'Note: Table 360-9 lists gene names italicized for KIR2DL1–KIR2DL4; KIR2DL5 gene cell is blank in the printed table.'
      },
      ak: {
        title: 'Activating KIR',
        motif: 'ITAM, SFK',
        receptors: 'KIR2DS1, KIR2DS2, KIR2DS3, KIR3DS1, KIR2DS5',
        ligands: 'HLA-C2 (Lys80) carrying specific peptides (KIR2DS1), HLA-C1 (Asp80) / HLA-A*11 (KIR2DS2), HLA-F (KIR3DS1), and unknown ligands for KIR2DS3 and KIR2DS5.',
        note: 'Disease link (Table 360-10): KIR3DS1 paired with HLA-Bw4Ile80 slows AIDS progression, whereas KIR3DS1 homozygosity without HLA-Bw4Ile80 accelerates it.'
      },
      ncr: {
        title: 'Natural cytotoxicity receptors (NCRs)',
        motif: 'Not listed in printed Table 360-9',
        receptors: 'NKp30 (NCR3), NKp44 (NCR2), NKp46 (NCR1)',
        ligands: 'NKp30: B7-H6, BAT-3, heparan sulfates. NKp44: PDGF, heparan sulfates, PCNA. NKp46: viral hemagglutinins, heparan sulfates, vimentin, ecto-calreticulin.',
        note: 'NCRs recognize non-HLA stress, viral, and tumor-associated surface ligands.'
      },
      slam: {
        title: 'SLAM family receptors',
        motif: 'ITSM, SAP, EAT',
        receptors: 'SLAMF1 (CD150), SLAMF2 (CD48), SLAMF3 (CD229), SLAMF4 (CD244/2B4), SLAMF6 (NTB-A/CD352), SLAMF7 (CRACC/CD319), SLAMF8 (BLAME/CD353)',
        ligands: 'Mostly homophilic (SLAMF1, F3, F6, F7); SLAMF2 binds SLAMF4/CD2 and SLAMF4 binds SLAMF2; SLAMF8 ligand is unknown.',
        note: 'Signaling integrates through the switch motif (ITSM) and proximal adapters SAP and EAT.'
      }
    };

    let hasHLA = true;
    let hasAct = false;
    let balance = 50; // 0 = strong inhibitory, 100 = strong activating
    let famKey = 'ik';

    body.innerHTML = `
      <p class="w-tag-line">Part A · Target-cell encounter simulator (Figure 360-4)</p>
      <div class="w-grid">
        <div>
          <div class="w-row" style="margin-bottom:8px;">
            <span style="font-size:14px;font-weight:600;grid-column:1 / -1;">Target cell HLA class I</span>
          </div>
          <div class="w-choices" role="group" aria-label="Target cell HLA class I">
            <button type="button" data-hla="0" aria-pressed="false">No HLA class I</button>
            <button type="button" data-hla="1" aria-pressed="true">Self-HLA class I</button>
          </div>
          <div class="w-row" style="margin:12px 0 8px;">
            <span style="font-size:14px;font-weight:600;grid-column:1 / -1;">Target cell activating ligands</span>
          </div>
          <div class="w-choices" role="group" aria-label="Target cell activating ligands">
            <button type="button" data-act="0" aria-pressed="true">No activating ligands</button>
            <button type="button" data-act="1" aria-pressed="false">Activating ligands present</button>
          </div>
          <div class="w-row" id="nk-bal-wrap" style="margin-top:12px;" hidden>
            <label for="nk-bal">Relative signal balance (Inhibitory ↔ Activating)</label>
            <output id="nk-bal-out" for="nk-bal">Balanced (50)</output>
            <input id="nk-bal" type="range" min="0" max="100" value="50" step="5">
          </div>
          <div class="w-out" aria-live="polite" style="margin-top:12px;">
            <div class="w-big" id="nk-verdict">Panel B · No response</div>
            <p class="w-note" id="nk-explain"></p>
          </div>
        </div>
        <div>
          <svg class="w-svg" id="nk-svg" viewBox="0 0 380 206" role="img" aria-label="Interactive NK cell and target cell encounter schematic"></svg>
          <p class="w-note" style="margin-top:6px;">Toggle both target ligands to recreate panels A–D of Figure 360-4. Qualitative signal strength is illustrative for panel D.</p>
        </div>
      </div>
      <hr class="w-divider">
      <p class="w-tag-line">Part B · Receptor-family lookup (Table 360-9)</p>
      <div class="w-choices" role="group" aria-label="NK-cell receptor families">
        <button type="button" data-fam="ik" aria-pressed="true">Inhibitory KIR</button>
        <button type="button" data-fam="ak" aria-pressed="false">Activating KIR</button>
        <button type="button" data-fam="ncr" aria-pressed="false">NCRs</button>
        <button type="button" data-fam="slam" aria-pressed="false">SLAM Family</button>
      </div>
      <div class="w-subgrid" id="nk-fam-out" aria-live="polite"></div>
    `;

    const balWrap = body.querySelector('#nk-bal-wrap');
    const bal = body.querySelector('#nk-bal');
    const balOut = body.querySelector('#nk-bal-out');
    const verdict = body.querySelector('#nk-verdict');
    const explain = body.querySelector('#nk-explain');
    const svg = body.querySelector('#nk-svg');
    const famOut = body.querySelector('#nk-fam-out');

    const drawEncounter = () => {
      body.querySelectorAll('[data-hla]').forEach((b) => {
        b.setAttribute('aria-pressed', String((b.dataset.hla === '1') === hasHLA));
      });
      body.querySelectorAll('[data-act]').forEach((b) => {
        b.setAttribute('aria-pressed', String((b.dataset.act === '1') === hasAct));
      });
      balWrap.hidden = !(hasHLA && hasAct);

      const v = clamp(Number(bal.value) || 0, 0, 100);
      balance = v;
      balOut.textContent = v < 40 ? `Inhibitory dominant (${v})` : v > 60 ? `Activating dominant (${v})` : `Balanced (${v})`;

      let panel = 'A';
      let outcome = 'No response';
      let statusColor = 'var(--muted)';
      let text = '';
      if (!hasHLA && !hasAct) {
        panel = 'A';
        outcome = 'No response';
        statusColor = 'var(--info)';
        text = 'Target lacks both HLA class I and activating ligands. Without an activating signal, the NK cell cannot kill the target cell.';
      } else if (hasHLA && !hasAct) {
        panel = 'B';
        outcome = 'No response';
        statusColor = 'var(--good)';
        text = 'Target bears self-HLA class I, engaging inhibitory receptors (ITIM/Src phosphatases) with no activating ligands present. Target is spared.';
      } else if (!hasHLA && hasAct) {
        panel = 'C';
        outcome = 'NK attacks target cells';
        statusColor = 'var(--bad)';
        text = 'Pathogen-infected or altered target has downregulated HLA class I and displays activating ligands. Unopposed activating signals drive lysis.';
      } else {
        panel = 'D';
        if (v < 40) {
          outcome = 'Balance favors inhibition (reduced killing)';
          statusColor = 'var(--good)';
        } else if (v > 60) {
          outcome = 'Balance favors activation (increased killing)';
          statusColor = 'var(--bad)';
        } else {
          outcome = 'Outcome set by balance of signals';
          statusColor = 'var(--warn)';
        }
        text = 'Both self-HLA class I and activating ligands engage NK receptors simultaneously. Net killing depends on receptor abundance, ligand density, and signal quality.';
      }

      verdict.textContent = `Panel ${panel} · ${outcome}`;
      verdict.style.color = statusColor;
      explain.textContent = text;

      const inhStroke = hasHLA ? 'var(--good)' : 'var(--line-strong)';
      const actStroke = hasAct ? 'var(--bad)' : 'var(--line-strong)';
      const barPct = hasHLA && hasAct ? v : (!hasHLA && hasAct ? 92 : hasHLA ? 12 : 25);
      const barW = Math.max(0, Math.round((240 * barPct) / 100));

      svg.innerHTML = `
        <rect x="14" y="34" width="112" height="106" rx="2" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
        <text class="t-ink" x="70" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">NK Cell</text>
        <text class="t-muted" x="70" y="96" text-anchor="middle" font-size="10.5" fill="var(--muted)">Panel ${panel}</text>

        <rect x="254" y="34" width="112" height="106" rx="2" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="2"/>
        <text class="t-ink" x="310" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Target Cell</text>
        <text class="t-muted" x="310" y="96" text-anchor="middle" font-size="10.5" fill="var(--muted)">${hasHLA ? 'HLA I +' : 'HLA I –'} · ${hasAct ? 'Act +' : 'Act –'}</text>

        <!-- Inhibitory track -->
        <rect x="126" y="54" width="44" height="16" rx="1" fill="var(--good-soft)" stroke="${inhStroke}" stroke-width="1.6"/>
        <text class="t-good" x="148" y="48" text-anchor="middle" font-size="10" font-weight="600" fill="var(--good)">Inhibitory (ITIM)</text>
        ${hasHLA
          ? `<rect x="206" y="54" width="48" height="16" rx="1" fill="var(--good)" stroke="var(--good)" stroke-width="1.2"/>
             <line x1="170" y1="62" x2="206" y2="62" stroke="var(--good)" stroke-width="3"/>
             <text class="t-on-accent" x="230" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--on-accent)">HLA I</text>`
          : `<text class="t-muted" x="218" y="66" text-anchor="middle" font-size="10" fill="var(--muted)">No HLA I</text>`}

        <!-- Activating track -->
        <rect x="126" y="104" width="44" height="16" rx="1" fill="var(--bad-soft)" stroke="${actStroke}" stroke-width="1.6"/>
        <text class="t-bad" x="148" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="var(--bad)">Activating (ITAM)</text>
        ${hasAct
          ? `<rect x="206" y="104" width="48" height="16" rx="1" fill="var(--bad)" stroke="var(--bad)" stroke-width="1.2"/>
             <line x1="170" y1="112" x2="206" y2="112" stroke="var(--bad)" stroke-width="3"/>
             <text class="t-on-accent" x="230" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--on-accent)">Ligand</text>`
          : `<text class="t-muted" x="218" y="116" text-anchor="middle" font-size="10" fill="var(--muted)">No ligand</text>`}

        <!-- Net signal bar -->
        <text class="t-muted" x="70" y="168" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">NET KILL SIGNAL</text>
        <rect x="70" y="176" width="240" height="12" rx="1" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1"/>
        <rect x="70" y="176" width="${barW}" height="12" rx="1" fill="${statusColor}"/>
      `;
    };

    const drawFam = () => {
      const f = FAMILIES[famKey] || FAMILIES.ik;
      body.querySelectorAll('[data-fam]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.fam === famKey));
      });
      famOut.innerHTML = `
        <div class="w-kv"><span class="w-kv-k">Signaling Motif / Adapters</span>${esc(f.motif)}</div>
        <div class="w-kv"><span class="w-kv-k">Receptors (${esc(f.title)})</span>${esc(f.receptors)}</div>
        <div class="w-kv"><span class="w-kv-k">Cognate Ligands</span>${esc(f.ligands)}</div>
        <div class="w-kv"><span class="w-kv-k">Reference Note</span>${esc(f.note)}</div>
      `;
    };

    body.addEventListener('click', (e) => {
      const h = e.target.closest('[data-hla]');
      if (h) { hasHLA = h.dataset.hla === '1'; drawEncounter(); return; }
      const a = e.target.closest('[data-act]');
      if (a) { hasAct = a.dataset.act === '1'; drawEncounter(); return; }
      const fm = e.target.closest('[data-fam]');
      if (fm && FAMILIES[fm.dataset.fam]) { famKey = fm.dataset.fam; drawFam(); }
    });
    bal.addEventListener('input', drawEncounter);

    drawEncounter();
    drawFam();
  })();

  /* =========================================================================
     2. Cytokine Receptor Classifier & JAK–STAT Cascade Lab
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-cytokine-jak .w-body');
    if (!body) return;

    const STEPS = [
      {
        title: '1 · Ligand Binding & Receptor Apposition',
        desc: 'Cytokine binding draws the specific receptor chains into apposition. In hematopoietin (type 1) receptors, ligand-specific subunits bind the cytokine while shared subunits (gp130, 150-kDa, or γc) transduce the signal.'
      },
      {
        title: '2 · JAK Transphosphorylation',
        desc: 'Four Janus kinases—JAK1, JAK2, JAK3, and Tyk2—preferentially associate with different receptor subunits. Apposition allows the paired JAKs to transphosphorylate and activate one another.'
      },
      {
        title: '3 · Receptor Phosphorylation & SH2 Docking',
        desc: 'Activated JAKs phosphorylate tyrosine residues on the receptor. Signaling molecules carrying SH2 (src homology 2) domains—including SHC (linking to MAPK) and STAT transcription factors—bind those phosphotyrosines; STATs are then phosphorylated by JAKs.'
      },
      {
        title: '4 · Nuclear Translocation & Gene Transcription',
        desc: 'Phosphorylated STATs dissociate from the receptor, translocate into the nucleus, and bind slightly distinct DNA motifs to regulate transcription of specific immune genes.'
      }
    ];

    const SUBUNITS = {
      gp130: {
        name: 'gp130 (Type 1 shared subunit)',
        paired: 'IL-6, IL-11, IL-12, and leukemia inhibitory factor (LIF) as listed in this chapter.',
        note: 'Extracellular hallmark of all type 1 receptors: N-terminal cysteine-rich domain + membrane-proximal WSXWS motif. See Correction note above regarding IL-12 receptor subunits (IL-12Rβ1/IL-12Rβ2).'
      },
      b150: {
        name: 'Common 150-kDa subunit',
        paired: 'IL-3, IL-5, and granulocyte-macrophage colony-stimulating factor (GM-CSF) receptors.',
        note: 'Specific receptor chains bind the ligand; the shared 150-kDa subunit drives signal transduction.'
      },
      gc: {
        name: 'Common gamma chain (γc) · X chromosome',
        paired: 'IL-2, IL-4, IL-7, IL-9, and IL-15 receptors.',
        note: 'Mutations in the γc gene on the X chromosome disrupt all five receptors and cause X-linked severe combined immune deficiency (X-SCID).'
      },
      jak3: {
        name: 'JAK3 · Chromosome 19',
        paired: 'Pairs directly downstream of γc-containing receptors.',
        note: 'Mutations in JAK3 cause a disorder identical to X-SCID, but because JAK3 is on chromosome 19 rather than X, it occurs in both boys and girls.'
      }
    };

    let step = 0;
    let subKey = 'gc';

    body.innerHTML = `
      <p class="w-tag-line">Part A · 4-step JAK–STAT signaling cascade</p>
      <div class="w-choices" role="group" aria-label="JAK-STAT signaling steps">
        <button type="button" data-jstep="0" aria-pressed="true">Step 1</button>
        <button type="button" data-jstep="1" aria-pressed="false">Step 2</button>
        <button type="button" data-jstep="2" aria-pressed="false">Step 3</button>
        <button type="button" data-jstep="3" aria-pressed="false">Step 4</button>
      </div>
      <div class="w-grid" style="margin-top:10px;">
        <div>
          <svg class="w-svg" id="jak-svg" viewBox="0 0 380 205" role="img" aria-label="JAK-STAT four-step intracellular signaling diagram"></svg>
        </div>
        <div class="w-out" aria-live="polite">
          <div class="w-big" id="jak-title"></div>
          <p class="w-note" id="jak-desc"></p>
          <div class="w-step-nav">
            <button type="button" class="btn" id="jak-prev">← Previous</button>
            <button type="button" class="btn primary" id="jak-next">Next step →</button>
          </div>
        </div>
      </div>
      <hr class="w-divider">
      <p class="w-tag-line">Part B · Shared receptor subunits &amp; SCID / therapy links</p>
      <div class="w-choices" role="group" aria-label="Shared cytokine subunits and JAK3">
        <button type="button" data-sub="gc" aria-pressed="true">γc (X-SCID)</button>
        <button type="button" data-sub="jak3" aria-pressed="false">JAK3 (Chr 19)</button>
        <button type="button" data-sub="gp130" aria-pressed="false">gp130</button>
        <button type="button" data-sub="b150" aria-pressed="false">150-kDa Subunit</button>
      </div>
      <div class="w-subgrid" id="jak-sub-out" aria-live="polite"></div>
    `;

    const svg = body.querySelector('#jak-svg');
    const titleEl = body.querySelector('#jak-title');
    const descEl = body.querySelector('#jak-desc');
    const prevBtn = body.querySelector('#jak-prev');
    const nextBtn = body.querySelector('#jak-next');
    const subOut = body.querySelector('#jak-sub-out');

    const drawStep = () => {
      body.querySelectorAll('[data-jstep]').forEach((b) => {
        b.setAttribute('aria-pressed', String(Number(b.dataset.jstep) === step));
      });
      const s = STEPS[step];
      titleEl.textContent = s.title;
      descEl.textContent = s.desc;
      prevBtn.disabled = step === 0;
      nextBtn.disabled = step === STEPS.length - 1;

      const lx = step === 0 ? 138 : 142;
      const rx = step === 0 ? 222 : 218;
      const jakFill = step >= 1 ? 'var(--accent)' : 'var(--surface)';
      const jakText = step >= 1 ? 'var(--on-accent)' : 'var(--ink)';
      const jakTextClass = step >= 1 ? 't-on-accent' : 't-ink';
      const pyShow = step >= 2;
      const nucActive = step === 3;

      svg.innerHTML = `
        <!-- Membrane -->
        <line x1="16" y1="62" x2="364" y2="62" stroke="var(--line-strong)" stroke-width="3"/>
        <text class="t-muted" x="20" y="54" font-size="9.5" fill="var(--muted)">PLASMA MEMBRANE</text>

        <!-- Cytokine -->
        <circle cx="190" cy="28" r="14" fill="var(--info-soft)" stroke="var(--info)" stroke-width="2"/>
        <text class="t-info" x="190" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--info)">CK</text>

        <!-- Receptor subunits -->
        <rect x="${lx}" y="30" width="22" height="72" rx="2" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
        <rect x="${rx}" y="30" width="22" height="72" rx="2" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
        <text class="t-muted" x="${lx + 11}" y="46" text-anchor="middle" font-size="8.5" font-weight="600" fill="var(--muted)">R1</text>
        <text class="t-muted" x="${rx + 11}" y="46" text-anchor="middle" font-size="8.5" font-weight="600" fill="var(--muted)">R2</text>

        <!-- JAK pair -->
        <rect x="${lx - 26}" y="76" width="38" height="24" rx="2" fill="${jakFill}" stroke="var(--accent)" stroke-width="1.6"/>
        <text class="${jakTextClass}" x="${lx - 7}" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="${jakText}">JAK</text>
        <rect x="${rx + 10}" y="76" width="38" height="24" rx="2" fill="${jakFill}" stroke="var(--accent)" stroke-width="1.6"/>
        <text class="${jakTextClass}" x="${rx + 29}" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="${jakText}">JAK</text>
        ${step === 1 ? `<text class="t-accent" x="190" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">⇄ Transphosphorylation</text>` : ''}

        <!-- pY sites & SH2/STAT -->
        ${pyShow ? `
          <circle cx="${lx + 11}" cy="106" r="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
          <text class="t-warn" x="${lx + 11}" y="109" text-anchor="middle" font-size="8" font-weight="700" fill="var(--warn)">pY</text>
          <circle cx="${rx + 11}" cy="106" r="8" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
          <text class="t-warn" x="${rx + 11}" y="109" text-anchor="middle" font-size="8" font-weight="700" fill="var(--warn)">pY</text>
        ` : ''}

        ${step === 2 ? `
          <rect x="130" y="118" width="120" height="24" rx="2" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.8"/>
          <text class="t-good" x="190" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="var(--good)">SH2 · STAT / SHC</text>
        ` : ''}

        <!-- Nucleus -->
        <rect x="44" y="152" width="292" height="44" rx="2" fill="${nucActive ? 'var(--accent-soft)' : 'var(--surface)'}" stroke="${nucActive ? 'var(--accent)' : 'var(--line-strong)'}" stroke-width="${nucActive ? '2' : '1.4'}" stroke-dasharray="${nucActive ? 'none' : '4 3'}"/>
        <text class="${nucActive ? 't-accent' : 't-muted'}" x="190" y="171" text-anchor="middle" font-size="10.5" font-weight="700" fill="${nucActive ? 'var(--accent)' : 'var(--muted)'}">
          ${nucActive ? 'NUCLEUS · STAT → DNA Motif → Gene Transcription' : 'NUCLEUS (awaiting STAT translocation)'}
        </text>
        <text class="t-muted" x="190" y="186" text-anchor="middle" font-size="9.5" fill="var(--muted)">
          ${nucActive ? 'Distinct STATs bind distinct DNA motifs for specific gene control' : 'Step ' + (step + 1) + ' of 4 · awaiting nuclear STAT translocation'}
        </text>
      `;
    };

    const drawSub = () => {
      const s = SUBUNITS[subKey] || SUBUNITS.gc;
      body.querySelectorAll('[data-sub]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.sub === subKey));
      });
      subOut.innerHTML = `
        <div class="w-kv"><span class="w-kv-k">Subunit / Kinase</span>${esc(s.name)}</div>
        <div class="w-kv"><span class="w-kv-k">Paired Receptors</span>${esc(s.paired)}</div>
        <div class="w-kv"><span class="w-kv-k">Genetics &amp; Pathophysiology</span>${esc(s.note)}</div>
        <div class="w-kv"><span class="w-kv-k">JAK Inhibitor Indications (Ch. 360)</span>RA, psoriatic arthritis, ulcerative colitis, atopic dermatitis, and alopecia areata.</div>
      `;
    };

    body.addEventListener('click', (e) => {
      const st = e.target.closest('[data-jstep]');
      if (st) { step = clamp(Number(st.dataset.jstep) || 0, 0, STEPS.length - 1); drawStep(); return; }
      const sb = e.target.closest('[data-sub]');
      if (sb && SUBUNITS[sb.dataset.sub]) { subKey = sb.dataset.sub; drawSub(); }
    });
    prevBtn.addEventListener('click', () => { step = Math.max(0, step - 1); drawStep(); });
    nextBtn.addEventListener('click', () => { step = Math.min(STEPS.length - 1, step + 1); drawStep(); });

    drawStep();
    drawSub();
  })();

  /* =========================================================================
     3. Lymphocyte Selection, Antigen Presentation & B-Cell Stage Lab
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-lymph-pipeline .w-body');
    if (!body) return;

    const B_STAGES = [
      {
        label: 'Early pro-B',
        h: 'D-J rearranging',
        l: 'Germline',
        sig: 'Absent',
        markers: 'CD34, CD10, CD38',
        note: 'Earliest B-cell precursor in bone marrow; lacks cIg and sIg.'
      },
      {
        label: 'Late pro-B',
        h: 'VDJ rearranging',
        l: 'Germline',
        sig: 'Absent',
        markers: 'CD10, CD19, CD38, CD40',
        note: 'Pro- and pre-B cells are driven to proliferate and mature by bone marrow stromal signals—in particular, IL-7.'
      },
      {
        label: 'Large pre-B',
        h: 'VDJ rearranged',
        l: 'Germline',
        sig: 'μ H-chain at surface as part of the pre-B receptor containing surrogate light chain (SLC). Receptor is mainly intracellular.',
        markers: 'CD19, CD20, CD38',
        note: 'First checkpoint: productive μ heavy chain pairs with surrogate light chain (V pre-B and λ5; see Correction note above).'
      },
      {
        label: 'Small pre-B',
        h: 'VDJ rearranged',
        l: 'VJ rearranging',
        sig: 'μ H-chain in cytoplasm',
        markers: 'CD19, CD20, CD38',
        note: 'Light-chain gene rearrangement proceeds here to assemble a complete Ig molecule.'
      },
      {
        label: 'Immature B',
        h: 'VDJ rearranged',
        l: 'VJ rearranged',
        sig: 'IgM expressed on cell surface',
        markers: 'CD19, CD20',
        note: 'Full BCR expressed. Autoreactive BCRs undergo BCR editing or bone marrow negative selection (apoptosis).'
      },
      {
        label: 'Mature B',
        h: 'VDJ rearranged',
        l: 'VJ rearranged',
        sig: 'IgD and IgM made from alternatively spliced H-chain transcripts',
        markers: 'CD19, CD20, CD21',
        note: 'Bone marrow development completes; cells exit to secondary lymphoid organs for antigen-dependent maturation.'
      }
    ];

    const ANTIGEN_MODES = {
      endo: {
        title: 'Endogenous · Cytosolic Peptides → CD8+ T Cells',
        steps: ['Cytosolic protein (e.g., virus)', 'Proteasome cleavage', 'TAP transport into ER lumen', 'MHC class I loading → Golgi', 'Cell surface → CD8+ T cell'],
        detail: 'CD8 stabilizes TCR binding via direct contact with MHC class Ia (HLA A, B, or C) or class Ib (HLA E).'
      },
      exo: {
        title: 'Exogenous · Extracellular Peptides → CD4+ T Cells',
        steps: ['Endocytosis / phagocytosis', 'Acidified intracellular vesicle', 'Protease cleavage into peptides', 'Fuse with MHC class II vesicles', 'Cell surface → CD4+ T cell'],
        detail: 'CD4 acts as an adhesive binding MHC class II (DR, DQ, or DP) molecules to stabilize TCR–peptide engagement.'
      },
      cd1: {
        title: 'Bacterial Cell-Wall Lipids → CD1-Restricted T Cells',
        steps: ['Intracellular bacteria (e.g., M. tuberculosis)', 'Cell-wall lipid antigens', 'Loaded on MHC-related CD1', 'Bypass MHC class I and II', 'TCR-γδ & subset of CD8+ αβ T cells'],
        detail: 'Some CD1-restricted γδ T cells have very restricted TCR usage, need no priming, and act like innate immunity.'
      }
    };

    const THYMIC = {
      none: {
        title: 'No Selection · Death by Attrition',
        color: 'var(--muted)',
        pct: 12,
        desc: 'Thymocyte TCR cannot bind self-MHC antigens. It receives no survival signal and dies of attrition so nonfunctional cells never populate the periphery.'
      },
      low: {
        title: 'Positive Selection · Survival & Maturation',
        color: 'var(--good)',
        pct: 52,
        desc: 'Thymocyte TCR interacts with self-peptide–self-MHC at low affinity. It survives, matures into a CD4+ (MHC II–restricted) or CD8+ (MHC I–restricted) single-positive cell, and migrates to the thymic medulla for further selection.'
      },
      high: {
        title: 'Negative Selection · Apoptosis',
        color: 'var(--bad)',
        pct: 90,
        desc: 'Thymocyte TCR binds self-peptide–self-MHC with high affinity. It undergoes apoptosis to eliminate potentially pathogenic autoreactive T cells.'
      }
    };

    let mode = 'thymic';
    let thymKey = 'low';
    let agKey = 'endo';
    let bIdx = 2;

    body.innerHTML = `
      <div class="w-choices" role="group" aria-label="Lymphocyte lab mode">
        <button type="button" data-lmode="thymic" aria-pressed="true">Thymic Selection</button>
        <button type="button" data-lmode="antigen" aria-pressed="false">Antigen Processing</button>
        <button type="button" data-lmode="bstage" aria-pressed="false">B-Cell Stages · Fig. 360-6</button>
      </div>
      <div id="lp-panel" style="margin-top:12px;" aria-live="polite"></div>
    `;

    const panel = body.querySelector('#lp-panel');

    const render = () => {
      body.querySelectorAll('[data-lmode]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.lmode === mode));
      });

      if (mode === 'thymic') {
        const t = THYMIC[thymKey];
        const markerX = Math.max(20, Math.min(340, Math.round((320 * t.pct) / 100) + 20));
        panel.innerHTML = `
          <p class="w-tag-line">Choose TCR affinity for self-peptide–self-MHC in the thymic cortex</p>
          <div class="w-choices" role="group" aria-label="TCR self-MHC affinity">
            <button type="button" data-thym="none" aria-pressed="${thymKey === 'none'}">Cannot bind self-MHC</button>
            <button type="button" data-thym="low" aria-pressed="${thymKey === 'low'}">Low-affinity binding</button>
            <button type="button" data-thym="high" aria-pressed="${thymKey === 'high'}">High-affinity binding</button>
          </div>
          <svg class="w-svg" viewBox="0 0 360 96" style="margin-top:10px;" role="img" aria-label="Thymic selection affinity window">
            <rect x="20" y="34" width="106" height="22" fill="var(--surface-2)" stroke="var(--line-strong)"/>
            <rect x="126" y="34" width="108" height="22" fill="var(--good-soft)" stroke="var(--good)"/>
            <rect x="234" y="34" width="106" height="22" fill="var(--bad-soft)" stroke="var(--bad)"/>
            <text class="t-muted" x="73" y="49" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--muted)">Attrition</text>
            <text class="t-good" x="180" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--good)">Positive Sel.</text>
            <text class="t-bad" x="287" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--bad)">Negative Sel.</text>
            <line x1="${markerX}" y1="18" x2="${markerX}" y2="70" stroke="${t.color}" stroke-width="3"/>
            <circle cx="${markerX}" cy="18" r="5" fill="${t.color}"/>
            <text class="t-muted" x="20" y="84" font-size="9.5" fill="var(--muted)">Zero affinity</text>
            <text class="t-muted" x="340" y="84" text-anchor="end" font-size="9.5" fill="var(--muted)">High self-affinity</text>
          </svg>
          <div class="w-out" style="margin-top:10px;">
            <div class="w-big" style="color:${t.color};">${esc(t.title)}</div>
            <p class="w-note">${esc(t.desc)}</p>
          </div>
        `;
      } else if (mode === 'antigen') {
        const a = ANTIGEN_MODES[agKey];
        panel.innerHTML = `
          <p class="w-tag-line">Compare how APCs process and display antigens</p>
          <div class="w-choices" role="group" aria-label="Antigen processing pathway">
            <button type="button" data-ag="endo" aria-pressed="${agKey === 'endo'}">Endogenous (MHC I)</button>
            <button type="button" data-ag="exo" aria-pressed="${agKey === 'exo'}">Exogenous (MHC II)</button>
            <button type="button" data-ag="cd1" aria-pressed="${agKey === 'cd1'}">Lipid (CD1)</button>
          </div>
          <div class="w-out" style="margin-top:10px;">
            <div class="w-big">${esc(a.title)}</div>
            <ol class="steps" style="margin:10px 0 8px;">
              ${a.steps.map((s) => `<li><b>${esc(s)}</b></li>`).join('')}
            </ol>
            <p class="w-note">${esc(a.detail)}</p>
          </div>
        `;
      } else {
        const s = B_STAGES[bIdx];
        panel.innerHTML = `
          <p class="w-tag-line">Step across the 6 bone-marrow B-cell stages (Figure 360-6)</p>
          <div class="w-stage-nav" role="group" aria-label="B-cell development stages">
            ${B_STAGES.map((st, i) => `<button type="button" class="btn${i === bIdx ? ' primary' : ''}" data-bidx="${i}" aria-pressed="${i === bIdx}">${esc(st.label)}</button>`).join('')}
          </div>
          <div class="w-subgrid">
            <div class="w-kv"><span class="w-kv-k">Heavy-Chain Genes</span>${esc(s.h)}</div>
            <div class="w-kv"><span class="w-kv-k">Light-Chain Genes</span>${esc(s.l)}</div>
            <div class="w-kv"><span class="w-kv-k">Surface / Cytoplasmic Ig</span>${esc(s.sig)}</div>
            <div class="w-kv"><span class="w-kv-k">Surface Marker Proteins</span>${esc(s.markers)}</div>
          </div>
          <p class="w-note" style="margin-top:10px;"><strong>Checkpoint note:</strong> ${esc(s.note)}</p>
        `;
      }
    };

    body.addEventListener('click', (e) => {
      const lm = e.target.closest('[data-lmode]');
      if (lm) { mode = lm.dataset.lmode; render(); return; }
      const th = e.target.closest('[data-thym]');
      if (th && THYMIC[th.dataset.thym]) { thymKey = th.dataset.thym; render(); return; }
      const ag = e.target.closest('[data-ag]');
      if (ag && ANTIGEN_MODES[ag.dataset.ag]) { agKey = ag.dataset.ag; render(); return; }
      const bi = e.target.closest('[data-bidx]');
      if (bi) { bIdx = clamp(Number(bi.dataset.bidx) || 0, 0, B_STAGES.length - 1); render(); }
    });

    render();
  })();

  /* =========================================================================
     4. Human Immunoglobulin Isotype Comparator & Clinical Matcher (Table 360-11)
     ========================================================================= */
  (() => {
    const body = document.querySelector('#w-ig-comparator .w-body');
    if (!body) return;

    const IGS = [
      { id: 'IgG', form: 'Monomer', chains: 'None', sub: 'G1, G2, G3, G4', mass: 150, massLab: '150 kDa', serum: 11.0, serumLab: '9.5–12.5 mg/mL', pct: 80, pctLab: '75–85%', tHalf: 23, tHalfLab: '23 days', synth: 33, synthLab: '33 mg/kg/d', val: 2, valLab: '2', compC: '+(G1, 2?, 3)', compA: '+(G4)', fc: 'Macrophages, neutrophils, large granular lymphocytes', role: 'Placental transfer, secondary antibody for most antipathogen responses' },
      { id: 'IgA', form: 'Monomer, dimer', chains: 'J chain, SC', sub: 'A1, A2', mass: 400, massLab: '160, 400 kDa', serum: 2.05, serumLab: '1.5–2.6 mg/mL', pct: 11, pctLab: '7–15%', tHalf: 6, tHalfLab: '6 days', synth: 65, synthLab: '65 mg/kg/d', val: 4, valLab: '2, 4', compC: '–', compA: '+', fc: 'Lymphocytes', role: 'Secretory immunoglobulin' },
      { id: 'IgM', form: 'Pentamer, hexamer', chains: 'J chain', sub: 'None', mass: 1150, massLab: '950, 1150 kDa', serum: 1.2, serumLab: '0.7–1.7 mg/mL', pct: 7.5, pctLab: '5–10%', tHalf: 5, tHalfLab: '5 days', synth: 7, synthLab: '7 mg/kg/d', val: 12, valLab: '10, 12', compC: '++', compA: '–', fc: 'Lymphocytes', role: 'Primary antibody responses' },
      { id: 'IgD', form: 'Monomer', chains: 'None', sub: 'None', mass: 175, massLab: '175 kDa', serum: 0.04, serumLab: '0.04 mg/mL', pct: 0.3, pctLab: '0.3%', tHalf: 3, tHalfLab: '3 days', synth: 0.4, synthLab: '0.4 mg/kg/d', val: 2, valLab: '2', compC: '–', compA: '+', fc: 'None', role: 'Marker for mature B cells' },
      { id: 'IgE', form: 'Monomer', chains: 'None', sub: 'None', mass: 190, massLab: '190 kDa', serum: 0.0003, serumLab: '0.0003 mg/mL', pct: 0.019, pctLab: '0.019%', tHalf: 2.5, tHalfLab: '2.5 days', synth: 0.016, synthLab: '0.016 mg/kg/d', val: 2, valLab: '2', compC: '–', compA: '–', fc: 'Mast cells, basophils, B cells', role: 'Allergy, antiparasite responses' }
    ];

    const METRICS = {
      tHalf: { label: 'Serum half-life (days)', max: 23, labKey: 'tHalfLab' },
      synth: { label: 'Synthesis rate (mg/kg per day)', max: 65, labKey: 'synthLab' },
      pct: { label: '% of total serum Ig', max: 85, labKey: 'pctLab' },
      serum: { label: 'Serum level (mg/mL)', max: 12.5, labKey: 'serumLab' },
      mass: { label: 'Max molecular mass (kDa)', max: 1150, labKey: 'massLab' },
      val: { label: 'Max antibody valence', max: 12, labKey: 'valLab' }
    };

    const CASES = [
      { prompt: 'First immunoglobulin produced by a neonate and in a primary immune response; also forms rheumatoid factor against IgG.', ans: 'IgM', why: 'IgM (950-kDa pentamer with J chain; hexamer also listed, valence 10 or 12) leads primary responses, activates classical complement (++), and is the classic IgM anti-IgG rheumatoid factor.' },
      { prompt: 'Highest daily synthesis rate (65 mg/kg/day) yet only 7–15% of serum Ig because it dominates tears, saliva, GI fluid, and milk.', ans: 'IgA', why: 'Secretory IgA (dimer + J chain + secretory protein; IgA2 dominant in secretions) is synthesized fastest and exported across mucosal surfaces.' },
      { prompt: 'Crosses the placenta and carries the longest serum half-life (23 days) during secondary antipathogen responses.', ans: 'IgG', why: 'IgG (75–85% of serum Ig; subclasses G1–G4) dominates secondary responses and placental transfer with a 23-day half-life.' },
      { prompt: 'Minute serum concentration (0.04 mg/mL) paired with monomeric IgM as a marker on naïve mature B cells.', ans: 'IgD', why: 'IgD (175 kDa, 0.3% of serum Ig) serves alongside IgM as a major antigen receptor on the naïve mature B-cell surface.' },
      { prompt: 'Lowest serum level (0.0003 mg/mL) and shortest half-life (2.5 days), yet arms mast cells and basophils for immediate hypersensitivity.', ans: 'IgE', why: 'Antigen cross-linking of Fc-bound IgE on mast cells and basophils triggers immediate allergic mediator release and antiparasite responses.' }
    ];

    let metricKey = 'tHalf';
    let selIg = 'IgG';
    let caseIdx = 0;

    body.innerHTML = `
      <p class="w-tag-line">Part A · Exact Table 360-11 quantitative comparator</p>
      <div class="w-choices" role="group" aria-label="Select immunoglobulin metric">
        <button type="button" data-met="tHalf" aria-pressed="true">Half-life (d)</button>
        <button type="button" data-met="synth" aria-pressed="false">Synthesis rate</button>
        <button type="button" data-met="pct" aria-pressed="false">% Serum Ig</button>
        <button type="button" data-met="serum" aria-pressed="false">Serum (mg/mL)</button>
        <button type="button" data-met="mass" aria-pressed="false">Mass (kDa)</button>
        <button type="button" data-met="val" aria-pressed="false">Valence</button>
      </div>
      <div class="ig-bars" id="ig-bars"></div>
      <div class="w-choices" role="group" aria-label="Inspect immunoglobulin details" style="margin-top:12px;">
        ${IGS.map((g) => `<button type="button" data-ig="${g.id}" aria-pressed="${g.id === selIg}">${g.id}</button>`).join('')}
      </div>
      <div class="w-subgrid" id="ig-detail" aria-live="polite"></div>
      <hr class="w-divider">
      <p class="w-tag-line">Part B · Quick clinical matcher (5 scenarios)</p>
      <div class="w-out">
        <p id="ig-case-q" style="margin:0 0 10px;font-weight:600;"></p>
        <div class="w-choices" role="group" aria-label="Choose matching immunoglobulin">
          ${IGS.map((g) => `<button type="button" data-guess="${g.id}" aria-pressed="false">${g.id}</button>`).join('')}
        </div>
        <div class="w-feedback" id="ig-case-fb" hidden aria-live="polite" style="margin-top:10px;"></div>
        <div style="margin-top:10px;">
          <button type="button" class="btn" id="ig-next-case">Next scenario →</button>
        </div>
      </div>
    `;

    const barsEl = body.querySelector('#ig-bars');
    const detailEl = body.querySelector('#ig-detail');
    const caseQ = body.querySelector('#ig-case-q');
    const caseFb = body.querySelector('#ig-case-fb');

    const drawBars = () => {
      const m = METRICS[metricKey];
      body.querySelectorAll('[data-met]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.met === metricKey));
      });
      barsEl.innerHTML = IGS.map((g) => {
        const val = Number(g[metricKey]) || 0;
        const rawPct = Math.round((val / m.max) * 100);
        const w = val > 0 ? Math.max(2, clamp(rawPct, 0, 100)) : 0;
        const isSel = g.id === selIg;
        return `
          <div class="ig-bar-row${isSel ? '' : ' is-dim'}">
            <strong>${esc(g.id)}</strong>
            <div class="ig-bar-track" aria-label="${esc(g.id)} ${esc(m.label)}"><span class="ig-bar-fill${isSel ? ' is-sel' : ''}" style="width:${w}%"></span></div>
            <span class="tnum">${esc(g[m.labKey])}</span>
          </div>
        `;
      }).join('');
    };

    const drawDetail = () => {
      const g = IGS.find((x) => x.id === selIg) || IGS[0];
      body.querySelectorAll('[data-ig]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.ig === selIg));
      });
      detailEl.innerHTML = `
        <div class="w-kv"><span class="w-kv-k">${esc(g.id)} · Form &amp; Chains</span>${esc(g.form)} · Other chains: ${esc(g.chains)}</div>
        <div class="w-kv"><span class="w-kv-k">Subclasses &amp; Serum Level</span>Subclasses: ${esc(g.sub)} · Adult: ${esc(g.serumLab)}</div>
        <div class="w-kv"><span class="w-kv-k">Complement Fixation</span>Classical: <strong>${esc(g.compC)}</strong> · Alternate: <strong>${esc(g.compA)}</strong></div>
        <div class="w-kv"><span class="w-kv-k">Fc Binding &amp; Role</span>${esc(g.fc)} — ${esc(g.role)}</div>
      `;
    };

    const drawCase = () => {
      const c = CASES[caseIdx];
      caseQ.textContent = `Scenario ${caseIdx + 1} of ${CASES.length}: ${c.prompt}`;
      caseFb.hidden = true;
      caseFb.className = 'w-feedback';
      body.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    };

    body.addEventListener('click', (e) => {
      const met = e.target.closest('[data-met]');
      if (met && METRICS[met.dataset.met]) { metricKey = met.dataset.met; drawBars(); return; }
      const ig = e.target.closest('[data-ig]');
      if (ig) { selIg = ig.dataset.ig; drawBars(); drawDetail(); return; }
      const gs = e.target.closest('[data-guess]');
      if (gs) {
        const pick = gs.dataset.guess;
        const c = CASES[caseIdx];
        body.querySelectorAll('[data-guess]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.guess === pick)));
        caseFb.hidden = false;
        const ok = pick === c.ans;
        caseFb.className = `w-feedback ${ok ? 'ok' : 'no'}`;
        caseFb.innerHTML = `<strong>${ok ? 'Correct' : 'Not quite'} — ${esc(c.ans)}.</strong> ${esc(c.why)}`;
        selIg = c.ans;
        drawBars();
        drawDetail();
        return;
      }
      if (e.target.closest('#ig-next-case')) {
        caseIdx = (caseIdx + 1) % CASES.length;
        drawCase();
      }
    });

    drawBars();
    drawDetail();
    drawCase();
  })();
});
