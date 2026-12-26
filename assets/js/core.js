/* Harrison's 22e study site: the working parts every page shares. It draws no navigation, title area,
   home page or footer: those belong to this part's own assets/js/site.js, which registers them with
   Site.layout(fn). Core gives that layout its data, wires the controls it contains, and runs the
   lesson components (reveals, tabs, flip cards, figures, tables, flashcards, quizzes), search, notes,
   progress and light/dark. Hooks and markup: AUTHORING.md. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ data */
  const DATA = window.SITE_DATA || { part: {}, chapters: [] };          // written by assemble_site.py
  const doc = document, html = doc.documentElement, body = doc.body;
  const PART = Object.assign({ n: Number(html.dataset.part) || 0, title: '', totals: {}, book: 'Harrison’s Principles of Internal Medicine, 22e' }, DATA.part);
  const CHAPTERS = DATA.chapters;
  const KEY = 'hpim22.p' + PART.n + '.';
  const isRoot = (body.dataset.root || '.') === '.';
  const fileName = location.pathname.split('/').pop() || 'index.html';
  const isDraft = /^_/.test(fileName);                                   // _sample.html and the templates
  const href = (file) => (isRoot ? 'chapters/' : '') + file;
  const homeHref = isRoot ? 'index.html' : '../index.html';
  const chapter = CHAPTERS.find((c) => c.n === Number(body.dataset.ch || 0)) || null;
  const PAGES = CHAPTERS.flatMap((c) => (c.pages || [{ file: c.file, title: c.title }]).map((p) => ({ ...p, href: href(p.file), chapter: c })));
  let at = PAGES.findIndex((p) => p.file === fileName);
  if (at < 0 && isDraft && chapter) at = PAGES.findIndex((p) => p.chapter === chapter);   // the sample page stands in for its chapter's first page
  const prev = PAGES[at - 1] || null, next = at >= 0 ? PAGES[at + 1] || null : null;

  /* --------------------------------------------------------------- helpers */
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => Array.from(r.querySelectorAll(s));
  const h = (tag, attrs = {}, ...kids) => {
    const el = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null) el.append(kid.nodeType ? kid : doc.createTextNode(kid));
    return el;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const emit = (name, detail = {}) => doc.dispatchEvent(new CustomEvent('site:' + name, { detail }));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const closeBtn = (label) => h('button', { type: 'button', class: 'x', 'data-close': true, 'aria-label': label }, '✕');

  // Words the engine prints. A part's site.js may change any of them: Site.words.mark = 'Log this beat'
  const words = {
    mark: 'Mark as understood', marked: '✓ Understood', reveal: 'Reveal answer', hide: 'Hide answer', think: 'Think it through first…',
    flip: 'tap or press space to flip', again: 'Still learning', know: 'I know this', shuffle: 'Shuffle', unknown: 'Only unknown', reset: 'Reset',
    allKnown: 'All cards known', back: '← Back', next: 'Next →', finish: 'Finish', retake: 'Retake quiz', missed: 'Review missed',
    enlarge: '⤢ Enlarge', expand: '⤢ Expand', shrink: '✕ Close', search: 'Search', notes: 'Notes',
    notesHint: 'Questions, mnemonics, links to your cases. Saved on this device.', continue: 'Continue: '
  };

  /* ----------------------------------------------------------------- theme */
  function setTheme(t) {
    html.dataset.theme = t;
    store.set('theme', t);
    const bg = getComputedStyle(html).getPropertyValue('--bg').trim();
    if (bg) $$('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
    $$('[data-act="theme"]').forEach((b) => b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'));
    emit('theme', { theme: t });
  }

  /* -------------------------------------------------------------- progress */
  const fileProgress = (file) => store.get('prog.' + file, { done: [], total: 0 });
  // progress(chapter), progress() for the whole part: { done, total, pct } in sections
  function progress(c) {
    const counts = window.SECTION_COUNTS || {};
    let done = 0, total = 0;
    PAGES.filter((p) => !c || p.chapter === c).forEach((p) => {
      const st = fileProgress(p.file), t = st.total || counts[p.file] || 0;
      total += t; done += Math.min(st.done.length, t || st.done.length);
    });
    return { done, total, pct: pct(done, total) };
  }

  /* -------------------------------------------------------------- sections */
  let secs = [];
  // sections(): the numbered sections of this page, for a contents list, a map, a timeline…
  const sections = () => {
    const done = fileProgress(fileName).done;
    return secs.map((el, i) => ({
      id: el.id, n: i + 1, el, title: el.dataset.toc || $('h2', el).textContent, done: done.includes(el.id),
      subs: $$('h3[id]', el).filter((x) => !x.closest('.widget, .tabs, details, .review')).map((x) => ({ id: x.id, title: x.dataset.toc || x.textContent }))
    }));
  };
  function setDone(id, on) {
    const st = fileProgress(fileName);
    st.done = on ? [...new Set([...st.done, id])] : st.done.filter((x) => x !== id);
    st.total = secs.length;
    store.set('prog.' + fileName, st);
    paintProgress();
    emit('progress', { id, done: on });
  }
  function prepareSections() {
    secs = $$('main section.sec[id]').filter((s) => $('h2', s));
    secs.forEach((s) => $$('h3', s).forEach((x) => { if (!x.id) x.id = s.id + '-' + slug(x.textContent); }));
    if (!secs.length) return;
    const st = fileProgress(fileName);
    st.total = secs.length;
    st.done = st.done.filter((id) => secs.some((s) => s.id === id));
    store.set('prog.' + fileName, st);
    secs.forEach((s) => s.append(h('div', { class: 'mark-done' },
      h('button', { type: 'button', 'data-mark': s.id, onclick: (e) => setDone(s.id, e.currentTarget.getAttribute('aria-pressed') !== 'true') }))));
  }
  function paintProgress() {
    const done = fileProgress(fileName).done;
    $$('[data-mark]').forEach((b) => {
      const on = done.includes(b.dataset.mark);
      b.setAttribute('aria-pressed', String(on)); b.textContent = on ? words.marked : words.mark;
    });
    $$('[data-spy] a[href^="#"]').forEach((a) => a.toggleAttribute('data-done', done.includes(a.getAttribute('href').slice(1))));
    secs.forEach((s) => s.toggleAttribute('data-done', done.includes(s.id)));
    const page = { done: done.length, total: secs.length, pct: pct(done.length, secs.length) };
    const of = { page, chapter: chapter ? progress(chapter) : page, part: progress() };
    html.style.setProperty('--page-done', secs.length ? done.length / secs.length : 0);
    html.style.setProperty('--part-done', of.part.pct / 100);
    $$('[data-progress]').forEach((el) => {          // data-progress="page|chapter|part", data-as="percent|count"
      const p = of[el.dataset.progress] || of.part;
      el.textContent = el.dataset.as === 'count' ? `${p.done} of ${p.total}` : p.pct + '%';
      el.style.setProperty('--v', p.pct / 100);
    });
  }
  // --read on <html>: how far down the page (0 to 1). In [data-spy], the link to the current section gets aria-current.
  function watchScroll() {
    const links = $$('[data-spy] a[href^="#"]');
    const targets = [...new Set(links.map((a) => doc.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))).filter(Boolean))]
      .sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
    let queued = false, last;
    const paint = () => {
      queued = false;
      const max = html.scrollHeight - innerHeight;
      html.style.setProperty('--read', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      const y = (parseFloat(getComputedStyle(html).scrollPaddingTop) || 0) + 24;
      let cur = null;
      for (const t of targets) { if (t.getBoundingClientRect().top <= y) cur = t; else break; }
      if (cur === last) return;
      last = cur;
      links.forEach((a) => (cur && a.getAttribute('href') === '#' + cur.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      emit('section', { id: cur && cur.id });
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  }

  /* ---------------------------------------------------------------- panels */
  // Any <dialog id="x"> is a panel: [data-open="x"] opens it; Escape, the backdrop, [data-close] or a link in it close it.
  function openPanel(id) {
    const d = typeof id === 'string' ? doc.getElementById(id) : id;
    if (!d || d.open) return;
    d.showModal();
    emit('panel', { id: d.id, open: true });
  }
  function wirePanels() {
    doc.addEventListener('click', (e) => {
      const b = e.target.closest('[data-open], [data-act]');
      if (b && b.dataset.open) return openPanel(b.dataset.open);
      if (b && b.dataset.act === 'search') return openSearch();
      if (b && b.dataset.act === 'notes') return toggleNotes();
      if (b && b.dataset.act === 'theme') return setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
      const d = e.target.closest('dialog');
      if (d && (e.target === d || e.target.closest('[data-close]') || (d.matches(':modal') && e.target.closest('a[href]')))) d.close();
    });
  }

  /* ---------------------------------------------------------------- search */
  let sBox, sInput, sResults;
  function buildSearch() {
    sInput = h('input', { type: 'search', placeholder: words.search + (CHAPTERS.length > 1 ? ` all ${CHAPTERS.length} chapters` : ''), 'aria-label': 'Search query', autocomplete: 'off' });
    sResults = h('div', { class: 'search-results', role: 'listbox', 'aria-label': 'Results' });
    sBox = h('dialog', { class: 'search', id: 'site-search', 'aria-label': 'Search' }, h('div', { class: 'search-top' }, sInput, closeBtn('Close search')), sResults);
    body.append(sBox);
    let sel = 0;
    const run = () => {
      const idx = window.SEARCH_INDEX || [], q = sInput.value.trim().toLowerCase();
      sResults.innerHTML = ''; sel = 0;
      const say = (t) => sResults.append(h('p', { class: 'search-empty' }, t));
      if (q.length < 2) return say(idx.length ? 'Type at least 2 characters.' : 'Search starts working when the site is assembled.');
      const terms = q.split(/\s+/), hits = [];
      for (const e of idx) {
        const t = e.t.toLowerCase(), x = e.x.toLowerCase();
        if (!terms.every((w) => t.includes(w) || x.includes(w))) continue;
        hits.push([terms.reduce((s, w) => s + (t.includes(w) ? 10 : 0) + (x.includes(w) ? 1 : 0), x.includes(q) ? 5 : 0), e]);
      }
      if (!hits.length) return say('No matches.');
      hits.sort((a, b) => b[0] - a[0]);
      const re = new RegExp('(' + terms.map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
      hits.slice(0, 40).forEach(([, e], i) => {
        const from = Math.max(0, e.x.toLowerCase().indexOf(terms[0]) - 70);
        const snip = e.x ? (from ? '…' : '') + e.x.slice(from, from + 200) + '…' : '';
        sResults.append(h('a', { href: href(e.f) + '#' + e.id, role: 'option', 'aria-selected': String(i === 0), html:
          `<small>Ch ${e.c} · ${esc(e.ct)}</small><b>${esc(e.t).replace(re, '<mark>$1</mark>')}</b><span>${esc(snip).replace(re, '<mark>$1</mark>')}</span>` }));
      });
    };
    sInput.addEventListener('input', run);
    sInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); sInput.closest('dialog').close(); return; }   // not only empty the box
      const items = $$('a', sResults);
      if (!items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); items[sel].setAttribute('aria-selected', 'false');
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[sel].setAttribute('aria-selected', 'true'); items[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') { e.preventDefault(); items[sel].click(); }
    });
    sBox._run = run;
    doc.addEventListener('keydown', (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(doc.activeElement.tagName) || doc.activeElement.isContentEditable;
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openSearch(); }
    });
  }
  function openSearch() { openPanel(sBox); sInput.focus(); sInput.select(); sBox._run(); }

  /* ----------------------------------------------------------------- notes */
  let nBox;
  function buildNotes() {
    const key = 'notes.' + (chapter ? 'ch' + chapter.n : 'home');
    const ta = h('textarea', { 'aria-label': 'Your notes', placeholder: words.notesHint });
    const saved = h('small', { class: 'saved', role: 'status' });
    ta.value = store.get(key, '');
    let t;
    ta.oninput = () => { clearTimeout(t); saved.textContent = 'Saving…'; t = setTimeout(() => { store.set(key, ta.value); saved.textContent = 'Saved on this device'; }, 400); };
    nBox = h('dialog', { class: 'notes', id: 'site-notes', 'aria-label': words.notes },
      h('div', { class: 'notes-top' }, h('b', {}, words.notes + (chapter ? ` · Chapter ${chapter.n}` : '')), closeBtn('Close notes')), ta, saved);
    nBox.addEventListener('keydown', (e) => { if (e.key === 'Escape') nBox.close(); });
    nBox._ta = ta;
    body.append(nBox);
  }
  function toggleNotes() { if (nBox.open) nBox.close(); else { nBox.show(); nBox._ta.focus(); } }   // not modal: read and write side by side

  /* ----------------------------------------------------- lesson components */
  function enhanceTabs() {
    $$('.tabs').forEach((tabs, ti) => {
      const panels = $$(':scope > .tab', tabs), list = h('div', { class: 'tab-list', role: 'tablist' });
      const pick = (i) => panels.forEach((q, j) => { q.hidden = j !== i; list.children[j].setAttribute('aria-selected', String(j === i)); });
      panels.forEach((p, i) => {
        p.id = p.id || `tabs${ti}-${i}`; p.classList.add('tab-panel'); p.setAttribute('role', 'tabpanel');
        list.append(h('button', { role: 'tab', type: 'button', 'aria-controls': p.id, onclick: () => pick(i) }, p.dataset.label || 'Tab ' + (i + 1)));
      });
      tabs.prepend(list); if (panels.length) pick(0);
    });
  }
  function enhanceReveal() {
    $$('.reveal').forEach((r) => {
      const ans = h('div', { class: 'r-a', hidden: true });
      ans.append(...r.childNodes);
      const btn = h('button', { class: 'r-btn', type: 'button', 'aria-expanded': 'false' }, words.reveal);
      btn.onclick = () => { ans.hidden = !ans.hidden; btn.textContent = ans.hidden ? words.reveal : words.hide; btn.setAttribute('aria-expanded', String(!ans.hidden)); };
      r.append(h('div', { class: 'r-q', html: r.dataset.q || words.think }), btn, ans);
    });
  }
  const pressable = (el, fn) => {
    el.tabIndex = 0; el.setAttribute('role', 'button');
    el.addEventListener('click', (e) => { if (!e.target.closest('a')) fn(); });
    el.addEventListener('keydown', (e) => { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fn(); } });
  };
  function enhanceFlips() {
    $$('.flip').forEach((f) => {
      if ($('.flip-inner', f)) return;
      const inner = h('div', { class: 'flip-inner' });
      inner.append(...f.childNodes); f.append(inner);
      f.setAttribute('aria-label', 'Flip card');
      pressable(f, () => f.classList.toggle('flipped'));
    });
  }
  function enhanceDfn() {
    let pop = null;
    const hide = () => { if (pop) { pop.remove(); pop = null; } };
    const show = (el) => {
      hide();
      pop = h('div', { class: 'tip-pop', role: 'tooltip' }, el.dataset.tip);
      body.append(pop);
      const r = el.getBoundingClientRect(), p = pop.getBoundingClientRect();
      pop.style.left = Math.min(Math.max(12, r.left + r.width / 2 - p.width / 2), innerWidth - p.width - 12) + 'px';
      pop.style.top = (r.top - p.height - 8 < 70 ? r.bottom + 8 : r.top - p.height - 8) + 'px';
    };
    $$('dfn[data-tip]').forEach((d) => {
      d.tabIndex = 0;
      d.addEventListener('mouseenter', () => show(d)); d.addEventListener('mouseleave', hide);
      d.addEventListener('focus', () => show(d)); d.addEventListener('blur', hide);
      d.addEventListener('click', (e) => { e.stopPropagation(); if (pop) hide(); else show(d); });
    });
    addEventListener('scroll', hide, { passive: true });
    doc.addEventListener('click', hide);
  }
  function enhanceFigures() {
    const figs = $$('figure.fig').filter((f) => $('img', f));
    if (!figs.length) return;
    const title = h('b'), cap = h('div', { class: 'lb-cap' }), img = h('img', { alt: '' }), stage = h('div', { class: 'lb-stage' }, img);
    const zoomBtn = h('button', { type: 'button', class: 'x', 'aria-label': 'Zoom' }, '+');
    const lb = h('dialog', { class: 'lightbox', 'aria-label': 'Figure viewer' }, h('div', { class: 'lb-bar' }, title, zoomBtn, closeBtn('Close figure')), stage, cap);
    body.append(lb);
    let zoom = 1;
    const setZoom = (z) => {
      zoom = z; stage.classList.toggle('zoomed', z > 1);
      img.style.width = z > 1 ? Math.max(stage.clientWidth * 1.4, Math.min(stage.clientWidth * z, img.naturalWidth)) + 'px' : '';
      zoomBtn.textContent = z > 1 ? '−' : '+';
    };
    zoomBtn.onclick = img.ondblclick = () => setZoom(zoom > 1 ? 1 : 2.2);
    stage.addEventListener('click', (e) => { if (e.target === stage) lb.close(); });
    lb.addEventListener('close', () => setZoom(1));
    figs.forEach((f) => {
      const im = $('img', f), fc = $('figcaption', f);
      if (!im.hasAttribute('loading')) im.loading = 'lazy';
      const fr = h('button', { class: 'fig-frame', type: 'button', 'aria-label': 'Enlarge figure' });
      im.replaceWith(fr); fr.append(im, h('span', { class: 'zoom-hint', 'aria-hidden': 'true' }, words.enlarge));
      fr.onclick = () => {
        img.src = im.dataset.full || im.currentSrc || im.src; img.alt = im.alt;
        title.textContent = fc ? ($('b', fc) || fc).textContent : im.alt; cap.innerHTML = fc ? fc.innerHTML : '';
        openPanel(lb);
      };
    });
  }
  function enhanceTables() {
    $$('.table-block').forEach((tb) => {
      const table = $('table', tb);
      if (!table) return;
      if (!table.parentElement.classList.contains('table-scroll')) {
        const sc = h('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': 'Table, scrolls sideways' }); table.replaceWith(sc); sc.append(table);
      }
      const full = h('button', { type: 'button', class: 't-full' }, words.expand);
      full.onclick = () => {
        const on = tb.classList.toggle('fullscreen');
        full.textContent = on ? words.shrink : words.expand;
        html.style.overflow = on ? 'hidden' : '';
      };
      const cap = $('.table-cap', tb);
      if (cap) cap.append(full); else tb.prepend(full);
      const rows = $$('tbody tr', table);
      const spans = rows.some((r) => [...r.cells].some((c) => c.rowSpan !== 1));   // hiding a row would shift the cells beside a merged one
      if (!spans && (tb.hasAttribute('data-filter') || rows.length >= 12)) {
        const inp = h('input', { class: 'table-filter', type: 'search', placeholder: 'Filter rows…', 'aria-label': 'Filter table rows' });
        inp.oninput = () => {
          const q = inp.value.trim().toLowerCase();
          rows.forEach((r) => { r.hidden = !!q && !r.classList.contains('group') && !r.textContent.toLowerCase().includes(q); });
        };
        $('.table-scroll', tb).before(inp);
      }
    });
    doc.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const t = $('.table-block.fullscreen .t-full'); if (t) t.click(); } });
  }

  /* ------------------------------------------------------ flashcards, quiz */
  const readJson = (sc) => { try { return JSON.parse(sc.textContent); } catch (e) { console.error('Bad review JSON', e); return null; } };
  const btn = (label, cls, onclick, more = {}) => h('button', { class: 'btn' + (cls ? ' ' + cls : ''), type: 'button', onclick, ...more }, label);

  function buildDecks() {
    $$('script.flashcards').forEach((sc, di) => {
      const cards = readJson(sc);
      if (!cards) return;
      const id = 'deck.' + fileName + '.' + di, st = store.get(id, { known: [] }), all = cards.map((_, i) => i);
      let order = all.slice(), pos = 0, only = false;
      const count = h('span', { class: 'deck-count' }), fq = h('div', { class: 'face q' }), fa = h('div', { class: 'face a' });
      const inner = h('div', { class: 'flip-inner' }, fq, fa), card = h('div', { class: 'deck-card', 'aria-label': 'Flashcard: press to flip' }, inner);
      const dots = h('div', { class: 'deck-dots', 'aria-hidden': 'true' }, all.map(() => h('i')));
      const render = () => {
        card.classList.remove('flipped');
        wrap.style.setProperty('--known', cards.length ? st.known.length / cards.length : 0);
        if (order.length) pos = (pos + order.length) % order.length;
        [...dots.children].forEach((d, i) => { d.className = (st.known.includes(i) ? 'ok' : '') + (order[pos] === i ? ' cur' : ''); });
        if (!order.length) { fq.textContent = words.allKnown; fa.textContent = ''; count.textContent = ''; return; }
        const c = cards[order[pos]];
        fq.innerHTML = c.q + `<small>${esc(words.flip)}</small>`; fa.innerHTML = c.a;
        joinText(inner);
        count.textContent = `${pos + 1} / ${order.length}`;
      };
      const step = (d) => { pos += d; render(); };
      const answer = (known) => {
        const i = order[pos];
        if (i == null) return;
        st.known = known ? [...new Set([...st.known, i])] : st.known.filter((x) => x !== i);
        store.set(id, st); emit('card', { known });
        if (known && only) order.splice(pos, 1); else pos++;
        render();
      };
      const filter = btn(words.unknown, '', () => { only = !only; filter.setAttribute('aria-pressed', String(only)); order = all.filter((i) => !only || !st.known.includes(i)); pos = 0; render(); }, { 'aria-pressed': 'false' });
      pressable(card, () => card.classList.toggle('flipped'));
      card.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); });
      const wrap = h('div', { class: 'deck' },
        h('div', { class: 'deck-top' }, h('h3', {}, sc.dataset.title || 'Flashcards'), count), card,
        h('div', { class: 'deck-btns' }, btn('←', '', () => step(-1), { 'aria-label': 'Previous card' }), btn(words.again, 'bad', () => answer(false)), btn(words.know, 'good', () => answer(true)), btn('→', '', () => step(1), { 'aria-label': 'Next card' })),
        h('div', { class: 'deck-btns more-btns' },
          btn(words.shuffle, '', () => { for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } pos = 0; render(); }),
          filter, btn(words.reset, '', () => { st.known = []; store.set(id, st); only = false; filter.setAttribute('aria-pressed', 'false'); order = all.slice(); pos = 0; render(); })),
        dots);
      sc.after(wrap);
      render();
    });
  }

  function buildQuizzes() {
    $$('script.quiz').forEach((sc, qi) => {
      const qs = readJson(sc);
      if (!qs) return;
      const id = 'quiz.' + fileName + '.' + qi, st = store.get(id, { ans: {} });
      let cur = 0;
      const score = h('span', { class: 'quiz-score' }), stage = h('div', { class: 'quiz-stage' }), dots = h('div', { class: 'quiz-dots', 'aria-hidden': 'true' }, qs.map(() => h('i')));
      const right = () => qs.filter((q, i) => st.ans[i] === q.answer).length;
      const paint = () => {
        [...dots.children].forEach((d, i) => { const a = st.ans[i]; d.className = (a == null ? '' : a === qs[i].answer ? 'ok' : 'no') + (i === cur ? ' cur' : ''); });
        score.textContent = `${right()} correct · ${Object.keys(st.ans).length}/${qs.length} answered`;
      };
      const go = (i) => { cur = Math.max(0, Math.min(i, qs.length)); render(); };
      const render = () => {
        stage.innerHTML = '';
        if (cur >= qs.length) {
          stage.append(h('div', { class: 'quiz-result' }, h('b', { class: 'big' }, `${right()}/${qs.length}`),
            h('p', {}, right() === qs.length ? 'Every question right.' : 'Read the explanations for the ones you missed.'),
            h('div', { class: 'deck-btns' }, btn(words.missed, '', () => go(Math.max(0, qs.findIndex((q, i) => st.ans[i] !== q.answer)))), btn(words.retake, 'primary', () => { st.ans = {}; store.set(id, st); go(0); }))));
          return paint();
        }
        const q = qs[cur], ex = h('div', { class: 'quiz-explain', hidden: true, html: q.explain || '' }), opts = h('ul', { class: 'quiz-opts' });
        const lock = (chosen) => {
          $$('button', opts).forEach((b, i) => { b.disabled = true; if (i === q.answer) b.classList.add('correct'); else if (i === chosen) b.classList.add('wrong'); });
          ex.hidden = false;
        };
        q.options.forEach((o, i) => {
          const b = h('button', { type: 'button', html: `<span class="letter">${'ABCDEFG'[i]}</span><span>${o}</span>` });
          b.onclick = () => { if (!b.isConnected || b.disabled) return; st.ans[cur] = i; store.set(id, st); lock(i); paint(); emit('answer', { correct: i === q.answer }); };
          opts.append(h('li', {}, b));
        });
        stage.append(h('p', { class: 'quiz-q', html: `<span class="q-no">Q${cur + 1}.</span> ${q.q}` }), opts, ex, h('div', { class: 'quiz-nav' },
          btn(words.back, '', (e) => { if (e.currentTarget.isConnected) go(cur - 1); }, { disabled: cur === 0 }),
          btn(cur === qs.length - 1 ? words.finish : words.next, 'primary', (e) => { if (e.currentTarget.isConnected) go(cur + 1); })));
        if (st.ans[cur] != null) lock(st.ans[cur]);
        paint();
      };
      sc.after(h('div', { class: 'quiz' }, h('div', { class: 'quiz-top' }, h('h3', {}, sc.dataset.title || 'Self-test'), score), stage, dots));
      render();
    });
  }

  /* ------------------------------------------------------------- odds, ends */
  /* A flex or grid box turns each loose piece of its text into an item of its own, so "PaCO<sub>2</sub> <32"
     or an italic name would break onto separate lines or columns. Keep each run of text in one span. */
  const RUN = /^(I|EM|B|STRONG|SUB|SUP|U|S|A|DFN|ABBR|CODE|SPAN|BR)$/, LINKED = /^(A|DFN|ABBR)$/;
  function joinText(root = body) {
    const inRun = (n) => n.nodeType === 3 || (n.nodeType === 1 && RUN.test(n.tagName)
      && (LINKED.test(n.tagName) || (!n.className && !n.getAttribute('style'))) && (n.tagName === 'BR' || n.textContent.trim()));
    const boxes = new Set($$('i, em, b, strong, sub, sup, u, s, a, dfn, abbr, code', root).filter(inRun).map((el) => el.parentElement));
    boxes.forEach((box) => {
      if (!/flex|grid/.test(getComputedStyle(box).display)) return;
      let run = [];
      const close = () => {
        if (run.some((n) => n.nodeType === 1) && run.some((n) => n.nodeType === 3 && n.data.trim())) {
          const span = doc.createElement('span');
          run[0].before(span); span.append(...run);
        }
        run = [];
      };
      [...box.childNodes].forEach((n) => { if (inRun(n)) run.push(n); else close(); });
      close();
    });
  }
  // a plain tab icon in the accent colour, unless the part has its own <link rel="icon">
  function buildIcon() {
    if ($('link[rel~="icon"]')) return;
    const v = (n, d) => esc(getComputedStyle(html).getPropertyValue(n).trim() || d);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${v('--accent', '#333')}"/>`
      + `<text x="32" y="43" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="30" fill="${v('--on-accent', '#fff')}">P${PART.n}</text></svg>`;
    doc.head.append(h('link', { rel: 'icon', type: 'image/svg+xml', href: 'data:image/svg+xml,' + encodeURIComponent(svg) }));
  }
  function fillData() {
    const stats = Object.assign({ chapters: CHAPTERS.length }, PART.totals);
    $$('[data-stat]').forEach((el) => { el.textContent = stats[el.dataset.stat] ?? '0'; });
    const last = store.get('last', null), file = last && PAGES.some((p) => p.file === last.f) ? last.f : null;
    $$('a[data-continue]').forEach((a) => {          // href stays as written until there is something to go back to
      if (file) { a.href = href(file); a.textContent = words.continue + last.t; } else if (PAGES[0]) a.href = PAGES[0].href;
    });
    if (chapter && !isDraft) store.set('last', { f: fileName, t: `Ch ${chapter.n} · ${chapter.short}` });
  }

  /* ------------------------------------------------------------------ init */
  // The scripts are deferred: core.js, site.js, then the page's own. Everything waits for all three.
  const layouts = [], waiting = [];
  let started = false;
  const Site = window.Site = {
    core: 1, part: PART, CHAPTERS, chapters: CHAPTERS, chapter, pages: PAGES, page: PAGES[at] || null, prev, next, homeHref, href, isHome: isRoot,
    sections, progress, setDone, setTheme, openSearch, openNotes: toggleNotes, openPanel, words, joinText,
    h, $, $$, store, esc,
    layout: (fn) => layouts.push(fn),
    ready: (fn) => (started ? fn() : waiting.push(fn))
  };

  doc.addEventListener('DOMContentLoaded', () => {
    prepareSections();
    layouts.forEach((fn) => { try { fn(Site); } catch (e) { console.error('layout failed', e); } });   // the part's own navigation, title area, home page, footer
    wirePanels(); buildSearch(); buildNotes(); buildIcon(); setTheme(html.dataset.theme || 'light');
    enhanceTabs(); enhanceReveal(); enhanceFlips(); enhanceDfn(); enhanceFigures(); enhanceTables();
    buildDecks(); buildQuizzes();
    fillData(); paintProgress(); watchScroll();
    if (location.hash) { const t = doc.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => t.scrollIntoView(), 60); }
    started = true;
    waiting.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });      // the page's widgets
    joinText();
    addEventListener('load', () => joinText());      // and what the page's own script has drawn
    emit('ready');
  });
})();
