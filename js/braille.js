/* The six dot cell: keyboard entry (S D F J K L) and touch entry (tap the dots). */
(function (global) {
  var KEY_DOT = { s: 1, d: 2, f: 3, j: 4, k: 5, l: 6 };
  /* DOM order is the reading order a screen reader swipes through: 1 2 3 4 5 6.
     CSS places them in the two columns, so the eye still sees 1 4 / 2 5 / 3 6. */
  var DOT_ORDER = [1, 2, 3, 4, 5, 6];

  function dotsToStr(set) {
    var out = '';
    for (var d = 1; d <= 6; d++) if (set[d]) out += d;
    return out;
  }

  function Input(cellEl, opts) {
    opts = opts || {};
    this.el = cellEl;
    this.set = {};
    this.enabled = false;
    this.onSubmit = opts.onSubmit || function () {};
    this.onChange = opts.onChange || function () {};
    this.dotLabel = opts.dotLabel || function (d, on) { return 'Dot ' + d + (on ? ', up' : ', not pressed'); };
    this.onRepeat = opts.onRepeat || null;
    this.onClear = opts.onClear || null;
    this._build();
    this._bindKeys();
  }

  Input.prototype._build = function () {
    var self = this;
    this.el.innerHTML = '';
    this.buttons = {};
    DOT_ORDER.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.dataset.dot = String(d);
      b.setAttribute('aria-label', self.dotLabel(d, false));
      b.setAttribute('aria-pressed', 'false');
      b.textContent = String(d);
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        self.toggle(d);
      });
      self.el.appendChild(b);
      self.buttons[d] = b;
    });
  };

  Input.prototype._bindKeys = function () {
    var self = this;
    document.addEventListener('keydown', function (ev) {
      if (!self.enabled) return;
      var t = ev.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (ev.altKey && (ev.key === 'r' || ev.key === 'R')) { ev.preventDefault(); if (self.onRepeat) self.onRepeat(); return; }
      if (ev.altKey) return;
      var k = ev.key.toLowerCase();
      if (KEY_DOT[k]) {
        ev.preventDefault();
        self.toggle(KEY_DOT[k]);
        return;
      }
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        self.submit();
        return;
      }
      if (ev.key === 'Backspace' || ev.key === 'Delete') {
        ev.preventDefault();
        self.clear(true);
        return;
      }
      if (ev.key === 'Escape') {
        if (self.onEscape) { ev.preventDefault(); self.onEscape(); }
      }
    });
  };

  Input.prototype.toggle = function (d) {
    if (!this.enabled) return;
    this.set[d] = !this.set[d];
    this._paint();
    this.onChange(d, !!this.set[d], dotsToStr(this.set));
  };

  Input.prototype.setDots = function (str) {
    this.set = {};
    for (var i = 0; i < str.length; i++) this.set[parseInt(str[i], 10)] = true;
    this._paint();
  };

  Input.prototype._paint = function () {
    for (var d = 1; d <= 6; d++) {
      var on = !!this.set[d];
      if (this.buttons[d]) {
        this.buttons[d].setAttribute('aria-pressed', on ? 'true' : 'false');
        this.buttons[d].setAttribute('aria-label', this.dotLabel(d, on));
        this.buttons[d].classList.toggle('on', on);
      }
    }
    this.onChange(null, null, dotsToStr(this.set));
  };

  Input.prototype.clear = function (announce) {
    this.set = {};
    this._paint();
    if (announce && this.onClear) this.onClear();
  };

  Input.prototype.value = function () { return dotsToStr(this.set); };

  Input.prototype.submit = function () {
    if (!this.enabled) return;
    var v = this.value();
    /* Enter always reaches the runner: on a teaching step it means "next", with no dots entered. */
    this.onSubmit(v);
    if (v) { this.set = {}; this._paint(); }
  };

  Input.prototype.enable = function (on) {
    this.enabled = !!on;
    this.el.setAttribute('aria-hidden', on ? 'false' : 'true');
  };

  var NAMES = { en: ['one', 'two', 'three', 'four', 'five', 'six'], hi: ['एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह'] };

  function speakDots(dots, lang) {
    var words = NAMES[lang === 'hi' ? 'hi' : 'en'];
    var parts = [];
    for (var i = 0; i < dots.length; i++) parts.push(words[parseInt(dots[i], 10) - 1]);
    return parts.join(' ');
  }

  function toUnicode(dots) {
    var m = 0;
    for (var i = 0; i < dots.length; i++) m |= 1 << (parseInt(dots[i], 10) - 1);
    return String.fromCharCode(0x2800 + m);
  }

  global.BrailleInput = Input;
  global.BrailleUtil = { dotsToStr: dotsToStr, speakDots: speakDots, toUnicode: toUnicode, KEY_DOT: KEY_DOT };
})(window);
