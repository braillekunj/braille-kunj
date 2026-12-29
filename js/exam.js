/* A scored check at the end, and the practice record it produces.
   The record says plainly what it is and what it is not. */
(function (global) {
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function pool(lang) {
    if (global.GameRoom) return global.GameRoom.pool(lang);
    return [];
  }

  function contractions() {
    var out = [];
    if (!global.LESSONS || !global.LESSONS.en) return out;
    global.LESSONS.en.forEach(function (l) {
      if (l.id.indexOf('g2') !== 0) return;
      l.steps.forEach(function (s) {
        if (s.type === 'learn') out.push({ ch: s.name.en, dots: s.dots });
      });
    });
    return out;
  }

  function buildQuestions(lang, n) {
    var p = pool(lang).slice();
    if (lang === 'en') p = p.concat(contractions());
    var out = [], i;
    for (i = p.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = p[i]; p[i] = p[j]; p[j] = t; }
    for (i = 0; i < n && i < p.length; i++) out.push(p[i]);
    return out;
  }

  function start(opts) {
    var h = opts.host;
    var lang = opts.lang;
    var questions = buildQuestions(lang, 20);
    var idx = 0, right = 0, wrong = 0, cur = null, answered = false;

    function ask() {
      cur = questions[idx];
      answered = false;
      h.status((idx + 1) + ' / ' + questions.length);
      h.prompt(lang === 'hi' ? cur.ch + ' लिखो' : 'Write ' + cur.ch);
      h.feedback('');
      h.hideCell();
      h.say(lang === 'hi' ? cur.ch + ' लिखो' : 'Write ' + cur.ch);
    }

    h.onCell = function (v) {
      if (answered) return;
      answered = true;
      if (v === cur.dots) right++; else wrong++;
      idx++;
      if (idx >= questions.length) return finish();
      setTimeout(ask, 150);
    };

    function finish() {
      h.stop();
      var total = questions.length;
      var pct = Math.round((right / total) * 100);
      var pass = pct >= 80;
      h.prompt(lang === 'hi' ? 'जाँच पूरी।' : 'Check finished.');
      h.status('');
      h.say(lang === 'hi'
        ? 'जाँच पूरी। ' + total + ' में से ' + right + ' सही। ' + pct + ' प्रतिशत। ' + (pass ? 'उत्तीर्ण।' : 'अभी उत्तीर्ण नहीं।')
        : 'Check finished. ' + right + ' out of ' + total + '. ' + pct + ' percent. ' + (pass ? 'Passed.' : 'Not passed yet.'));
      if (opts.onFinish) opts.onFinish({ right: right, wrong: wrong, total: total, pct: pct, pass: pass, lang: lang, date: today() });
    }

    ask();
  }

  function recordHTML(res, name, lang) {
    var hi = lang === 'hi';
    var who = name || (hi ? 'नाम नहीं लिखा' : 'No name given');
    var verdict = res.pass ? (hi ? 'उत्तीर्ण' : 'Pass') : (hi ? 'अभी नहीं' : 'Not yet');
    var what = res.lang === 'hi' ? (hi ? 'हिंदी ब्रैल, अक्षर' : 'Hindi braille, letters') : (hi ? 'अंग्रेज़ी ब्रैल, ग्रेड 1 और 2 के चिह्न' : 'English braille, Grade 1 letters and Grade 2 signs');
    return '' +
      '<div class="record">' +
      '<p class="record-kicker">' + (hi ? 'अभ्यास रिकॉर्ड' : 'Practice record') + '</p>' +
      '<h3>' + (hi ? 'ब्रैल कुंज' : 'Braille Kunj') + '</h3>' +
      '<dl class="record-list">' +
      '<dt>' + (hi ? 'नाम' : 'Name') + '</dt><dd>' + who + '</dd>' +
      '<dt>' + (hi ? 'तारीख़' : 'Date') + '</dt><dd>' + res.date + '</dd>' +
      '<dt>' + (hi ? 'क्या जाँचा' : 'What was checked') + '</dt><dd>' + what + '</dd>' +
      '<dt>' + (hi ? 'स्कोर' : 'Score') + '</dt><dd>' + res.right + ' / ' + res.total + ' (' + res.pct + '%)</dd>' +
      '<dt>' + (hi ? 'नतीजा' : 'Result') + '</dt><dd>' + verdict + '</dd>' +
      '</dl>' +
      '<p class="record-note">' + (hi
        ? 'यह ब्रैल कुंज का अभ्यास रिकॉर्ड है। यह किसी बोर्ड या संस्था की मान्यता प्राप्त योग्यता नहीं है।'
        : 'This is a practice record from Braille Kunj. It is not a qualification recognised by any board or institution.') + '</p>' +
      '<p class="record-note">' + (hi ? 'उत्तीर्ण के लिए 80 प्रतिशत।' : 'Pass mark is 80 percent.') + '</p>' +
      '</div>';
  }

  global.Exam = { start: start, recordHTML: recordHTML, today: today, buildQuestions: buildQuestions };
})(window);
