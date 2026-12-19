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
      var duo = DTYM.duo.get(EP.n);
      if (duo) {
        var tn = h('p', { 'class': 'duo-turn' }); r.insertBefore(tn, r.children[1]);
        painted(function () { tn.textContent = xt('duo.turn', { a: duo.names[duo.turn] }); });
      }
      var start = c.btn('btn.start', next); r.appendChild(start);
      if (!duo) {
        var db = h('button', { type: 'button', 'class': 'btn-ghost duo-btn' }); r.appendChild(db);
        painted(function () { db.textContent = xt('duo.btn'); });
        db.addEventListener('click', function () {
          start.hidden = db.hidden = true;
          var f = DTYM.duoForm(function (names) {
            DTYM.duo.set({ ep: EP.n, names: names, turn: 0, res: [] });
            location.reload();
          }, function () { f.remove(); start.hidden = db.hidden = false; });
          r.insertBefore(f, db.nextSibling);
          f.querySelector('input').focus();
        });
      }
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
      award(EP.n);
      var duo = DTYM.duo.get(EP.n);
      if (duo) {
        /* friend mode: ask this player, then hand over or compare */
        var holder = h('div', { 'class': 'duo-end' }); r.appendChild(holder);
        holder.appendChild(DTYM.foolBox({ ep: EP.n, who: duo.names[duo.turn], save: duo.turn === 0, onPick: function (v) {
          duo.res[duo.turn] = v; DTYM.duo.set(duo);
          var old = holder.querySelector('.duo-next'); if (old) { old.remove(); }
          var nx = h('div', { 'class': 'duo-next' }); holder.appendChild(nx);
          if (duo.turn === 0) {
            var pp = h('p', { 'class': 'lead' }), go = h('button', { type: 'button', 'class': 'btn' });
            painted(function () { pp.textContent = xt('duo.pass', { b: duo.names[1] }); go.textContent = xt('duo.passbtn', { b: duo.names[1] }); });
            go.addEventListener('click', function () { duo.turn = 1; DTYM.duo.set(duo); location.reload(); });
            nx.appendChild(pp); nx.appendChild(go);
          } else {
            DTYM.duo.set(null);
            nx.appendChild(DTYM.duoResult(duo));
            var ag = h('button', { type: 'button', 'class': 'btn-ghost' });
            painted(function () { ag.textContent = xt('duo.again'); });
            ag.addEventListener('click', function () { DTYM.duo.set({ ep: EP.n, names: [duo.names[1], duo.names[0]], turn: 0, res: [] }); location.reload(); });
            nx.appendChild(ag);
          }
          nx.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } }));
        if (duo.turn === 0) { return; }
      } else {
        r.appendChild(DTYM.foolBox({ ep: EP.n }));
      }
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
      var vo = DTYM.voices(EP.n); if (vo) { r.appendChild(vo); }
      r.appendChild(DTYM.rateBox());
      var sl = DTYM.sumLink(); if (sl) { r.appendChild(sl); }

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


  /* =================================================================
     EXTRAS: "did your mind fool you?", answers from others, the final
     summary, and play-with-a-friend. Shared by every page.
     ================================================================= */
  var X = {
    ar: {
      'fool.q': 'بصراحة… هل خدعك عقلك في هذه الحلقة؟', 'fool.yes': 'نعم، خدعني', 'fool.no': 'لا، نجوت',
      'fool.saved': 'سُجّل على هاتفك فقط. حصيلتك تظهر بعد الحلقات العشر.',
      'voices.k': 'ماذا كتب غيرك', 'sum.link': 'أنهيت الحلقات العشر. شاهد حصيلتك',
      'duo.btn': 'جرّبها مع صديق',
      'duo.text': 'تلعبان على هذا الهاتف، كل واحد دوره. حين يأتي دور صديقك لا تنظر إلى الشاشة ولا تخبره بشيء.',
      'duo.n1': 'اسم اللاعب الأول', 'duo.n2': 'اسم اللاعب الثاني', 'duo.d1': 'اللاعب 1', 'duo.d2': 'اللاعب 2',
      'duo.priv': 'الأسماء تبقى على هذا الهاتف فقط، ولا تُرسل إلى أحد.', 'duo.go': 'ابدأ', 'duo.cancel': 'إلغاء',
      'duo.turn': 'دور {a}', 'duo.fool': '{a}، بصراحة… هل خدعك عقلك؟',
      'duo.pass': 'سلّم الهاتف إلى {b}. ولا تخبره بشيء!', 'duo.passbtn': 'أنا {b}، ابدأ دوري',
      'duo.res': 'النتيجة', 'duo.got': 'خُدع', 'duo.safe': 'نجا',
      'duo.both': 'عقلاكما خُدعا معاً. لا تثقا بهما.', 'duo.none': 'نجوتما معاً… أو هكذا يظن عقلاكما.',
      'duo.one': '{w} صمد هذه المرة. هل كان ذكاءً… أم حظاً؟', 'duo.again': 'جولة أخرى مع صديق'
    },
    ku: {
      'fool.q': 'ب ڕاستی… ئەرێ مێشکێ تە تو د ڤێ بەشێ دا خاپاندی؟', 'fool.yes': 'بەلێ، ئەز خاپاندم', 'fool.no': 'نە، ئەز ڕزگار بووم',
      'fool.saved': 'تنێ ل سەر مۆبایلا تە هاتە پاراستن. ئەنجامێ تە پشتی دە بەشان دیار دبیت.',
      'voices.k': 'خەلکێ دی چ نڤیسی', 'sum.link': 'تە هەر دە بەش ب دووماهی ئینان. ئەنجامێ خۆ ببینە',
      'duo.btn': 'دگەل هەڤالەکی تاقی بکە',
      'duo.text': 'هوین ل سەر ڤی مۆبایلی یاری دکەن، هەر ئێک ب نۆرەیا خۆ. دەمێ نۆرەیا هەڤالێ تە، سەحکە نەکە و چ تشتان بۆ نەبێژە.',
      'duo.n1': 'ناڤێ یاریکەرێ ئێکێ', 'duo.n2': 'ناڤێ یاریکەرێ دوویێ', 'duo.d1': 'یاریکەر 1', 'duo.d2': 'یاریکەر 2',
      'duo.priv': 'ناڤ تنێ ل سەر ڤی مۆبایلی دمینن و بۆ کەسێ نائێنە فرێکرن.', 'duo.go': 'دەستپێبکە', 'duo.cancel': 'هەلوەشاندن',
      'duo.turn': 'نۆرەیا {a}', 'duo.fool': '{a}، ب ڕاستی… ئەرێ مێشکێ تە تو خاپاندی؟',
      'duo.pass': 'مۆبایلێ بدە {b}. و چ تشتان بۆ نەبێژە!', 'duo.passbtn': 'ئەز {b}م، نۆرەیا من دەستپێبکە',
      'duo.res': 'ئەنجام', 'duo.got': 'هاتە خاپاندن', 'duo.safe': 'ڕزگار بوو',
      'duo.both': 'مێشکێ هەردووکان هوین خاپاندن. باوەریێ پێ نەکەن.', 'duo.none': 'هەردوو ڕزگار بوون… یان مێشکێ هەوە وەسا هزر دکەت.',
      'duo.one': '{w} ئەڤجارە خۆ ڕاگرت. ئەرێ ژیری بوو… یان بەخت؟', 'duo.again': 'گەڕەکا دی دگەل هەڤالەکی'
    },
    en: {
      'fool.q': 'Honestly… did your mind fool you in this episode?', 'fool.yes': 'YES, IT DID', 'fool.no': 'NO, I SURVIVED',
      'fool.saved': 'Saved on your phone only. Your summary appears after all ten episodes.',
      'voices.k': 'WHAT OTHERS WROTE', 'sum.link': 'YOU FINISHED ALL TEN. SEE YOUR SUMMARY',
      'duo.btn': 'PLAY WITH A FRIEND',
      'duo.text': 'You both play on this phone, one at a time. During your friend’s turn, don’t look and don’t tell them anything.',
      'duo.n1': 'First player’s name', 'duo.n2': 'Second player’s name', 'duo.d1': 'Player 1', 'duo.d2': 'Player 2',
      'duo.priv': 'Names stay on this phone only. They are never sent anywhere.', 'duo.go': 'START', 'duo.cancel': 'CANCEL',
      'duo.turn': '{a}’s turn', 'duo.fool': '{a}, honestly… did your mind fool you?',
      'duo.pass': 'Hand the phone to {b}. Don’t tell them anything!', 'duo.passbtn': 'I’M {b}, START MY TURN',
      'duo.res': 'THE RESULT', 'duo.got': 'fooled', 'duo.safe': 'survived',
      'duo.both': 'Both your minds were fooled. Don’t trust them.', 'duo.none': 'You both survived… or so your minds think.',
      'duo.one': '{w} held out this time. Was it smarts… or luck?', 'duo.again': 'ANOTHER ROUND WITH A FRIEND'
    }
  };
  function xl() { var l = document.documentElement.lang; return X[l] ? l : 'ar'; }
  function xt(k, v) { var s = X[xl()][k] || X.ar[k] || k; return v ? s.replace(/\{(\w+)\}/g, function (_, n) { return v[n] !== undefined ? v[n] : ''; }) : s; }
  function xe(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt !== undefined) { e.textContent = txt; } return e; }
  /* elements built here repaint themselves when the page language changes */
  var painters = [];
  function painted(f) { painters.push(f); f(); return f; }
  try { new MutationObserver(function () { painters.forEach(function (f) { f(); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); } catch (e) {}
  DTYM.xt = xt; DTYM.painted = painted;

  /* ---------- did your mind fool you? (stored per episode, this device only) ---------- */
  var FOOLKEY = 'dtym-fooled';
  function fooled() { try { return JSON.parse(localStorage.getItem(FOOLKEY) || '{}') || {}; } catch (e) { return {}; } }
  DTYM.fooled = fooled;
  /* o: { ep, who (optional name), save (default true), onPick(bool) } */
  DTYM.foolBox = function (o) {
    var box = xe('div', 'fool-box'), q = xe('p', 'fool-q'), row = xe('div', 'fool-row'), note = xe('p', 'send-note');
    var yes = xe('button', 'opt'), no = xe('button', 'opt'); yes.type = no.type = 'button';
    row.appendChild(yes); row.appendChild(no); box.appendChild(q); box.appendChild(row); box.appendChild(note);
    var saveIt = o.save !== false, prev = saveIt ? fooled()[o.ep] : undefined, picked = prev === undefined ? null : prev;
    painted(function () {
      q.textContent = o.who ? xt('duo.fool', { a: o.who }) : xt('fool.q');
      yes.textContent = xt('fool.yes'); no.textContent = xt('fool.no');
      note.textContent = picked !== null && saveIt ? xt('fool.saved') : '';
      yes.setAttribute('aria-pressed', picked === true ? 'true' : 'false'); no.setAttribute('aria-pressed', picked === false ? 'true' : 'false');
    });
    function pick(v) {
      picked = v;
      if (saveIt) { var f = fooled(); f[o.ep] = v; try { localStorage.setItem(FOOLKEY, JSON.stringify(f)); } catch (e) {} }
      painters.forEach(function (f) { f(); });
      if (o.onPick) { o.onPick(v); }
    }
    yes.addEventListener('click', function () { pick(true); }); no.addEventListener('click', function () { pick(false); });
    return box;
  };

  /* ---------- answers from others ----------
     Chosen by the creator from the form's responses. Add up to 3 per episode,
     exactly as people wrote them (no names). Empty list = section hidden. */
  var VOICES = {
    1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: []
  };
  DTYM.voices = function (ep) {
    var v = VOICES[ep] || []; if (!v.length) { return null; }
    var box = xe('div', 'voices'), k = xe('p', 'kicker'); box.appendChild(k);
    painted(function () { k.textContent = xt('voices.k'); });
    v.slice(0, 3).forEach(function (s) { var b = xe('blockquote', '', '«' + s + '»'); b.dir = 'auto'; box.appendChild(b); });
    return box;
  };

  /* ---------- link to the summary, once all ten are done ---------- */
  DTYM.sumLink = function () {
    if (frags().length < TOTAL) { return null; }
    var a = xe('a', 'btn sum-link'); a.href = 'summary.html';
    painted(function () { a.textContent = xt('sum.link') + (xl() === 'en' ? ' →' : ' ←'); });
    return a;
  };

  /* ---------- play with a friend (state lives in this tab only) ---------- */
  var DUOKEY = 'dtym-duo';
  DTYM.duo = {
    get: function (ep) { try { var d = JSON.parse(sessionStorage.getItem(DUOKEY) || 'null'); return d && d.ep === ep ? d : null; } catch (e) { return null; } },
    set: function (d) { try { if (d) { sessionStorage.setItem(DUOKEY, JSON.stringify(d)); } else { sessionStorage.removeItem(DUOKEY); } } catch (e) {} }
  };
  /* the setup form; onGo(names) */
  DTYM.duoForm = function (onGo, onCancel) {
    var box = xe('div', 'duo-form'), p = xe('p', 'lead'), i1 = xe('input'), i2 = xe('input'), pr = xe('p', 'send-note');
    var go = xe('button', 'btn'), cancel = xe('button', 'btn-ghost'); go.type = cancel.type = 'button';
    [i1, i2].forEach(function (i) { i.type = 'text'; i.maxLength = 24; i.autocomplete = 'off'; });
    painted(function () {
      p.textContent = xt('duo.text'); i1.placeholder = xt('duo.n1'); i2.placeholder = xt('duo.n2');
      i1.setAttribute('aria-label', xt('duo.n1')); i2.setAttribute('aria-label', xt('duo.n2'));
      pr.textContent = xt('duo.priv'); go.textContent = xt('duo.go'); cancel.textContent = xt('duo.cancel');
    });
    go.addEventListener('click', function () { onGo([i1.value.trim() || xt('duo.d1'), i2.value.trim() || xt('duo.d2')]); });
    cancel.addEventListener('click', onCancel);
    [p, i1, i2, pr, go, cancel].forEach(function (e) { box.appendChild(e); });
    return box;
  };
  /* the comparison card after both turns */
  DTYM.duoResult = function (d) {
    var box = xe('div', 'duo-res'), k = xe('p', 'kicker'), rows = xe('div', 'duo-rows'), v = xe('p', 'lead');
    box.appendChild(k); box.appendChild(rows); box.appendChild(v);
    painted(function () {
      k.textContent = xt('duo.res'); rows.textContent = '';
      d.names.forEach(function (n, i) {
        var r = xe('div', 'duo-row ' + (d.res[i] ? 'got' : 'safe'));
        r.appendChild(xe('b', '', n)); r.appendChild(xe('span', '', xt(d.res[i] ? 'duo.got' : 'duo.safe'))); rows.appendChild(r);
      });
      v.textContent = d.res[0] && d.res[1] ? xt('duo.both') : (!d.res[0] && !d.res[1] ? xt('duo.none') : xt('duo.one', { w: d.names[d.res[0] ? 1 : 0] }));
    });
    return box;
  };


  /* =================================================================
     RATINGS & REVIEWS. Stars go to a Google Form; the average is public.
     Written opinions appear only once the creator puts something in the
     "نشر" column of the linked sheet.
     ================================================================= */
  var RATE = {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSe38BX-5vWU6_rMaGdrMlKZYpMdfqbrUseEBUGwzfrEs87hSA/formResponse',
    stars: 'entry.1140204', text: 'entry.1745611771',
    /* only the approved sheet is published: column A = stars, B = opinion (empty unless approved) */
    pub: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRPZdP-6BjIKyBqKEvfRukX2ncJh2IL_lFrr5kfPFS1TxXk20sV7-QhGmSCQ6ERuuuKY8jFkn8SosAa/pub?gid=1861782739&single=true&output=csv'
  };
  var RX = {
    ar: { k: 'قيّم التجربة', q: 'كم نجمة تعطي «لا تثق بعقلك»؟', ph: 'رأيك في الموقع (اختياري)…', send: 'أرسل التقييم',
      pick: 'اختر عدد النجوم أولاً.', ok: 'شكراً! وصل تقييمك.', done: 'قيّمت الموقع بـ {s} من 5. شكراً لك.', fail: 'لم يُرسل. تحقّق من الإنترنت.',
      note: 'بدون اسمك. قد يظهر رأيك هنا للجميع بعد أن يراجعه صاحب المشروع.',
      avg: '{a} من 5 · {n} تقييم', none: 'كن أول من يقيّم.', say: 'ماذا يقول الناس', more: 'عرض المزيد ({n})', star: '{n} نجوم' },
    ku: { k: 'ئەزموونێ هەلسەنگینە', q: 'تو چەند ستێران ددەیە «باوەریێ ب مێشکێ خۆ نەکە»؟', ph: 'بۆچوونا تە (نە پێدڤییە)…', send: 'هەلسەنگاندنێ بفرێکە',
      pick: 'پێشی ژمارا ستێران هەلبژێرە.', ok: 'سوپاس! هەلسەنگاندنا تە گەهشت.', done: 'تە {s} ژ 5 دا. سوپاس.', fail: 'نەهاتە فرێکرن. ئینتەرنێتێ پشکنە.',
      note: 'بێی ناڤێ تە. بۆچوونا تە دبیت پشتی پێداچوونا خودانێ پرۆژەی بۆ هەمیان دیار ببیت.',
      avg: '{a} ژ 5 · {n} هەلسەنگاندن', none: 'ببە ئێکەم کەس کو هەلدسەنگینیت.', say: 'خەلک چ دبێژن', more: 'زێدەتر ببینە ({n})', star: '{n} ستێر' },
    en: { k: 'RATE THE EXPERIENCE', q: 'How many stars for “Don’t Trust Your Mind”?', ph: 'Your opinion (optional)…', send: 'SEND RATING',
      pick: 'Pick the stars first.', ok: 'Thank you! Your rating arrived.', done: 'You gave {s} of 5. Thank you.', fail: 'Not sent. Check your connection.',
      note: 'Without your name. Your opinion may appear here for everyone after the creator reviews it.',
      avg: '{a} of 5 · {n} ratings', none: 'Be the first to rate.', say: 'WHAT PEOPLE SAY', more: 'SHOW MORE ({n})', star: '{n} stars' }
  };
  function rt(k, v) { var s = (RX[xl()] || RX.ar)[k]; return v ? s.replace(/\{(\w+)\}/g, function (_, n) { return v[n] !== undefined ? v[n] : ''; }) : s; }
  var RKEY = 'dtym-rated';

  /* read the published sheet (CSV) once per page */
  function csv(t) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else { q = false; } } else { f += c; } }
      else if (c === '"') { q = true; } else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') { i++; } row.push(f); rows.push(row); row = []; f = ''; }
      else { f += c; }
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  var dataCache = null, dataWait = [];
  function data(cb) {
    if (dataCache) { return cb(dataCache); }
    dataWait.push(cb); if (dataWait.length > 1) { return; }
    var done = function (rows) {
      var n = 0, sum = 0, say = [];
      rows.forEach(function (r) {
        var v = parseFloat(String(r[0] || '').replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 1632; }));
        if (!(v >= 1 && v <= 5)) { return; }
        n++; sum += v; var o = String(r[1] || '').trim(); if (o) { say.push({ s: v, t: o }); }
      });
      dataCache = { n: n, avg: n ? Math.round(sum / n * 10) / 10 : 0, say: say.reverse() };
      dataWait.forEach(function (f) { f(dataCache); }); dataWait = [];
    };
    fetch(RATE.pub + '&t=' + Math.floor(Date.now() / 60000)).then(function (r) { return r.text(); }).then(function (t) { done(csv(t)); }).catch(function () { done([]); });
  }
  function stats(cb) { data(cb); }
  function starsLine(el) {
    stats(function (s) { painted(function () { el.textContent = s.n ? '★ ' + rt('avg', { a: s.avg, n: s.n }) : rt('none'); }); });
  }

  /* the rating box: stars + optional opinion + send */
  DTYM.rateBox = function () {
    var box = xe('div', 'rate-box'), k = xe('p', 'kicker'), q = xe('p', 'fool-q'), row = xe('div', 'stars'), avg = xe('p', 'rate-avg');
    var ta = xe('textarea'), send = xe('button', 'btn'), note = xe('p', 'send-note'); send.type = 'button'; ta.maxLength = 500;
    var prev = null; try { prev = JSON.parse(localStorage.getItem(RKEY) || 'null'); } catch (e) {}
    var pick = 0, btns = [];
    for (var i = 1; i <= 5; i++) { (function (v) {
      var b = xe('button', 'star', '★'); b.type = 'button';
      b.addEventListener('click', function () { if (prev) { return; } pick = v; paint(); });
      btns.push(b); row.appendChild(b);
    })(i); }
    function paint() {
      var s = prev ? prev.s : pick;
      k.textContent = rt('k'); q.textContent = rt('q'); ta.placeholder = rt('ph'); ta.setAttribute('aria-label', rt('ph')); send.textContent = rt('send');
      btns.forEach(function (b, i) { b.classList.toggle('on', i < s); b.setAttribute('aria-label', rt('star', { n: i + 1 })); b.setAttribute('aria-pressed', i < s ? 'true' : 'false'); b.disabled = !!prev; });
      ta.hidden = send.hidden = !!prev;
      note.textContent = prev ? rt('done', { s: prev.s }) : rt('note');
    }
    painted(paint);
    send.addEventListener('click', function () {
      if (!pick) { note.textContent = rt('pick'); return; }
      send.disabled = true;
      var body = new URLSearchParams(); body.append(RATE.stars, String(pick)); if (ta.value.trim()) { body.append(RATE.text, ta.value.trim()); }
      fetch(RATE.action, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
        prev = { s: pick }; try { localStorage.setItem(RKEY, JSON.stringify(prev)); } catch (e) {}
        dataCache = null; paint(); note.textContent = rt('ok');
      }).catch(function () { send.disabled = false; note.textContent = rt('fail'); });
    });
    [k, q, row, avg, ta, send, note].forEach(function (e) { box.appendChild(e); });
    starsLine(avg);
    return box;
  };

  /* public reviews: average + approved opinions */
  DTYM.reviews = function (into) {
    var k = xe('p', 'kicker'), avg = xe('p', 'rate-big'), list = xe('div', 'reviews');
    painted(function () { k.textContent = rt('say'); });
    into.appendChild(k); into.appendChild(avg); into.appendChild(list);
    starsLine(avg);
    data(function (d) {
      d.say.forEach(function (r, i) {
        var c = xe('blockquote'), s = xe('span', 'stars-sm', '★★★★★'.slice(0, Math.round(r.s))), p = xe('p', '', r.t);
        p.dir = 'auto'; c.appendChild(s); c.appendChild(p); if (i >= 3) { c.hidden = true; } list.appendChild(c);
      });
      if (d.say.length > 3) {
        var more = xe('button', 'btn-ghost rev-more'); more.type = 'button';
        painted(function () { more.textContent = rt('more', { n: d.say.length - 3 }); });
        more.addEventListener('click', function () {
          var h = list.querySelectorAll('blockquote[hidden]'); for (var i = 0; i < h.length; i++) { h[i].hidden = false; }
          more.remove(); if (h[0]) { h[0].setAttribute('tabindex', '-1'); h[0].focus(); }
        });
        into.appendChild(more);
      }
    });
  };

  /* A note for the curious ones who open the console. */
  try {
    console.log('%c◉ DON’T TRUST YOUR MIND', 'color:#B51224;font-size:20px;font-weight:bold');
    console.log('%cYou opened the console. Curious minds are the hardest to fool.', 'color:#858585;font-size:13px');
  } catch (e) {}
})();
