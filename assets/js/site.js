/* Part 11: Immune-Mediated Inflammatory and Rheumatologic Disorders
   Page frame, navigation (right-edge receptor spine / bottom instrument dock /
   landscape vertical rail), interactive home atlas ledger, and Atlas/Nodes drawers.
*/
(function () {
  'use strict';

  /* Workaround for core.js Site.h(tag, attrs = {}) throwing when attrs is explicit null */
  if (window.Site && typeof Site.h === 'function') {
    const _coreH = Site.h;
    Site.h = (tag, attrs, ...kids) => _coreH(tag, attrs || {}, ...kids);
  }

  /* Display-only punctuation normalization for chapter titles from .work/manifest.json */
  const CHAPTER_TITLES = {
    363: 'Urticaria, Angioedema, and Allergic Rhinitis',
    372: 'Systemic Sclerosis (Scleroderma) and Related Disorders',
    373: 'Sjögren’s Disease'
  };
  const chapterTitle = (c) => (c && CHAPTER_TITLES[c.n]) || (c ? c.title : '');

  const DOMAINS = [
    {
      id: 'foundations',
      roman: 'I',
      name: 'Foundations & Regulation',
      short: 'Foundations',
      chapters: [360, 361],
      focus: 'Innate sensors, complement, cytokines, lymphocytes, tolerance, T-cell checkpoints, and CAR-T regulation.'
    },
    {
      id: 'allergy',
      roman: 'II',
      name: 'Deficiency & Hypersensitivity',
      short: 'Deficiency & Allergy',
      chapters: [362, 363, 364, 365, 366],
      focus: 'Inborn errors of immunity, urticaria/angioedema, anaphylaxis, rapid drug desensitization, and mastocytosis.'
    },
    {
      id: 'autoimmunity',
      roman: 'III',
      name: 'Autoimmunity & Connective Tissue',
      short: 'Autoimmunity & CTD',
      chapters: [367, 368, 369, 370, 371, 372, 373],
      focus: 'Loss of self-tolerance, SLE, APS, rheumatoid arthritis, acute rheumatic fever, systemic sclerosis, and Sjögren’s.'
    },
    {
      id: 'vasculitis',
      roman: 'IV',
      name: 'Spondyloarthritis, Vasculitis & Systemic',
      short: 'Vasculitis & Systemic',
      chapters: [374, 375, 376, 377, 378, 379, 380, 381],
      focus: 'HLA-B27 SpA, small/medium/large-vessel vasculitis, Behçet, myositis, polychondritis, sarcoidosis, IgG4-RD, and FMF.'
    },
    {
      id: 'articular',
      roman: 'V',
      name: 'Articular, Crystal & Regional MSK',
      short: 'Joints & MSK',
      chapters: [382, 383, 384, 385, 386, 387],
      focus: 'Joint exam approach, osteoarthritis, gout/CPPD/apatite, fibromyalgia, systemic arthritides, and periarticular disease.'
    }
  ];

  const domainOf = (chNum) => DOMAINS.find((d) => d.chapters.includes(chNum)) || DOMAINS[0];

  /* Display-only tidy-up for ALL-CAPS section titles emitted by assemble_site.py */
  const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'via', 'with']);
  const ACRONYMS = new Map([
    ['t', 'T'], ['b', 'B'], ['t-cell', 'T-Cell'], ['b-cell', 'B-Cell'], ['sle', 'SLE'], ['ra', 'RA'], ['aps', 'APS'],
    ['ssc', 'SSc'], ['spa', 'SpA'], ['ibd', 'IBD'], ['anca', 'ANCA'], ['fmf', 'FMF'], ['pid', 'PID'], ['tlr', 'TLR'],
    ['scid', 'SCID'], ['cvid', 'CVID'], ['hlh', 'HLH'], ['alps', 'ALPS'], ['ige', 'IgE'], ['igm', 'IgM'], ['iga', 'IgA'],
    ['igg4', 'IgG4'], ['igg4-rd', 'IgG4-RD'], ['ivig', 'IVIg'], ['hla-b27', 'HLA-B27'], ['gpa', 'GPA'], ['mpa', 'MPA'],
    ['egpa', 'EGPA'], ['pan', 'PAN'], ['gca', 'GCA'], ['pmr', 'PMR'], ['cns', 'CNS'], ['gi', 'GI'], ['oa', 'OA'],
    ['cppd', 'CPPD'], ['caox', 'CaOx'], ['hoa', 'HOA'], ['crps', 'CRPS'], ['mctd', 'MCTD'], ['pah', 'PAH'], ['ild', 'ILD'],
    ['nsaid', 'NSAID'], ['nsaids', 'NSAIDs'], ['dm', 'DM'], ['ibm', 'IBM'], ['imnm', 'IMNM'], ['caps', 'CAPS'], ['traps', 'TRAPS'],
    ['mkd', 'MKD'], ['pfapa', 'PFAPA'], ['nlrp3', 'NLRP3'], ['car-t', 'CAR-T'], ['sapho', 'SAPHO'], ['higm', 'HIGM'],
    ['cd40', 'CD40'], ['dna', 'DNA'], ['rf', 'RF'], ['acpa', 'ACPA'], ['mri', 'MRI'], ['ii', 'II'], ['iii', 'III'], ['iv', 'IV']
  ]);

  function prettyTitle(raw) {
    const s = String(raw || '').trim();
    if (!s) return s;
    const letters = s.replace(/[^A-Za-z]/g, '');
    if (letters.length < 4 || letters !== letters.toUpperCase()) return s;
    return s.split(/\s+/).map((tok, i, arr) => {
      const m = tok.match(/^([("“‘’]*)([A-Za-z0-9/–—-]+)([)"”’.,;:]*)$/);
      if (!m) return tok;
      const [, pre, core, post] = m;
      const lower = core.toLowerCase();
      if (ACRONYMS.has(lower)) return pre + ACRONYMS.get(lower) + post;
      if (i > 0 && i < arr.length - 1 && !/[:—–]$/.test(arr[i - 1]) && !pre && SMALL_WORDS.has(lower)) {
        return pre + lower + post;
      }
      return pre + core.split('-').map((part) => {
        const pl = part.toLowerCase();
        if (ACRONYMS.has(pl)) return ACRONYMS.get(pl);
        if (/^[0-9]/.test(part)) return part;
        return pl.charAt(0).toUpperCase() + pl.slice(1);
      }).join('-') + post;
    }).join(' ');
  }

  function pagerLabel(entry) {
    if (!entry) return '';
    const title = prettyTitle(entry.title);
    const short = title.length > 42 ? title.slice(0, 41).trimEnd() + '…' : title;
    return entry.chapter ? `Ch ${entry.chapter.n}: ${short}` : short;
  }

  /* Monoline 1.7px stroke inline SVG icons */
  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
    atlas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><rect x="3" y="4" width="18" height="16"/><line x1="9" y1="4" x2="9" y2="20"/><line x1="12.5" y1="9" x2="17.5" y2="9"/><line x1="12.5" y1="13" x2="17.5" y2="13"/><line x1="12.5" y1="16.5" x2="16" y2="16.5"/></svg>',
    nodes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><line x1="7" y1="5" x2="7" y2="19"/><circle cx="7" cy="6" r="2.2" fill="var(--bg)"/><circle cx="7" cy="12" r="2.2" fill="currentColor"/><circle cx="7" cy="18" r="2.2" fill="var(--bg)"/><line x1="12" y1="6" x2="20" y2="6"/><line x1="12" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="18" y2="18"/></svg>',
    notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M14 3H5v18h14V8z"/><path d="M14 3v5h5"/><line x1="8" y1="12.5" x2="16" y2="12.5"/><line x1="8" y1="16.5" x2="13.5" y2="16.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.5" y1="15.5" x2="20.5" y2="20.5"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="5.3" y1="5.3" x2="7" y2="7"/><line x1="17" y1="17" x2="18.7" y2="18.7"/><line x1="18.7" y1="5.3" x2="17" y2="7"/><line x1="7" y1="17" x2="5.3" y2="18.7"/></svg>'
  };

  function iconBtn(attrs, iconKey, label, extra) {
    const el = Site.h('button', { type: 'button', ...attrs });
    el.innerHTML = ICONS[iconKey] + `<span>${Site.esc(label)}</span>` + (extra || '');
    return el;
  }

  function themeBtn(cls, labelCls) {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const b = Site.h('button', {
      type: 'button',
      class: cls,
      'data-act': 'theme',
      'aria-label': isDark ? 'Switch to light mode' : 'Switch to dark mode'
    });
    b.innerHTML = (isDark ? ICONS.sun : ICONS.moon) + `<span class="${labelCls || ''}">${isDark ? 'Light' : 'Dark'}</span>`;
    return b;
  }

  function syncThemeButtons(theme) {
    const isDark = theme === 'dark';
    Site.$$('[data-act="theme"]').forEach((b) => {
      const icon = b.querySelector('svg');
      if (icon) icon.outerHTML = isDark ? ICONS.sun : ICONS.moon;
      const span = b.querySelector('span');
      if (span) span.textContent = isDark ? 'Light' : 'Dark';
    });
  }

  function buildAtlasDrawer(site) {
    const filter = Site.h('input', {
      type: 'search',
      class: 'drawer-filter',
      placeholder: 'Filter all 28 chapters by name or topic…',
      'aria-label': 'Filter chapters'
    });
    const listWrap = Site.h('div', { class: 'drawer-domains' });

    const renderGroups = (q) => {
      const needle = (q || '').trim().toLowerCase();
      listWrap.innerHTML = '';
      DOMAINS.forEach((dom) => {
        const chs = site.chapters.filter((c) => dom.chapters.includes(c.n)).filter((c) => {
          if (!needle) return true;
          const hay = [c.n, chapterTitle(c), c.title, c.short, c.tag, ...(c.topics || [])].join(' ').toLowerCase();
          return hay.includes(needle);
        });
        if (!chs.length) return;
        const ul = Site.h('ul', { class: 'drawer-ch-list' });
        chs.forEach((c) => {
          const isCur = site.chapter && site.chapter.n === c.n;
          ul.append(
            Site.h('li', {},
              Site.h('a', {
                href: site.href(c.file),
                'aria-current': isCur ? 'true' : null
              },
                Site.h('span', { class: 'dc-num' }, String(c.n)),
                Site.h('span', {}, c.short || chapterTitle(c))
              )
            )
          );
        });
        listWrap.append(
          Site.h('div', { class: 'drawer-domain' },
            Site.h('h3', { class: 'drawer-domain-h' }, `${dom.roman}. ${dom.name}`),
            ul
          )
        );
      });
      if (!listWrap.children.length) {
        listWrap.append(Site.h('p', { class: 'w-note' }, 'No matching chapters.'));
      }
    };

    filter.addEventListener('input', () => renderGroups(filter.value));
    renderGroups('');

    const closeBtn = Site.h('button', { type: 'button', class: 'x', 'data-close': true, 'aria-label': 'Close chapters atlas' }, '✕');
    const dlg = Site.h('dialog', { class: 'atlas-drawer', id: 'atlas-drawer', 'aria-label': 'Part 11 Chapter Atlas' },
      Site.h('div', { class: 'drawer-head' },
        Site.h('div', {},
          Site.h('small', {}, `Part ${site.part.n || 11} · ${site.chapters.length} Chapters`),
          Site.h('h2', {}, 'All Chapters · Clinical Atlas')
        ),
        closeBtn
      ),
      Site.h('div', { class: 'drawer-body' },
        filter,
        listWrap
      )
    );
    document.body.append(dlg);
  }

  function renderHomeLedger(site, initialDomain) {
    const mount = Site.$('#ledger-mount');
    if (!mount) return;
    const filterBar = Site.$('#domain-filters');
    let active = initialDomain || 'all';

    const drawFilters = () => {
      if (!filterBar) return;
      filterBar.innerHTML = '';
      const allBtn = Site.h('button', {
        type: 'button',
        'aria-pressed': String(active === 'all'),
        'data-domain': 'all',
        onclick: () => setActive('all')
      }, `All (${site.chapters.length})`);
      filterBar.append(allBtn);

      DOMAINS.forEach((d) => {
        filterBar.append(Site.h('button', {
          type: 'button',
          'aria-pressed': String(active === d.id),
          'data-domain': d.id,
          onclick: () => setActive(d.id)
        }, `${d.roman}. ${d.short}`));
      });
    };

    const drawLedger = () => {
      mount.innerHTML = '';
      DOMAINS.forEach((d) => {
        if (active !== 'all' && active !== d.id) return;
        const chs = site.chapters.filter((c) => d.chapters.includes(c.n));
        if (!chs.length) return;

        const ul = Site.h('ul', { class: 'ledger' });
        chs.forEach((c) => {
          const prog = site.progress(c);
          const pages = c.pages || [{ file: c.file, title: c.title }];
          const links = Site.h('div', { class: 'ledger-links' });
          pages.forEach((p, idx) => {
            const isRev = /review\.html$/i.test(p.file);
            const label = isRev ? 'Review' : (pages.length > 2 ? `Part ${idx + 1}` : (idx === 0 ? 'Read' : `Part ${idx + 1}`));
            links.append(Site.h('a', { href: site.href(p.file) }, label));
          });

          const topics = Site.h('div', { class: 'ledger-topics' });
          (c.topics || []).slice(0, 4).forEach((t) => topics.append(Site.h('span', {}, t)));

          ul.append(
            Site.h('li', { class: 'ledger-row' },
              Site.h('div', { class: 'ledger-num' }, `CH ${c.n}`),
              Site.h('div', { class: 'ledger-main' },
                Site.h('a', { class: 'ledger-title', href: site.href(c.file) }, chapterTitle(c)),
                Site.h('p', { class: 'ledger-tag' }, c.tag || ''),
                links
              ),
              topics,
              Site.h('div', { class: 'ledger-prog' },
                (() => {
                  const secCount = pages.filter((p) => !/review\.html$/i.test(p.file)).length;
                  const txt = prog.total
                    ? `${prog.done}/${prog.total} ${prog.total === 1 ? 'section' : 'sections'}`
                    : `${secCount} ${secCount === 1 ? 'section' : 'sections'}`;
                  return Site.h('span', { class: 'lp-text' }, txt);
                })(),
                Site.h('div', { class: 'ledger-bar', 'aria-hidden': 'true' },
                  Site.h('i', { style: `--v:${prog.pct / 100}` })
                )
              )
            )
          );
        });

        mount.append(
          Site.h('section', { class: 'ledger-group', id: 'domain-' + d.id },
            Site.h('div', { class: 'ledger-group-head' },
              Site.h('h3', {}, `${d.roman}. ${d.name}`),
              Site.h('span', {}, `Ch ${d.chapters[0]}–${d.chapters[d.chapters.length - 1]}`)
            ),
            ul
          )
        );
      });
    };

    const syncAtlasNodes = () => {
      Site.$$('.atlas-node').forEach((n) => {
        n.setAttribute('aria-pressed', String(n.dataset.domain === active));
      });
      const svg = Site.$('#atlas-svg');
      if (svg) svg.setAttribute('data-active-domain', active);
      const readout = Site.$('#atlas-readout');
      if (!readout) return;
      if (active === 'all') {
        readout.innerHTML = `<b>Interactive Domain Map</b>Tap or focus a node above to inspect and filter the ${site.chapters.length} chapters below, or browse the complete ledger.`;
      } else {
        const d = DOMAINS.find((x) => x.id === active);
        if (d) {
          readout.innerHTML = `<b>Domain ${d.roman} · Ch ${d.chapters[0]}–${d.chapters[d.chapters.length - 1]}</b>${Site.esc(d.name)} — ${Site.esc(d.focus)}`;
        }
      }
    };

    const setActive = (domId, scrollToLedger) => {
      active = (active === domId && domId !== 'all') ? 'all' : domId;
      drawFilters();
      drawLedger();
      syncAtlasNodes();
      if (scrollToLedger) {
        const target = Site.$('#atlas-ledger');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    Site.$$('.atlas-node').forEach((node) => {
      node.addEventListener('click', () => setActive(node.dataset.domain, false));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActive(node.dataset.domain, false);
        }
      });
    });

    drawFilters();
    drawLedger();
    syncAtlasNodes();
    document.addEventListener('site:progress', drawLedger);
  }

  function setupHome(site) {
    document.body.classList.add('is-home');

    const firstCh = site.chapters[0]?.n ?? 360;
    const lastCh = site.chapters[site.chapters.length - 1]?.n ?? 387;
    const topbar = Site.h('header', { class: 'home-topbar', role: 'banner' },
      Site.h('div', { class: 'home-topbar-id' }, `Harrison’s 22e · Part ${site.part.n || 11}`),
      Site.h('span', { class: 'home-topbar-range' }, `Ch ${firstCh}–${lastCh} · ${site.chapters.length} Chapters`),
      Site.h('div', { class: 'home-topbar-actions' },
        iconBtn({ class: 'util-btn', 'data-open': 'atlas-drawer' }, 'atlas', 'Chapters'),
        iconBtn({ class: 'util-btn', 'data-act': 'notes' }, 'notes', 'Notes'),
        iconBtn({ class: 'util-btn', 'data-act': 'search' }, 'search', 'Search', '<kbd class="kbd-hint">/</kbd>'),
        themeBtn('util-btn')
      )
    );

    const dock = Site.h('nav', { class: 'instrument-dock is-home-dock', 'aria-label': 'Primary controls' },
      Site.h('a', { class: 'dock-btn', href: '#top', 'aria-current': 'page', html: ICONS.home + '<span>Home</span>' }),
      iconBtn({ class: 'dock-btn', 'data-open': 'atlas-drawer' }, 'atlas', 'Chapters'),
      iconBtn({ class: 'dock-btn', 'data-act': 'notes' }, 'notes', 'Notes'),
      iconBtn({ class: 'dock-btn', 'data-act': 'search' }, 'search', 'Search'),
      themeBtn('dock-btn')
    );

    document.body.prepend(topbar);
    document.body.append(dock);
    renderHomeLedger(site, 'all');
  }

  function buildSpyList(site, cls) {
    const nav = Site.h('nav', { class: cls, 'data-spy': true, 'aria-label': 'Page sections' });
    const list = site.sections();
    list.forEach((s) => {
      nav.append(
        Site.h('a', { href: '#' + s.id },
          Site.h('span', { class: 'spy-n' }, String(s.n).padStart(2, '0')),
          Site.h('span', {}, s.title)
        )
      );
    });
    const review = Site.$('section.review#review');
    if (review) {
      nav.append(
        Site.h('a', { href: '#review' },
          Site.h('span', { class: 'spy-n' }, '★'),
          Site.h('span', {}, 'Review & Self-Test')
        )
      );
    }
    return nav;
  }

  function buildChapterPages(site) {
    if (!site.chapter || !site.chapter.pages) return null;
    const file = location.pathname.split('/').pop() || '';
    const box = Site.h('div', { class: 'rail-pages' });
    site.chapter.pages.forEach((p, idx) => {
      const isRev = /review\.html$/i.test(p.file);
      const isCur = p.file === file || (/^_sample\.html$/i.test(file) && idx === 0);
      box.append(
        Site.h('a', {
          href: site.href(p.file),
          'aria-current': isCur ? 'page' : null
        },
          Site.h('span', { class: 'rp-code' }, isRev ? 'REV' : `S${idx + 1}`),
          Site.h('span', {}, isRev ? 'Chapter Review' : prettyTitle(p.title))
        )
      );
    });
    return box;
  }

  function setupSectionPage(site) {
    const main = Site.$('main');
    if (!main) return;
    if (!main.id) main.id = 'main';

    const dom = site.chapter ? domainOf(site.chapter.n) : null;
    const chLabel = site.chapter ? `Ch ${site.chapter.n} · ${site.chapter.short || chapterTitle(site.chapter)}` : `Part ${site.part.n || 11}`;

    /* Wrap <main> in .site-shell alongside right-edge .receptor-rail */
    const shell = Site.h('div', { class: 'site-shell' });
    main.replaceWith(shell);
    shell.append(main);

    /* Non-sticky top breadcrumb visible on < 1180px */
    const crumb = Site.h('div', { class: 'mobile-crumb' },
      Site.h('a', { href: site.homeHref }, '← Part 11 Atlas'),
      Site.h('span', {}, chLabel),
      Site.h('b', { 'data-progress': 'page', 'data-as': 'percent' }, '0%')
    );
    main.prepend(crumb);

    /* Bottom chapter pager (always visible across all screens) */
    const pair = Site.h('div', { class: 'pager-pair' });
    if (site.prev) {
      pair.append(
        Site.h('a', { class: 'pager-link prev', rel: 'prev', href: site.prev.href },
          Site.h('span', { class: 'pl-dir' }, '← Previous'),
          Site.h('span', { class: 'pl-title' }, `Ch ${site.prev.chapter.n}: ${prettyTitle(site.prev.title)}`)
        )
      );
    } else {
      pair.append(
        Site.h('a', { class: 'pager-link prev', rel: 'prev', href: site.homeHref },
          Site.h('span', { class: 'pl-dir' }, '← Atlas Home'),
          Site.h('span', { class: 'pl-title' }, 'All 28 Chapters')
        )
      );
    }
    if (site.next) {
      pair.append(
        Site.h('a', { class: 'pager-link next', rel: 'next', href: site.next.href },
          Site.h('span', { class: 'pl-dir' }, 'Next →'),
          Site.h('span', { class: 'pl-title' }, `Ch ${site.next.chapter.n}: ${prettyTitle(site.next.title)}`)
        )
      );
    } else {
      pair.append(
        Site.h('a', { class: 'pager-link next', rel: 'next', href: site.homeHref },
          Site.h('span', { class: 'pl-dir' }, 'End of Part →'),
          Site.h('span', { class: 'pl-title' }, 'Return to Atlas Home')
        )
      );
    }

    const foot = Site.h('footer', { class: 'chapter-foot' },
      pair,
      Site.h('div', { class: 'site-colophon' },
        Site.h('span', {}, `Harrison’s 22e · Part ${site.part.n || 11}${dom ? ` · Domain ${dom.roman}: ${dom.short}` : ''}`),
        Site.h('span', {}, 'Offline study edition · progress & notes saved locally')
      )
    );
    main.append(foot);

    /* Right-Edge Receptor Spine (desktop >= 1180px) */
    const rail = Site.h('aside', { class: 'receptor-rail', 'aria-label': 'Navigation and section spine' });
    rail.append(
      Site.h('div', { class: 'rail-head' },
        Site.h('a', { class: 'rail-home-link', href: site.homeHref }, `Part ${site.part.n || 11} Atlas`),
        Site.h('p', { class: 'rail-ch-label' }, chLabel),
        Site.h('div', { class: 'rail-prog-line' },
          Site.h('span', {}, 'Sections understood'),
          Site.h('b', { 'data-progress': 'page', 'data-as': 'count' }, '0 of 0')
        ),
        Site.h('div', { class: 'rail-meter', 'aria-hidden': 'true' }, Site.h('i'))
      ),
      Site.h('div', { class: 'rail-actions' },
        iconBtn({ class: 'util-btn', 'data-open': 'atlas-drawer' }, 'atlas', 'Chapters'),
        iconBtn({ class: 'util-btn', 'data-act': 'notes' }, 'notes', 'Notes'),
        iconBtn({ class: 'util-btn', 'data-act': 'search' }, 'search', 'Search'),
        themeBtn('util-btn')
      )
    );

    const pagesList = buildChapterPages(site);
    if (pagesList) {
      rail.append(
        Site.h('div', {},
          Site.h('p', { class: 'rail-group-title' }, 'This Chapter'),
          pagesList
        )
      );
    }

    const spy = buildSpyList(site, 'rail-spy');
    if (spy.children.length) {
      rail.append(
        Site.h('div', {},
          Site.h('p', { class: 'rail-group-title' }, 'Page Sections · Spine'),
          spy
        )
      );
    }

    rail.append(
      Site.h('div', { class: 'rail-spacer' }),
      Site.h('div', { class: 'rail-pager' },
        Site.h('a', {
          class: 'util-btn',
          href: site.prev ? site.prev.href : site.homeHref,
          'aria-disabled': site.prev ? null : 'true'
        }, '← Prev'),
        Site.h('a', {
          class: 'util-btn',
          href: site.next ? site.next.href : site.homeHref,
          'aria-disabled': site.next ? null : 'true'
        }, 'Next →')
      )
    );
    shell.append(rail);

    /* Sections & Chapter Pages Drawer (<dialog id="toc-drawer">) for < 1180px & landscape */
    const drawerBody = Site.h('div', { class: 'drawer-body' });
    const dSpy = buildSpyList(site, 'rail-spy drawer-spy');
    if (dSpy.children.length) {
      drawerBody.append(
        Site.h('p', { class: 'rail-group-title' }, 'Sections · This Page'),
        dSpy
      );
    }
    const dPages = buildChapterPages(site);
    if (dPages) {
      drawerBody.append(
        Site.h('p', { class: 'rail-group-title', style: 'margin-top:18px;' }, 'This Chapter'),
        dPages
      );
    }
    drawerBody.append(
      Site.h('div', { class: 'drawer-pager' },
        Site.h('a', { class: 'drawer-pager-link prev', href: site.prev ? site.prev.href : site.homeHref },
          Site.h('span', { class: 'dp-dir' }, site.prev ? '← Previous' : '← Chapters'),
          Site.h('span', { class: 'dp-title' }, site.prev ? pagerLabel(site.prev) : `All ${site.chapters.length} Chapters`)
        ),
        Site.h('a', { class: 'drawer-pager-link next', href: site.next ? site.next.href : site.homeHref },
          Site.h('span', { class: 'dp-dir' }, site.next ? 'Next →' : 'End of Part →'),
          Site.h('span', { class: 'dp-title' }, site.next ? pagerLabel(site.next) : 'Part Atlas Home')
        )
      )
    );
    const tocDlg = Site.h('dialog', { class: 'toc-drawer', id: 'toc-drawer', 'aria-label': 'Page sections and chapter pages' },
      Site.h('div', { class: 'drawer-head' },
        Site.h('div', {},
          Site.h('small', {}, chLabel),
          Site.h('h2', {}, 'Page Sections')
        ),
        Site.h('button', { type: 'button', class: 'x', 'data-close': true, 'aria-label': 'Close sections' }, '✕')
      ),
      drawerBody
    );
    document.body.append(tocDlg);

    /* Slim Bottom Instrument Dock (< 1180px) / Right Vertical Rail (short landscape) */
    const dock = Site.h('nav', { class: 'instrument-dock', 'aria-label': 'Page navigation' },
      Site.h('a', { class: 'dock-btn', href: site.homeHref, html: ICONS.home + '<span>Home</span>' }),
      iconBtn({ class: 'dock-btn', 'data-open': 'atlas-drawer' }, 'atlas', 'Chapters'),
      iconBtn({ class: 'dock-btn', 'data-open': 'toc-drawer' }, 'nodes', 'Sections'),
      iconBtn({ class: 'dock-btn', 'data-act': 'notes' }, 'notes', 'Notes'),
      iconBtn({ class: 'dock-btn', 'data-act': 'search' }, 'search', 'Search'),
      themeBtn('dock-btn')
    );
    document.body.append(dock);
  }

  /* Custom Part 11 vocabulary for engine UI */
  Object.assign(Site.words, {
    mark: 'Mark understood',
    marked: '✓ Understood',
    reveal: 'Reveal reasoning',
    hide: 'Hide reasoning',
    think: 'Reason it through before revealing…',
    notesHint: 'Antibody patterns, pearls, differential notes. Saved on this device.'
  });

  /* Upgrade table filters when tbody uses single-cell th[scope="rowgroup"] headers
     so core.js's row-level filter never splits headers from their paired data rows. */
  function upgradeRowgroupFilters() {
    Site.$$('.table-block').forEach((tb) => {
      const inp = Site.$('.table-filter', tb);
      const tbody = Site.$('table tbody', tb);
      if (!inp || !tbody) return;
      const rows = Array.from(tbody.rows);
      const isHead = (r) => r.cells.length === 1 && r.cells[0].matches('th[scope="rowgroup"]');
      if (!rows.some(isHead)) return;
      const groups = [];
      let cur = null;
      rows.forEach((r) => {
        if (isHead(r)) {
          cur = { head: r, headText: r.textContent.toLowerCase(), body: [] };
          groups.push(cur);
        } else if (cur) {
          cur.body.push(r);
        } else {
          groups.push({ head: null, headText: '', body: [r] });
        }
      });
      inp.oninput = () => {
        const q = inp.value.trim().toLowerCase();
        groups.forEach((g) => {
          if (!q) {
            if (g.head) g.head.hidden = false;
            g.body.forEach((r) => { r.hidden = false; });
            return;
          }
          const headMatch = g.head ? g.headText.includes(q) : false;
          let anyBody = false;
          g.body.forEach((r) => {
            const show = headMatch || r.textContent.toLowerCase().includes(q);
            r.hidden = !show;
            if (show) anyBody = true;
          });
          if (g.head) g.head.hidden = !(headMatch || anyBody);
        });
      };
    });
  }

  Site.layout((site) => {
    document.body.id = document.body.id || 'top';
    const main = Site.$('main');
    if (main && !main.id) main.id = 'main';
    document.body.prepend(Site.h('a', { class: 'sr-skip', href: '#main' }, 'Skip to content'));

    buildAtlasDrawer(site);
    if (site.isHome) setupHome(site);
    else setupSectionPage(site);

    document.addEventListener('site:theme', (e) => syncThemeButtons(e.detail.theme));
  });

  Site.ready(upgradeRowgroupFilters);
})();
