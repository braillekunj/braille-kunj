/* Lesson runner: teach a cell, show it if the learner can see the screen, then drill it until it is known. */
(function (global) {
  var PRAISE = {
    en: ['Good.', 'Yes.', 'That is it.', 'Right.'],
    hi: ['अच्छा।', 'हाँ।', 'सही।', 'बिलकुल ठीक।']
  };

  function Runner(opts) {
    this.promptEl = opts.promptEl;
    this.feedbackEl = opts.feedbackEl;
    this.typedEl = opts.typedEl;
    this.progressEl = opts.progressEl;
    this.input = opts.input;
    this.cellView = opts.cellView || null;
    this.mode = 'visual';
    this.onFinish = opts.onFinish || function () {};
    this.onStep = opts.onStep || null;
    this.lesson = null;
    this.lang = 'en';
    this.idx = 0;
    this.awaiting = 'say';
    this.expected = null;
    this.queue = [];
    this.streak = 0;
    this.need = 2;
    this.stats = { right: 0, wrong: 0 };
    this.lookup = {};
    this.global = {};
    this.word = null;
    this.locked = false;
  }

  Runner.prototype.t = function (v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[this.lang] || v.en || '';
  };

  Runner.prototype.say = function (text, opts) { if (global.Speech) global.Speech.say(text, opts); };
  Runner.prototype.sayNow = function (text) { if (global.Speech) global.Speech.sayNow(text); };

  Runner.prototype.start = function (lesson, lang, mode) {
    this.lesson = lesson;
    this.lang = lang;
    this.mode = mode || 'visual';
    this.idx = 0;
    this.stats = { right: 0, wrong: 0 };
    this.lookup = {};
    this.global = {};
    this.word = null;
    var g = {};
    if (lang === 'hi' && global.HindiBraille) {
      Object.keys(global.HindiBraille.CELLS).forEach(function (ch) { var d = global.HindiBraille.CELLS[ch]; if (d && d.indexOf(' ') < 0) g[d] = ch; });
    } else if (global.EnglishBraille) {
      Object.keys(global.EnglishBraille.LETTERS).forEach(function (ch) { g[global.EnglishBraille.LETTERS[ch]] = ch; });
    }
    this.global = g;
    var self = this;
    (lesson.steps || []).forEach(function (s) {
      if (s.items) s.items.forEach(function (it) { self.lookup[it.dots] = self.t(it.name); });
      if (s.dots && s.name) self.lookup[s.dots] = self.t(s.name);
      if (s.type === 'word' && s.cells) s.cells.forEach(function (c, i) { if (!self.lookup[c]) self.lookup[c] = s.word[i] || ''; });
    });
    this.input.enable(true);
    this.run();
  };

  Runner.prototype.setProgress = function (text) {
    if (this.progressEl) this.progressEl.textContent = text;
    var m = /^(\d+)\s*\/\s*(\d+)$/.exec(String(text).trim());
    if (m && this.onStep) this.onStep(parseInt(m[1], 10), parseInt(m[2], 10));
  };

  Runner.prototype.run = function () {
    var step = this.lesson.steps[this.idx];
    if (!step) return this.finish();
    this.setProgress((this.idx + 1) + ' / ' + this.lesson.steps.length);
    if (step.type === 'say') return this.sayStep(step);
    if (step.type === 'learn') return this.learnStep(step);
    if (step.type === 'drill') return this.drillStep(step);
    if (step.type === 'word') return this.wordStep(step);
    this.idx++; this.run();
  };

  Runner.prototype.clearStage = function () {
    if (this.typedEl) this.typedEl.textContent = '';
    this.setFeedback('', '');
  };

  Runner.prototype.sayStep = function (step) {
    this.awaiting = 'say';
    this.expected = null;
    if (this.promptEl) this.promptEl.textContent = this.t(step.text);
    this.clearStage();
    if (this.cellView && this.mode !== 'audio') this.cellView.hide();
    var cue = this.lang === 'hi' ? 'आगे बढ़ने के लिए Enter दबाएँ।' : 'Press Enter to go on.';
    if (this.typedEl) this.typedEl.textContent = cue;
    this.say(this.t(step.text) + ' ' + cue);
  };

  Runner.prototype.learnStep = function (step) {
    this.awaiting = 'cell';
    this.expected = step.dots;
    var name = this.t(step.name);
    var dots = global.BrailleUtil.speakDots(step.dots, this.lang);
    if (this.promptEl) this.promptEl.textContent = this.t(step.prompt) || (this.lang === 'hi' ? name + ' लिखो' : 'Write ' + name);
    this.clearStage();
    if (this.cellView && this.mode !== 'audio') this.cellView.show(step.dots, name, this.lang === 'hi' ? 'बिंदु ' + dots : 'dots ' + dots);
    var line = this.lang === 'hi'
      ? name + ' के बिंदु हैं ' + dots + '। अब लिखो।'
      : name + ' is dots ' + dots + '. Now write it.';
    this.say(line);
  };

  Runner.prototype.drillStep = function (step) {
    this.awaiting = 'drill';
    this.queue = (step.items || []).slice();
    this.streak = 0;
    this.nextDrill();
  };

  Runner.prototype.nextDrill = function () {
    if (!this.queue.length) { this.advance(); return; }
    var item = this.queue[0];
    this.expected = item.dots;
    var name = this.t(item.name);
    if (this.promptEl) this.promptEl.textContent = this.lang === 'hi' ? name + ' लिखो' : 'Write ' + name;
    this.clearStage();
    if (this.cellView) this.cellView.hide();
    this.say(this.lang === 'hi' ? name + ' लिखो' : 'Write ' + name);
  };

  Runner.prototype.wordStep = function (step) {
    this.awaiting = 'word';
    this.word = { cells: step.cells.slice(), pos: 0, text: step.word };
    var label = this.t(step.name) || step.word;
    if (this.promptEl) this.promptEl.textContent = this.lang === 'hi' ? label + ' लिखो' : 'Write ' + label;
    this.clearStage();
    if (this.cellView) this.cellView.hide();
    this.setWordTarget();
  };

  Runner.prototype.setWordTarget = function () {
    var w = this.word;
    this.expected = w.cells[w.pos];
    this.setProgress((this.idx + 1) + ' / ' + this.lesson.steps.length + ' · ' + (w.pos + 1) + '/' + w.cells.length);
    var ch = w.text[w.pos] || '';
    this.say(this.lang === 'hi' ? 'अगला सेल, ' + ch : 'Next cell, ' + ch);
  };

  Runner.prototype.press = function () {
    if (this.locked) return;
    if (this.awaiting === 'say') { this.idx++; this.run(); return; }
    var got = this.input.value();
    if (!got) return;
    this.check(got);
  };

  /* Move on a beat after the praise, so the tick is seen as well as said.
     Nothing is carried by the animation alone: the words are in the live region too. */
  Runner.prototype.advance = function (delay) {
    var self = this;
    this.locked = true;
    setTimeout(function () { self.locked = false; self.idx++; self.run(); }, delay == null ? 420 : delay);
  };

  Runner.prototype.check = function (got) {
    var want = this.expected;
    if (got === want) {
      this.stats.right++;
      var p = PRAISE[this.lang === 'hi' ? 'hi' : 'en'];
      this.setFeedback(p[Math.floor(Math.random() * p.length)], 'good');
      this.input.clear();
      if (this.mode !== 'audio' && this.cellView) {
        this.cellView.show(want, this.lookup[want] || '', this.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(want, 'hi') : 'dots ' + global.BrailleUtil.speakDots(want, 'en'));
      }
      if (this.awaiting === 'drill') {
        this.streak++;
        if (this.streak < this.need) { this.say(this.lang === 'hi' ? 'फिर से लिखो।' : 'Once more.'); return; }
        this.queue.shift(); this.streak = 0;
        if (!this.queue.length) { this.advance(); return; }
        this.nextDrill(); return;
      }
      if (this.awaiting === 'word') {
        this.word.pos++;
        if (this.word.pos >= this.word.cells.length) { this.advance(); return; }
        this.setWordTarget(); return;
      }
      this.advance();
      return;
    }
    this.stats.wrong++;
    this.streak = 0;
    var what = this.lookup[got] || this.global[got] || (this.lang === 'hi' ? 'कुछ और' : 'something else');
    var wantName = this.lookup[want] || (this.lang === 'hi' ? 'लक्ष्य' : 'the target');
    var msg;
    if (this.lang === 'hi') {
      msg = 'आपने ' + global.BrailleUtil.speakDots(got, 'hi') + ' दबाया, वह ' + what + ' है। ' +
            wantName + ' के बिंदु हैं ' + global.BrailleUtil.speakDots(want, 'hi') + '।';
    } else {
      msg = 'You pressed dots ' + global.BrailleUtil.speakDots(got, 'en') + ', that is ' + what + '. ' +
            wantName + ' is dots ' + global.BrailleUtil.speakDots(want, 'en') + '.';
    }
    this.setFeedback(msg, 'bad');
    this.input.clear();
    if (this.mode !== 'audio' && this.cellView) {
      this.cellView.show(want, wantName, this.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(want, 'hi') : 'dots ' + global.BrailleUtil.speakDots(want, 'en'));
    }
    this.sayNow(msg);
  };

  Runner.prototype.setFeedback = function (text, kind) {
    if (!this.feedbackEl) return;
    if (kind === 'good' && text) {
      /* a tick that draws itself: the words still carry the meaning on their own */
      this.feedbackEl.innerHTML = '<svg class="tick" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>' + '<span>' + text.replace(/[<&]/g, '') + '</span>';
    } else {
      this.feedbackEl.textContent = text;
    }
    this.feedbackEl.className = 'feedback' + (kind ? ' ' + kind : '');
  };

  Runner.prototype.repeat = function () {
    var step = this.lesson && this.lesson.steps[this.idx];
    if (!step) return;
    if (this.awaiting === 'say') return this.say(this.t(step.text));
    if (this.awaiting === 'word') {
      var ch = this.word.text[this.word.pos] || '';
      return this.say(this.lang === 'hi' ? 'अगला सेल, ' + ch : 'Next cell, ' + ch);
    }
    var want = this.expected, name = this.lookup[want] || '';
    var dots = global.BrailleUtil.speakDots(want, this.lang);
    this.say(this.lang === 'hi' ? name + ' के बिंदु हैं ' + dots : name + ' is dots ' + dots);
  };

  Runner.prototype.showCell = function () {
    if (!this.cellView || !this.expected) return;
    var name = this.lookup[this.expected] || '';
    var dots = global.BrailleUtil.speakDots(this.expected, this.lang);
    this.cellView.show(this.expected, name, this.lang === 'hi' ? 'बिंदु ' + dots : 'dots ' + dots);
    this.say(this.lang === 'hi' ? name + ', बिंदु ' + dots : name + ', dots ' + dots);
  };

  Runner.prototype.finish = function () {
    this.input.enable(false);
    var hi = this.lang === 'hi';
    if (this.promptEl) this.promptEl.textContent = hi ? 'पाठ पूरा हुआ।' : 'Lesson finished.';
    var msg = hi
      ? 'पाठ पूरा हुआ। सही ' + this.stats.right + ', गलत ' + this.stats.wrong + '।'
      : 'Lesson finished. ' + this.stats.right + ' right, ' + this.stats.wrong + ' wrong.';
    this.setFeedback(msg, 'good');
    if (this.cellView) this.cellView.hide();
    this.say(msg);
    this.onFinish(this.lesson, this.stats);
  };

  global.LessonRunner = Runner;
})(window);
