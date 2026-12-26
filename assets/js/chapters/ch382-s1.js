/* Widgets for ch382-s1 (Approach to Articular and Musculoskeletal Disorders). */
Site.ready(() => {
  /* -------------------------------- 1. Bedside Articular vs Nonarticular Sorter */
  const jc = document.querySelector('#w-joint-classifier');
  if (jc) {
    const passive = jc.querySelector('#jc-passive');
    const diffuse = jc.querySelector('#jc-diffuse');
    const swell = jc.querySelector('#jc-swell');
    const cardinal = jc.querySelector('#jc-cardinal');
    const systemic = jc.querySelector('#jc-systemic');
    const stiff = jc.querySelector('#jc-stiff');
    const stiffOut = jc.querySelector('#jc-stiff-out');
    const durBtns = Array.from(jc.querySelectorAll('[data-dur]'));
    const extBtns = Array.from(jc.querySelectorAll('[data-ext]'));
    const presetBtns = Array.from(jc.querySelectorAll('[data-preset]'));
    const verdict = jc.querySelector('#jc-verdict');
    const bar = jc.querySelector('#jc-bar');
    const axLoc = jc.querySelector('#jc-ax-loc');
    const axInf = jc.querySelector('#jc-ax-inf');
    const axDur = jc.querySelector('#jc-ax-dur');
    const axExt = jc.querySelector('#jc-ax-ext');
    const note = jc.querySelector('#jc-note');

    let dur = 'chronic';
    let ext = 'poly';

    const PRESETS = {
      gout: { passive: true, diffuse: true, swell: true, cardinal: true, systemic: false, stiff: 60, dur: 'acute', ext: 'mono' },
      tendon: { passive: false, diffuse: false, swell: false, cardinal: false, systemic: false, stiff: 0, dur: 'acute', ext: 'mono' },
      oa: { passive: true, diffuse: true, swell: true, cardinal: false, systemic: false, stiff: 30, dur: 'chronic', ext: 'poly' },
      fm: { passive: false, diffuse: false, swell: false, cardinal: false, systemic: false, stiff: 45, dur: 'chronic', ext: 'poly' }
    };

    const setGroup = (btns, attr, val) => {
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === val)));
    };

    const render = () => {
      const mins = Math.max(0, Math.min(180, Number(stiff.value) || 0));
      stiffOut.textContent = mins >= 120 ? `${mins} min (hours)` : `${mins} min`;

      const artPts = (passive.checked ? 2 : 0) + (diffuse.checked ? 1 : 0) + (swell.checked ? 2 : 0);
      const isArticular = artPts >= 2;
      const infPts = (cardinal.checked ? 2 : 0) + (systemic.checked ? 2 : 0) + (mins > 45 ? 2 : 0);
      const isInflammatory = infPts >= 2;

      const locLabel = isArticular ? 'Articular' : 'Nonarticular (periarticular)';
      const infLabel = isInflammatory ? 'Inflammatory' : 'Noninflammatory';
      const durLabel = dur === 'acute' ? 'Acute (≤6 wk)' : 'Chronic (>6 wk)';
      const extLabel = ext === 'mono'
        ? (isArticular ? 'Monoarticular (1 joint)' : 'Focal')
        : ext === 'oligo'
          ? (isArticular ? 'Oligoarticular (2–3 joints)' : 'Regional / multifocal')
          : (isArticular ? 'Polyarticular (≥4 joints)' : 'Widespread');

      axLoc.textContent = locLabel;
      axInf.textContent = infLabel;
      axDur.textContent = durLabel;
      axExt.textContent = extLabel;

      const redFlag = dur === 'acute' && ext === 'mono';
      const label = `${dur === 'acute' ? 'Acute' : 'Chronic'} ${isInflammatory ? 'inflammatory' : 'noninflammatory'} ${isArticular ? (ext === 'mono' ? 'monoarthritis' : ext === 'oligo' ? 'oligoarthritis' : 'polyarthritis') : (ext === 'mono' ? 'focal pain' : 'widespread pain')}`;
      verdict.textContent = label;

      const intensity = Math.max(12, Math.min(100, Math.round(((artPts + infPts) / 11) * 100)));
      bar.style.width = `${intensity}%`;

      const stiffNote = mins > 45
        ? ' Prolonged stiffness (>45 min / hours) favors inflammation (e.g., RA or PMR) and improves with activity.'
        : mins > 0
          ? ' Brief stiffness (≤45 min) fits the noninflammatory “gel phenomenon” (e.g., OA; book prints “exacerbated by activity”—see correction note regarding inactivity-triggered stiffness vs activity-triggered OA pain).'
          : '';

      if (redFlag) {
        note.textContent = `Red-flag gate triggered: acute focal or monoarticular onset. Promptly exclude septic arthritis, acute crystal-induced arthritis (e.g., gout), fracture, vascular ischemia, or carpal tunnel syndrome.${stiffNote}`;
      } else if (!isArticular && !isInflammatory && ext === 'poly') {
        note.textContent = `Chronic noninflammatory, nonarticular widespread pain: consider fibromyalgia (pain amplification with sleep disturbance and paucity of exam/lab abnormalities), myalgia, or deconditioning.${stiffNote}`;
      } else if (isArticular && isInflammatory && dur === 'chronic' && ext === 'poly') {
        note.textContent = `Chronic inflammatory polyarthritis: evaluate symmetry and joint pattern (PIP/MCP/MTP favors RA; asymmetric favors psoriatic, reactive, or enteropathic arthritis).${stiffNote}`;
      } else if (isArticular && isInflammatory && dur === 'chronic' && ext === 'oligo') {
        note.textContent = `Chronic inflammatory mono/oligoarthritis: consider TB/fungal infection, psoriatic arthritis, reactive arthritis, or pauciarticular JIA.${stiffNote}`;
      } else if (isArticular && !isInflammatory && dur === 'chronic') {
        note.textContent = `Chronic noninflammatory arthritis: check whether DIP, CMC1, hip, or knee joints are involved (osteoarthritis); otherwise consider osteonecrosis, Charcot arthritis, or hemochromatosis.${stiffNote}`;
      } else if (!isArticular) {
        note.textContent = `Nonarticular pattern (active > passive pain, point tenderness remote from capsule): consider tendinitis, bursitis, trauma/fracture, fibromyalgia, PMR, or myopathy/myositis.${stiffNote}`;
      } else {
        note.textContent = `Use Fig. 382-1 to refine this ${durLabel.toLowerCase()} ${infLabel.toLowerCase()} ${locLabel.toLowerCase()} pattern with joint distribution and age-based prevalence (Fig. 382-2).${stiffNote}`;
      }
    };

    [passive, diffuse, swell, cardinal, systemic].forEach((el) => el.addEventListener('change', () => {
      presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      render();
    }));
    stiff.addEventListener('input', () => {
      presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      render();
    });
    durBtns.forEach((b) => b.addEventListener('click', () => {
      dur = b.dataset.dur || 'chronic';
      setGroup(durBtns, 'dur', dur);
      presetBtns.forEach((p) => p.setAttribute('aria-pressed', 'false'));
      render();
    }));
    extBtns.forEach((b) => b.addEventListener('click', () => {
      ext = b.dataset.ext || 'poly';
      setGroup(extBtns, 'ext', ext);
      presetBtns.forEach((p) => p.setAttribute('aria-pressed', 'false'));
      render();
    }));
    presetBtns.forEach((b) => b.addEventListener('click', () => {
      const p = PRESETS[b.dataset.preset];
      if (!p) return;
      passive.checked = p.passive;
      diffuse.checked = p.diffuse;
      swell.checked = p.swell;
      cardinal.checked = p.cardinal;
      systemic.checked = p.systemic;
      stiff.value = String(p.stiff);
      dur = p.dur;
      ext = p.ext;
      setGroup(durBtns, 'dur', dur);
      setGroup(extBtns, 'ext', ext);
      presetBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      render();
    }));
    render();
  }

  /* ------------------------------ 2. Diagnostic Algorithm & Prevalence Guide */
  const da = document.querySelector('#w-dx-algorithm');
  if (da) {
    const modeBtns = Array.from(da.querySelectorAll('[data-mode]'));
    const treePanel = da.querySelector('#da-tree-panel');
    const agePanel = da.querySelector('#da-age-panel');
    const stepTag = da.querySelector('#da-step-tag');
    const promptEl = da.querySelector('#da-prompt');
    const btnsEl = da.querySelector('#da-btns');
    const trailEl = da.querySelector('#da-trail');
    const backBtn = da.querySelector('#da-back');
    const resetBtn = da.querySelector('#da-reset');
    const outTitle = da.querySelector('#da-outcome');
    const outDetail = da.querySelector('#da-detail');
    const outList = da.querySelector('#da-list');

    const NODES = {
      q1: {
        tag: 'Gate · Red-Flag Check',
        q: 'Is the complaint acute, focal, or monoarticular?',
        opts: [
          { label: 'Yes (acute focal/monoarticular)', next: 'redflag', crumb: 'Acute/focal/mono' },
          { label: 'No', next: 'q2', crumb: 'Not acute focal/mono' }
        ]
      },
      redflag: {
        leaf: true,
        title: 'Consider “red flag” condition',
        detail: 'Urgent evaluation is needed to prevent damage and morbidity (Fig. 382-1):',
        items: ['Gout', 'Septic arthritis', 'Fracture', 'Vascular ischemia', 'Carpal tunnel syndrome']
      },
      q2: {
        tag: 'Question 1 · Anatomic Origin',
        q: 'Is it articular (synovium, cartilage, capsule, active AND passive ROM limited)?',
        opts: [
          { label: 'No (nonarticular / periarticular)', next: 'nonart', crumb: 'Nonarticular' },
          { label: 'Yes (articular)', next: 'q3', crumb: 'Articular' }
        ]
      },
      nonart: {
        leaf: true,
        title: 'Nonarticular condition',
        detail: 'Pain arises outside the joint capsule (Fig. 382-1). Consider:',
        items: ['Trauma / fracture', 'Fibromyalgia', 'Polymyalgia rheumatica', 'Bursitis', 'Tendinitis', 'Myopathy / myositis']
      },
      q3: {
        tag: 'Question 2 · Chronology',
        q: 'Is the complaint >6 weeks in duration?',
        opts: [
          { label: 'No (≤6 wk — Acute)', next: 'acute', crumb: 'Acute (≤6 wk)' },
          { label: 'Yes (>6 wk — Chronic)', next: 'q4', crumb: 'Chronic (>6 wk)' }
        ]
      },
      acute: {
        leaf: true,
        title: 'Acute arthritis',
        detail: 'Evaluate infectious, crystal-induced, reactive, or early chronic presentations (Fig. 382-1):',
        items: ['Acute arthritis', 'Septic arthritis', 'Gout', 'Pseudogout', 'Reactive arthritis', 'Initial presentation of chronic arthritis']
      },
      q4: {
        tag: 'Question 3 · Inflammation',
        q: 'Is inflammation present? (prolonged morning stiffness, soft tissue swelling, systemic symptoms, or ↑ ESR/CRP)',
        opts: [
          { label: 'No (noninflammatory)', next: 'q_oa', crumb: 'Noninflammatory' },
          { label: 'Yes (inflammatory)', next: 'q_count', crumb: 'Inflammatory' }
        ]
      },
      q_oa: {
        tag: 'Distribution · Chronic Noninflammatory',
        q: 'Are DIP, CMC1, hip, or knee joints involved?',
        opts: [
          { label: 'Yes', next: 'oa', crumb: 'DIP/CMC1/hip/knee' },
          { label: 'No', next: 'not_oa', crumb: 'Other joints' }
        ]
      },
      oa: {
        leaf: true,
        title: 'Osteoarthritis',
        detail: 'Classic target joints for chronic noninflammatory arthritis in Figure 382-1.',
        items: ['Osteoarthritis (DIP, CMC1, hip, or knee)']
      },
      not_oa: {
        leaf: true,
        title: 'Unlikely to be osteoarthritis',
        detail: 'Chronic noninflammatory arthritis sparing typical OA sites—consider:',
        items: ['Osteonecrosis', 'Charcot arthritis', 'Hemochromatosis']
      },
      q_count: {
        tag: 'Question 4 · Joint Count',
        q: 'How many joints are involved?',
        opts: [
          { label: '1–3 joints (mono / oligoarticular)', next: 'oligo', crumb: '1–3 joints' },
          { label: '>3 joints (polyarticular)', next: 'q_sym', crumb: '>3 joints' }
        ]
      },
      oligo: {
        leaf: true,
        title: 'Chronic inflammatory mono/oligoarthritis',
        detail: 'Consider chronic indolent infection or spondyloarthritis spectrum (Fig. 382-1):',
        items: ['TB / fungal infection', 'Psoriatic arthritis', 'Reactive arthritis', 'Pauciarticular JIA']
      },
      q_sym: {
        tag: 'Distribution · Symmetry',
        q: 'Is joint involvement symmetric?',
        opts: [
          { label: 'No (asymmetric)', next: 'asym', crumb: 'Asymmetric' },
          { label: 'Yes (symmetric)', next: 'q_ra', crumb: 'Symmetric' }
        ]
      },
      asym: {
        leaf: true,
        title: 'Asymmetric chronic inflammatory polyarthritis',
        detail: 'Figure 382-1 directs consideration toward spondyloarthritis syndromes:',
        items: ['Psoriatic arthritis', 'Reactive arthritis', 'Enteropathic arthritis']
      },
      q_ra: {
        tag: 'Distribution · Target Small Joints',
        q: 'Are PIP, MCP, or MTP joints involved?',
        opts: [
          { label: 'Yes', next: 'ra', crumb: 'PIP/MCP/MTP' },
          { label: 'No', next: 'not_ra', crumb: 'Spares PIP/MCP/MTP' }
        ]
      },
      ra: {
        leaf: true,
        title: 'Rheumatoid arthritis',
        detail: 'Chronic (>6 wk), symmetric, inflammatory polyarthritis involving PIP, MCP, or MTP joints (Fig. 382-1).',
        items: ['Rheumatoid arthritis']
      },
      not_ra: {
        leaf: true,
        title: 'Unlikely to be rheumatoid arthritis',
        detail: 'Symmetric chronic inflammatory polyarthritis sparing PIP, MCP, and MTP joints—consider:',
        items: ['SLE', 'Scleroderma', 'Polymyositis']
      }
    };

    let history = [{ id: 'q1', crumb: 'Musculoskeletal Complaint' }];

    const renderTree = () => {
      const cur = history[history.length - 1];
      const node = NODES[cur.id];
      trailEl.innerHTML = '';
      history.forEach((h) => {
        const s = document.createElement('span');
        s.className = 'da-crumb';
        s.textContent = h.crumb;
        trailEl.appendChild(s);
      });
      backBtn.disabled = history.length <= 1;

      btnsEl.innerHTML = '';
      outList.innerHTML = '';

      if (node.leaf) {
        stepTag.textContent = 'Endpoint reached';
        promptEl.textContent = 'Differential diagnosis from Figure 382-1:';
        outTitle.textContent = node.title;
        outDetail.textContent = node.detail;
        node.items.forEach((it) => {
          const li = document.createElement('li');
          li.textContent = it;
          outList.appendChild(li);
        });
      } else {
        stepTag.textContent = node.tag;
        promptEl.textContent = node.q;
        outTitle.textContent = 'In progress…';
        outDetail.textContent = 'Select the answer matching your patient to advance along Figure 382-1.';
        node.opts.forEach((opt) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = opt.label;
          b.addEventListener('click', () => {
            history.push({ id: opt.next, crumb: opt.crumb });
            renderTree();
          });
          btnsEl.appendChild(b);
        });
      }
    };

    backBtn.addEventListener('click', () => {
      if (history.length > 1) { history.pop(); renderTree(); }
    });
    resetBtn.addEventListener('click', () => {
      history = [{ id: 'q1', crumb: 'Musculoskeletal Complaint' }];
      renderTree();
    });

    const ageBtns = Array.from(da.querySelectorAll('[data-age]'));
    const ageTitle = da.querySelector('#da-age-title');
    const ageList = da.querySelector('#da-age-list');
    const AGE_DATA = {
      u60: {
        title: 'Most Common Conditions · Age <60 Years',
        items: [
          'Repetitive strain injury (tendinitis, bursitis)',
          'Gout (males only)',
          'Rheumatoid arthritis',
          'Psoriatic, reactive, IBD arthritis',
          'Infectious arthritis (GC, viral, bacterial, Lyme)'
        ]
      },
      o60: {
        title: 'Most Common Conditions · Age >60 Years',
        items: [
          'Osteoarthritis',
          'Gout / Pseudogout',
          'Polymyalgia rheumatica',
          'Osteoporotic fracture',
          'Septic arthritis (bacterial)'
        ]
      }
    };

    const renderAge = (key) => {
      const d = AGE_DATA[key] || AGE_DATA.u60;
      ageTitle.textContent = d.title;
      ageList.innerHTML = '';
      d.items.forEach((txt) => {
        const li = document.createElement('li');
        li.textContent = txt;
        ageList.appendChild(li);
      });
    };

    ageBtns.forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.age || 'u60';
      ageBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderAge(k);
    }));

    modeBtns.forEach((b) => b.addEventListener('click', () => {
      const mode = b.dataset.mode || 'tree';
      modeBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      treePanel.hidden = mode !== 'tree';
      agePanel.hidden = mode !== 'age';
    }));

    renderTree();
    renderAge('u60');
  }

  /* ------------------------------ 3. Drug-Induced MSK Reverse Lookup (Table 382-2) */
  const df = document.querySelector('#w-drug-finder');
  if (df) {
    const DRUG_ROWS = [
      { cat: 'Arthralgias', drugs: 'Quinidine, cimetidine, beta blockers, quinolones, chronic acyclovir, interferons, IL-2, nicardipine, vaccines, rifabutin, aromatase inhibitors, HIV protease inhibitors, DPP-4 inhibitors (sitagliptin, linagliptin, alogliptin), paclitaxel, checkpoint inhibitors (ipilimumab, pembrolizumab, nivolumab, atezolizumab, durvalumab, cemiplimab), denosumab, teriparatide, abaloparatide, voriconazole' },
      { cat: 'Myalgias/myopathy', drugs: 'Glucocorticoids, penicillamine, hydroxychloroquine, AZT, lovastatin, simvastatin, atorvastatin, pravastatin, clofibrate, amiodarone, interferon, IL-2, alcohol, cocaine, paclitaxel, docetaxel, imatinib mesylate, colchicine, quinolones, cyclosporine, tacrolimus, protease inhibitors, checkpoint inhibitors' },
      { cat: 'Drug-induced dermatomyositis', drugs: 'Hydroxyurea, statins, lipid-lowering agents, penicillamine, immune checkpoint inhibitors, trastuzumab, and tumor necrosis factor inhibitors' },
      { cat: 'Tendon rupture/tendinitis', drugs: 'Quinolones, glucocorticoids, isotretinoin, statins, aromatase inhibitors, collagenase injections' },
      { cat: 'Drug-induced enthesitis', drugs: 'Dupilumab, voriconazole, immune checkpoint inhibitors, fluoroquinolones, retinoids and fluorinated agents' },
      { cat: 'Gout', drugs: 'Diuretics, aspirin, cytotoxics, cyclosporine, tacrolimus, alcohol, moonshine, pyrazinamide, ethambutol, fructose-containing soft drinks, nicotinic acid.' },
      { cat: 'Drug-induced lupus', drugs: 'Hydralazine, procainamide, quinidine, phenytoin, carbamazepine, methyldopa, isoniazid, chlorpromazine, lithium, penicillamine, tetracyclines, TNF inhibitors, ACE inhibitors, ticlopidine, terbinafine, aromatase inhibitors, ethosuximide, vedolizumab, immune checkpoint inhibitors, trastuzumab' },
      { cat: 'Drug-induced subacute lupus', drugs: 'Proton pump inhibitors, calcium channel blockers (diltiazem), ACE inhibitors, TNF inhibitors, terbinafine, interferons (α and β-1a), paclitaxel, docetaxel, gemcitabine, capecitabine, aromatase inhibitors, HCTZ' },
      { cat: 'Osteonecrosis/atypical fractures', drugs: 'Glucocorticoids, alcohol, radiation, bisphosphonates' },
      { cat: 'Osteopenia', drugs: 'Glucocorticoids, chronic heparin, phenytoin, aromatase inhibitors, antiandrogen therapy, thiazolidinediones' },
      { cat: 'Psoriasis', drugs: 'TNF inhibitors, beta blockers, lithium, hydroxychloroquine, chloroquine, minocycline, ACE inhibitors, terbinafine, checkpoint inhibitors' },
      { cat: 'Systemic sclerosis (scleroderma)', drugs: 'Vinyl chloride, bleomycin, baricitinib, pentazocine, organic solvents, carbidopa, tryptophan, rapeseed oil' },
      { cat: 'Raynaud’s phenomenon', drugs: 'Cisplatin, bleomycin, beta blockers, clonidine, bromocriptine, ergot alkaloids, cocaine, methylphenidate, dextroamphetamine, phentermine, interferon therapy, tyrosine kinase inhibitors' },
      { cat: 'Vasculitis', drugs: 'Allopurinol, amphetamines, cocaine (often levamisole adulterated), cannabis, thiazides, penicillamine, propylthiouracil, montelukast, TNF inhibitors, hepatitis B vaccine, trimethoprim/sulfamethoxazole, minocycline, hydralazine, apixaban' }
    ];

    const search = df.querySelector('#df-search');
    const sel = df.querySelector('#df-cat');
    const chips = Array.from(df.querySelectorAll('.df-chips button'));
    const results = df.querySelector('#df-results');

    DRUG_ROWS.forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r.cat;
      opt.textContent = r.cat;
      sel.appendChild(opt);
    });

    const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const renderDrugs = () => {
      const q = (search.value || '').trim();
      const cat = sel.value || 'all';
      const ql = q.toLowerCase();
      const matches = DRUG_ROWS.filter((r) => {
        if (cat !== 'all' && r.cat !== cat) return false;
        if (!ql) return true;
        return r.cat.toLowerCase().includes(ql) || r.drugs.toLowerCase().includes(ql);
      });

      results.innerHTML = '';
      if (!matches.length) {
        const empty = document.createElement('p');
        empty.className = 'w-note';
        empty.textContent = `No row in Table 382-2 matches “${q}”. Try clearing the syndrome filter or searching a partial name (e.g., “TNF”, “statin”, “beta”).`;
        results.appendChild(empty);
        return;
      }
      const re = q ? new RegExp(`(${escapeRe(q)})`, 'gi') : null;
      const shown = matches.slice(0, ql || cat !== 'all' ? matches.length : 4);
      shown.forEach((r) => {
        const card = document.createElement('div');
        card.className = 'df-card';
        const h5 = document.createElement('h5');
        h5.textContent = r.cat;
        const p = document.createElement('p');
        if (re) {
          const parts = r.drugs.split(re);
          parts.forEach((part, idx) => {
            if (idx % 2 === 1) {
              const m = document.createElement('mark');
              m.textContent = part;
              p.appendChild(m);
            } else {
              p.appendChild(document.createTextNode(part));
            }
          });
        } else {
          p.textContent = r.drugs;
        }
        card.appendChild(h5);
        card.appendChild(p);
        results.appendChild(card);
      });
      if (matches.length > shown.length) {
        const more = document.createElement('p');
        more.className = 'w-note';
        more.textContent = `Showing first ${shown.length} of ${matches.length} syndromes—type a drug name or pick a syndrome above to narrow.`;
        results.appendChild(more);
      }
    };

    search.addEventListener('input', () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String((c.dataset.drug || '').toLowerCase() === (search.value || '').trim().toLowerCase())));
      renderDrugs();
    });
    sel.addEventListener('change', renderDrugs);
    chips.forEach((c) => c.addEventListener('click', () => {
      const val = c.dataset.drug || '';
      search.value = val;
      sel.value = 'all';
      chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      renderDrugs();
    }));

    const qBtns = Array.from(df.querySelectorAll('[data-dquiz]'));
    const qFb = df.querySelector('#df-qfb');
    const qAns = {
      a: { ok: false, text: 'Bisphosphonates appear in Table 382-2 under osteonecrosis/atypical fractures, not dermatomyositis, enthesitis, or psoriasis.' },
      b: { ok: true, text: 'Correct! In Table 382-2, immune checkpoint inhibitors appear in arthralgias, myalgias/myopathy, drug-induced dermatomyositis, drug-induced enthesitis, drug-induced lupus, and psoriasis.' },
      c: { ok: false, text: 'Thiazolidinediones appear only under osteopenia in Table 382-2.' },
      d: { ok: false, text: 'DPP-4 inhibitors (sitagliptin, linagliptin, alogliptin) appear under arthralgias in Table 382-2.' }
    };
    qBtns.forEach((b) => b.addEventListener('click', () => {
      const a = qAns[b.dataset.dquiz];
      if (!a) return;
      qBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      qFb.hidden = false;
      qFb.className = 'w-feedback ' + (a.ok ? 'ok' : 'no');
      qFb.textContent = a.text;
    }));

    renderDrugs();
  }

  /* ------------------------------ 4. 28-Joint Count & Motor Strength Tool */
  const eg = document.querySelector('#w-exam-grader');
  if (eg) {
    const inputs = Array.from(eg.querySelectorAll('input[type="number"]'));
    const tTot = eg.querySelector('#eg-tender-tot');
    const sTot = eg.querySelector('#eg-swollen-tot');
    const bar = eg.querySelector('#eg-bar');
    const catNote = eg.querySelector('#eg-cat-note');
    const presetRa = eg.querySelector('#eg-preset-ra');
    const reset = eg.querySelector('#eg-reset');

    const MAX = { pip: 10, mcp: 10, wri: 2, elb: 2, sho: 2, kne: 2 };

    const updateCounts = () => {
      let t = 0;
      let s = 0;
      inputs.forEach((inp) => {
        const max = MAX[inp.dataset.grp] || 2;
        const val = Math.max(0, Math.min(max, Math.floor(Number(inp.value) || 0)));
        if (String(val) !== inp.value && inp.value !== '') inp.value = String(val);
        if (inp.dataset.kind === 't') t += val;
        else s += val;
      });
      tTot.textContent = `${t} / 28`;
      sTot.textContent = `${s} / 28`;
      const worst = Math.max(t, s);
      bar.style.width = `${Math.max(0, Math.min(100, Math.round((worst / 28) * 100)))}%`;
      if (worst === 0) {
        catNote.textContent = '0 joints involved — enter findings on the left. Note: DIPs, hips, ankles, and MTPs are not part of this 28-joint count.';
      } else if (worst === 1) {
        catNote.textContent = '1 joint (monoarticular) — evaluate red-flag causes if acute (septic arthritis, gout, fracture).';
      } else if (worst <= 3) {
        catNote.textContent = `${worst} joints (oligoarticular / pauciarticular, 2–3 joints) — overlaps with monoarticular causes; consider crystal, infectious, or spondyloarthritis.`;
      } else {
        catNote.textContent = `${worst} joints (polyarticular, ≥4 joints) — assess symmetry, swelling quality (effusion vs synovial vs bony hypertrophy), and small-joint pattern.`;
      }
    };

    inputs.forEach((inp) => inp.addEventListener('input', updateCounts));
    if (presetRa) {
      presetRa.addEventListener('click', () => {
        const vals = { 'eg-t-pip': 4, 'eg-s-pip': 4, 'eg-t-mcp': 4, 'eg-s-mcp': 2, 'eg-t-wri': 2, 'eg-s-wri': 2, 'eg-t-elb': 0, 'eg-s-elb': 0, 'eg-t-sho': 0, 'eg-s-sho': 0, 'eg-t-kne': 0, 'eg-s-kne': 0 };
        Object.keys(vals).forEach((id) => {
          const el = eg.querySelector(`#${id}`);
          if (el) el.value = String(vals[id]);
        });
        updateCounts();
      });
    }
    if (reset) {
      reset.addEventListener('click', () => {
        inputs.forEach((inp) => { inp.value = '0'; });
        updateCounts();
      });
    }

    const gradeBtns = Array.from(eg.querySelectorAll('[data-grade]'));
    const gTitle = eg.querySelector('#eg-grade-title');
    const gDesc = eg.querySelector('#eg-grade-desc');
    const GRADES = {
      0: { title: 'Grade 0 / 5 · No movement', desc: 'Complete paralysis with no visible or palpable muscle contraction.' },
      1: { title: 'Grade 1 / 5 · Trace movement or twitch', desc: 'Flicker or trace contraction only; no active joint excursion.' },
      2: { title: 'Grade 2 / 5 · Movement with gravity eliminated', desc: 'Active movement across the joint only when gravity is removed.' },
      3: { title: 'Grade 3 / 5 · Movement against gravity only', desc: 'Moves against gravity, but collapses with applied resistance.' },
      4: { title: 'Grade 4 / 5 · Movement against gravity and resistance', desc: 'Active motion overcoming gravity and some—but less than normal—resistance.' },
      5: { title: 'Grade 5 / 5 · Normal strength', desc: 'Observe functional performance too (walking, rising from a chair, grasping, writing).' }
    };
    gradeBtns.forEach((b) => b.addEventListener('click', () => {
      const g = GRADES[b.dataset.grade];
      if (!g) return;
      gradeBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      gTitle.textContent = g.title;
      gDesc.textContent = g.desc;
    }));

    updateCounts();
  }

  /* ------------------------------ 5. Regional Pain Localizer & Case Challenge */
  const ra = document.querySelector('#w-regional-atlas');
  if (ra) {
    const regBtns = Array.from(ra.querySelectorAll('[data-region]'));
    const zonesEl = ra.querySelector('#ra-zones');
    const svg = ra.querySelector('#ra-svg');
    const titleEl = ra.querySelector('#ra-title');
    const dxEl = ra.querySelector('#ra-dx');
    const testEl = ra.querySelector('#ra-test');

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const makeSvg = (tag, attrs) => {
      const el = document.createElementNS(SVG_NS, tag);
      Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
      return el;
    };

    const REGIONS = {
      hand: {
        base: [
          { tag: 'rect', x: 96, y: 112, width: 128, height: 68, rx: 12 },
          { tag: 'rect', x: 96, y: 54, width: 22, height: 62, rx: 9 },
          { tag: 'rect', x: 128, y: 34, width: 22, height: 82, rx: 9 },
          { tag: 'rect', x: 160, y: 30, width: 22, height: 86, rx: 9 },
          { tag: 'rect', x: 192, y: 46, width: 22, height: 70, rx: 9 },
          { tag: 'rect', x: 52, y: 108, width: 52, height: 22, rx: 9, transform: 'rotate(-28 78 119)' }
        ],
        zones: [
          { id: 'dip', label: 'DIP Joints', dx: 'OA (Heberden’s nodes), psoriatic arthritis, reactive arthritis.', test: 'Lateral/medial subluxation points toward inflammatory OA or psoriatic arthritis; inspect nails for pitting or onycholysis.', marker: { cx: 139, cy: 52, r: 13 } },
          { id: 'pip', label: 'PIP Joints', dx: 'OA (Bouchard’s nodes), RA, SLE, psoriatic arthritis.', test: 'Palpate synovial thickening vs bony hypertrophy; dorsal/ventral swan-neck or boutonnière deformities point to RA.', marker: { cx: 171, cy: 70, r: 13 } },
          { id: 'mcp', label: 'MCP Joints', dx: 'RA (symmetric), pseudogout, hemochromatosis (2nd & 3rd MCPs).', test: 'Degenerative bony hypertrophy at the 2nd & 3rd MCPs with chondrocalcinosis or episodic wrist arthritis suggests hemochromatosis.', marker: { cx: 155, cy: 106, r: 15 } },
          { id: 'cmc1', label: '1st CMC', dx: 'Osteoarthritis (base of thumb).', test: 'Pain with or without bony swelling at the 1st carpometacarpal joint is highly suggestive of OA.', marker: { cx: 92, cy: 124, r: 13 } },
          { id: 'dq', label: 'Radial Wrist (de Quervain’s)', dx: 'de Quervain’s tenosynovitis (abductor pollicis longus / extensor pollicis brevis).', test: 'Book describes Finkelstein’s test as thumb flexed into clenched fist with active ulnar deviation; radial wrist pain = positive (see correction note: thumb-in-fist is strictly Eichhoff’s maneuver).', marker: { cx: 96, cy: 162, r: 13 } },
          { id: 'wrist', label: 'Wrist / Carpal Tunnel', dx: 'RA, pseudogout, gonococcal arthritis, juvenile arthritis, carpal tunnel syndrome.', test: 'Durkan’s test (30 s volar carpal tunnel compression) or Tinel’s sign (“thumping” median nerve); confirm with NCV when needed.', marker: { cx: 160, cy: 150, r: 18 } }
        ]
      },
      shoulder: {
        base: [
          { tag: 'rect', x: 76, y: 42, width: 172, height: 14, rx: 6 },
          { tag: 'circle', cx: 162, cy: 108, r: 34 },
          { tag: 'rect', x: 146, y: 134, width: 32, height: 52, rx: 8 },
          { tag: 'rect', x: 88, y: 66, width: 64, height: 18, rx: 8 }
        ],
        zones: [
          { id: 'gh', label: 'Glenohumeral Joint', dx: 'Trauma/occupational OA, osteonecrosis, RA, infection, amyloidosis, acute cuff tear.', test: 'Thumb anteriorly just medial and inferior to coracoid process while internally/externally rotating humeral head.', marker: { cx: 162, cy: 108, r: 16 } },
          { id: 'sa', label: 'Subacromial Bursa', dx: 'Subacromial (subdeltoid) bursitis, rotator cuff tendinitis/tear (supraspinatus most common).', test: 'Direct pressure beneath lateral acromion; Neer test (forced flexion <180° with scapula stabilized) & Drop arm test (90° abduction).', marker: { cx: 118, cy: 76, r: 15 } },
          { id: 'ac', label: 'Acromioclavicular Joint', dx: 'OA and RA commonly involve the AC joint.', test: 'Direct palpation detects local pain, bony hypertrophy, or uncommon synovial swelling.', marker: { cx: 100, cy: 49, r: 12 } },
          { id: 'bi', label: 'Bicipital Groove', dx: 'Bicipital tendinitis (anterior to subacromial bursa).', test: 'Palpate tendon anteriorly in the groove while patient internally/externally rotates humerus.', marker: { cx: 162, cy: 152, r: 13 } },
          { id: 'visc', label: 'Referred / Visceral', dx: 'Cervical spine disease, Pancoast tumor, gallbladder, liver, or diaphragmatic disease; fibromyalgia.', test: 'Normal passive shoulder exam in all planes with focal scapular or overhead-unrelated pain raises referred/visceral etiology.', marker: { cx: 238, cy: 52, r: 14 } }
        ]
      },
      knee: {
        base: [
          { tag: 'rect', x: 134, y: 18, width: 52, height: 68, rx: 14 },
          { tag: 'rect', x: 134, y: 102, width: 52, height: 80, rx: 14 },
          { tag: 'circle', cx: 160, cy: 84, r: 22 }
        ],
        zones: [
          { id: 'supra', label: 'Suprapatellar Pouch', dx: 'Joint effusion (OA, RA, gout, pseudogout, psoriatic arthritis, septic arthritis).', test: 'Patellar ballottement or “bulge sign” (milk fluid downward & laterally; effective for small-to-moderate effusions <100 mL).', marker: { cx: 160, cy: 48, r: 16 } },
          { id: 'prepat', label: 'Pre- & Infrapatellar Bursae', dx: 'Prepatellar bursitis (superficial, inferior patella) or infrapatellar bursitis (beneath patellar ligament).', test: 'Focal periarticular fluctuant swelling with defined borders over bony prominences.', marker: { cx: 160, cy: 92, r: 13 } },
          { id: 'ans', label: 'Pes Anserine Bursa', dx: 'Anserine bursitis (sartorius, gracilis, semitendinosus insertion; common with fibromyalgia, obesity, knee OA).', test: 'Point tenderness on anteromedial proximal tibia—often tender, rarely visibly inflamed.', marker: { cx: 124, cy: 132, r: 13 } },
          { id: 'menisc', label: 'Joint Line / Menisci', dx: 'Medial or lateral meniscal tear (“locking,” “buckling,” “giving way”).', test: 'McMurray test (extend from 90° while torquing): painful click with inward rotation = lateral tear; outward rotation = medial tear.', marker: { cx: 196, cy: 98, r: 13 } },
          { id: 'cruc', label: 'Cruciate Ligaments', dx: 'ACL or PCL tear (acute trauma, swelling, grossly bloody aspirate).', test: 'Drawer sign (partially flexed, stabilized foot): anterior tibial shift = ACL; posterior shift = PCL. Compare contralaterally.', marker: { cx: 160, cy: 118, r: 13 } }
        ]
      },
      hip: {
        base: [
          { tag: 'rect', x: 88, y: 34, width: 144, height: 64, rx: 18 },
          { tag: 'rect', x: 100, y: 98, width: 44, height: 84, rx: 14 },
          { tag: 'rect', x: 176, y: 98, width: 44, height: 84, rx: 14 }
        ],
        zones: [
          { id: 'ant', label: 'Anterior Groin (True Hip)', dx: 'True hip joint arthritis; mimic: iliopsoas bursitis (groin/anterior thigh).', test: 'True hip worsens with adduction or rotation; iliopsoas bursitis worsens with hyperextension (relieved by flexion + external rotation).', marker: { cx: 128, cy: 92, r: 14 } },
          { id: 'lat', label: 'Lateral Trochanter', dx: 'Trochanteric bursitis or enthesitis; common in fibromyalgia.', test: 'Point tenderness directly over trochanteric bursa; swelling and warmth are usually absent because the bursa sits deep.', marker: { cx: 88, cy: 108, r: 13 } },
          { id: 'post', label: 'Posterior Gluteal / L4–S1', dx: 'Most common “hip pain” presentation: lumbosacral spine/disk degeneration, sciatica (L4, L5, S1), sacroiliac pain.', test: 'Posterolateral thigh radiation (or down to foot in sciatica) points away from the true hip joint toward spinal root impingement.', marker: { cx: 198, cy: 88, r: 16 } },
          { id: 'mer', label: 'Anterolateral Thigh / Crest', dx: 'Enthesitis (anterior superior iliac crest), meralgia paresthetica, or ischiogluteal bursitis.', test: 'See Figure 382-5 for anterior vs posterior/lateral localization of dysesthesias and bursal tenderness.', marker: { cx: 112, cy: 144, r: 13 } }
        ]
      }
    };

    let activeRegion = 'hand';
    let activeZoneId = 'dip';

    const drawSvg = () => {
      const reg = REGIONS[activeRegion];
      svg.innerHTML = '';
      reg.base.forEach((b) => {
        const attrs = Object.assign({}, b, {
          fill: 'var(--surface-2)',
          stroke: 'var(--line-strong)',
          'stroke-width': 2
        });
        delete attrs.tag;
        svg.appendChild(makeSvg(b.tag, attrs));
      });
      reg.zones.forEach((z) => {
        const sel = z.id === activeZoneId;
        svg.appendChild(makeSvg('circle', {
          cx: z.marker.cx,
          cy: z.marker.cy,
          r: sel ? z.marker.r + 2 : z.marker.r - 3,
          fill: sel ? 'var(--accent)' : 'var(--surface)',
          'fill-opacity': sel ? 0.9 : 0.72,
          stroke: sel ? 'var(--accent)' : 'var(--line-strong)',
          'stroke-width': sel ? 2.5 : 1.5
        }));
      });
    };

    const showZone = (zone) => {
      activeZoneId = zone.id;
      titleEl.textContent = zone.label;
      dxEl.textContent = zone.dx;
      testEl.textContent = zone.test;
      Array.from(zonesEl.querySelectorAll('button')).forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.zone === zone.id));
      });
      drawSvg();
    };

    const loadRegion = (key) => {
      activeRegion = key;
      const reg = REGIONS[key] || REGIONS.hand;
      regBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.region === key)));
      zonesEl.innerHTML = '';
      reg.zones.forEach((z) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w-chip';
        btn.dataset.zone = z.id;
        btn.textContent = z.label;
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => showZone(z));
        zonesEl.appendChild(btn);
      });
      showZone(reg.zones[0]);
    };

    regBtns.forEach((b) => b.addEventListener('click', () => loadRegion(b.dataset.region || 'hand')));
    loadRegion('hand');

    const CASES = [
      {
        stem: 'A postpartum woman has focal radial wrist pain reproduced when she places her thumb inside a clenched fist and actively deviates the hand toward the ulna.',
        opts: ['Carpal tunnel syndrome (Durkan’s test)', 'de Quervain’s tenosynovitis (Finkelstein’s test)', 'Hemochromatosis arthropathy', 'Heberden’s nodes (DIP OA)'],
        ans: 1,
        fb: 'Positive Finkelstein’s test (note: thumb-in-fist is strictly Eichhoff’s maneuver; see correction note) confirms de Quervain’s tenosynovitis (abductor pollicis longus / extensor pollicis brevis), common after pregnancy or repetitive overuse.'
      },
      {
        stem: 'A 70-year-old man has lateral deltoid night pain, painful active abduction but full passive abduction, and cannot hold his arm at 90° without dropping it.',
        opts: ['Acromioclavicular joint OA', 'Bicipital tendinitis', 'Rotator cuff tear (positive drop arm test)', 'Pancoast tumor referral'],
        ans: 2,
        fb: 'The drop arm test identifies supraspinatus rotator cuff tear; confirm with MRI or ultrasound. Active-only pain points to periarticular tendon pathology.'
      },
      {
        stem: 'After a twisting sports injury, a patient reports knee “locking” and a painful click during McMurray testing with inward rotation of the lower extremity.',
        opts: ['Lateral meniscus tear', 'Posterior cruciate ligament tear', 'Pes anserine bursitis', 'Prepatellar bursitis'],
        ans: 0,
        fb: 'A painful click during inward rotation on the McMurray test indicates a lateral meniscus tear; outward rotation points to a medial meniscus tear.'
      },
      {
        stem: 'A patient complains of “hip pain” strictly in the anterior groin and upper thigh that worsens with hip hyperextension and eases when sitting with the hip flexed and externally rotated.',
        opts: ['Sciatica (L4–S1 root impingement)', 'Trochanteric bursitis', 'Iliopsoas bursitis (mimicking true hip joint pain)', 'Osteonecrosis of the 2nd MCP'],
        ans: 2,
        fb: 'Iliopsoas bursitis mimics true anterior hip-joint pain, worsens with hyperextension, and eases with flexion and external rotation of the hip.'
      }
    ];

    let cIdx = 0;
    const cTag = ra.querySelector('#ra-case-tag');
    const cStem = ra.querySelector('#ra-case-stem');
    const cOpts = ra.querySelector('#ra-case-opts');
    const cFb = ra.querySelector('#ra-case-fb');
    const cNext = ra.querySelector('#ra-case-next');

    const renderCase = () => {
      const c = CASES[cIdx];
      cTag.textContent = `Regional Case Challenge ${cIdx + 1} of ${CASES.length}`;
      cStem.textContent = c.stem;
      cOpts.innerHTML = '';
      cFb.hidden = true;
      c.opts.forEach((opt, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = opt;
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => {
          Array.from(cOpts.querySelectorAll('button')).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          cFb.hidden = false;
          cFb.className = 'w-feedback ' + (i === c.ans ? 'ok' : 'no');
          cFb.textContent = (i === c.ans ? 'Correct — ' : 'Reconsider — ') + c.fb;
        });
        cOpts.appendChild(b);
      });
    };
    cNext.addEventListener('click', () => {
      cIdx = (cIdx + 1) % CASES.length;
      renderCase();
    });
    renderCase();
  }
});
