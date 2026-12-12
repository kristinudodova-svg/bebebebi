/* Общая анимация взаимодействия: клик/тап, кнопки, смена текста и шкал */
(function () {
  if (window.FX) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FX = (window.FX = { quiet: function (fn) { fn(); } });
  if (reduce) return;

  var SVG_HOT = '.clickable, .hot, .interactive-item, .char-group, .draggable-holo, .draggable-mandala, [data-hot], #portal-ring';
  var HTML_INT = 'button, label, summary, a, [role="button"], .char-unit, .chest-unit, #portrait-frame';
  var TEXT_SEL = '#dialog-text, #dialogue-text, #jarvis-toast, #character-speech, #scene-narration, #prev-reply-text, #dialogue-speaker, #bp-status, #status-hint, #closeup-title, #closeup-quote, #location-desc';
  var VAL_SEL = '#val-konig-trust, #val-ghost-trust, #val-hunger, #val-energy, #val-affection, #val-control, #val-comfort, #egg-val, #web-val, #completed-val, #salary-val, #thefts-val, #treasury-val, #stat-mode, #stat-reactor, #stat-holo';
  var BAR_SEL = '.progress-bar, .stat-fill';

  function animate(el, frames, opts) {
    if (el && el.animate) { try { el.animate(frames, opts); } catch (e) {} }
  }

  function bump(el) {
    animate(el, [
      { transform: 'scale(1)' },
      { transform: 'scale(0.93)', offset: 0.35 },
      { transform: 'scale(1.05)', offset: 0.7 },
      { transform: 'scale(1)' }
    ], { duration: 320, easing: 'ease-out' });
  }

  function flash(el) {
    animate(el, [
      { filter: 'brightness(1)' },
      { filter: 'brightness(1.6) drop-shadow(0 0 7px rgba(255,255,255,0.9))', offset: 0.35 },
      { filter: 'brightness(1)' }
    ], { duration: 420, easing: 'ease-out' });
  }

  function ripple(x, y) {
    var r = document.createElement('div');
    r.className = 'fx-ripple';
    r.style.left = x + 'px';
    r.style.top = y + 'px';
    document.body.appendChild(r);
    setTimeout(function () { r.remove(); }, 650);

    for (var i = 0; i < 6; i++) {
      var s = document.createElement('div');
      s.className = 'fx-spark';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      document.body.appendChild(s);
      var a = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
      var d = 18 + Math.random() * 20;
      animate(s, [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(0.2)', opacity: 0 }
      ], { duration: 520, easing: 'ease-out' });
      (function (el) { setTimeout(function () { el.remove(); }, 560); })(s);
    }
  }

  document.addEventListener('pointerdown', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var svgEl = t.closest(SVG_HOT);
    var htmlEl = t.closest(HTML_INT);
    var stage = t.closest('#stage');
    if (!svgEl && !htmlEl && !stage) return;
    if (!svgEl && htmlEl && (htmlEl.disabled || htmlEl.getAttribute('aria-disabled') === 'true')) return;
    ripple(e.clientX, e.clientY);
    if (svgEl) flash(svgEl);
    else if (htmlEl && htmlEl.tagName !== 'A') bump(htmlEl);
  }, true);

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.tagName === 'SELECT') bump(t);
    else if (t.type === 'checkbox') bump(t.closest('label') || t);
  }, true);

  /* Смена текста реплик и значений */
  var pending = null;
  var mo = new MutationObserver(function (records) {
    var texts = new Set(), vals = new Set();
    records.forEach(function (r) {
      var n = r.target;
      if (n.nodeType === 3) n = n.parentElement;
      if (!n || !n.closest) return;
      var tx = n.closest(TEXT_SEL);
      if (tx instanceof HTMLElement) texts.add(tx);
      var v = n.closest(VAL_SEL);
      if (v instanceof HTMLElement) vals.add(v);
    });
    texts.forEach(function (el) {
      animate(el, [
        { opacity: 0.1, filter: 'brightness(1.7)' },
        { opacity: 1, filter: 'brightness(1)' }
      ], { duration: 340, easing: 'ease-out' });
    });
    vals.forEach(function (el) {
      animate(el, [
        { transform: 'scale(1)', filter: 'brightness(1)' },
        { transform: 'scale(1.28)', filter: 'brightness(1.8)', offset: 0.4 },
        { transform: 'scale(1)', filter: 'brightness(1)' }
      ], { duration: 420, easing: 'ease-out' });
    });
  });
  mo.observe(document.body, { childList: true, characterData: true, subtree: true });

  /* Шкалы: вспышка при изменении ширины */
  var bars = [];
  var barMo = new MutationObserver(function (records) {
    var seen = new Set();
    records.forEach(function (r) {
      if (seen.has(r.target)) return;
      seen.add(r.target);
      animate(r.target, [
        { filter: 'brightness(1)' },
        { filter: 'brightness(1.9) drop-shadow(0 0 6px rgba(255,255,255,0.8))', offset: 0.4 },
        { filter: 'brightness(1)' }
      ], { duration: 520, easing: 'ease-out' });
    });
  });
  function watchBars() {
    document.querySelectorAll(BAR_SEL).forEach(function (b) {
      barMo.observe(b, { attributes: true, attributeFilter: ['style'] });
      bars.push(b);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchBars);
  else watchBars();

  /* Для тихих обновлений (например, постепенная трата сытости) */
  FX.quiet = function (fn) {
    fn();
    mo.takeRecords();
    barMo.takeRecords();
  };
})();
