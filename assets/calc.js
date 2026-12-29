// Client-side calculators. Conversion factors come from exact SI definitions
// (international yard and avoirdupois pound). AQL plans follow the widely
// published ISO 2859-1:1999 / ANSI/ASQ Z1.4-2003 (R2018) normal single
// sampling tables for General Inspection Level II, AQL 2.5 and 4.0 only.
(function () {
  // 1 lb = 0.45359237 kg exactly (24 FR 5348, 1959); 1 oz = 1/16 lb.
  // 1 yd = 0.9144 m exactly; 1 yd² = 0.9144² m².
  var OZ_G = 0.45359237 * 1000 / 16; // 28.349523125
  var YD2_M2 = 0.9144 * 0.9144;      // 0.83612736
  var GSM_PER_OZ = OZ_G / YD2_M2;    // ≈ 33.90574747 g/m² per oz/yd²

  function num(el) {
    if (!el) return NaN;
    return parseFloat(String(el.value).replace(/[,_\s]/g, '').replace(/^\./, '0.'));
  }
  function fmt(n, d) {
    if (!isFinite(n)) return '—';
    var p = Math.pow(10, d);
    var x = Math.round(n * p) / p;
    return x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function t(key, vars) {
    if (window.GFTI18N && window.GFTI18N.t) return window.GFTI18N.t(key, vars);
    return key;
  }

  document.querySelectorAll('.calc[data-calc="gsm-oz"]').forEach(function (box) {
    var gsm = box.querySelector('[name=gsm]');
    var oz = box.querySelector('[name=oz]');
    var mass = box.querySelector('[name=mass]');
    var area = box.querySelector('[name=area]');
    var out = box.querySelector('output');
    var lock = false;
    function show(g, o, extra) {
      var t = g + ' g/m²  =  ' + o + ' oz/yd²';
      if (extra) t += '\n' + extra;
      out.textContent = t;
    }
    function fromGsm() {
      var g = num(gsm);
      if (!isFinite(g) || g <= 0) { out.textContent = t('needPositive'); return; }
      lock = true; oz.value = fmt(g / GSM_PER_OZ, 2); lock = false;
      show(fmt(g, 1), fmt(g / GSM_PER_OZ, 2));
    }
    function fromOz() {
      var o = num(oz);
      if (!isFinite(o) || o <= 0) { out.textContent = t('needPositive'); return; }
      lock = true; gsm.value = fmt(o * GSM_PER_OZ, 1); lock = false;
      show(fmt(o * GSM_PER_OZ, 1), fmt(o, 2));
    }
    function fromSample() {
      var m = num(mass), a = num(area);
      if (!isFinite(m) || !isFinite(a) || m <= 0 || a <= 0) return;
      var g = m / (a / 10000); // cm² → m²
      lock = true;
      gsm.value = fmt(g, 1);
      oz.value = fmt(g / GSM_PER_OZ, 2);
      lock = false;
      show(fmt(g, 1), fmt(g / GSM_PER_OZ, 2),
        t('sampleNote', { m: fmt(m, 3), a: fmt(a, 1) }));
    }
    if (gsm) gsm.addEventListener('input', function () { if (!lock) fromGsm(); });
    if (oz) oz.addEventListener('input', function () { if (!lock) fromOz(); });
    if (mass) mass.addEventListener('input', fromSample);
    if (area) area.addEventListener('input', fromSample);
    document.addEventListener('gft:lang', function () {
      if (mass && area && num(mass) > 0 && num(area) > 0) fromSample();
      else if (gsm && num(gsm) > 0) fromGsm();
      else if (oz && num(oz) > 0) fromOz();
      else out.textContent = t('needPositive');
    });
  });

  // General Inspection Level II, lot size → code letter (ISO 2859-1 / ANSI Z1.4 Table I).
  var LOTS = [
    [8, 'A'], [15, 'B'], [25, 'C'], [50, 'D'], [90, 'E'], [150, 'F'],
    [280, 'G'], [500, 'H'], [1200, 'J'], [3200, 'K'], [10000, 'L'],
    [35000, 'M'], [150000, 'N'], [500000, 'P'], [Infinity, 'Q']
  ];
  // Base sample size by code letter (Table II-A).
  var N = { A:2, B:3, C:5, D:8, E:13, F:20, G:32, H:50, J:80, K:125, L:200, M:315, N:500, P:800, Q:1250, R:2000 };
  // Resolved normal single-sampling plans after applying the arrow rule.
  // AQL 2.5 and 4.0 only (the pair most garment POs use). Ac/Re and the
  // effective sample size may move to another row when the cell is an arrow.
  var PLAN = {
    '2.5': {
      A: { n:5, ac:0, re:1, arrow:'↓ → C' },
      B: { n:5, ac:0, re:1, arrow:'↓ → C' },
      C: { n:5, ac:0, re:1, arrow:'' },
      D: { n:5, ac:0, re:1, arrow:'↑ → C' },
      E: { n:20, ac:1, re:2, arrow:'↓ → F' },
      F: { n:20, ac:1, re:2, arrow:'' },
      G: { n:32, ac:2, re:3, arrow:'' },
      H: { n:50, ac:3, re:4, arrow:'' },
      J: { n:80, ac:5, re:6, arrow:'' },
      K: { n:125, ac:7, re:8, arrow:'' },
      L: { n:200, ac:10, re:11, arrow:'' },
      M: { n:315, ac:14, re:15, arrow:'' },
      N: { n:500, ac:21, re:22, arrow:'' },
      P: { n:500, ac:21, re:22, arrow:'↑ → N' },
      Q: { n:500, ac:21, re:22, arrow:'↑ → N' }
    },
    '4.0': {
      A: { n:3, ac:0, re:1, arrow:'↓ → B' },
      B: { n:3, ac:0, re:1, arrow:'' },
      C: { n:3, ac:0, re:1, arrow:'↑ → B' },
      D: { n:13, ac:1, re:2, arrow:'↓ → E' },
      E: { n:13, ac:1, re:2, arrow:'' },
      F: { n:20, ac:2, re:3, arrow:'' },
      G: { n:32, ac:3, re:4, arrow:'' },
      H: { n:50, ac:5, re:6, arrow:'' },
      J: { n:80, ac:7, re:8, arrow:'' },
      K: { n:125, ac:10, re:11, arrow:'' },
      L: { n:200, ac:14, re:15, arrow:'' },
      M: { n:315, ac:21, re:22, arrow:'' },
      N: { n:315, ac:21, re:22, arrow:'↑ → M' },
      P: { n:315, ac:21, re:22, arrow:'↑ → M' },
      Q: { n:315, ac:21, re:22, arrow:'↑ → M' }
    }
  };

  function codeFor(lot) {
    for (var i = 0; i < LOTS.length; i++) if (lot <= LOTS[i][0]) return LOTS[i][1];
    return 'Q';
  }

  document.querySelectorAll('.calc[data-calc="aql"]').forEach(function (box) {
    var lotEl = box.querySelector('[name=lot]');
    var out = box.querySelector('output');
    function run() {
      var lot = Math.floor(num(lotEl));
      if (!isFinite(lot) || lot < 2) { out.textContent = t('needLot'); return; }
      var code = codeFor(lot);
      var maj = PLAN['2.5'][code], minr = PLAN['4.0'][code];
      // If a resolved sample exceeds the lot, inspect 100% (standard rule).
      function clip(p, label) {
        var n = p.n, note = '';
        if (n >= lot) { n = lot; note = t('aqlFull'); }
        var arrow = p.arrow ? t('aqlArrow', { arrow: p.arrow }) : '';
        return t('aqlClip', { label: label, n: n, ac: p.ac, re: p.re }) + arrow + note;
      }
      var lines = [
        t('aqlLine1', { lot: lot.toLocaleString('en-US'), code: code, n: N[code] }),
        clip(maj, 'Major AQL 2.5'),
        clip(minr, 'Minor AQL 4.0'),
        t('aqlCritical')
      ];
      out.textContent = lines.join('\n');
    }
    lotEl.addEventListener('input', run);
    document.addEventListener('gft:lang', run);
  });

  // SMV / efficiency, for later pages; harmless if no such calc is on the page.
  document.querySelectorAll('.calc[data-calc="smv"]').forEach(function (box) {
    var obs = box.querySelector('[name=obs]');
    var unit = box.querySelector('[name=unit]');
    var rating = box.querySelector('[name=rating]');
    var allow = box.querySelector('[name=allow]');
    var out = box.querySelector('output');
    function run() {
      var t = num(obs), r = num(rating), a = num(allow);
      if (!isFinite(t) || !isFinite(r) || !isFinite(a) || t <= 0 || r <= 0) {
        out.textContent = '請輸入觀測時間、評比與寬放 / Enter observed time, rating and allowance';
        return;
      }
      var minutes = (unit && unit.value === 's') ? t / 60 : t;
      var basic = minutes * (r / 100);
      var smv = basic * (1 + a / 100);
      var pph = 60 / smv;
      out.textContent = 'Basic time ' + fmt(basic, 3) + ' min\nSMV ' + fmt(smv, 3) + ' min\n100% 產能 ' + fmt(pph, 1) + ' pcs/h';
    }
    ['input', 'change'].forEach(function (ev) {
      [obs, unit, rating, allow].forEach(function (el) { if (el) el.addEventListener(ev, run); });
    });
  });

  document.querySelectorAll('.calc[data-calc="efficiency"]').forEach(function (box) {
    var output = box.querySelector('[name=output]');
    var smv = box.querySelector('[name=smv]');
    var people = box.querySelector('[name=people]');
    var minutes = box.querySelector('[name=minutes]');
    var out = box.querySelector('output');
    function run() {
      var q = num(output), s = num(smv), p = num(people), m = num(minutes);
      if (![q, s, p, m].every(function (x) { return isFinite(x) && x > 0; })) {
        out.textContent = '請輸入產量、SMV、人數與出勤分鐘 / Enter output, SMV, operators and minutes';
        return;
      }
      var eff = (q * s) / (p * m) * 100;
      var target = (p * m * (eff / 100)) / s;
      out.textContent = '線效率 Line efficiency = ' + fmt(eff, 1) + ' %\n（產量 × SMV）÷（人數 × 出勤分鐘）× 100';
    }
    [output, smv, people, minutes].forEach(function (el) { if (el) el.addEventListener('input', run); });
  });

  document.querySelectorAll('[data-table-filter]').forEach(function (input) {
    var table = input.closest('article, main').querySelector('table');
    if (!table) return;
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      table.querySelectorAll('tbody tr').forEach(function (tr) {
        tr.style.display = !q || tr.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
      });
    });
  });
})();
