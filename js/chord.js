/* The braille keyboard: six keys in two columns, pressed together like a Perkins brailler.
   A chord of two or more commits when the fingers lift. A single key is a toggle and commits
   after a short pause, so a screen reader user can build a cell one dot at a time.
   Nothing here needs to know whether a screen reader is running: both ways work at once. */
(function (global) {
  var LEFT = [1, 2, 3];
  var RIGHT = [4, 5, 6];
  var PAUSE = 1000;      /* ms of quiet after a single toggled dot before it is committed */

  function ChordInput(el, opts) {
    opts = opts || {};
    this.el = el;
    this.onCommit = opts.onCommit || function () {};
    this.onChange = opts.onChange || function () {};
    this.onPress = opts.onPress || function () {};
    this.onAnnounce = opts.onAnnounce || function () {};
    this.dotLabel = opts.dotLabel || function (d, on) { return 'Dot ' + d + (on ? ', pressed' : ', not pressed'); };
    this.enabled = true;
    this.set = {};
    this.pointers = {};       /* pointerId -> dot */
    this.keys = {};           /* keydown held */
    this._timer = null;
    this._lastPointer = 0;
    this._build();
    this._bindKeys();
  }

  ChordInput.prototype._build = function () {
    var self = this;
    this.el.innerHTML = '';
    this.el.classList.add('chord');
    var colL = document.createElement('div');
    colL.className = 'chord-col chord-left';
    var colR = document.createElement('div');
    colR.className = 'chord-col chord-right';
    function key(d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'key';
      b.dataset.dot = String(d);
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', self.dotLabel(d, false));
      b.innerHTML = '<span class="key-num">' + d + '</span>';
      b.addEventListener('pointerdown', function (ev) { self._down(ev, d); });
      b.addEventListener('pointerup', function (ev) { self._up(ev); });
      b.addEventListener('pointercancel', function (ev) { self._up(ev); });
      b.addEventListener('pointerleave', function (ev) { self._leave(ev); });
      b.addEventListener('click', function (ev) { self._click(ev, d); });
      b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
      self.keys[d] = b;
      return b;
    }
    LEFT.forEach(function (d) { colL.appendChild(key(d)); });
    RIGHT.forEach(function (d) { colR.appendChild(key(d)); });
    this.el.appendChild(colL);
    this.el.appendChild(colR);
  };

  ChordInput.prototype._paint = function () {
    for (var d = 1; d <= 6; d++) {
      var b = this.keys[d];
      if (!b) continue;
      var on = !!this.set[d];
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('on', on);
      b.setAttribute('aria-label', this.dotLabel(d, on));
    }
    this.onChange(this.value());
  };

  ChordInput.prototype.value = function () {
    var out = '';
    for (var d = 1; d <= 6; d++) if (this.set[d]) out += String(d);
    return out;
  };

  /* a finger goes down on a key */
  ChordInput.prototype._down = function (ev, d) {
    if (!this.enabled) return;
    ev.preventDefault();
    this._lastPointer = Date.now();
    if (this.pointers[ev.pointerId] != null) return;   /* this finger is already on a key */
    this.pointers[ev.pointerId] = d;
    try { this.keys[d].setPointerCapture(ev.pointerId); } catch (e) {}
    this._clearTimer();
    if (this.set[d]) { this._offOnUp = this._offOnUp || {}; this._offOnUp[ev.pointerId] = true; }
    else { this.set[d] = true; this.onPress(d); }
    this._paint();
    if (this.set[d]) this.onAnnounce(d, true, false);
  };

  ChordInput.prototype._leave = function (ev) {
    /* sliding off a key with the same finger must not count as a new press */
    if (this.pointers[ev.pointerId] != null) return;
  };

  ChordInput.prototype._up = function (ev) {
    if (this.pointers[ev.pointerId] == null) return;
    var d = this.pointers[ev.pointerId];
    delete this.pointers[ev.pointerId];
    if (this._offOnUp && this._offOnUp[ev.pointerId]) {
      delete this._offOnUp[ev.pointerId];
      delete this.set[d];
      this._paint();
      this.onAnnounce(d, false, false);
    }
    var left = Object.keys(this.pointers).length;
    if (left === 0) this._settle();
  };

  /* a click with no pointer behind it: a screen reader activation or a keyboard Enter */
  ChordInput.prototype._click = function (ev, d) {
    if (!this.enabled) return;
    if (Date.now() - this._lastPointer < 700) return;   /* already handled by the touch path */
    ev.preventDefault();
    this._clearTimer();
    var on = !this.set[d];
    if (on) this.set[d] = true; else delete this.set[d];
    this._paint();
    this.onAnnounce(d, on, true);   /* a real tap: this one can speak */
    if (!this.value()) return;
    this._arm();
  };

  ChordInput.prototype._settle = function () {
    var v = this.value();
    if (!v) return;
    if (v.length >= 2) { this.commit(false); return; }   /* a chord commits the moment the fingers lift */
    this._arm();                                     /* one dot waits a beat, then commits */
  };

  ChordInput.prototype._arm = function () {
    var self = this;
    this._clearTimer();
    this._timer = setTimeout(function () { self._timer = null; self.commit(true); }, PAUSE);
  };

  ChordInput.prototype._clearTimer = function () {
    if (this._timer) { clearTimeout(this._timer); this._timer = null; }
  };

  /* fromTimer says the cell came out of the single-dot pause, which iOS will not let speak */
  ChordInput.prototype.commit = function (fromTimer) {
    if (!this.enabled) return;
    this._clearTimer();
    var v = this.value();
    if (!v) return;
    this.set = {};
    this._paint();
    this.onCommit(v, { fromTimer: !!fromTimer });
  };

  /* the laptop path: hold number keys, release the last one to commit */
  ChordInput.prototype._bindKeys = function () {
    var self = this;
    function typing(ev) {
      var t = ev.target, tag = t && t.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable);
    }
    document.addEventListener('keydown', function (ev) {
      if (!self.enabled || typing(ev) || ev.altKey || ev.ctrlKey || ev.metaKey) return;
      var k = ev.key;
      if (k < '1' || k > '6') return;
      ev.preventDefault();
      if (self.keys[k] && self.keys[k].dataset.held === '1') return;
      if (self.keys[k]) self.keys[k].dataset.held = '1';
      self._clearTimer();
      self.set[k] = true;
      self._paint();
    });
    document.addEventListener('keyup', function (ev) {
      if (!self.enabled || typing(ev)) return;
      var k = ev.key;
      if (k < '1' || k > '6') return;
      if (self.keys[k]) self.keys[k].dataset.held = '0';
      var held = Object.keys(self.keys).filter(function (d) { return self.keys[d].dataset.held === '1'; });
      if (!held.length) self.commit(false);
    });
  };

  ChordInput.prototype.clear = function () {
    this._clearTimer();
    this.set = {};
    this.pointers = {};
    this._paint();
  };

  ChordInput.prototype.enable = function (on) {
    this.enabled = !!on;
    if (!on) this.clear();
  };

  global.ChordInput = ChordInput;
})(window);
