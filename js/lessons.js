/* Lesson runner: teach a cell, show it if the learner can see the screen, then drill it until it is known. */
(function (global) {
  var PRAISE = {
    en: ['Good.', 'Yes.', 'That is it.', 'Right.'],
    hi: ['अच्छा।', 'हाँ।', 'सही।', 'बिलकुल ठीक।']
  };

  function Runner(opts) {
    this.promptEl = opts.promptEl;
    this.feedbackEl = opts.feedbackEl;
    this.cellStatusEl = opts.cellStatusEl || null;
    this.typedEl = opts.typedEl;
    this.progressEl = opts.progressEl;
    this.input = opts.input;
    this.cellView = opts.cellView || null;
    this.instrEl = opts.instrEl || null;
    this.moreEl = opts.moreEl || null;
    this.lastInstruction = '';
    this.nextEl = opts.nextEl || null;
    this.mode = 'voice';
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
    this.coarse = !!(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);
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
    this.mode = mode || 'voice';
    this.idx = 0;
    this.stats = { right: 0, wrong: 0 };
    this.lookup = {};
    this.global = {};
    this.word = null;
    this.buildLookup(lang);
    this.locked = false;
    this.unheard = null;
    if (this.feedbackEl) { this.feedbackEl.textContent = ''; this.feedbackEl.className = 'feedback'; }
    this.input.enable(true);
    this.run();
  };

  /* One instruction per step: the sentence goes in the block at the top, it is spoken,
     and the block takes focus so a screen reader reads it even if speech is blocked. */
  Runner.prototype.setInstruction = function (text, spoken) {
    this.lastInstruction = spoken || text || '';
    if (this.promptEl) this.promptEl.textContent = text || '';
    if (this.moreEl) this.moreEl.textContent = '';
    this.updateNext();
    if (this.instrEl && this.instrEl.focus) {
      try { this.instrEl.focus({ preventScroll: true }); } catch (e) { this.instrEl.focus(); }
    }
  };

  /* One control at the end, always in the same place, always saying what pressing it does. */
  Runner.prototype.updateNext = function () {
    var b = this.nextEl;
    if (!b) return;
    var nxt = this.lesson && this.lesson.steps[this.idx + 1];
    var hi = this.lang === 'hi';
    var what;
    if (!nxt) what = hi ? '\u092a\u093e\u0920 \u092a\u0942\u0930\u093e \u0915\u0930\u0947\u0902' : 'finish the lesson';
    else if (nxt.prompt) what = this.t(nxt.prompt);
    else if (nxt.type === 'drill') what = hi ? '\u0905\u092d\u094d\u092f\u093e\u0938' : 'the practice';
    else what = hi ? '\u0905\u0917\u0932\u093e \u0928\u093f\u0930\u094d\u0926\u0947\u0936' : 'the next instruction';
    b.textContent = (hi ? '\u0906\u0917\u0947: ' : 'Next: ') + what;
  };

  Runner.prototype.sayInstruction = function () {
    if (this.lastInstruction) this.sayNow(this.lastInstruction);
  };

  Runner.prototype.buildLookup = function (lang) {
    var g = {};
    if (lang === 'hi' && global.HindiBraille) {
      Object.keys(global.HindiBraille.CELLS).forEach(function (ch) { var d = global.HindiBraille.CELLS[ch]; if (d && d.indexOf(' ') < 0) g[d] = ch; });
    } else if (global.EnglishBraille) {
      Object.keys(global.EnglishBraille.LETTERS).forEach(function (ch) { g[global.EnglishBraille.LETTERS[ch]] = ch; });
    }
    this.global = g;
    this.lookup = {};
    var self = this, lesson = this.lesson;
    (lesson.steps || []).forEach(function (s) {
      if (s.items) s.items.forEach(function (it) { self.lookup[it.dots] = self.t(it.name); });
      if (s.dots && s.name) self.lookup[s.dots] = self.t(s.name);
      if (s.type === 'word' && s.cells) s.cells.forEach(function (c, i) { if (!self.lookup[c]) self.lookup[c] = s.word[i] || ''; });
    });
  };

  /* Switching language inside a lesson re-says the same step in the new language.
     The place in the lesson and any dots already pressed stay exactly as they were. */
  Runner.prototype.relang = function (lang) {
    if (!this.lesson) return;
    this.lang = lang;
    this.buildLookup(lang);
    if (global.Speech) { global.Speech.cancel(); global.Speech.setLang(lang === 'hi' ? 'hi-IN' : 'en-IN'); }
    var step = this.lesson.steps[this.idx];
    if (!step) return;
    if (this.awaiting === 'word' && this.word) { this.setWordTarget(); return; }
    if (this.awaiting === 'drill' && this.queue && this.queue.length) { this.nextDrill(); return; }
    if (step.type === 'say') { this.sayStep(step); return; }
    if (step.type === 'learn') { this.learnStep(step); return; }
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

  /* The outcome line stays put when the next step starts: it is the record of what just
     happened, and the screen reader has to be able to finish saying it. */
  Runner.prototype.clearStage = function () {
    if (this.typedEl) this.typedEl.textContent = '';
  };


  /* Which dots to touch or which keys to press, said on every step that asks for a cell,
     so a learner who cannot see the screen is never told only "write it". */
  var KEYNAME = { '1': 'S', '2': 'D', '3': 'F', '4': 'J', '5': 'K', '6': 'L' };
  var NUM = {
    en: { '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six' },
    hi: { '1': '\u090f\u0915', '2': '\u0926\u094b', '3': '\u0924\u0940\u0928', '4': '\u091a\u093e\u0930', '5': '\u092a\u093e\u0901\u091a', '6': '\u0938\u0939' }
  };

  Runner.prototype.cue = function (dots) {
    if (!dots) return '';
    var ds = String(dots).split('').filter(function (d) { return KEYNAME[d]; });
    if (!ds.length) return '';
    var hi = this.lang === 'hi';
    var nums = ds.map(function (d) { return NUM[hi ? 'hi' : 'en'][d]; });
    var spoken = nums.length > 1 ? nums.slice(0, -1).join(', ') + (hi ? ' \u0914\u0930 ' : ' and ') + nums[nums.length - 1] : nums[0];
    if (this.coarse) {
      return hi ? '\u0938\u0947\u0932 \u092e\u0947\u0902 \u092c\u093f\u0902\u0926\u0941 ' + spoken + ' \u091b\u0941\u090f\u0901, \u092b\u093f\u0930 Enter\u0964'
                : 'Tap dot' + (ds.length > 1 ? 's ' : ' ') + spoken + ' on the cell, then Enter.';
    }
    var keys = ds.map(function (d) { return KEYNAME[d]; });
    var keyList = keys.length > 1 ? keys.slice(0, -1).join(', ') + (hi ? ' \u0914\u0930 ' : ' and ') + keys[keys.length - 1] : keys[0];
    return hi ? keyList + ' \u0926\u092c\u093e\u0910\u0902, \u092b\u093f\u0930 Enter\u0964' : 'Press ' + keyList + ', then Enter.';
  };

  /* A step with nothing to press moves on by itself once it has been said. */
  Runner.prototype.sayStep = function (step) {
    var self = this;
    this.awaiting = 'say';
    this.expected = null;
    this.clearStage();
    if (this.cellView) this.cellView.hide();
    var text = this.t(step.text);
    /* the block on screen stays short; the whole sentence is what gets spoken */
    this.setInstruction(step.short ? this.t(step.short) : text, text);
    if (this._sayTimer) clearTimeout(this._sayTimer);
    function go() {
      if (self._sayTimer) { clearTimeout(self._sayTimer); self._sayTimer = null; }
      if (self.awaiting === 'say') { self.idx++; self.run(); }
    }
    /* move on when the spoken line ends; a fallback in case the device never speaks */
    this.say(text, { onend: go });
    this._sayTimer = setTimeout(go, Math.min(5000, 1400 + text.split(/\s+/).length * 140));
  };

  Runner.prototype.learnStep = function (step) {
    this.awaiting = 'cell';
    this.expected = step.dots;
    var name = this.t(step.name);
    var label = step.cellLabel ? this.t(step.cellLabel) : name;
    var dots = global.BrailleUtil.speakDots(step.dots, this.lang);
    this.clearStage();
    if (this.cellView) this.cellView.hide();
    var headline = this.t(step.prompt) || (this.lang === 'hi' ? 'बिंदु ' + dots + ' दबाओ' : 'Press dots ' + dots);
    var more = step.say ? this.t(step.say) : '';
    /* the block on screen carries the instruction; the voice adds the letter, without
       reading the same sentence twice */
    this.setInstruction(headline, more || headline);
    this.say(more || headline);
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
    this.clearStage();
    if (this.cellView) this.cellView.hide();
    var headline = this.lang === 'hi' ? name + ' लिखो' : 'Write ' + name;
    var cue = this.cue(item.dots);
    this.setInstruction(headline, cue);
    this.say(headline + ' ' + cue);
  };

  Runner.prototype.wordStep = function (step) {
    this.awaiting = 'word';
    this.word = { cells: step.cells.slice(), pos: 0, text: step.word };
    var label = this.t(step.name) || step.word;
    this.clearStage();
    if (this.cellView) this.cellView.hide();
    this.setWordTarget();
  };

  Runner.prototype.setWordTarget = function () {
    var w = this.word;
    this.expected = w.cells[w.pos];
    this.setProgress((this.idx + 1) + ' / ' + this.lesson.steps.length + ' · ' + (w.pos + 1) + '/' + w.cells.length);
    var ch = w.text[w.pos] || '';
    var hi = this.lang === 'hi';
    var headline = hi
      ? 'शब्द ' + w.text + ' लिखो। सेल ' + (w.pos + 1) + ' / ' + w.cells.length + ': ' + ch
      : 'Write the word ' + w.text + '. Cell ' + (w.pos + 1) + ' of ' + w.cells.length + ': ' + ch;
    var more = this.cue(this.expected);
    this.setInstruction(headline, more);
    this.say(headline + ' ' + more);
  };

  /* A chord from the braille keyboard. On a step with nothing to write it moves on. */
  Runner.prototype.submitChord = function (dots, meta) {
    if (this._sayTimer) { clearTimeout(this._sayTimer); this._sayTimer = null; }
    if (this.locked) { return; }
    if (this.awaiting === 'say') { this.idx++; this.run(); return; }
    if (!dots) return;
    this.check(dots, meta);
  };

  /* The assertive live region: what the learner hears when speech is refused, which is
     every time the cell came out of the single-dot pause on iOS. */
  Runner.prototype.setCellStatus = function (text) {
    if (!this.cellStatusEl) return;
    this._statusFlip = !this._statusFlip;
    /* a zero width space makes the same sentence announce twice in a row */
    this.cellStatusEl.textContent = text + (this._statusFlip ? '\u200B' : '');
  };

  /* Speak inside the gesture when we have one; otherwise let the live region carry it.
     Never both for the same event. */
  Runner.prototype.announceOutcome = function (msg, meta) {
    var self = this;
    var fromTimer = !!(meta && meta.fromTimer);
    if (fromTimer) {
      /* the auto-commit came out of a timer, and iOS will not speak from a timer.
         It is marked unheard; the next tap in the keypad says it first. */
      this.unheard = msg;
      this.setCellStatus(msg);
      return;
    }
    this.unheard = null;
    if (!global.Speech || !global.Speech.sayUrgent) { this.setCellStatus(msg); return; }
    global.Speech.sayUrgent(msg, function (started) {
      if (!started) self.setCellStatus(msg);
    });
  };

  /* Take the outcome the learner has not heard yet, if there is one. */
  Runner.prototype.takeUnheard = function () {
    var msg = this.unheard || '';
    this.unheard = null;
    return msg;
  };

  /* The bar under the keys. One tap does one job, in this order:
     read what was not heard, or commit what is pending, or say nothing was pressed. */
  Runner.prototype.readCell = function () {
    var hi = this.lang === 'hi';
    if (this.unheard) {
      var pending = this.takeUnheard();
      if (global.Speech) global.Speech.sayUrgent(pending);
      return;
    }
    if (this.input && this.input.value && this.input.value()) {
      this.input.commit(false);     /* the commit speaks its own outcome, in this same tap */
      return;
    }
    var msg = hi ? '\u0915\u094b\u0908 \u092c\u093f\u0902\u0926\u0941 \u0928\u0939\u0940\u0902 \u0926\u092c\u093e\u0964' : 'No dots pressed.';
    this.setFeedback(msg, 'info');
    this.setCellStatus(msg);
    if (global.Speech) global.Speech.sayUrgent(msg);
  };

  Runner.prototype.press = function () {
    if (this.locked) { this.skipAhead(); return; }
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
    this._timer = setTimeout(function () { self.locked = false; self._timer = null; self.idx++; self.run(); },
      delay == null ? 420 : delay);
  };

  /* If the learner is quicker than the pause, take their Enter as "next" rather than drop it. */
  Runner.prototype.skipAhead = function () {
    if (this._timer) { clearTimeout(this._timer); this._timer = null; }
    this.locked = false;
    this.idx++;
    this.run();
  };

  Runner.prototype.check = function (got, meta) {
    var want = this.expected;
    this.lastMeta = meta || null;
    if (got === want) {
      this.stats.right++;
      var p = PRAISE[this.lang === 'hi' ? 'hi' : 'en'];
      var praise = p[Math.floor(Math.random() * p.length)];
      /* the outcome is mirrored in words: the letter that was just built */
      var named = this.lookup[want] || '';
      var said = praise + (named ? (this.lang === 'hi' ? ' \u092f\u0939 ' + named + ' \u0939\u0948\u0964' : ' That is ' + named + '.') : '');
      this.setFeedback(said, 'good');
      this.announceOutcome(said, meta);
      this.input.clear();
      if (this.mode !== 'screenreader' && this.cellView) {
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
      /* let the outcome be heard before the next instruction takes focus */
      var self = this;
      this.locked = true;
      setTimeout(function () { self.locked = false; self.advance(); }, 550);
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
    this.announceOutcome(msg, meta);
    this.input.clear();
    if (this.mode !== 'screenreader' && this.cellView) {
      this.cellView.show(want, wantName, this.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(want, 'hi') : 'dots ' + global.BrailleUtil.speakDots(want, 'en'));
    }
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

  /* Nothing was pressed: say so, in the live region and out loud. */
  Runner.prototype.clearNote = function () {
    var msg = this.lang === 'hi' ? '\u0915\u094b\u0908 \u092c\u093f\u0902\u0926\u0941 \u0928\u0939\u0940\u0902 \u0926\u092c\u093e\u0964' : 'No dots pressed.';
    this.setFeedback(msg, 'info');
    this.announceOutcome(msg, { fromTimer: false });
  };

  /* Repeat is always the same sentence, word for word. */
  Runner.prototype.repeat = function () {
    this.sayInstruction();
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
    this.announceOutcome(msg, this.lastMeta);
    this.onFinish(this.lesson, this.stats);
  };

  global.LessonRunner = Runner;
})(window);
