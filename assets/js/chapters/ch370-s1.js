/* Widgets for ch370-s1: Rheumatoid Arthritis (Part 11, Specimen Folio Slide Labs) */
Site.ready(() => {
  'use strict';

  const h = Site.h;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const svgEl = (tag, attrs = {}, text = '') => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    if (text) el.textContent = text;
    return el;
  };

  /* ------------------------------------------------------------------
   * 1. Articular Distribution & Deformity Matcher (#w-ra-joint-deformity)
   * ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-ra-joint-deformity .w-body');
    if (!root) return;

    const sites = [
      {
        id: 'mcp',
        short: 'MCP',
        label: 'MCP Joints (Metacarpophalangeal)',
        tier: 'early',
        tag: 'Early & Classic',
        detail: 'Among the most frequently involved joints in established RA (see Fig. 370-1). Volar subluxation of the proximal phalanx at the MCP joints produces classic ulnar deviation of the digits.'
      },
      {
        id: 'pip',
        short: 'PIP',
        label: 'PIP Joints (Proximal Interphalangeal)',
        tier: 'early',
        tag: 'Early & Classic',
        detail: 'Frequently involved small joints of the hands. Soft-tissue and tendon damage leads to swan-neck deformity (PIP hyperextension + DIP flexion) or boutonni\u00e8re deformity (PIP flexion + DIP hyperextension).'
      },
      {
        id: 'wrist',
        short: 'Wrist',
        label: 'Wrists & Ulnar Styloid',
        tier: 'early',
        tag: 'Frequent Target',
        detail: 'The wrists are among the most frequently involved joints in established RA. Inflammation about the ulnar styloid and extensor carpi ulnaris tenosynovitis can sublux the distal ulna, producing a \u201cpiano-key movement.\u201d'
      },
      {
        id: 'thumb',
        short: '1st',
        label: '1st MCP & 1st IP (Thumb)',
        tier: 'early',
        tag: 'Z-Line Deformity',
        detail: 'Subluxation of the first MCP joint paired with hyperextension of the first interphalangeal (IP) joint produces the classic \u201cZ-line deformity.\u201d'
      },
      {
        id: 'tendon',
        short: 'FPL',
        label: 'Flexor Tendons & Sheaths',
        tier: 'early',
        tag: 'Tenosynovitis',
        detail: 'Flexor tendon tenosynovitis reduces range of motion and grip strength and causes \u201ctrigger\u201d fingers. Tendon rupture may occur, most commonly affecting the flexor pollicis longus.'
      },
      {
        id: 'dip',
        short: 'DIP',
        label: 'DIP Joints (Distal Interphalangeal)',
        tier: 'spared',
        tag: 'Usually Spared (OA Clue)',
        detail: 'DIP joint involvement may occur in patients with RA, but it is usually due to coexistent osteoarthritis rather than primary RA synovitis.'
      },
      {
        id: 'foot',
        short: 'MTP/Foot',
        label: 'MTP, Ankle & Midtarsal Regions',
        tier: 'early',
        tag: 'Early Forefoot / Late Hindfoot',
        detail: 'Metatarsophalangeal (MTP) joint involvement is an early feature of RA. Chronic inflammation of the ankle and midtarsal regions usually arrives later and may cause pes planovalgus (\u201cflat feet\u201d).'
      },
      {
        id: 'large',
        short: 'Knee/Shld',
        label: 'Large Joints (Knees & Shoulders)',
        tier: 'early',
        tag: 'Established Disease',
        detail: 'Large joints including the knees and shoulders are often affected in established disease and may remain asymptomatic for many years after onset.'
      },
      {
        id: 'c1c2',
        short: 'C1–C2',
        label: 'Cervical Spine (Atlantoaxial C1–C2)',
        tier: 'critical',
        tag: 'Red Flag · <10%',
        detail: 'Progressive instability of C1 on C2 can cause compressive myelopathy and neurologic dysfunction (rarely a presenting sign, evolving slowly). Prevalence has declined to <10%.'
      },
      {
        id: 'tlspine',
        short: 'T/L',
        label: 'Thoracic & Lumbar Spine',
        tier: 'spared',
        tag: 'Rarely Affected',
        detail: 'Unlike the spondyloarthritides (Chap. 374), RA rarely affects the thoracic and lumbar spine.'
      }
    ];

    const quizItems = [
      {
        prompt: 'PIP hyperextension combined with DIP flexion',
        correct: 'Swan-neck deformity',
        options: ['Swan-neck deformity', 'Boutonni\u00e8re deformity', 'Z-line deformity'],
        note: 'Swan-neck deformity combines PIP hyperextension with DIP flexion due to tendon, capsule, and soft-tissue damage.'
      },
      {
        prompt: 'PIP flexion combined with DIP hyperextension',
        correct: 'Boutonni\u00e8re deformity',
        options: ['Ulnar deviation', 'Boutonni\u00e8re deformity', 'Piano-key movement'],
        note: 'Boutonni\u00e8re deformity shows PIP flexion with DIP hyperextension.'
      },
      {
        prompt: '1st MCP subluxation with 1st IP hyperextension',
        correct: 'Z-line deformity',
        options: ['Swan-neck deformity', 'Trigger finger', 'Z-line deformity'],
        note: 'Z-line deformity affects the thumb: subluxation of the first MCP joint with hyperextension of the first IP joint.'
      },
      {
        prompt: 'Distal ulna subluxation from extensor carpi ulnaris tenosynovitis',
        correct: 'Piano-key movement',
        options: ['Piano-key movement', 'Pes planovalgus', 'Ulnar deviation'],
        note: 'Inflammation about the ulnar styloid and extensor carpi ulnaris tenosynovitis may cause subluxation of the distal ulna, resulting in a \u201cpiano-key movement\u201d of the ulnar styloid.'
      },
      {
        prompt: 'Chronic ankle and midtarsal inflammation in later disease',
        correct: 'Pes planovalgus (\u201cflat feet\u201d)',
        options: ['Ulnar deviation', 'Pes planovalgus (\u201cflat feet\u201d)', 'Z-line deformity'],
        note: 'MTP involvement appears early, whereas chronic ankle/midtarsal disease comes later and causes pes planovalgus.'
      },
      {
        prompt: 'Most commonly ruptured flexor tendon in RA tenosynovitis',
        correct: 'Flexor pollicis longus',
        options: ['Extensor carpi ulnaris', 'Flexor pollicis longus', 'Achilles tendon'],
        note: 'Flexor tendon tenosynovitis causes trigger fingers and reduced grip strength; rupture most commonly affects the flexor pollicis longus.'
      }
    ];

    let mode = 'explore';
    let selectedId = 'mcp';
    let qIdx = 0;
    let qChoice = null;
    let qScore = 0;
    let qDone = {};

    const render = () => {
      root.textContent = '';

      const modeBar = h('div', { class: 'jd-mode-bar', role: 'group', 'aria-label': 'Slide Lab mode' });
      const bExplore = h('button', {
        type: 'button',
        class: mode === 'explore' ? 'btn primary' : 'btn',
        'aria-pressed': String(mode === 'explore')
      }, 'Explore Joints');
      const bMatch = h('button', {
        type: 'button',
        class: mode === 'match' ? 'btn primary' : 'btn',
        'aria-pressed': String(mode === 'match')
      }, 'Deformity Match (6)');
      bExplore.addEventListener('click', () => { mode = 'explore'; render(); });
      bMatch.addEventListener('click', () => { mode = 'match'; render(); });
      modeBar.append(bExplore, bMatch);
      root.append(modeBar);

      if (mode === 'explore') {
        const layout = h('div', { class: 'jd-layout' });
        const svgWrap = h('div', { class: 'jd-svg-wrap' });

        // Hand & wrist dorsal schematic (viewBox 0 0 320 265)
        const svg = svgEl('svg', {
          class: 'w-svg',
          viewBox: '0 0 320 265',
          role: 'img',
          'aria-label': 'Interactive dorsal hand and wrist diagram highlighting RA joint regions'
        });

        // Subtle anatomical silhouette using CSS vars
        svg.append(svgEl('path', {
          d: 'M105 244 L105 186 L62 152 Q52 142 62 132 L80 120 L102 140 L104 68 Q104 54 118 54 Q130 54 132 68 L134 114 L142 36 Q144 22 158 22 Q171 22 172 36 L172 114 L182 40 Q184 26 198 26 Q211 26 211 40 L208 118 L222 68 Q226 56 238 60 Q250 64 246 78 L228 156 L220 244 Z',
          fill: 'var(--surface)',
          stroke: 'var(--line-strong)',
          'stroke-width': 1.5
        }));

        // Flexor tendon hint line across palm
        svg.append(svgEl('line', {
          x1: 158, y1: 192, x2: 158, y2: 130,
          stroke: 'var(--line-strong)',
          'stroke-width': 1.5,
          'stroke-dasharray': '3 3'
        }));

        const handCoords = [
          { id: 'dip', cx: 158, cy: 40, r: 17, text: 'DIP' },
          { id: 'pip', cx: 197, cy: 76, r: 18, text: 'PIP' },
          { id: 'mcp', cx: 146, cy: 120, r: 20, text: 'MCP' },
          { id: 'thumb', cx: 80, cy: 138, r: 19, text: '1st' },
          { id: 'tendon', cx: 176, cy: 162, r: 18, text: 'FPL' },
          { id: 'wrist', cx: 158, cy: 214, r: 22, text: 'Wrist' }
        ];

        for (const pt of handCoords) {
          const site = sites.find((s) => s.id === pt.id);
          const g = svgEl('g', {
            class: 'jd-node',
            role: 'button',
            tabindex: '0',
            'data-tier': site.tier,
            'aria-pressed': String(selectedId === pt.id),
            'aria-label': site.label
          });
          g.append(svgEl('circle', { cx: pt.cx, cy: pt.cy, r: pt.r }));
          const t = svgEl('text', {
            x: pt.cx,
            y: pt.cy + 4,
            'text-anchor': 'middle',
            'font-size': 10.5,
            'font-weight': 700,
            fill: 'var(--ink)'
          }, pt.text);
          g.append(t);

          const activate = () => { selectedId = pt.id; render(); };
          g.addEventListener('click', activate);
          g.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              activate();
            }
          });
          svg.append(g);
        }

        // Legend at bottom of SVG
        const leg = svgEl('text', {
          x: 160, y: 258, 'text-anchor': 'middle',
          'font-size': 10, fill: 'var(--muted)'
        }, 'Solid plum: RA target  \u00b7  Dashed teal: typically spared');
        svg.append(leg);

        svgWrap.append(svg);

        // Quick-tap buttons for ALL 10 sites so every SVG target has a >=44px touch alternative
        const pillWrap = h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;', role: 'group', 'aria-label': 'All 10 joint and spine regions' });
        for (const s of sites) {
          const btn = h('button', {
            type: 'button',
            class: selectedId === s.id ? 'btn primary' : 'btn',
            'aria-pressed': String(selectedId === s.id)
          }, s.short);
          btn.addEventListener('click', () => { selectedId = s.id; render(); });
          pillWrap.append(btn);
        }
        svgWrap.append(pillWrap);

        const active = sites.find((s) => s.id === selectedId) || sites[0];
        const tagCls = active.tier === 'critical' ? 'jd-tag is-critical' : active.tier === 'spared' ? 'jd-tag is-spared' : 'jd-tag is-early';
        const out = h('div', { class: 'w-out', 'aria-live': 'polite' },
          h('span', { class: tagCls }, active.tag),
          h('div', { class: 'w-big', style: 'font-size:1.18rem;margin-bottom:6px;' }, active.label),
          h('p', { style: 'margin:0;font-size:14.5px;line-height:1.55;' }, active.detail),
          h('hr', { class: 'specimen-rule', style: 'margin:12px 0;' }),
          h('p', { class: 'w-note', style: 'margin:0;' }, 'Solid border = classic RA site · Dashed teal border = usually spared (OA or spondyloarthritis clue) · Crimson = neurologic red flag (C1–C2).')
        );

        layout.append(svgWrap, out);
        root.append(layout);
      } else {
        const item = quizItems[qIdx];
        const panel = h('div', { class: 'w-out', 'aria-live': 'polite' });
        panel.append(
          h('span', { class: 'jd-tag is-early' }, `Item ${qIdx + 1} of ${quizItems.length} \u00b7 Score ${qScore}/${Object.keys(qDone).length}`),
          h('div', { class: 'w-big', style: 'font-size:1.1rem;margin:4px 0 8px;' }, item.prompt)
        );
        const opts = h('div', { class: 'jd-quiz-opts' });
        for (const opt of item.options) {
          const isPicked = qChoice === opt;
          const btn = h('button', {
            type: 'button',
            class: isPicked ? 'btn primary' : 'btn',
            'aria-pressed': String(isPicked)
          }, opt);
          btn.addEventListener('click', () => {
            qChoice = opt;
            if (!qDone[qIdx]) {
              qDone[qIdx] = true;
              if (opt === item.correct) qScore += 1;
            }
            render();
          });
          opts.append(btn);
        }
        panel.append(opts);

        if (qChoice !== null) {
          const ok = qChoice === item.correct;
          panel.append(
            h('div', { class: ok ? 'w-feedback ok' : 'w-feedback no', style: 'margin-top:10px;' },
              (ok ? 'Correct \u2014 ' : `Not quite (answer: ${item.correct}) \u2014 `) + item.note
            )
          );
        }

        const nav = h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;' });
        const prevB = h('button', { type: 'button', class: 'btn' }, 'Previous');
        prevB.disabled = qIdx === 0;
        prevB.addEventListener('click', () => { qIdx = Math.max(0, qIdx - 1); qChoice = null; render(); });
        const nextB = h('button', { type: 'button', class: 'btn primary' }, qIdx === quizItems.length - 1 ? 'Restart' : 'Next Item');
        nextB.addEventListener('click', () => {
          if (qIdx === quizItems.length - 1) {
            qIdx = 0; qScore = 0; qDone = {}; qChoice = null;
          } else {
            qIdx += 1; qChoice = null;
          }
          render();
        });
        nav.append(prevB, nextB);
        panel.append(nav);
        root.append(panel);
      }
    };

    render();
  })();

  /* ------------------------------------------------------------------
   * 2. Extraarticular Prevalence Atlas & Case Triage (#w-extraarticular-explorer)
   * ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-extraarticular-explorer .w-body');
    if (!root) return;

    const items = [
      { id: 'ea-any', group: 'common', label: 'Any extraarticular disease', text: 'Up to 40%', pct: 40, tone: '', note: 'May develop even prior to arthritis onset. Highest risk in smokers, patients with early significant physical disability, and RF- or ACPA-positive disease.' },
      { id: 'ea-peri-echo', group: 'common', label: 'Pericardial involvement (echo / autopsy)', text: 'Nearly 50%', pct: 50, tone: '', note: 'Most frequent cardiac site; sharply contrasts with symptomatic clinical pericarditis (<10%).' },
      { id: 'ea-nodules', group: 'common', label: 'Subcutaneous nodules', text: '30–40%', pct: 40, tone: '', note: 'Firm, nontender, adherent to periosteum/tendons/bursae (forearm, sacrum, Achilles). Declining in recent cohorts with earlier aggressive DMARD care.' },
      { id: 'ea-op-prev', group: 'common', label: 'Osteoporosis (postmenopausal women)', text: '~33% (~1/3)', pct: 33, tone: 'warn', note: 'Generalized osteoclast-driven bone loss affecting both trabecular and cortical bone (cortical more susceptible), compounded by glucocorticoids and immobility.' },
      { id: 'ea-effusion', group: 'common', label: 'Asymptomatic pericardial effusion (echo)', text: 'Up to 20%', pct: 20, tone: '', note: 'Detected subclinically on echocardiography.' },
      { id: 'ea-ild', group: 'common', label: 'Interstitial lung disease (overall)', text: 'Up to 12%', pct: 12, tone: 'bad', note: 'Recent studies report overall prevalence as high as 12%. Associated with smoking and higher disease activity; confers poor prognosis (less severe than IPF).' },
      { id: 'ea-mtx', group: 'common', label: 'Accelerated nodulosis on long-term MTX', text: 'Up to 10%', pct: 10, tone: 'warn', note: 'Accelerated growth of smaller nodules during long-term methotrexate therapy; mechanisms unclear.' },
      { id: 'ea-sjogren', group: 'common', label: 'Secondary Sj\u00f6gren\u2019s syndrome', text: '~10%', pct: 10, tone: '', note: 'Defined by keratoconjunctivitis sicca (dry eyes) or xerostomia (dry mouth) alongside RA (Chap. 373).' },
      { id: 'ea-peri-clin', group: 'common', label: 'Clinical pericarditis', text: '<10%', pct: 9, tone: '', note: 'Symptomatic presentation despite nearly 50% detection at echo or autopsy.' },
      { id: 'ea-ild-pre', group: 'common', label: 'ILD diagnosed prior to joint symptoms', text: 'Up to 3.5%', pct: 3.5, tone: 'bad', note: 'Reminder that RA pulmonary disease can herald articular onset.' },
      { id: 'ea-vasc', group: 'rare', label: 'Rheumatoid vasculitis', text: '<1%', pct: 1, tone: 'bad', note: 'Decreased significantly over past decade. Long-standing RF/ACPA+ disease with hypocomplementemia; causes cutaneous ulcers, infarcts, livedo, mononeuritis multiplex.' },
      { id: 'ea-felty', group: 'rare', label: 'Felty\u2019s syndrome', text: '<1%', pct: 1, tone: 'bad', note: 'Triad: neutropenia, splenomegaly, nodular RA. Late severe disease, more common in whites; declining incidence.' },
      { id: 'ea-lymph', group: 'rr', label: 'Lymphoma (mostly DLBCL)', text: '2–4\u00d7 risk', pct: 80, tone: 'bad', note: 'Elevated relative to general population; risk climbs further with high disease activity or Felty\u2019s syndrome. (Visual bar scaled on 0–5\u00d7 axis.)' },
      { id: 'ea-chf', group: 'rr', label: 'Congestive heart failure (systolic & diastolic)', text: '~2\u00d7 rate', pct: 40, tone: 'bad', note: 'CVD is the leading cause of death in RA; elevated inflammatory markers heighten risk beyond traditional factors. (Visual bar scaled on 0–5\u00d7 axis.)' },
      { id: 'ea-op-inc', group: 'rr', label: 'Osteoporosis incidence vs matched controls', text: 'Nearly 2\u00d7', pct: 38, tone: 'warn', note: 'Higher fragility fracture and hip fracture risk; hip fractures predict disability and mortality. (Visual bar scaled on 0–5\u00d7 axis.)' }
    ];

    const cases = [
      {
        title: 'Case 1 · High Fever During Active RA',
        stem: 'A 50-year-old man with established seropositive RA presents with persistent fever of 38.6\u00b0C (101.5\u00b0F) alongside fatigue.',
        options: [
          'Attribute the fever solely to routine synovitis and defer further workup',
          'Evaluate promptly for systemic rheumatoid vasculitis or infection',
          'Diagnose accelerated methotrexate nodulosis'
        ],
        correct: 1,
        explain: 'A fever >38.3\u00b0C (101\u00b0F) at any time in RA should raise suspicion for systemic vasculitis or infection—never dismiss it as baseline joint inflammation.'
      },
      {
        title: 'Case 2 · Early Neutropenia & Splenomegaly',
        stem: 'A 41-year-old woman diagnosed with RA 14 months ago (no nodules) develops neutropenia and splenomegaly.',
        options: [
          'T-cell large granular lymphocyte leukemia (T-LGL) (and check for drug-induced leukopenia)',
          'Typical late-stage Felty\u2019s syndrome',
          'Secondary Sj\u00f6gren\u2019s syndrome'
        ],
        correct: 0,
        explain: 'Unlike Felty\u2019s syndrome (which classically appears late in severe nodular RA), T-LGL is a clonal LGL expansion that may develop early in RA. Drug-induced leukopenia must also be excluded.'
      },
      {
        title: 'Case 3 · Exertional Dyspnea & HRCT Honeycomb Pattern',
        stem: 'A smoker with high-activity RA has dry cough, restrictive PFTs, reduced DLCO, and peripheral lower-zone honeycombing on HRCT.',
        options: [
          'NSIP pattern; worse prognosis than idiopathic pulmonary fibrosis',
          'UIP pattern of RA-ILD; poor prognosis, though somewhat less poor than IPF and more responsive to immunosuppression',
          'Simple pleural effusion typical of transudative heart failure'
        ],
        correct: 1,
        explain: 'Honeycombing in the periphery and lower lung zones identifies UIP. RA-ILD carries a poor prognosis, yet it is not quite as poor as idiopathic pulmonary fibrosis and responds better to immunosuppressive therapy.'
      }
    ];

    let tab = 'bars';
    let filter = 'all';
    let activeId = items[0].id;
    let cIdx = 0;
    let cPick = null;

    const render = () => {
      root.textContent = '';

      const modeBar = h('div', { class: 'ea-mode-bar', role: 'group', 'aria-label': 'Explorer view' });
      const bBars = h('button', { type: 'button', class: tab === 'bars' ? 'btn primary' : 'btn', 'aria-pressed': String(tab === 'bars') }, 'Prevalence & Risk Bars');
      const bCase = h('button', { type: 'button', class: tab === 'case' ? 'btn primary' : 'btn', 'aria-pressed': String(tab === 'case') }, 'Case Triage (3)');
      bBars.addEventListener('click', () => { tab = 'bars'; render(); });
      bCase.addEventListener('click', () => { tab = 'case'; render(); });
      modeBar.append(bBars, bCase);
      root.append(modeBar);

      if (tab === 'bars') {
        const fBar = h('div', { class: 'ea-mode-bar', role: 'group', 'aria-label': 'Filter manifestations' });
        for (const [k, lab] of [['all', 'All'], ['common', 'Prevalence (\u22653.5%)'], ['rare', 'Rare (<1%)'], ['rr', 'Relative Risk (\u00d7)']]) {
          const btn = h('button', { type: 'button', class: filter === k ? 'btn primary' : 'btn', 'aria-pressed': String(filter === k) }, lab);
          btn.addEventListener('click', () => {
            filter = k;
            const visible = items.filter((i) => filter === 'all' || i.group === filter);
            if (visible.length && !visible.some((i) => i.id === activeId)) activeId = visible[0].id;
            render();
          });
          fBar.append(btn);
        }
        root.append(fBar);

        const visible = items.filter((i) => filter === 'all' || i.group === filter);
        const layout = h('div', { class: 'ea-layout' });
        const list = h('div', { class: 'ea-bar-list' });

        for (const it of visible) {
          const b = h('button', {
            type: 'button',
            class: 'ea-bar-btn',
            'aria-pressed': String(activeId === it.id)
          },
            h('span', { class: 'ea-bar-top' },
              h('span', {}, it.label),
              h('span', { class: 'ea-bar-num' }, it.text)
            ),
            h('span', { class: 'ea-track' },
              h('span', {
                class: 'ea-fill' + (it.tone === 'bad' ? ' is-bad' : it.tone === 'warn' ? ' is-warn' : ''),
                style: `width:${Math.max(2, Math.min(100, it.pct))}%`
              })
            )
          );
          b.addEventListener('click', () => { activeId = it.id; render(); });
          list.append(b);
        }

        const sel = visible.find((i) => i.id === activeId) || visible[0];
        const detail = h('div', { class: 'w-out', 'aria-live': 'polite' },
          h('span', { class: 'ea-tag' + (sel.tone === 'bad' ? ' is-critical' : '') }, sel.group === 'rr' ? 'Relative Risk' : sel.group === 'rare' ? 'Rare · High Morbidity' : 'Frequency'),
          h('div', { class: 'w-big', style: 'font-size:1.25rem;margin-bottom:4px;' }, sel.text),
          h('h4', { style: 'margin:0 0 6px;font-size:1rem;' }, sel.label),
          h('p', { style: 'margin:0;font-size:14.5px;line-height:1.55;' }, sel.note),
          h('p', { class: 'w-note', style: 'margin:12px 0 0;' }, sel.group === 'rr' ? 'Relative-risk bars (\u00d7) are scaled against a 0–5\u00d7 visual axis (so ~2\u00d7 = 40% width, 4\u00d7 = 80%), distinct from 0–100% prevalence bars.' : 'Prevalence bars (%) use a 0–100% scale; relative-risk (\u00d7) rows in the All list use a separate 0–5\u00d7 scale.')
        );

        layout.append(list, detail);
        root.append(layout);
      } else {
        const c = cases[cIdx];
        const panel = h('div', { class: 'w-out', 'aria-live': 'polite' },
          h('span', { class: 'ea-tag is-critical' }, `${c.title} (${cIdx + 1}/${cases.length})`),
          h('p', { style: 'margin:6px 0 8px;font-weight:600;line-height:1.45;' }, c.stem)
        );
        const opts = h('div', { class: 'ea-case-opts' });
        c.options.forEach((opt, i) => {
          const btn = h('button', {
            type: 'button',
            class: cPick === i ? 'btn primary' : 'btn',
            'aria-pressed': String(cPick === i)
          }, opt);
          btn.addEventListener('click', () => { cPick = i; render(); });
          opts.append(btn);
        });
        panel.append(opts);
        if (cPick !== null) {
          const ok = cPick === c.correct;
          panel.append(
            h('div', { class: ok ? 'w-feedback ok' : 'w-feedback no', style: 'margin-top:10px;' },
              (ok ? 'Correct \u2014 ' : 'Review \u2014 ') + c.explain
            )
          );
        }
        const nav = h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;' });
        const nextB = h('button', { type: 'button', class: 'btn primary' }, cIdx === cases.length - 1 ? 'Back to Case 1' : 'Next Case');
        nextB.addEventListener('click', () => { cIdx = (cIdx + 1) % cases.length; cPick = null; render(); });
        nav.append(nextB);
        panel.append(nav);
        root.append(panel);
      }
    };

    render();
  })();

  /* ------------------------------------------------------------------
   * 3. Global Prevalence & Allele Susceptibility Explorer (#w-epi-genetics-atlas)
   * ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-epi-genetics-atlas .w-body');
    if (!root) return;

    const regions = [
      { name: 'Yakima / Pima / Chippewa*', lo: 6.8, hi: 7.0, label: 'Nearly 7%', tier: 'high', note: 'Reported in some studies of indigenous North American tribes (text); Pima/Tlingit susceptibility linked to SE allele printed as \u22171042 (corrected to \u22171402; see Correction).' },
      { name: 'South Africa', lo: 2.5, hi: 3.6, label: '2.5–3.6%', tier: 'high', note: 'Highest country-level callout range printed on Fig. 370-3.' },
      { name: 'Lesotho', lo: 1.7, hi: 4.5, label: '1.7–4.5%', tier: 'high', note: 'Wide reported prevalence range on Fig. 370-3.' },
      { name: 'Liberia', lo: 2.0, hi: 3.0, label: '2–3%', tier: 'high', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Jamaica', lo: 1.9, hi: 2.2, label: '1.9–2.2%', tier: 'high', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Iraq', lo: 0.4, hi: 1.5, label: '0.4–1.5%', tier: 'mid', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Brazil', lo: 0.4, hi: 1.4, label: '0.4–1.4%', tier: 'mid', note: 'Printed callout range on Fig. 370-3. Some Latin American studies note 6–8:1 female predominance.' },
      { name: 'United States', lo: 0.7, hi: 1.3, label: '0.7–1.3%', tier: 'mid', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'United Kingdom', lo: 0.8, hi: 1.1, label: '0.8–1.1%', tier: 'mid', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Greece', lo: 0.3, hi: 1.0, label: '0.3–1%', tier: 'mid', note: 'RA tends to be milder than in western Europe; linked to HLA-DRB1\u22170101.' },
      { name: 'Spain', lo: 0.2, hi: 0.8, label: '0.2–0.8%', tier: 'mid', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Bulgaria', lo: 0.2, hi: 0.6, label: '0.2–0.6%', tier: 'mid', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Hong Kong', lo: 0.1, hi: 0.5, label: '0.1–0.5%', tier: 'low', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Norway', lo: 0.4, hi: 0.4, label: '0.4%', tier: 'low', note: 'Single point estimate printed on Fig. 370-3.' },
      { name: 'India', lo: 0.1, hi: 0.4, label: '0.1–0.4%', tier: 'low', note: 'Printed callout range on Fig. 370-3.' },
      { name: 'Japan', lo: 0.2, hi: 0.3, label: '0.2–0.3%', tier: 'low', note: 'Asian susceptibility dominated by HLA-DRB1\u22170405 and \u22170901.' },
      { name: 'Saudi Arabia', lo: 0.1, hi: 0.2, label: '0.1–0.2%', tier: 'low', note: 'Lowest printed callout range on Fig. 370-3 alongside Java.' },
      { name: 'Java', lo: 0.1, hi: 0.2, label: '0.1–0.2%', tier: 'low', note: 'Lowest printed callout range on Fig. 370-3 alongside Saudi Arabia.' }
    ];

    const alleles = [
      { id: '0401', name: 'HLA-DRB1\u22170401', cls: 'high', badge: 'High Risk · SE', ancestry: 'Northern European (~50–70% carry \u22170401 or \u22170404); East Asian (Fig. 370-3)', detail: 'Bestows high risk of RA; carries the positions 70–74 shared epitope (SE) sequence in the third hypervariable region of the HLA-DR \u03b2-chain. Associated with ACPA production and worse outcomes.' },
      { id: '0404', name: 'HLA-DRB1\u22170404', cls: 'high', badge: 'Moderate Risk · SE', ancestry: 'Northern European (European ancestry list)', detail: 'Moderate-risk SE allele found alongside \u22170401 in ~50–70% of northern Europeans. Effect of SE alleles is lower in African and Hispanic Americans than in European ancestry.' },
      { id: '0101', name: 'HLA-DRB1\u22170101', cls: 'high', badge: 'Moderate Risk · SE', ancestry: 'Greece & European ancestry', detail: 'Moderate-risk SE allele associated with susceptibility in Greece, where RA tends to be milder than in western European countries.' },
      { id: '0405', name: 'HLA-DRB1\u22170405', cls: 'high', badge: 'East Asian SE', ancestry: 'Japanese, Korean & Chinese', detail: 'One of the most common disease-susceptibility SE alleles in Asian populations (with \u22170901).' },
      { id: '0901', name: 'HLA-DRB1\u22170901', cls: 'high', badge: 'Moderate Risk · SE', ancestry: 'Japanese, Korean, Chinese (& Malaysian in Fig. 370-3)', detail: 'Listed as conferring moderate risk in text and representing a leading Asian susceptibility allele alongside \u22170405.' },
      { id: '1001', name: 'HLA-DRB1\u22171001', cls: 'high', badge: 'Moderate Risk · SE', ancestry: 'Shared epitope variant', detail: 'Conveys moderate risk of RA; over 90% of RA patients express at least one of the listed risk variants.' },
      { id: '1042', name: 'HLA-DRB1\u22171042 (as printed)', cls: 'high', badge: 'Native American SE', ancestry: 'Pima & Tlingit Indians', detail: 'Text associates Native American populations (where prevalence can reach 7%) with the SE allele printed as \u22171042; confirmed Correction: should read HLA-DRB1\u22171402 (Williams et al., 1995).' },
      { id: '1301', name: 'HLA-DRB1\u22171301 / \u22171302', cls: 'protect', badge: 'Protective', ancestry: 'Against ACPA-positive RA', detail: 'HLA-DRB1\u22171301—and to a lesser extent HLA-DRB1\u22171302—confer protection from ACPA-positive RA.' },
      { id: 'ptpn22', name: 'PTPN22', cls: 'non', badge: 'Non-MHC · European', ancestry: '3–10% in Europe; absent in East Asia', detail: 'Encodes lymphoid tyrosine phosphatase regulating T- and B-cell function. Gain-of-function risk allele hypothesized to disrupt thymic selection; exclusively ACPA-positive disease.' },
      { id: 'padi4', name: 'PADI4', cls: 'non', badge: 'Non-MHC · East Asian (2\u00d7)', ancestry: 'Primarily East Asian descent', detail: 'Encodes enzyme converting arginine to citrulline, postulated to promote anti-citrullinated antibodies. Polymorphism linked to twofold increased RA risk.' },
      { id: 'apom', name: 'APOM', cls: 'non', badge: 'Non-MHC · East Asian', ancestry: 'East Asian population', detail: 'Polymorphisms linked to increased RA risk as well as risk for dyslipidemia, independent of RA disease activity.' },
      { id: 'fig-other', name: 'Additional Fig. 370-3 Loci', cls: 'non', badge: 'GWAS Loci', ancestry: 'European / North American / Asian / Other', detail: 'Figure 370-3 also lists STAT4 (North American), TNFAIP3 (North American), TRAFI/CF (North American printed label; confirmed Correction: TRAF1/C5, Plenge et al., 2007), CTLA4 (European), CD244 (Asian), CD40 (Other), and HLA-DRB1\u22170301.' }
    ];

    let mode = 'prev';
    let tierFilter = 'all';
    let regionName = regions[0].name;
    let alleleId = '0401';

    const render = () => {
      root.textContent = '';
      const modeBar = h('div', { class: 'eg-mode-bar', role: 'group', 'aria-label': 'Atlas view' });
      const bPrev = h('button', { type: 'button', class: mode === 'prev' ? 'btn primary' : 'btn', 'aria-pressed': String(mode === 'prev') }, 'World Prevalence Ranges');
      const bAll = h('button', { type: 'button', class: mode === 'allele' ? 'btn primary' : 'btn', 'aria-pressed': String(mode === 'allele') }, 'HLA & Non-MHC Alleles');
      bPrev.addEventListener('click', () => { mode = 'prev'; render(); });
      bAll.addEventListener('click', () => { mode = 'allele'; render(); });
      modeBar.append(bPrev, bAll);
      root.append(modeBar);

      if (mode === 'prev') {
        const fBar = h('div', { class: 'eg-mode-bar', role: 'group', 'aria-label': 'Filter prevalence tier' });
        for (const [k, lab] of [['all', 'All (18)'], ['high', 'High (\u22651.5% upper)'], ['mid', 'Mid (0.6–1.5% upper)'], ['low', 'Low (\u22640.5% upper)']]) {
          const b = h('button', { type: 'button', class: tierFilter === k ? 'btn primary' : 'btn', 'aria-pressed': String(tierFilter === k) }, lab);
          b.addEventListener('click', () => {
            tierFilter = k;
            const nextVis = regions.filter((r) => tierFilter === 'all' || r.tier === tierFilter);
            if (nextVis.length && !nextVis.some((r) => r.name === regionName)) regionName = nextVis[0].name;
            render();
          });
          fBar.append(b);
        }
        root.append(fBar);

        const wrap = h('div', { class: 'eg-svg-wrap' });
        const bars = h('div', { class: 'eg-bars', role: 'group', 'aria-label': 'Select region to inspect prevalence note' });
        const vis = regions.filter((r) => tierFilter === 'all' || r.tier === tierFilter);
        for (const r of vis) {
          const leftPct = Math.max(0, Math.min(97, (r.lo / 7) * 100));
          const widthPct = Math.max(2.5, Math.min(100 - leftPct, ((r.hi - r.lo) / 7) * 100));
          const segCls = 'eg-bar-range' + (r.tier === 'high' ? ' is-high' : r.tier === 'low' ? ' is-low' : '');
          const rowBtn = h('button', {
            type: 'button',
            class: 'eg-bar-row',
            'aria-pressed': String(regionName === r.name)
          },
            h('span', { style: 'font-weight:600;min-width:0;' }, r.name),
            h('span', { class: 'eg-bar-track' },
              h('span', { class: segCls, style: `left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%;` })
            ),
            h('span', { class: 'eg-bar-val' }, r.label)
          );
          rowBtn.addEventListener('click', () => { regionName = r.name; render(); });
          bars.append(rowBtn);
        }
        const activeReg = vis.find((r) => r.name === regionName) || vis[0];
        const regOut = h('div', { class: 'w-out', style: 'margin-top:10px;', 'aria-live': 'polite' },
          h('span', { class: 'eg-tag' + (activeReg.tier === 'high' ? ' is-high' : activeReg.tier === 'low' ? ' is-protect' : '') }, activeReg.label),
          h('div', { class: 'w-big', style: 'font-size:1.05rem;margin-bottom:3px;' }, activeReg.name),
          h('p', { style: 'margin:0;font-size:14px;line-height:1.5;' }, activeReg.note)
        );
        wrap.append(bars, regOut, h('p', { class: 'w-note', style: 'margin:10px 0 0;' }, 'Scale: 0% to 7%. Tap any region for notes. Ranges taken from Figure 370-3 callouts (*text reports nearly 7% in Yakima, Pima, and Chippewa tribes). Global adult average: ~0.5–1%.'));
        root.append(wrap);
      } else {
        const grid = h('div', { class: 'eg-allele-grid', role: 'group', 'aria-label': 'Select genetic allele or locus' });
        for (const al of alleles) {
          const btn = h('button', {
            type: 'button',
            class: alleleId === al.id ? 'btn primary' : 'btn',
            'aria-pressed': String(alleleId === al.id)
          }, al.id === 'fig-other' ? 'Other Fig. Loci' : al.id === '1301' ? '\u22171301/\u22171302' : al.id === '1042' ? '\u22171042' : al.id.startsWith('0') || al.id === '1001' ? `\u2217${al.id}` : al.name);
          btn.addEventListener('click', () => { alleleId = al.id; render(); });
          grid.append(btn);
        }
        const cur = alleles.find((a) => a.id === alleleId) || alleles[0];
        const tagCls = cur.cls === 'protect' ? 'eg-tag is-protect' : cur.cls === 'high' ? 'eg-tag is-high' : 'eg-tag';
        const out = h('div', { class: 'w-out', 'aria-live': 'polite' },
          h('span', { class: tagCls }, cur.badge),
          h('div', { class: 'w-big', style: 'font-size:1.2rem;margin-bottom:4px;' }, cur.name),
          h('p', { style: 'margin:0 0 6px;font-size:13px;color:var(--muted);' }, 'Ancestry / population: ' + cur.ancestry),
          h('p', { style: 'margin:0;font-size:14.5px;line-height:1.55;' }, cur.detail)
        );
        root.append(grid, out);
      }
    };

    render();
  })();

  /* ------------------------------------------------------------------
   * 4. Gene × Environment Synergy Explorer (#w-gene-env-risk)
   * ------------------------------------------------------------------ */
  (() => {
    const root = document.querySelector('#w-gene-env-risk .w-body');
    if (!root) return;

    let se = '0'; // '0' | '1' | '2'
    let smoke = 'never'; // 'never' | 'smoker'
    let sex = 'any'; // 'any' | 'female'

    const getProfile = () => {
      if (se === '0' && smoke === 'never') {
        return {
          label: '1\u00d7 (Reference)',
          hi: 1,
          lo: 1,
          badge: 'Baseline',
          serotype: 'No amplified SE + smoking synergy',
          note: 'Reference comparator: SE-negative nonsmoker. Non-MHC loci (>100 GWAS hits) collectively explain only ~5% of genetic risk.'
        };
      }
      if (se === '0' && smoke === 'smoker') {
        return {
          label: sex === 'female' ? '1.5–3.5\u00d7 (~2.5\u00d7 in women)' : '1.5–3.5\u00d7',
          hi: 3.5,
          lo: 1.5,
          badge: 'Environmental Risk',
          serotype: 'Almost exclusively RF & ACPA-positive',
          note: sex === 'female'
            ? 'Women who smoke have nearly 2.5\u00d7 greater risk of RA—a risk persisting even 15 years after smoking cessation. Cessation has not been shown to lessen severity of established joint inflammation.'
            : 'Cohort and case-control studies report smoking relative risk of 1.5–3.5\u00d7. Inhalant occupations and silica also raise risk via putative subclinical lung priming.'
        };
      }
      if (se === '1' && smoke === 'never') {
        return {
          label: '4\u00d7 (SE single allele)',
          hi: 4,
          lo: 4,
          badge: 'Single SE Allele',
          serotype: 'Associated with ACPA production',
          note: 'Text notes 4\u00d7 risk for one SE allele vs SE-negative (and describes classic SE alleles broadly as 4–6\u00d7 alone).'
        };
      }
      if (se === '2' && smoke === 'never') {
        return {
          label: '8\u00d7 (Two SE alleles)',
          hi: 8,
          lo: 8,
          badge: 'Double SE Dose',
          serotype: 'ACPA production & worse outcomes',
          note: 'Carrying two SE alleles raises RA risk 8\u00d7 compared with SE-negative individuals (SE alleles broadly reported as 4–6\u00d7 in smoking-interaction studies).'
        };
      }
      // SE + Smoker (1 or 2 alleles)
      return {
        label: '20–40\u00d7 (Synergistic)',
        hi: 40,
        lo: 20,
        badge: 'Gene \u00d7 Environment Synergy',
        serotype: 'Almost exclusively RF & ACPA-positive',
        note: 'Classic SE alleles alone confer 4–6\u00d7 risk; combined with cigarette smoking, likelihood jumps synergistically to 20–40\u00d7 (the text does not stratify this combined range separately for 1 vs 2 SE alleles). Patients with the SE also show higher DNA methylation compared to nonsmokers.'
      };
    };

    const render = () => {
      root.textContent = '';
      const layout = h('div', { class: 'ge-layout' });
      const controls = h('div', { class: 'ge-controls' });

      const seGrp = h('div', {});
      seGrp.append(h('span', { class: 'ge-group-label' }, 'HLA-DRB1 Shared Epitope (SE) Alleles'));
      const seBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Shared epitope allele count' });
      for (const [val, txt] of [['0', '0 (SE-neg)'], ['1', '1 SE allele'], ['2', '2 SE alleles']]) {
        const b = h('button', { type: 'button', 'aria-pressed': String(se === val) }, txt);
        b.addEventListener('click', () => { se = val; render(); });
        seBtns.append(b);
      }
      seGrp.append(seBtns);

      const smGrp = h('div', {});
      smGrp.append(h('span', { class: 'ge-group-label' }, 'Cigarette Smoking Status'));
      const smBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Smoking status' });
      for (const [val, txt] of [['never', 'Nonsmoker'], ['smoker', 'Smoker']]) {
        const b = h('button', { type: 'button', 'aria-pressed': String(smoke === val) }, txt);
        b.addEventListener('click', () => { smoke = val; render(); });
        smBtns.append(b);
      }
      smGrp.append(smBtns);

      const sxGrp = h('div', {});
      sxGrp.append(h('span', { class: 'ge-group-label' }, 'Sex Context (Text Note)'));
      const sxBtns = h('div', { class: 'w-choices', role: 'group', 'aria-label': 'Sex context' });
      for (const [val, txt] of [['any', 'General / Any'], ['female', 'Female (2–3:1 ratio)']]) {
        const b = h('button', { type: 'button', 'aria-pressed': String(sex === val) }, txt);
        b.addEventListener('click', () => { sex = val; render(); });
        sxBtns.append(b);
      }
      sxGrp.append(sxBtns);

      controls.append(seGrp, smGrp, sxGrp);

      const prof = getProfile();
      const maxAxis = 40;
      const barW = 186;
      const barX = 82;
      const toW = (v) => Math.max(2, Math.min(barW, (v / maxAxis) * barW));

      const svgWrap = h('div', { class: 'ge-svg-wrap', 'aria-live': 'polite' });
      const svg = svgEl('svg', {
        class: 'w-svg',
        viewBox: '0 0 340 148',
        role: 'img',
        'aria-label': 'Fold-risk bar comparison for SE alleles and smoking'
      });

      const rows = [
        { y: 20, label: 'Smoking only', lo: 1.5, hi: 3.5, txt: '1.5–3.5\u00d7', active: se === '0' && smoke === 'smoker', fill: 'var(--warn)' },
        { y: 50, label: '1 SE allele', lo: 4, hi: 4, txt: '4\u00d7', active: se === '1' && smoke === 'never', fill: 'var(--info)' },
        { y: 80, label: '2 SE alleles', lo: 8, hi: 8, txt: '8\u00d7', active: se === '2' && smoke === 'never', fill: 'var(--accent)' },
        { y: 110, label: 'SE + Smoking', lo: 20, hi: 40, txt: '20–40\u00d7', active: se !== '0' && smoke === 'smoker', fill: 'var(--bad)' }
      ];

      for (const r of rows) {
        svg.append(svgEl('text', {
          x: 2, y: r.y + 11, 'font-size': 10.5,
          'font-weight': r.active ? 700 : 400,
          fill: r.active ? 'var(--ink)' : 'var(--muted)'
        }, r.label));
        // Track
        svg.append(svgEl('rect', {
          x: barX, y: r.y + 1, width: barW, height: 12, rx: 1,
          fill: 'var(--surface)', stroke: 'var(--line)', 'stroke-width': 1
        }));
        // Bar (upper bound from 0, highlighted interval if range)
        const bx = r.hi > r.lo ? barX + toW(r.lo) : barX;
        const bw = r.hi > r.lo ? Math.max(4, toW(r.hi) - toW(r.lo)) : toW(r.hi);
        if (r.hi > r.lo) {
          svg.append(svgEl('rect', {
            x: barX, y: r.y + 4, width: toW(r.lo), height: 6,
            fill: 'var(--line-strong)', opacity: r.active ? 0.55 : 0.25
          }));
        }
        svg.append(svgEl('rect', {
          x: bx, y: r.y + 1, width: bw, height: 12, rx: 1,
          fill: r.active ? r.fill : 'var(--line-strong)',
          opacity: r.active ? 1 : 0.45
        }));
        svg.append(svgEl('text', {
          x: barX + barW + 8, y: r.y + 11, 'font-size': 10,
          'font-weight': r.active ? 700 : 400,
          fill: r.active ? 'var(--ink)' : 'var(--muted)'
        }, r.txt));
      }

      svg.append(svgEl('text', {
        x: barX, y: 140, 'font-size': 9.5, fill: 'var(--muted)'
      }, '0\u00d7'));
      svg.append(svgEl('text', {
        x: barX + barW / 2, y: 140, 'text-anchor': 'middle', 'font-size': 9.5, fill: 'var(--muted)'
      }, '20\u00d7'));
      svg.append(svgEl('text', {
        x: barX + barW, y: 140, 'text-anchor': 'end', 'font-size': 9.5, fill: 'var(--muted)'
      }, '40\u00d7'));

      svgWrap.append(svg);

      const readout = h('div', { class: 'w-out', style: 'margin-top:10px;' },
        h('span', { class: 'ge-tag' + (se !== '0' && smoke === 'smoker' ? ' is-critical' : '') }, prof.badge),
        h('div', { class: 'w-big', style: 'font-size:1.3rem;' }, prof.label),
        h('p', { style: 'margin:4px 0 6px;font-size:13px;font-weight:600;color:var(--accent);' }, prof.serotype),
        h('p', { style: 'margin:0;font-size:14px;line-height:1.5;' }, prof.note)
      );

      svgWrap.append(readout);
      layout.append(controls, svgWrap);
      root.append(layout);
    };

    render();
  })();
});
