/* The game room. Every game takes cells in the same way the lessons do, so the keyboard and the
   phone behave the same, and every game shows the cell when the learner can see the screen. */
(function (global) {
  var GEN = 0;
  var POOLS = {
    en: 'abcdefghijklmnopqrstuvwxyz',
    hi: 'अआइईउऊएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह'
  };

  function cellsOf(lang, ch) {
    if (lang === 'hi') {
      var d = global.HindiBraille.CELLS[ch];
      return d && d.indexOf(' ') < 0 ? d : null;
    }
    return global.EnglishBraille.LETTERS[ch] || null;
  }

  function pool(lang) {
    var out = [], chars = POOLS[lang] || POOLS.en, i, d;
    for (i = 0; i < chars.length; i++) {
      d = cellsOf(lang, chars[i]);
      if (d) out.push({ ch: chars[i], dots: d });
    }
    return out;
  }

  function shuffle(a) {
    var i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function GameHost(opts) {
    this.lang = opts.lang;
    this.mode = opts.mode;
    this.say = opts.say;
    this.input = opts.input;
    this.cellView = opts.cellView;
    this.els = opts.els;
    this.onEnd = opts.onEnd || function () {};
    this.onCell = null;
    this.onKey = null;
    this.score = 0;
    this.round = 0;
    this.total = 0;
    this.timer = null;
    this.gen = ++GEN;
    var self = this;
    this.input.onSubmit = function (v) { if (self.onCell) self.onCell(v); };
    document.addEventListener('keydown', function (e) {
      if (!self.onKey) return;
      if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') { self.onKey(parseInt(e.key, 10)); }
    });
  }

  GameHost.prototype.live = function () { return this.gen === GEN; };
  GameHost.prototype.t = function (o) { return o ? (o[this.lang] || o.en) : ''; };
  GameHost.prototype.prompt = function (txt) { if (this.live()) this.els.prompt.textContent = txt; };
  GameHost.prototype.status = function (txt) { if (this.live()) this.els.status.textContent = txt; };
  GameHost.prototype.feedback = function (txt, kind) {
    if (!this.live()) return;
    this.els.feedback.textContent = txt || '';
    this.els.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
  };
  GameHost.prototype.inputVisible = function (on) {
    if (!this.live()) return;
    var r = this.els.inputWrap, b = this.els.enterBtn;
    if (r) r.style.display = on ? '' : 'none';
    if (b) b.style.display = on ? '' : 'none';
  };
  GameHost.prototype.showCell = function (dots, name) {
    if (!this.live() || this.mode === 'screenreader' || !this.cellView) return;
    this.cellView.show(dots, name, this.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(dots, 'hi') : 'dots ' + global.BrailleUtil.speakDots(dots, 'en'));
  };
  GameHost.prototype.hideCell = function () { if (this.cellView) this.cellView.hide(); };
  GameHost.prototype.choices = function (list) {
    if (!this.live()) return;
    var box = this.els.choices;
    box.innerHTML = '';
    if (!list) { box.hidden = true; return; }
    list.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      b.innerHTML = '<span class="choice-num">' + (i + 1) + '</span><span class="choice-text">' + c.label + '</span>';
      b.addEventListener('click', c.onClick);
      box.appendChild(b);
    });
    box.hidden = false;
  };
  GameHost.prototype.startTimer = function (seconds, onTick, onDone) {
    var self = this, left = seconds;
    this.status(String(left));
    this.timer = setInterval(function () {
      left--;
      self.status(String(left));
      if (onTick) onTick(left);
      if (left <= 0) { clearInterval(self.timer); self.timer = null; onDone(); }
    }, 1000);
  };
  GameHost.prototype.stop = function () {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    this.onCell = null; this.onKey = null;
    this.choices(null);
  };

  /* ---- the games ---- */
  var GAMES = [
    {
      id: 'echo',
      title: { en: 'Dot Echo', hi: 'बिंदु दोहराओ' },
      desc: { en: 'Hear the dots, write the cell.', hi: 'बिंदु सुनो, सेल लिखो।' },
      run: function (h) {
        h.inputVisible(true);
        var round = 0, target = null;
        function next() {
          var n = 1 + Math.floor(Math.random() * 3);
          var dots = shuffle([1, 2, 3, 4, 5, 6]).slice(0, n).sort().join('');
          target = dots;
          round++;
          h.round = round; h.total = 6;
          h.status(round + ' / 6');
          h.prompt(h.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(dots, 'hi') : 'Dots ' + global.BrailleUtil.speakDots(dots, 'en'));
          h.hideCell();
          h.say(h.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(dots, 'hi') : 'Dots ' + global.BrailleUtil.speakDots(dots, 'en'));
        }
        h.onCell = function (v) {
          if (v === target) {
            h.score++; h.feedback(h.lang === 'hi' ? 'सही।' : 'Right.', 'good');
            h.showCell(target, '');
            h.say(h.lang === 'hi' ? 'सही।' : 'Right.');
            if (round >= 6) return finish(h);
            setTimeout(next, 600);
          } else {
            h.feedback(h.lang === 'hi' ? 'फिर से। सही है ' + target.split('').join(' ') : 'Again. It is dots ' + target.split('').join(' '), 'bad');
            h.showCell(target, '');
            h.say(h.lang === 'hi' ? 'फिर से।' : 'Again.', { interrupt: true });
          }
        };
        next();
      }
    },
    {
      id: 'hunt',
      title: { en: 'Letter Hunt', hi: 'अक्षर खोजो' },
      desc: { en: 'Hear a letter, write its cell.', hi: 'अक्षर सुनो, उसकी सेल लिखो।' },
      run: function (h) {
        h.inputVisible(true);
        var p = pool(h.lang), round = 0, cur = null;
        function next() {
          cur = pick(p); round++;
          h.round = round; h.total = 10;
          h.status(round + ' / 10');
          h.prompt(h.lang === 'hi' ? cur.ch + ' लिखो' : 'Write ' + cur.ch);
          h.hideCell();
          h.say(h.lang === 'hi' ? cur.ch + ' लिखो' : 'Write ' + cur.ch);
        }
        h.onCell = function (v) {
          if (v === cur.dots) {
            h.score++; h.feedback(h.lang === 'hi' ? 'सही।' : 'Right.', 'good');
            h.showCell(cur.dots, cur.ch);
            h.say(h.lang === 'hi' ? 'सही।' : 'Right.');
            if (round >= 10) return finish(h);
            setTimeout(next, 500);
          } else {
            h.feedback(h.lang === 'hi' ? 'वह ' + cur.ch + ' नहीं है।' : 'That is not ' + cur.ch + '.', 'bad');
            h.showCell(cur.dots, cur.ch);
            h.say(h.lang === 'hi' ? 'फिर से।' : 'Try again.', { interrupt: true });
          }
        };
        next();
      }
    },
    {
      id: 'sprint',
      title: { en: 'Cell Sprint', hi: 'सेल स्प्रिंट' },
      desc: { en: 'One minute. How many cells can you write?', hi: 'एक मिनट। कितनी सेल लिख सकते हैं?' },
      run: function (h) {
        h.inputVisible(true);
        var p = pool(h.lang), cur = null, done = false;
        function next() {
          if (done) return;
          cur = pick(p);
          h.prompt(h.lang === 'hi' ? cur.ch + ' लिखो' : 'Write ' + cur.ch);
          h.hideCell();
          h.say(cur.ch);
        }
        h.onCell = function (v) {
          if (v === cur.dots) { h.score++; h.feedback('+1', 'good'); h.showCell(cur.dots, cur.ch); next(); }
          else { h.feedback(h.lang === 'hi' ? 'नहीं।' : 'No.', 'bad'); h.showCell(cur.dots, cur.ch); }
        };
        h.startTimer(60, null, function () { done = true; finish(h); });
        next();
      }
    },
    {
      id: 'which',
      title: { en: 'Which Sign', hi: 'कौन सा चिह्न' },
      desc: { en: 'Hear the options, choose the right one.', hi: 'विकल्प सुनो, सही चुनो।' },
      run: function (h) {
        h.inputVisible(false);
        var p = pool(h.lang), round = 0, answer = null;
        function next() {
          var opts = shuffle(p.slice()).slice(0, 3);
          answer = pick(opts);
          round++;
          h.round = round; h.total = 8;
          h.status(round + ' / 8');
          h.prompt(h.lang === 'hi' ? answer.ch + ' कौन सा है?' : 'Which one is ' + answer.ch + '?');
          h.hideCell();
          var spoken = opts.map(function (o, i) { return (i + 1) + ': ' + o.ch; }).join('. ');
          h.say((h.lang === 'hi' ? 'विकल्प हैं। ' : 'The options are. ') + spoken);
          h.choices(opts.map(function (o) {
            return {
              label: h.lang === 'hi' ? 'बिंदु ' + global.BrailleUtil.speakDots(o.dots, 'hi') : 'dots ' + global.BrailleUtil.speakDots(o.dots, 'en'),
              onClick: function () { choose(o); }
            };
          }));
          h.onKey = function (n) { if (opts[n - 1]) choose(opts[n - 1]); };
        }
        function choose(o) {
          if (o.ch === answer.ch) {
            h.score++; h.feedback(h.lang === 'hi' ? 'सही।' : 'Right.', 'good');
            h.showCell(o.dots, o.ch);
            h.say(h.lang === 'hi' ? 'सही।' : 'Right.');
            if (round >= 8) return finish(h);
            setTimeout(next, 600);
          } else {
            h.feedback(h.lang === 'hi' ? 'नहीं। सही है ' + answer.ch : 'No. It is ' + answer.ch, 'bad');
            h.showCell(answer.dots, answer.ch);
            h.say(h.lang === 'hi' ? 'फिर से।' : 'Try again.', { interrupt: true });
          }
        }
        next();
      }
    },
    {
      id: 'memory',
      title: { en: 'Cell Memory', hi: 'सेल याद' },
      desc: { en: 'Hear a few cells, then write them in order.', hi: 'कुछ सेल सुनो, फिर क्रम से लिखो।' },
      run: function (h) {
        h.inputVisible(true);
        var p = pool(h.lang), round = 0, seq = [], pos = 0;
        function next() {
          var n = Math.min(2 + round, 5);
          seq = [];
          for (var i = 0; i < n; i++) seq.push(pick(p));
          pos = 0; round++;
          h.round = round; h.total = 5;
          h.status(round + ' / 5');
          h.prompt(h.lang === 'hi' ? 'सुनो…' : 'Listen…');
          h.hideCell();
          var names = seq.map(function (s) { return s.ch; }).join(', ');
          h.say((h.lang === 'hi' ? 'ये सेल याद रखो। ' : 'Remember these cells. ') + names, { onend: function () { ask(); } });
        }
        function ask() {
          h.prompt(h.lang === 'hi' ? 'सेल ' + (pos + 1) + ' लिखो' : 'Write cell ' + (pos + 1));
          h.say(h.lang === 'hi' ? 'अब लिखो।' : 'Now write.');
        }
        h.onCell = function (v) {
          if (v === seq[pos].dots) {
            h.score++; pos++;
            h.feedback(h.lang === 'hi' ? 'सही।' : 'Right.', 'good');
            h.showCell(seq[pos - 1].dots, seq[pos - 1].ch);
            if (pos >= seq.length) {
              if (round >= 5) return finish(h);
              setTimeout(next, 800);
            } else ask();
          } else {
            h.feedback(h.lang === 'hi' ? 'फिर से।' : 'Try again.', 'bad');
            h.showCell(seq[pos].dots, seq[pos].ch);
            h.say(h.lang === 'hi' ? 'फिर से।' : 'Try again.', { interrupt: true });
          }
        };
        next();
      }
    }
  ];

  function finish(h) {
    h.stop();
    var msg = h.lang === 'hi'
      ? 'खेल पूरा। स्कोर ' + h.score + '।'
      : 'Game over. Score ' + h.score + '.';
    h.prompt(msg);
    h.feedback('', '');
    h.say(msg);
    h.onEnd(h.score);
  }

  global.GameRoom = { list: GAMES, host: GameHost, pool: pool };
})(window);
