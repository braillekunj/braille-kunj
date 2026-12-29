/* The cell as a picture: raised dots solid, flat dots outlined, the character beside it.
   Used by the lessons and the games so a sighted learner can see what is being taught. */
(function (global) {
  var ORDER = [1, 4, 2, 5, 3, 6];

  function CellView(el, opts) {
    opts = opts || {};
    this.el = el;
    this.showNumbers = opts.numbers !== false;
    this.caption = opts.caption || 'The cell';
    this._build();
  }

  CellView.prototype.setCaption = function (txt) { if (this.capEl) this.capEl.textContent = txt; };

  CellView.prototype._build = function () {
    var self = this;
    this.el.innerHTML = '';
    this.capEl = document.createElement('p');
    this.capEl.className = 'cellview-cap';
    this.capEl.textContent = this.caption;
    this.el.appendChild(this.capEl);

    this.wrap = document.createElement('div');
    this.wrap.className = 'cv-wrap';

    this.cellEl = document.createElement('div');
    this.cellEl.className = 'cv-cell';
    this.cellEl.setAttribute('role', 'img');
    this.dots = {};
    ORDER.forEach(function (d) {
      var s = document.createElement('span');
      s.className = 'cv-dot';
      s.dataset.dot = String(d);
      if (self.showNumbers) {
        var n = document.createElement('span');
        n.className = 'cv-num';
        n.textContent = String(d);
        s.appendChild(n);
      }
      self.cellEl.appendChild(s);
      self.dots[d] = s;
    });

    this.labelEl = document.createElement('div');
    this.labelEl.className = 'cv-label';
    this.labelEl.setAttribute('aria-hidden', 'true');

    this.wrap.appendChild(this.cellEl);
    this.wrap.appendChild(this.labelEl);
    this.el.appendChild(this.wrap);
    this.hide();
  };

  CellView.prototype.show = function (dots, label, sub) {
    var i, d;
    for (d = 1; d <= 6; d++) this.dots[d].classList.remove('raised');
    for (i = 0; i < dots.length; i++) {
      d = parseInt(dots[i], 10);
      if (this.dots[d]) this.dots[d].classList.add('raised');
    }
    this.labelEl.innerHTML = '';
    if (label) {
      var big = document.createElement('div');
      big.className = 'cv-char';
      big.textContent = label;
      this.labelEl.appendChild(big);
    }
    if (sub) {
      var sm = document.createElement('div');
      sm.className = 'cv-sub';
      sm.textContent = sub;
      this.labelEl.appendChild(sm);
    }
    this.el.hidden = false;
    if (this.capEl) this.capEl.hidden = false;
    var spoken = label ? label + ', dots ' + dots.split('').join(' ') : 'dots ' + dots.split('').join(' ');
    this.cellEl.setAttribute('aria-label', spoken);
  };

  CellView.prototype.hide = function () {
    this.el.hidden = true;
    if (this.capEl) this.capEl.hidden = true;
    this.cellEl.setAttribute('aria-label', 'no cell shown');
  };

  /* Cells as pictures, for the translator output: raised dots solid, flat dots outlined,
     words kept together so lines break between words and not mid-word. */
  function isSpace(c) { return !c || c === '0' || c === ' ' || c === '-1'; }
  function dotsLabel(set) {
    var ds = String(set).split('').filter(function (x) { return x >= '1' && x <= '6'; });
    return ds.length ? 'dots ' + ds.join(' ') : 'space';
  }

  global.CellRender = {
    MAX: 800,
    html: function (cells, wordLabel) {
      if (!cells || !cells.length) return null;
      if (cells.length > this.MAX) return null;
      var out = [], word = [];
      function flush() {
        if (!word.length) return;
        out.push('<span class="bword">' + word.join('') + '</span>');
        word = [];
      }
      cells.forEach(function (c) {
        if (isSpace(c)) { flush(); return; }
        var set = String(c);
        var dots = ORDER.map(function (d) {
          return '<i class="bdot' + (set.indexOf(String(d)) >= 0 ? ' on' : '') + '"></i>';
        }).join('');
        word.push('<span class="bcell" role="img" aria-label="' + dotsLabel(set) + '">' + dots + '</span>');
      });
      flush();
      return {
        html: '<div class="bwrap">' + out.join('') + '</div>' +
              '<p class="bcount">' + cells.length + ' ' + (wordLabel || 'cells') + '</p>',
        count: cells.length
      };
    }
  };

  global.CellView = CellView;
})(window);
