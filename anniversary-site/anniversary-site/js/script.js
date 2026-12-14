/* =====================================================================
   The scrapbook engine.
   You do NOT need to edit this file; everything personal lives in
   js/config.js. This script reads that file and builds the pages.
   ===================================================================== */
(function () {
  'use strict';

  var C = window.SITE;
  var app = document.getElementById('app');
  if (!C) {
    app.textContent = 'Oops: js/config.js is missing or has a typo in it. Check for a missing quote or comma.';
    return;
  }
  document.title = C.siteTitle || document.title;

  /* ------------------------------ helpers ---------------------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  // repeatable pseudo-random number (so the "messy" layout is the same on every visit)
  var rnd = function (i, salt) { var x = Math.sin(i * 127.1 + (salt || 1) * 311.7) * 43758.5453; return x - Math.floor(x); };
  var between = function (i, salt, min, max) { return min + rnd(i, salt) * (max - min); };
  var pick = function (arr, i, salt) { return arr[Math.floor(rnd(i, salt) * arr.length) % arr.length]; };
  var sym = function (id, cls) { return '<svg class="deco ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // jagged "torn paper" outline for clip-path. sides: any of t,r,b,l
  function tornClip(seed, sides) {
    sides = sides || 'b';
    var N = 22, A = 7, pts = [];
    var j = function (k) { return Math.round(rnd(seed * 50 + k, 7) * A); };
    var pc = function (i) { return (i / N * 100).toFixed(2) + '%'; };
    var i;
    for (i = 0; i <= N; i++) pts.push(pc(i) + ' ' + (sides.indexOf('t') > -1 ? j(i) + 'px' : '0'));
    for (i = 1; i < N; i++) pts.push((sides.indexOf('r') > -1 ? 'calc(100% - ' + j(40 + i) + 'px)' : '100%') + ' ' + pc(i));
    for (i = N; i >= 0; i--) pts.push(pc(i) + ' ' + (sides.indexOf('b') > -1 ? 'calc(100% - ' + j(80 + i) + 'px)' : '100%'));
    for (i = N - 1; i >= 1; i--) pts.push((sides.indexOf('l') > -1 ? j(120 + i) + 'px' : '0') + ' ' + pc(i));
    return 'polygon(' + pts.join(',') + ')';
  }
  function torn(inner, seed, sides, cls, wrapCls) {
    return '<div class="torn-wrap ' + (wrapCls || '') + '"><div class="torn ' + (cls || '') + '" style="clip-path:' + tornClip(seed, sides) + '">' + inner + '</div></div>';
  }

  // how long have we been together?
  function together() {
    var start = new Date(C.anniversaryDate + 'T00:00:00');
    if (isNaN(start)) return null;
    var now = new Date();
    if (now < start) return null;
    var y = now.getFullYear() - start.getFullYear();
    var m = now.getMonth() - start.getMonth();
    var d = now.getDate() - start.getDate();
    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    var days = Math.floor((now - start) / 864e5);
    return { y: y, m: m, d: d, days: days };
  }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function prettyDate(str) {
    var d = new Date(str + 'T00:00:00');
    if (isNaN(d)) return str;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  /* ------------------------------ page builders ---------------------- */
  var tapeColors = ['rose', 'sage', 'mustard', 'blue'];

  function homePage() {
    var t = together();
    var parts = [];
    if (t) {
      if (t.y) parts.push(plural(t.y, 'year'));
      if (t.m) parts.push(plural(t.m, 'month'));
      if (t.d || !parts.length) parts.push(plural(t.d, 'day'));
    }
    var countHtml = t
      ? '<div class="count">' + esc(parts.join(', ').replace(/, ([^,]*)$/, ' and $1')) + '</div><div class="count2">' + esc(t.days.toLocaleString('en-US')) + ' days ' + esc(C.home.countingLabel) + '</div>'
      : '';
    var slip = torn(
      '<div class="date-slip"><div class="lbl">' + esc(C.home.togetherLabel) + '</div><div class="big">' + esc(prettyDate(C.anniversaryDate)) + '</div>' + countHtml + '</div>',
      3, 'tb'
    );
    var intro = (C.home.intro || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    var ph = C.home.photos || [];
    var year = (C.anniversaryDate || '').slice(0, 4);
    var polaroids = ph.slice(0, 2).map(function (p, i) {
      return '<figure class="polaroid small pop p' + (i + 1) + '" style="--r:' + (i ? 4 : -5) + 'deg;--d:' + (0.25 + i * 0.15) + 's">' +
        '<i class="tape ' + (i ? 'sage' : 'rose') + '" style="--tr:' + (i ? 5 : -6) + 'deg"></i>' +
        '<div class="ph"><img src="' + esc(p.src) + '" alt="' + esc(p.caption) + '" loading="lazy" decoding="async"></div>' +
        '<figcaption><span class="cap">' + esc(p.caption) + '</span></figcaption></figure>';
    }).join('');

    return '<div class="page-scroll"><div class="home-grid">' +
      '<div class="home-text">' +
        '<p class="kicker pop">' + esc(C.home.kicker) + '</p>' +
        '<h1 class="welcome pop" style="--d:.1s">' + esc(C.home.welcomeTitle) + '</h1>' +
        '<p class="names pop" style="--d:.2s">' + esc(C.yourName) + ' <span class="amp">&amp;</span> ' + esc(C.partnerName) + '</p>' +
        '<div class="pop" style="--d:.3s">' + slip + '</div>' +
        '<div class="intro pop" style="--d:.45s">' + intro + '</div>' +
      '</div>' +
      '<div class="collage">' +
        '<div class="stamp pop" style="--d:.5s">' + sym('heart') + esc(C.home.stampText) + (year ? '<br>' + esc(year) : '') + '</div>' +
        polaroids +
        sym('sprig', 'sprig') + sym('flower', 'flower') +
      '</div></div></div>';
  }

  function memoriesPage() {
    var photos = C.memories.photos || [];
    var wall = photos.map(function (p, i) {
      var isPrint = i % 3 === 1;
      var rot = between(i, 2, -6, 6).toFixed(1);
      var sub = [p.where, p.when].filter(Boolean).join(' · ');
      var tape = isPrint ? '' : '<i class="tape ' + pick(tapeColors, i, 4) + '" style="--tr:' + between(i, 5, -9, 9).toFixed(0) + 'deg"></i>';
      return '<figure class="polaroid pop ' + (isPrint ? 'print' : '') + '" data-photo="' + i + '" tabindex="0" role="button" aria-label="Open memory: ' + esc(p.title) + '" style="--r:' + rot + 'deg;--d:' + (i * 0.09 + 0.1).toFixed(2) + 's">' +
        tape +
        '<div class="ph"><img src="' + esc(p.src) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async"></div>' +
        '<figcaption><span class="cap">' + esc(p.title) + '</span><span class="sub">' + esc(sub) + '</span></figcaption></figure>';
    }).join('');
    return '<div class="page-scroll"><div class="title-wrap">' +
      '<div class="page-title"><i class="tape rose" style="top:62%;left:-62px;margin:0;width:64px;--tr:-8deg;opacity:.7"></i><h2>' + esc(C.memories.title) + '</h2></div>' +
      '<div class="page-hint">' + esc(C.memories.hint) + '</div></div>' +
      '<div class="polaroid-wall">' + (wall || '<p class="page-hint">Add your photos in js/config.js</p>') + '</div></div>';
  }

  function letterPage() {
    var L = C.letter;
    var i = 0;
    var body = (L.paragraphs || []).map(function (p) { return '<p class="l-line" style="--i:' + (++i) + '">' + esc(p) + '</p>'; }).join('');
    return '<div class="page-scroll"><article class="stationery">' +
      sym('sprig', 'sp tl') + sym('sprig', 'sp br') +
      '<div class="postage">' + sym('heart') + 'LOVE<br>POST</div>' +
      '<p class="l-date l-line" style="--i:0">' + esc(L.date || prettyDate(C.anniversaryDate)) + '</p>' +
      '<p class="l-greet l-line" style="--i:0">' + esc(L.greeting) + '</p>' +
      '<div class="l-body">' + body + '</div>' +
      '<p class="l-closing l-line" style="--i:' + (++i) + '">' + esc(L.closing) + '</p>' +
      '<p class="l-sign l-line" style="--i:' + (++i) + '">' + esc(L.signature) + '</p>' +
      (L.postscript ? '<p class="l-post l-line" style="--i:' + (++i) + '">' + esc(L.postscript) + '</p>' : '') +
      '</article></div>';
  }

  function lovesPage() {
    var notes = (C.loves.notes || []).map(function (txt, i) {
      var rot = between(i, 3, -5, 5).toFixed(1);
      var deco;
      var mode = i % 4;
      if (mode === 0) deco = '<i class="tape ' + pick(tapeColors, i, 6) + '" style="--tr:' + between(i, 8, -8, 8).toFixed(0) + 'deg"></i>';
      else if (mode === 1) deco = '<svg class="deco clip" style="--cr:' + between(i, 9, -8, 14).toFixed(0) + 'deg"><use href="#clip"/></svg>';
      else if (mode === 2) deco = '<i class="tape side ' + pick(tapeColors, i, 7) + '"></i>';
      else deco = '';
      var edge = mode === 3 ? tornClip(i + 20, 'tb') : (i % 2 ? tornClip(i + 40, 'b') : 'none');
      return '<div class="note c' + (1 + Math.floor(rnd(i, 11) * 5)) + ' pop" style="--r:' + rot + 'deg;--d:' + (i * 0.07).toFixed(2) + 's">' +
        deco + '<div class="note-paper" style="clip-path:' + edge + '"><p>' + esc(txt) + '</p></div>' +
        (mode === 3 ? '' : sym('heart', 'heartie')) + '</div>';
    }).join('');
    return '<div class="page-scroll"><div class="title-wrap"><div class="page-title"><h2>' + esc(C.loves.title) + '</h2></div></div>' +
      '<div class="notes-board">' + notes + '</div>' +
      '<button class="pressed" id="hidden-spot" aria-label="a tiny pressed flower">' + sym('flower') + '</button></div>';
  }

  function surprisesPage() {
    var S = C.surprises;
    var envs = (S.envelopes || []).map(function (e, i) {
      return '<button class="envelope pop" data-env="' + i + '" style="--r:' + between(i, 13, -5, 5).toFixed(1) + 'deg;--d:' + (i * 0.12).toFixed(2) + 's" aria-label="' + esc(e.label) + '">' +
        '<span class="env-back"></span>' +
        '<span class="env-letter">' + sym('heart') + '</span>' +
        '<span class="env-front"></span>' +
        '<span class="env-flap"></span>' +
        '<span class="env-seal">' + sym('heart') + '</span>' +
        '<span class="env-label">' + esc(e.label) + '</span></button>';
    }).join('');
    return '<div class="page-scroll"><div class="title-wrap"><div class="page-title"><h2>' + esc(S.title) + '</h2></div>' +
      '<div class="page-hint">' + esc(S.envelopeHint) + '</div></div>' +
      '<div class="env-row">' + envs + '</div>' +
      '<div class="special"><p class="hint">' + esc(S.hiddenHint) + '</p>' +
      '<div class="tag-wrap" style="display:inline-block"><button class="tag" id="special-btn">' + esc(S.special.button) + '</button></div>' +
      '<div class="reveal" id="reveal"><div><div class="reveal-in">' +
        torn('<h3>' + esc(S.special.title) + '</h3><p>' + esc(S.special.text) + '</p>', 9, 'tb', '', '') +
      '</div></div></div></div></div>';
  }

  function finalPage() {
    var F = C.final, lines = F.lines || [];
    var html = lines.map(function (l, i) {
      return '<p class="f-line' + (i === lines.length - 1 ? ' last' : '') + '" style="--i:' + i + '">' + esc(l) + '</p>';
    }).join('');
    var n = lines.length;
    var petals = '';
    for (var i = 0; i < 14; i++) {
      petals += '<i class="petal" style="left:' + (rnd(i, 21) * 100).toFixed(0) + '%;--dx:' + between(i, 22, -80, 80).toFixed(0) + 'px;--dur:' + between(i, 23, 8, 14).toFixed(1) + 's;--del:' + (-rnd(i, 24) * 12).toFixed(1) + 's;--pc:' + pick(['#d9a0a4', '#e5bcb4', '#c98b8b', '#e8cfa0'], i, 25) + '"></i>';
    }
    return '<div class="petal-field">' + petals + '</div>' +
      '<div class="page-scroll"><div class="final-frame">' +
      sym('flower', 'corner c-a') + sym('flower', 'corner c-b') + sym('sprig', 'sprig-l') + sym('sprig', 'sprig-r') +
      html +
      '<div class="seal f-seal" style="--i:' + n + '">' + sym('heart') + '</div>' +
      '<p class="f-sign" style="--i:' + n + '">' + esc(F.signoff) + '</p>' +
      '<button class="again" id="again" style="--i:' + n + '">' + esc(F.againButton) + '</button>' +
      '</div></div>';
  }

  /* ------------------------------ assemble --------------------------- */
  var PAGES = [
    { id: 'home', build: homePage },
    { id: 'memories', build: memoriesPage },
    { id: 'letter', build: letterPage },
    { id: 'loves', build: lovesPage },
    { id: 'surprises', build: surprisesPage },
    { id: 'final', build: finalPage }
  ];
  var tabColors = ['#d9a9aa', '#b3c0a2', '#e0c27a', '#c9a679', '#a9bccb', '#cf9a8a'];

  var cardCfg = C.card;
  var cardHtml =
    '<div id="stage-card"><div class="card-scene" id="scene">' +
      '<div class="card-float"><div class="card" id="card" role="button" tabindex="0" aria-label="' + esc(cardCfg.openButton) + '">' +
        '<div class="card-inside">' +
          sym('flower', 'in-flower') +
          '<div class="in-title">' + esc(cardCfg.insideTitle) + '</div>' +
          '<div class="in-names">' + esc(C.yourName) + ' &amp; ' + esc(C.partnerName) + '</div>' +
          '<div class="in-date">' + esc(prettyDate(C.anniversaryDate)) + '</div>' +
          '<div class="in-note">' + esc(cardCfg.insideNote) + '</div>' +
        '</div>' +
        '<div class="card-cover">' +
          '<div class="face face-front">' +
            '<div class="stitch"></div>' +
            '<div class="cover-art">' + sym('heart', 'heart-orn') +
              '<div class="cover-title">' + esc(cardCfg.title) + '</div>' +
              '<div class="cover-sub">' + esc(cardCfg.subtitle) + '</div></div>' +
            sym('flower', 'cover-flower a') + sym('flower', 'cover-flower b') +
            '<div class="ribbon"></div>' + sym('bow', 'bow') +
            '<div class="seal">' + sym('heart') + '</div>' +
          '</div>' +
          '<div class="face face-back"><div class="stitch"></div><div class="cover-in">' +
            sym('sprig', 'in-sprig top') +
            '<div class="in-quote">' + esc(cardCfg.insideLeft) + '</div>' +
            sym('sprig', 'in-sprig') +
          '</div></div>' +
        '</div>' +
      '</div></div>' +
      '<div class="tag-wrap"><button class="tag open-tag" id="open-btn">' + esc(cardCfg.openButton) + '</button></div>' +
    '</div></div>';

  var bookHtml =
    '<div id="stage-book"><div class="book-wrap">' +
      '<div class="book"><div class="pages" id="pages">' +
        PAGES.map(function (p) {
          var inner = p.build();
          return '<section class="page ' + p.id + '" data-page="' + p.id + '" aria-label="' + esc((C.tabs || {})[p.id] || p.id) + '">' + inner + '</section>';
        }).join('') +
        '<button class="flip prev" id="prev" aria-label="Previous page">&larr; back</button>' +
        '<button class="flip next" id="next" aria-label="Next page">turn the page &rarr;</button>' +
      '</div></div>' +
      '<nav class="tabs" aria-label="Scrapbook pages">' +
        PAGES.map(function (p, i) {
          return '<button class="tab" data-go="' + i + '" style="--c:' + tabColors[i % tabColors.length] + '">' + esc((C.tabs || {})[p.id] || p.id) + '</button>';
        }).join('') +
      '</nav>' +
    '</div></div>';

  app.innerHTML = cardHtml + bookHtml +
    '<div id="fx" aria-hidden="true"></div>' +
    '<div id="overlay" role="dialog" aria-modal="true"></div>';

  var pages = $$('.page');
  var tabs = $$('.tab');
  var prevBtn = $('#prev'), nextBtn = $('#next');
  var cur = 0, busy = false;
  var TURN_MS = reduceMotion ? 0 : 880;

  // images that fail to load fall back to a placeholder so the layout never breaks
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fallback) {
      t.dataset.fallback = '1';
      t.src = 'images/placeholder.jpg';
    }
  }, true);

  /* ------------------------------ page turning ----------------------- */
  function refreshChrome() {
    tabs.forEach(function (t, i) { t.classList.toggle('current', i === cur); t.setAttribute('aria-current', i === cur ? 'page' : 'false'); });
    prevBtn.hidden = cur === 0;
    nextBtn.hidden = cur === pages.length - 1;
  }
  function showFirst(n) {
    pages.forEach(function (p) { p.classList.remove('active', 'turn-in', 'turn-out'); });
    cur = n;
    pages[n].classList.add('active');
    refreshChrome();
  }
  function goTo(n) {
    if (n === cur || busy || n < 0 || n >= pages.length) return;
    var from = pages[cur], to = pages[n], forward = n > cur;
    busy = true;
    to.scrollTop = 0;
    var sc = $('.page-scroll', to); if (sc) sc.scrollTop = 0;
    to.classList.add('active');
    if (forward) { to.style.zIndex = 1; from.classList.add('turn-out'); }
    else { from.style.zIndex = 1; to.classList.add('turn-in'); }
    cur = n;
    refreshChrome();
    setTimeout(function () {
      from.classList.remove('active', 'turn-out'); from.style.zIndex = '';
      to.classList.remove('turn-in'); to.style.zIndex = '';
      busy = false;
    }, TURN_MS);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { goTo(+t.dataset.go); }); });
  prevBtn.addEventListener('click', function () { goTo(cur - 1); });
  nextBtn.addEventListener('click', function () { goTo(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeOverlay(); return; }
    if (!$('#stage-book').classList.contains('show') || $('#overlay').classList.contains('show')) return;
    if (e.key === 'ArrowRight') goTo(cur + 1);
    if (e.key === 'ArrowLeft') goTo(cur - 1);
  });

  /* ------------------------------ opening the card ------------------- */
  var card = $('#card'), scene = $('#scene'), stageCard = $('#stage-card'), stageBook = $('#stage-book');
  var opened = false, transitioned = false, timer;

  function enterBook() {
    if (transitioned) return;
    transitioned = true;
    clearTimeout(timer);
    stageCard.classList.add('leave');
    stageBook.classList.add('show');
    showFirst(0);
    setTimeout(function () { stageCard.style.display = 'none'; }, 1300);
  }
  function openCard() {
    if (opened) { enterBook(); return; }   // a second tap skips the wait
    opened = true;
    card.classList.add('open');
    scene.classList.add('opened');
    startMusicFromGesture();
    timer = setTimeout(enterBook, reduceMotion ? 300 : 4300);
  }
  card.addEventListener('click', openCard);
  $('#open-btn').addEventListener('click', openCard);
  card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); } });

  if (/[?&#]skip/.test(location.search + location.hash)) {
    stageCard.style.display = 'none';
    stageBook.classList.add('show');
    stageBook.style.transition = 'none';
    transitioned = true;
    showFirst(0);
  }

  /* ------------------------------ overlay (notes + photo viewer) ----- */
  var overlay = $('#overlay'), lastFocus = null, viewing = -1;
  function openOverlay(html) {
    lastFocus = document.activeElement;
    overlay.innerHTML = '<div class="ov-backdrop" data-close></div>' + html;
    overlay.classList.add('show');
    var c = $('.ov-close', overlay); if (c) c.focus();
  }
  function closeOverlay() {
    if (!overlay.classList.contains('show')) return;
    overlay.classList.remove('show');
    overlay.innerHTML = '';
    viewing = -1;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  overlay.addEventListener('click', function (e) {
    if (e.target.hasAttribute('data-close') || e.target.classList.contains('ov-close')) closeOverlay();
    var a = e.target.closest('[data-step]');
    if (a) showPhoto(viewing + (+a.dataset.step));
  });
  function noteCard(title, text) {
    openOverlay('<div class="ov-card paper ov-note"><button class="ov-close">close</button><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div>');
  }
  function showPhoto(i) {
    var photos = C.memories.photos || [];
    if (i < 0 || i >= photos.length) return;
    var p = photos[i], wasOpen = viewing > -1;
    viewing = i;
    var sub = [p.where, p.when].filter(Boolean).join(' · ');
    var html = '<div class="ov-card ov-photo">' +
      '<button class="ov-arrow" data-step="-1" aria-label="Previous photo" ' + (i === 0 ? 'style="visibility:hidden"' : '') + '>&lsaquo;</button>' +
      '<figure class="polaroid ' + (i % 3 === 1 ? 'print' : '') + '">' +
        '<button class="ov-close">close</button>' +
        '<i class="tape ' + pick(tapeColors, i, 4) + '"></i>' +
        '<div class="ph"><img src="' + esc(p.src) + '" alt="' + esc(p.title) + '"></div>' +
        '<figcaption><span class="cap">' + esc(p.title) + '</span><span class="sub">' + esc(sub) + '</span>' +
        (p.why ? '<p class="why">' + esc(p.why) + '</p>' : '') + '</figcaption></figure>' +
      '<button class="ov-arrow" data-step="1" aria-label="Next photo" ' + (i === photos.length - 1 ? 'style="visibility:hidden"' : '') + '>&rsaquo;</button></div>';
    if (wasOpen) { overlay.innerHTML = '<div class="ov-backdrop" data-close></div>' + html; } else { openOverlay(html); }
  }

  /* ------------------------------ interactions ----------------------- */
  var book = $('#stage-book');

  // photos -> viewer
  book.addEventListener('click', function (e) {
    var ph = e.target.closest('[data-photo]');
    if (ph) showPhoto(+ph.dataset.photo);
  });
  book.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var ph = e.target.closest && e.target.closest('[data-photo]');
    if (ph) { e.preventDefault(); showPhoto(+ph.dataset.photo); }
  });

  // envelopes
  book.addEventListener('click', function (e) {
    var env = e.target.closest('.envelope');
    if (!env) return;
    var data = (C.surprises.envelopes || [])[+env.dataset.env];
    if (!data) return;
    env.classList.add('open');
    setTimeout(function () { noteCard(data.label, data.message); }, reduceMotion ? 0 : 750);
  });

  // hidden flower
  book.addEventListener('click', function (e) {
    if (e.target.closest('#hidden-spot')) { petalShower(26); noteCard(C.hidden.title, C.hidden.text); }
  });

  // special message
  book.addEventListener('click', function (e) {
    var b = e.target.closest('#special-btn');
    if (!b) return;
    var r = $('#reveal');
    if (!r.classList.contains('show')) {
      r.classList.add('show');
      petalShower(30);
      setTimeout(function () { r.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }, 350);
    } else { r.classList.remove('show'); }
  });

  // read it again
  book.addEventListener('click', function (e) {
    if (e.target.closest('#again')) {
      goTo(0);
    }
  });

  /* ------------------------------ little hearts & petals ------------- */
  var heartColors = ['#c98b8b', '#a8585f', '#d9a0a4', '#9c3a3a', '#d6a46c'];
  function floatIt(x, y) {
    var n = 3;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('div');
      s.className = 'float-it';
      s.innerHTML = '<svg aria-hidden="true"><use href="#' + (Math.random() < .6 ? 'heart' : 'flower') + '"/></svg>';
      s.style.left = (x + (Math.random() - .5) * 26) + 'px';
      s.style.top = (y + (Math.random() - .5) * 16) + 'px';
      s.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
      s.style.setProperty('--s', (14 + Math.random() * 14).toFixed(0) + 'px');
      s.style.setProperty('--dx', ((Math.random() - .5) * 70).toFixed(0) + 'px');
      s.style.setProperty('--rot', ((Math.random() - .5) * 60).toFixed(0) + 'deg');
      s.style.animationDelay = (i * 0.08) + 's';
      $('#fx').appendChild(s);
      s.addEventListener('animationend', function () { this.remove(); });
    }
  }
  document.addEventListener('pointerdown', function (e) {
    if (!stageBook.classList.contains('show')) return;
    if (e.target.closest('button, .polaroid, .envelope, #overlay, .tab')) return;
    if (!e.target.closest('.book-wrap')) return;
    floatIt(e.clientX, e.clientY);
  });

  function petalShower(count) {
    if (reduceMotion) return;
    var fx = $('#fx');
    for (var i = 0; i < count; i++) {
      var p = document.createElement('i');
      p.className = 'petal';
      p.style.left = (Math.random() * 100) + '%';
      p.style.setProperty('--dx', ((Math.random() - .5) * 160).toFixed(0) + 'px');
      p.style.setProperty('--dur', (4 + Math.random() * 4).toFixed(1) + 's');
      p.style.setProperty('--del', (Math.random() * 1.2).toFixed(2) + 's');
      p.style.setProperty('--pc', heartColors[Math.floor(Math.random() * heartColors.length)]);
      p.style.animationIterationCount = '1';
      p.style.animationFillMode = 'both';
      fx.appendChild(p);
      p.addEventListener('animationend', function () { this.remove(); });
    }
  }

  /* ------------------------------ music ------------------------------ */
  var audio = null, musicBtn = null;
  (function setupMusic() {
    var M = C.music;
    if (!M || !M.file) return;
    audio = new Audio(M.file);
    audio.loop = true; audio.volume = 0.6; audio.preload = 'none';
    musicBtn = document.createElement('button');
    musicBtn.className = 'music visible';
    musicBtn.setAttribute('aria-label', 'Play or pause our song');
    musicBtn.title = 'Play / pause our song';
    musicBtn.innerHTML = sym('heart');
    document.body.appendChild(musicBtn);
    musicBtn.addEventListener('click', function () {
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
    });
    audio.addEventListener('play', function () { musicBtn.classList.add('playing'); });
    audio.addEventListener('pause', function () { musicBtn.classList.remove('playing'); });
    audio.addEventListener('error', function () { musicBtn.title = 'Music file not found. Check the path in js/config.js'; musicBtn.style.opacity = .35; });
  })();
  function startMusicFromGesture() {
    if (audio && C.music.startWhenCardOpens) audio.play().catch(function () {});
  }

})();
