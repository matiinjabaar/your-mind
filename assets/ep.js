/* DON'T TRUST YOUR MIND — shared episode engine.
   Each episode page calls DTYM.run({...}) with its own text and experiment. */
(function () {
  'use strict';

  var root = document.documentElement;
  var LKEY = 'dtym-lang', FKEY = 'dtym-done';
  var TOTAL = 10;

  var TITLES = {
    ar: ['العمى غير المرئي', 'الذاكرة الكاذبة', 'وهم الحقيقة', 'تأثير القطيع', 'خداع الثقة', 'فخ الانتباه', 'وهم السيطرة', 'تأثير التوقعات', 'التحيز التأكيدي', 'من أنت دون ذاكرتك؟'],
    ku: ['کۆرەیا نەدیار', 'بیرهاتنا درەو', 'وەهما ڕاستییێ', 'کارتێکرنا کۆمێ', 'خاپاندنا باوەرییێ', 'داڤا بەرچاڤگرتنێ', 'وەهما کۆنتڕۆلێ', 'کارتێکرنا پێشبینیان', 'لایەنگیریا پشتڕاستکرنێ', 'تو کییی بێی بیرهاتنێن خۆ؟'],
    en: ['INVISIBLE BLINDNESS', 'FALSE MEMORY', 'THE ILLUSION OF TRUTH', 'THE HERD EFFECT', 'THE CONFIDENCE TRAP', 'THE ATTENTION TRAP', 'THE ILLUSION OF CONTROL', 'THE POWER OF EXPECTATION', 'CONFIRMATION BIAS', 'WHO ARE YOU WITHOUT YOUR MEMORIES?']
  };

  var BASE = {
    ar: {
      'skip': 'تخطَّ إلى المحتوى', 'back': 'الرئيسية', 'back.aria': 'العودة إلى الصفحة الرئيسية', 'lang.group': 'اللغة',
      'toast.lang': 'تم تغيير اللغة إلى العربية',
      'ep.of': 'الحلقة {n} من 10', 'btn.start': 'ابدأ التجربة', 'next': 'التالي', 'see': 'اكشف ما حدث',
      'to.explain': 'فسّر لي ما حدث', 'to.end': 'النهاية',
      'ex.title': 'ماذا حدث في عقلك؟', 'who.k': 'من اكتشف هذا؟',
      'note': 'تجربة توعوية وترفيهية، وليست اختباراً علمياً ولا تشخيصاً نفسياً.',
      'end.kicker': 'الخلاصة', 'reveal.kicker': 'المفاجأة',
      'share.ph': 'اكتب جوابك هنا…',
      'share.btn': 'شارك السؤال مع صديق', 'copied': 'تم النسخ. أرسله لمن تثق بعقله.',
      'share.text': 'سؤال من «لا تثق بعقلك»: {q}',
      'next.ep': 'الحلقة التالية: {t}', 'home': 'العودة إلى الرئيسية', 'restart': 'أعد التجربة',
    },
    ku: {
      'skip': 'بچە بۆ ناڤەڕۆکێ', 'back': 'لاپەڕێ سەرەکی', 'back.aria': 'بزڤڕە بۆ لاپەڕێ سەرەکی', 'lang.group': 'زمان',
      'toast.lang': 'زمان هاتە گوهۆڕین بۆ بادینی',
      'ep.of': 'بەشا {n} ژ 10', 'btn.start': 'دەست ب ئەزموونێ بکە', 'next': 'پاشتر', 'see': 'ئاشکەرا بکە کا چ چێبوو',
      'to.explain': 'بۆ من ڕوون بکە کا چ چێبوو', 'to.end': 'دویماهی',
      'ex.title': 'د مێشکێ تە دا چ چێبوو؟', 'who.k': 'کێ ئەڤە دیت؟',
      'note': 'ئەڤە ئەزموونەکا ڤێرکرنێ و ڕابواردنێیە، نە تاقیکرنەکا زانستییە و نە دەستنیشانکرنەکا دەروونییە.',
      'end.kicker': 'کورتی', 'reveal.kicker': 'سەرسوڕمان',
      'share.ph': 'بەرسڤا خۆ ل ڤێرە بنڤیسە…',
      'share.btn': 'پسیارێ دگەل هەڤالەکی پارڤە بکە', 'copied': 'هاتە کۆپیکرن. بۆ وی بفرێکە یێ تو باوەری ب مێشکێ وی هەی.',
      'share.text': 'پسیارەک ژ «باوەری ب مێشکێ خۆ نەکە»: {q}',
      'next.ep': 'بەشا پاشتر: {t}', 'home': 'بزڤڕە بۆ لاپەڕێ سەرەکی', 'restart': 'ئەزموونێ دوبارە بکە',
    },
    en: {
      'skip': 'Skip to content', 'back': 'HOME', 'back.aria': 'Back to the home page', 'lang.group': 'Language',
      'toast.lang': 'Language changed to English',
      'ep.of': 'EPISODE {n} OF 10', 'btn.start': 'START THE EXPERIMENT', 'next': 'NEXT', 'see': 'SEE WHAT HAPPENED',
      'to.explain': 'EXPLAIN WHAT HAPPENED', 'to.end': 'THE END',
      'ex.title': 'WHAT HAPPENED IN YOUR MIND?', 'who.k': 'WHO DISCOVERED THIS?',
      'note': 'An educational and entertaining experience. It is not a scientific test or a psychological diagnosis.',
      'end.kicker': 'THE TAKEAWAY', 'reveal.kicker': 'THE REVEAL',
      'share.ph': 'Write your answer here…',
      'share.btn': 'SHARE THE QUESTION', 'copied': 'Copied. Send it to someone whose mind you trust.',
      'share.text': 'A question from “Don’t Trust Your Mind”: {q}',
      'next.ep': 'NEXT EPISODE: {t}', 'home': 'BACK TO HOME', 'restart': 'RESTART',
    }
  };

  /* ---------- finished episodes (shown as ticks on index.html) ---------- */
  function frags() { try { return JSON.parse(localStorage.getItem(FKEY) || '[]'); } catch (e) { return []; } }
  function award(n) {
    var f = frags();
    if (f.indexOf(n) < 0) { f.push(n); try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch (e) {} }
    return f;
  }
  var DTYM = window.DTYM = { TITLES: TITLES, frags: frags, award: award };

  /* ---------- optional: send an answer to the creator (Google Form) ----------
     Fill FORM.action and the three entry ids from the form's pre-filled link.
     While action is empty, the send button is not shown at all. */
  var FORM = { action: 'https://docs.google.com/forms/d/e/1FAIpQLSeWjkxJOjgKL-hRE9lnUsPt3eFmTVoUA-z5iZhlc7Dx5nJD7g/formResponse', ep: 'entry.1724847112', q: 'entry.762273489', a: 'entry.297236014' };
  var SEND = {
    ar: { btn: 'أرسل جوابك إلى صاحب المشروع', note: 'بدون اسمك. صاحب المشروع يقرأ كل الأجوبة دون أن يعرف هويتك.', empty: 'اكتب جوابك أولاً.', ok: 'وصل جوابك. شكراً لأنك فكّرت.', fail: 'لم يُرسل الجواب. تحقّق من الإنترنت وحاول مرة أخرى.' },
    ku: { btn: 'بەرسڤا خۆ بۆ خودانێ پرۆژەی بفرێکە', note: 'بێی ناڤێ تە. خودانێ پرۆژەی هەمی بەرسڤان دخوینیت بێی کو بزانیت تو کیی.', empty: 'پێشی بەرسڤا خۆ بنڤیسە.', ok: 'بەرسڤا تە گەهشت. سوپاس کو تە هزر کر.', fail: 'بەرسڤ نەهاتە فرێکرن. ئینتەرنێتێ پشکنە و دووبارە هەول بدە.' },
    en: { btn: 'SEND YOUR ANSWER TO THE CREATOR', note: 'Without your name. The creator reads every answer without knowing who you are.', empty: 'Write your answer first.', ok: 'Your answer arrived. Thank you for thinking.', fail: 'Not sent. Check your connection and try again.' }
  };
  /* o: { ep, textarea, question: fn() -> text, toast: fn(text) } ; returns an element or null */
  DTYM.sendBox = function (o) {
    if (!FORM.action) { return null; }
    var L = function () { return SEND[document.documentElement.lang] || SEND.ar; };
    var wrap = document.createElement('div'); wrap.className = 'send-box';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn';
    var note = document.createElement('p'); note.className = 'send-note';
    var paint = function () { if (!b.disabled || b.dataset.sent !== '1') { b.textContent = L().btn; } note.textContent = b.dataset.sent === '1' ? L().ok : L().note; };
    paint(); wrap.appendChild(b); wrap.appendChild(note);
    b.addEventListener('click', function () {
      var a = o.textarea.value.trim();
      if (!a) { o.toast(L().empty); o.textarea.focus(); return; }
      var body = new URLSearchParams();
      body.append(FORM.ep, String(o.ep)); body.append(FORM.q, o.question()); body.append(FORM.a, a.slice(0, 2000));
      b.disabled = true;
      fetch(FORM.action, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
        b.dataset.sent = '1'; b.textContent = '✓'; o.textarea.readOnly = true; paint(); o.toast(L().ok);
      }).catch(function () { b.disabled = false; o.toast(L().fail); });
    });
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return wrap;
  };

  /* =================================================================== */
  DTYM.run = function (EP) {
    var I18N = { ar: {}, ku: {}, en: {} };
    ['ar', 'ku', 'en'].forEach(function (l) {
      var k; for (k in BASE[l]) { I18N[l][k] = BASE[l][k]; }
      for (k in (EP.i18n[l] || {})) { I18N[l][k] = EP.i18n[l][k]; }
    });
    var lang = I18N[root.lang] ? root.lang : 'ar';
    var timers = [], loops = [], toastTimer = null;
    var S = {};

    function t(k, v) {
      var s = I18N[lang][k]; if (s === undefined) { s = I18N.ar[k]; } if (s === undefined) { return k; }
      return v ? s.replace(/\{(\w+)\}/g, function (_, x) { return v[x] !== undefined ? (typeof v[x] === 'object' ? t(v[x].k, v[x].v) : v[x]) : ''; }) : s;
    }
    function render(n) {
      var k = n.getAttribute('data-i18n'), v = n.getAttribute('data-v');
      n.textContent = t(k, v ? JSON.parse(v) : null);
    }
    function h(tag, a) {
      var e = document.createElement(tag);
      if (a) { for (var k in a) {
        if (a[k] === undefined || a[k] === null) { continue; }
        if (k === 'class') { e.className = a[k]; }
        else if (k === 'text') { e.textContent = a[k]; }
        else if (k === 'html') { e.innerHTML = a[k]; }
        else if (k === 'on') { e.addEventListener('click', a[k]); }
        else if (k === 't') { e.setAttribute('data-i18n', a[k]); }
        else if (k === 'v') { e.setAttribute('data-v', JSON.stringify(a[k])); }
        else if (k === 'style') { e.style.cssText = a[k]; }
        else { e.setAttribute(k, a[k]); }
      } }
      for (var i = 2; i < arguments.length; i++) { var c = arguments[i]; if (c) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); } }
      if (e.hasAttribute('data-i18n')) { render(e); }
      return e;
    }
    function T(tag, key, vars, cls) { return h(tag, { t: key, v: vars || undefined, 'class': cls || undefined }); }

    function applyLang(l, persist, announce) {
      lang = I18N[l] ? l : 'ar';
      root.lang = lang; root.dir = lang === 'en' ? 'ltr' : 'rtl';
      var ns = document.querySelectorAll('[data-i18n]'); for (var i = 0; i < ns.length; i++) { render(ns[i]); }
      var as = document.querySelectorAll('[data-i18n-aria]'); for (var j = 0; j < as.length; j++) { as[j].setAttribute('aria-label', t(as[j].getAttribute('data-i18n-aria'))); }
      document.title = t('ep.of', { n: pad(EP.n) }) + ' — ' + TITLES[lang][EP.n - 1] + ' — DON’T TRUST YOUR MIND';
      var bs = document.querySelectorAll('#lang button');
      for (var b = 0; b < bs.length; b++) { bs[b].setAttribute('aria-pressed', bs[b].getAttribute('data-lang') === lang ? 'true' : 'false'); }
      if (persist) { try { localStorage.setItem(LKEY, lang); } catch (e) {} }
      if (announce) { toast(t('toast.lang')); }
      if (EP.onLang) { EP.onLang(C); }
    }
    function toast(s) {
      var el = document.getElementById('toast'); el.textContent = s; el.classList.add('is-show');
      clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2600);
    }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------- shell ---------- */
    document.body.innerHTML =
      '<a class="skip" href="#main" data-i18n="skip"></a>' +
      '<header class="bar"><div class="wrap bar-in">' +
        '<a class="back" href="index.html#episodes" data-i18n-aria="back.aria"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M16 9H3M8 4L3 9l5 5"/></svg><span data-i18n="back"></span></a>' +
        '<div class="lang" id="lang" role="group" data-i18n-aria="lang.group">' +
          '<button type="button" data-lang="ar" lang="ar">العربية</button><button type="button" data-lang="ku" lang="ku">بادینی</button><button type="button" data-lang="en" lang="en">EN</button>' +
        '</div></div><div class="progress" aria-hidden="true"><i id="prog"></i></div></header>' +
      '<main id="main"><section class="stage is-active" id="stage"><div class="wrap" id="run"></div></section></main>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    var bs = document.querySelectorAll('#lang button');
    for (var b = 0; b < bs.length; b++) { bs[b].addEventListener('click', function () { var l = this.getAttribute('data-lang'); if (l !== lang) { applyLang(l, true, true); } }); }
    var run = document.getElementById('run'), stage = document.getElementById('stage');

    function clearTimers() {
      timers.forEach(clearTimeout); timers = [];
      loops.forEach(function (f) { f.dead = true; }); loops = [];
    }
    function screen(center) {
      clearTimers();
      run.innerHTML = '';
      run.className = 'wrap screen' + (center ? ' center' : '');
      stage.id = 'stage'; void run.offsetWidth;
      window.scrollTo(0, 0);
      return run;
    }
    function focus() { var hd = run.querySelector('h1,h2'); if (hd) { hd.setAttribute('tabindex', '-1'); try { hd.focus({ preventScroll: true }); } catch (e) {} } }

    /* ---------- flow ---------- */
    var queue = [], qi = -1;
    queue.push(intro);
    (EP.steps || []).forEach(function (f) { queue.push(f); });
    (EP.reveal || []).forEach(function (f, i) { queue.push(function (c) { c.revealIndex = i; f(c); }); });
    queue.push(explain);
    queue.push(end);
    function next() {
      qi++;
      document.getElementById('prog').style.width = Math.round(100 * qi / (queue.length - 1)) + '%';
      queue[qi](C);
      focus();
    }

    var C = {
      S: S, t: t, h: h, T: T, toast: toast, next: next, screen: screen, lang: function () { return lang; },
      wait: function (ms, f) { var id = setTimeout(f, ms); timers.push(id); return id; },
      loop: function (f) { var o = { dead: false }; loops.push(o); var last = null;
        (function fr(ts) { if (o.dead) { return; } if (last === null) { last = ts; } var dt = Math.min((ts - last) / 1000, .1); last = ts; if (f(dt, ts) === false) { o.dead = true; return; } requestAnimationFrame(fr); })(performance.now());
        return o; },
      btn: function (key, fn, cls, vars) { return h('button', { type: 'button', 'class': cls || 'btn', t: key, v: vars, on: fn }); },
      kicker: function (key, vars) { return T('p', key, vars, 'kicker'); },
      title: function (key, vars, big) { return T('h2', key, vars, (big ? 'h1' : 'h2') + ' display round-title'); },
      /* options: [{v, k, vars}] ; cb(value, button) */
      choice: function (opts, cb, o) {
        o = o || {};
        var box = h('div', { 'class': 'opts' + (o.grid ? ' grid2' : '') });
        opts.forEach(function (op) {
          var bt = h('button', { type: 'button', 'class': 'opt' + (o.multi ? ' tick' : ''), 'aria-pressed': 'false', t: op.k, v: op.vars });
          if (op.text !== undefined) { bt.removeAttribute('data-i18n'); bt.textContent = op.text; }
          bt.addEventListener('click', function () {
            if (o.multi) { bt.setAttribute('aria-pressed', bt.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }
            else { var all = box.querySelectorAll('.opt'); for (var i = 0; i < all.length; i++) { all[i].setAttribute('aria-pressed', all[i] === bt ? 'true' : 'false'); } }
            cb(op.v, bt, box);
          });
          bt._v = op.v;
          box.appendChild(bt);
        });
        box.selected = function () { var r = []; var all = box.querySelectorAll('.opt'); for (var i = 0; i < all.length; i++) { if (all[i].getAttribute('aria-pressed') === 'true') { r.push(all[i]._v); } } return r; };
        return box;
      },
      /* 1..6 agreement scale */
      scale: function (cb, lo, hi) {
        var wrap = h('div');
        var row = h('div', { 'class': 'scale' });
        for (var i = 1; i <= 6; i++) { (function (v) {
          row.appendChild(h('button', { type: 'button', 'aria-pressed': 'false', text: String(v), on: function () {
            var all = row.querySelectorAll('button'); for (var j = 0; j < all.length; j++) { all[j].setAttribute('aria-pressed', all[j] === this ? 'true' : 'false'); }
            cb(v);
          } }));
        })(i); }
        wrap.appendChild(row);
        var lab = h('div', { 'class': 'scale-l', style: 'direction:ltr' }, T('span', lo), T('span', hi));
        wrap.appendChild(lab);
        return wrap;
      },
      stat: function (val, key, vars, red) { return h('div', { 'class': 'stat' }, h('b', { text: String(val), 'class': red ? 'red' : '' }), T('span', key, vars)); },
      bar: function (key, vars, pct, gray) {
        var i = h('i', { 'class': gray ? 'gray' : '' }); setTimeout(function () { i.style.width = Math.max(2, Math.min(100, pct)) + '%'; }, 60);
        return h('div', { 'class': 'barrow' }, T('span', key, vars), i);
      }
    };

    /* ---------- intro ---------- */
    function intro(c) {
      var r = screen(true);
      r.appendChild(c.kicker('ep.of', { n: pad(EP.n) }));
      r.appendChild(h('div', { html: '<svg class="eye" viewBox="-60 -60 120 120" aria-hidden="true"><circle class="r1" r="56"/><circle class="r2" r="42"/><circle class="r3" r="26"/><circle class="p" r="11"/></svg>' }).firstChild);
      r.appendChild(T('p', 'ep.name', { x: TITLES[lang][EP.n - 1] }, 'muted'));
      r.lastChild.setAttribute('data-i18n', 'ep.name');
      r.appendChild(T('h1', 'intro.title', null, 'h1 display'));
      r.appendChild(h('div', { 'class': 'rule', 'aria-hidden': 'true' }));
      r.appendChild(T('p', 'intro.text', null, 'lead'));
      r.appendChild(c.btn('btn.start', next));
      r.appendChild(T('p', 'note', null, 'note'));
    }
    ['ar', 'ku', 'en'].forEach(function (l) { I18N[l]['ep.name'] = '{x}'; });
    /* keep the episode name in sync with language */
    var oldOnLang = EP.onLang;
    EP.onLang = function (c) {
      var n = document.querySelectorAll('[data-i18n="ep.name"]');
      for (var i = 0; i < n.length; i++) { n[i].textContent = TITLES[lang][EP.n - 1]; }
      if (oldOnLang) { oldOnLang(c); }
    };

    /* ---------- explain ---------- */
    function explain(c) {
      var r = screen(false);
      r.appendChild(c.title('ex.title'));
      (EP.explain(c) || []).forEach(function (cd) {
        var card = h('div', { 'class': 'card' }, T('h3', cd.t, null, 'display'), T('p', cd.b));
        if (cd.you) { card.appendChild(T('p', cd.you, cd.vars, 'you')); }
        r.appendChild(card);
      });
      if (EP.who) {
        r.appendChild(h('div', { 'class': 'who' }, T('h3', 'who.k', null, 'display'), T('p', EP.who)));
      }
      r.appendChild(T('p', 'ex.sum', null, 'lead sum'));
      r.appendChild(c.btn('to.end', next));
    }

    /* ---------- end ---------- */
    function end(c) {
      var r = screen(true);
      r.appendChild(c.kicker('end.kicker'));
      r.appendChild(T('h2', 'end.title', null, 'h1 display end-title'));
      var res = EP.end ? EP.end(c) : null;
      if (res) { r.appendChild(T('p', res.k, res.v, 'lead')); }
      r.appendChild(h('div', { 'class': 'rule', 'aria-hidden': 'true' }));
      r.appendChild(T('p', 'end.q', null, 'end-q'));

      var ta = h('textarea', { 'data-i18n-aria': 'share.ph' });
      ta.setAttribute('aria-label', t('share.ph')); ta.placeholder = t('share.ph');
      var box = h('div', { 'class': 'share-box' }, ta,
        c.btn('share.btn', function () {
          var txt = t('share.text', { q: t('end.q') }) + (ta.value.trim() ? '\n— ' + ta.value.trim() : '') + '\n' + location.href.split('#')[0];
          if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); }
          else if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); }); }
        }, 'btn-ghost'));
      var send = DTYM.sendBox({ ep: EP.n, textarea: ta, question: function () { return t('end.q'); }, toast: toast });
      if (send) { box.insertBefore(send, box.children[1]); }
      r.appendChild(box);

      award(EP.n);

      var acts = h('div', { 'class': 'end-actions' });
      if (EP.n < TOTAL) {
        var nx = h('a', { 'class': 'btn', href: 'episode-' + pad(EP.n + 1) + '.html' });
        var sp = h('span'); nx.appendChild(sp);
        var setNx = function () { sp.textContent = t('next.ep', { t: TITLES[lang][EP.n] }); };
        setNx(); var prev = EP.onLang; EP.onLang = function (cc) { setNx(); if (prev) { prev(cc); } };
        acts.appendChild(nx);
      }
      acts.appendChild(h('a', { 'class': 'btn-ghost', href: 'index.html#episodes', style: 'margin-top:32px', t: 'home' }));
      acts.appendChild(h('button', { type: 'button', 'class': 'btn-ghost', style: 'margin-top:32px', t: 'restart', on: function () { location.reload(); } }));
      r.appendChild(acts);
    }

    applyLang(lang, false, false);
    next();
  };

  /* A note for the curious ones who open the console. */
  try {
    console.log('%c◉ DON’T TRUST YOUR MIND', 'color:#B51224;font-size:20px;font-weight:bold');
    console.log('%cYou opened the console. Curious minds are the hardest to fool.', 'color:#858585;font-size:13px');
  } catch (e) {}
})();
