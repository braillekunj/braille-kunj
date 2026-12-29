/* Self voicing. The page speaks for itself; it does not depend on a screen reader. */
(function (global) {
  var S = {
    supported: !!(global.speechSynthesis && global.SpeechSynthesisUtterance),
    enabled: true,
    lang: 'en-IN',
    rate: 0.95,
    voices: [],
    unlocked: false,
    speaking: false,
    onend: null,
    _queue: [],
    _busy: false
  };

  function norm(t) { return String(t || '').toLowerCase().replace(/_/g, '-'); }

  function refresh() {
    if (!S.supported) return;
    try { S.voices = global.speechSynthesis.getVoices() || []; } catch (e) { S.voices = []; }
  }

  function pick(bcp) {
    var want = norm(bcp), base = want.split('-')[0], exact = null, loose = null, i, v, vl;
    for (i = 0; i < S.voices.length; i++) {
      v = S.voices[i]; vl = norm(v.lang);
      if (vl === want) { exact = v; break; }
      if (!loose && vl.split('-')[0] === base) loose = v;
    }
    return exact || loose || null;
  }

  S.refresh = refresh;
  S.setLang = function (bcp) { S.lang = bcp; };
  S.setEnabled = function (on) { S.enabled = !!on; if (!on) S.cancel(); };
  S.voiceFor = function (bcp) { return pick(bcp || S.lang); };
  S.hasLang = function (prefix) {
    var p = norm(prefix).split('-')[0], i;
    for (i = 0; i < S.voices.length; i++) if (norm(S.voices[i].lang).split('-')[0] === p) return true;
    return false;
  };
  S.voiceNames = function () {
    return S.voices.map(function (v) { return v.name + ' (' + v.lang + ')'; });
  };

  /* iOS Safari only speaks if the first utterance starts inside a real gesture.
     Prime with a nearly silent one; afterwards the session stays unlocked until the tab is hidden. */
  S.unlock = function () {
    if (!S.supported || S.unlocked) return;
    S.unlocked = true;
    try {
      var u = new global.SpeechSynthesisUtterance('.');
      u.volume = 0.01; u.rate = 1.4;
      u.onend = function () { S._primed = true; };
      global.speechSynthesis.speak(u);
      S._primed = true;
    } catch (e) {}
    refresh();
  };

  /* iOS drops the unlock when the page goes to the background: prime again on return. */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') { S.unlocked = false; refresh(); }
  });
  /* the first gesture of any kind primes it, whatever the learner touched */
  ['pointerup', 'touchend', 'click', 'keyup'].forEach(function (ev) {
    document.addEventListener(ev, function () { S.unlock(); }, { capture: true, passive: true });
  });

  /* iOS sometimes swallows the utterance that follows cancel(); a short beat fixes it. */
  S.speakAfterCancel = function (fn) { setTimeout(fn, 60); };

  S.cancel = function () {
    S._queue = []; S._busy = false; S.speaking = false;
    if (S.supported) { try { global.speechSynthesis.cancel(); } catch (e) {} }
  };

  function chunk(text) {
    /* no look-behind: older Safari fails to parse the file at all if it sees one */
    var out = [], parts = String(text).replace(/([.!?\u0964])\s+/g, '$1\u0001').split('\u0001'), i, s;
    for (i = 0; i < parts.length; i++) {
      s = parts[i].trim();
      if (!s) continue;
      while (s.length > 180) { out.push(s.slice(0, 180)); s = s.slice(180); }
      if (s) out.push(s);
    }
    return out.length ? out : [String(text)];
  }

  function pump() {
    if (!S.voices.length) refresh();
    if (S._busy || !S._queue.length) return;
    if (!S.enabled || !S.supported) { S._queue = []; return; }
    var item = S._queue.shift();
    var u = new global.SpeechSynthesisUtterance(item.text);
    var v = pick(item.lang || S.lang);
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = item.lang || S.lang; }
    u.rate = item.rate || S.rate;
    u.pitch = 1;
    u.onend = function () { S._busy = false; S.speaking = false; if (S.onend) { var f = S.onend; S.onend = null; f(); } pump(); };
    u.onerror = function () { S._busy = false; S.speaking = false; pump(); };
    S._busy = true; S.speaking = true;
    try { global.speechSynthesis.speak(u); } catch (e) { S._busy = false; S.speaking = false; }
  }

  /* speak(text, {lang, rate, onend, interrupt}) */
  S.say = function (text, opts) {
    opts = opts || {};
    if (!S.enabled || !S.supported || !text) { if (opts.onend) opts.onend(); return; }
    if (opts.interrupt) S.cancel();
    var parts = chunk(text), i;
    for (i = 0; i < parts.length; i++) S._queue.push({ text: parts[i], lang: opts.lang, rate: opts.rate });
    if (opts.onend) {
      var prev = S.onend;
      S.onend = function () { if (prev) prev(); opts.onend(); };
    }
    pump();
  };

  /* Speak in this very tick, inside the gesture that caused it. iOS refuses an utterance
     that leaves on a timer or after a cancel beat, so the commit path uses this one.
     cb(true) only when the utterance actually started; cb(false) when it was refused,
     so the caller can fall back to a live region instead of announcing twice. */
  S.sayUrgent = function (text, cb) {
    cb = cb || function () {};
    if (!S.enabled || !S.supported || !text) { cb(false); return; }
    if (S._busy) {                       /* stop the instruction that is still talking */
      try { global.speechSynthesis.cancel(); } catch (e) {}
      S._busy = false; S.speaking = false; S._queue = [];
    }
    var u = new global.SpeechSynthesisUtterance(text);
    var v = pick(S.lang);
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = S.lang; }
    u.rate = S.rate; u.pitch = 1;
    var answered = false;
    function answer(ok) { if (answered) return; answered = true; cb(ok); }
    u.onstart = function () { S._busy = true; S.speaking = true; answer(true); };
    u.onend = function () { S._busy = false; S.speaking = false; };
    u.onerror = function () { S._busy = false; S.speaking = false; answer(false); };
    S._busy = true; S.speaking = true;
    try { global.speechSynthesis.speak(u); } catch (e) { S._busy = false; S.speaking = false; answer(false); return; }
    /* a refused utterance often fires nothing at all */
    setTimeout(function () { answer(false); }, 500);
  };

  S.sayNow = function (text, opts) {
    opts = opts || {};
    if (!S.enabled || !S.supported || !text) { if (opts.onend) opts.onend(); return; }
    S.cancel();
    S.speakAfterCancel(function () { S.say(text, opts); });
  };

  if (S.supported) {
    refresh();
    try { global.speechSynthesis.addEventListener('voiceschanged', refresh); }
    catch (e) { global.speechSynthesis.onvoiceschanged = refresh; }
  }
  global.Speech = S;
})(window);
