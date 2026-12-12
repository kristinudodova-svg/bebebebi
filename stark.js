let audioCtx = null;

function playSound(type) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(1120, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'alarm') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.linearRampToValueAtTime(760, now + 0.25);
      osc.frequency.linearRampToValueAtTime(420, now + 0.5);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      osc.start(now);
      osc.stop(now + 0.52);
    } else if (type === 'repulsor') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(1450, now + 0.35);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.38);
    } else if (type === 'servo') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(290, now + 0.14);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    }
  } catch (e) {}
}

let isAlert = false;
let isParty = false;
let reactorClicks = 0;
let reactorTimer = null;
let dummyInterval = null;
let currentSuit = 0;

const toastEl = document.getElementById('jarvis-toast');
const statMode = document.getElementById('stat-mode');
const statReactor = document.getElementById('stat-reactor');
const statHolo = document.getElementById('stat-holo');

function setMessage(msg) {
  toastEl.textContent = msg;
}

const svg = document.getElementById('scene');
const holos = document.querySelectorAll('.draggable-holo');
let activeHolo = null;
let dragOffset = { x: 0, y: 0 };

function getSvgPoint(evt) {
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX;
  pt.y = evt.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

function updateHoloTransform(el) {
  const x = parseFloat(el.dataset.x);
  const y = parseFloat(el.dataset.y);
  const s = parseFloat(el.dataset.scale);
  el.setAttribute('transform', `translate(${x}, ${y}) scale(${s})`);
}

holos.forEach((holo) => {
  holo.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    activeHolo = holo;
    holo.setPointerCapture(e.pointerId);
    const pt = getSvgPoint(e);
    dragOffset.x = pt.x - parseFloat(holo.dataset.x);
    dragOffset.y = pt.y - parseFloat(holo.dataset.y);

    svg.appendChild(holo);
    playSound('click');

    const names = {
      'holo-helmet': 'ШЛЕМ MARK-85',
      'holo-reactor': 'ДУГОВОЙ РЕАКТОР',
      'holo-telemetry': 'РЕПУЛЬСОРЫ',
      'holo-chest': 'КАРКАС БРОНИ'
    };
    statHolo.textContent = names[holo.id] || 'CAD-ПРОЕКЦИЯ';
  });

  holo.addEventListener('pointermove', (e) => {
    if (activeHolo !== holo) return;
    const pt = getSvgPoint(e);
    const nx = Math.max(120, Math.min(1280, pt.x - dragOffset.x));
    const ny = Math.max(90, Math.min(580, pt.y - dragOffset.y));
    holo.dataset.x = nx;
    holo.dataset.y = ny;
    updateHoloTransform(holo);

    const beam = document.getElementById('hand-beam');
    beam.setAttribute('x2', nx - 539);
    beam.setAttribute('y2', ny - 297);
  });

  holo.addEventListener('pointerup', (e) => {
    if (activeHolo === holo) {
      holo.releasePointerCapture(e.pointerId);
      activeHolo = null;
    }
  });

  holo.addEventListener('wheel', (e) => {
    e.preventDefault();
    e.stopPropagation();
    let scale = parseFloat(holo.dataset.scale);
    scale += e.deltaY < 0 ? 0.08 : -0.08;
    scale = Math.max(0.55, Math.min(1.65, scale));
    holo.dataset.scale = scale.toFixed(2);
    updateHoloTransform(holo);
    playSound('click');
    setMessage(`Д.Ж.А.Р.В.И.С.: Масштаб чертежа — ${Math.round(scale * 100)}%`);
  }, { passive: false });
});

function toggleAlertMode() {
  isAlert = !isAlert;
  isParty = false;
  document.body.classList.remove('party-mode');

  const alertOverlay = document.getElementById('alertOverlay');
  const tonyArmLeft = document.getElementById('tony-arm-left');
  const tonyArmRight = document.getElementById('tony-arm-right');
  const dummyBot = document.getElementById('dummy-bot');
  const foamCloud = document.getElementById('foam-cloud');

  if (isAlert) {
    document.body.classList.add('alert-mode');
    alertOverlay.setAttribute('opacity', '0.85');
    statMode.textContent = 'БОЕВАЯ ТРЕВОГА!';
    statReactor.textContent = 'ФОРСАЖ // 140%';
    setMessage('ВНИМАНИЕ! ОБНАРУЖЕНА УГРОЗА ПЕРИМЕТРУ! АКТИВАЦИЯ ПРОТОКОЛА ЗАЩИТЫ!');
    playSound('alarm');

    tonyArmLeft.setAttribute('transform', 'translate(-44, 82) rotate(-32)');
    tonyArmRight.setAttribute('transform', 'translate(44, 82) rotate(-25)');

    dummyBot.setAttribute('opacity', '1');
    foamCloud.setAttribute('opacity', '0.92');

    let step = 0;
    clearInterval(dummyInterval);
    dummyInterval = setInterval(() => {
      step++;
      const offsetX = 1090 + Math.sin(step * 1.4) * 38;
      const armAngle = Math.sin(step * 2.1) * 18;
      dummyBot.setAttribute('transform', `translate(${offsetX}, 630) scale(0.95)`);
      document.getElementById('dummy-arm').setAttribute('transform', `translate(0, -90) rotate(${armAngle})`);
      foamCloud.setAttribute('opacity', step % 2 === 0 ? '0.95' : '0.6');
      if (step % 3 === 0) playSound('servo');
    }, 220);
  } else {
    resetAllSystems();
  }
}

function pokeTony() {
  playSound('repulsor');
  const armR = document.getElementById('tony-arm-right');
  armR.setAttribute('transform', 'translate(44, 82) rotate(-14)');
  setTimeout(() => {
    if (!isAlert) armR.setAttribute('transform', 'translate(44, 82)');
  }, 450);
  setMessage('ТОНИ СТАРК: «Джарвис, выведи обновлённую развёртку стабилизаторов на главный экран».');
}

function clickArcReactor(e) {
  e.stopPropagation();
  reactorClicks++;
  playSound('click');

  clearTimeout(reactorTimer);
  reactorTimer = setTimeout(() => {
    reactorClicks = 0;
  }, 1500);

  if (reactorClicks >= 5) {
    reactorClicks = 0;
    activateHousePartyProtocol();
  } else {
    setMessage(`ДУГОВОЙ РЕАКТОР: Импульсная проверка (${reactorClicks}/5)`);
  }
}

function activateHousePartyProtocol() {
  isAlert = false;
  isParty = true;
  document.body.classList.remove('alert-mode');
  document.body.classList.add('party-mode');
  clearInterval(dummyInterval);

  statMode.textContent = 'ПРОТОКОЛ «ВЕЧЕРИНКА»';
  statReactor.textContent = 'ПЕРЕГРУЗКА // 200%';
  setMessage('ПАСХАЛКА АКТИВИРОВАНА: ПРОТОКОЛ «ДОМАШНЯЯ ВЕЧЕРИНКА» — ВСЕ КОСТЮМЫ В БОЕВОЙ ГОТОВНОСТИ!');
  playSound('repulsor');

  document.getElementById('bay-light-1').setAttribute('fill', 'rgba(255, 200, 40, 0.35)');
  document.getElementById('bay-light-2').setAttribute('fill', 'rgba(255, 200, 40, 0.35)');
  document.getElementById('dummy-bot').setAttribute('opacity', '1');
  document.getElementById('foam-cloud').setAttribute('opacity', '0.85');
}

function triggerWorkbenchEasterEgg() {
  playSound('servo');
  const dummyBot = document.getElementById('dummy-bot');
  const foamCloud = document.getElementById('foam-cloud');

  dummyBot.setAttribute('opacity', '1');
  dummyBot.setAttribute('transform', 'translate(1110, 630) scale(0.92)');
  foamCloud.setAttribute('opacity', '0.95');
  setMessage('ПАСХАЛКА НА ВЕРСТАКЕ: Эспрессо-машина задымилась! Дубина немедленно заливает её пеной!');

  setTimeout(() => {
    if (!isAlert && !isParty) {
      foamCloud.setAttribute('opacity', '0');
      dummyBot.setAttribute('opacity', '0.72');
      dummyBot.setAttribute('transform', 'translate(1155, 630) scale(0.84)');
    }
  }, 2600);
}

function pokeDummy() {
  playSound('servo');
  const head = document.getElementById('dummy-head');
  const foam = document.getElementById('foam-cloud');
  head.setAttribute('transform', 'translate(0, -115) rotate(-18)');
  foam.setAttribute('opacity', '0.85');
  setMessage('ДУБИНА (U-01): *Обиженно жужжит сервоприводами и делает предупредительный пшик пеной*');

  setTimeout(() => {
    if (!isAlert) {
      head.setAttribute('transform', 'translate(0, -115) rotate(0)');
      foam.setAttribute('opacity', '0');
    }
  }, 1200);
}

function inspectSuit(num, desc) {
  playSound('click');
  document.getElementById('bay-light-1').setAttribute('fill', num === 1 ? 'rgba(0, 229, 255, 0.28)' : 'rgba(0, 216, 255, 0.09)');
  document.getElementById('bay-light-2').setAttribute('fill', num === 2 ? 'rgba(0, 229, 255, 0.28)' : 'rgba(0, 216, 255, 0.09)');
  statHolo.textContent = `БРОНЯ MARK ${num === 1 ? 'III' : 'V'}`;
  setMessage(`СКАНЕР ВИТРИНЫ: ${desc}`);
}

function runDiagnostics() {
  playSound('click');
  statMode.textContent = 'ДИАГНОСТИКА';
  setMessage('Д.Ж.А.Р.В.И.С.: Полное сканирование нано-структуры брони Mark-85 завершено. Дефектов не выявлено.');
}

function testRepulsors() {
  playSound('repulsor');
  statMode.textContent = 'ТЕСТ РЕПУЛЬСОРОВ';
  const armR = document.getElementById('tony-arm-right');
  armR.setAttribute('transform', 'translate(44, 82) rotate(-22)');
  setMessage('ТЕСТ РЕПУЛЬСОРОВ: Импульсный выброс 8.4 кН стабилен.');
  setTimeout(() => {
    if (!isAlert) {
      armR.setAttribute('transform', 'translate(44, 82)');
      statMode.textContent = 'ШТАТНЫЙ РЕЖИМ';
    }
  }, 1400);
}

function cycleSuits() {
  currentSuit = currentSuit === 1 ? 2 : 1;
  if (currentSuit === 1) {
    inspectSuit(1, 'MARK III — Готов к развёртыванию');
  } else {
    inspectSuit(2, 'MARK V — Аварийный модульный комплект');
  }
}

function resetHolos() {
  playSound('click');
  const defaults = {
    'holo-helmet': { x: 760, y: 265, s: 1 },
    'holo-reactor': { x: 1055, y: 185, s: 1 },
    'holo-telemetry': { x: 1055, y: 385, s: 1 },
    'holo-chest': { x: 365, y: 145, s: 0.95 }
  };

  Object.keys(defaults).forEach((id) => {
    const el = document.getElementById(id);
    el.dataset.x = defaults[id].x;
    el.dataset.y = defaults[id].y;
    el.dataset.scale = defaults[id].s;
    updateHoloTransform(el);
  });

  const beam = document.getElementById('hand-beam');
  beam.setAttribute('x2', '170');
  beam.setAttribute('y2', '-5');
  setMessage('Д.Ж.А.Р.В.И.С.: Позиции и масштаб голограмм сброшены к исходным.');
}

function resetAllSystems() {
  isAlert = false;
  isParty = false;
  document.body.classList.remove('alert-mode', 'party-mode');
  clearInterval(dummyInterval);

  document.getElementById('alertOverlay').setAttribute('opacity', '0');
  document.getElementById('tony-arm-left').setAttribute('transform', 'translate(-44, 82)');
  document.getElementById('tony-arm-right').setAttribute('transform', 'translate(44, 82)');

  const dummyBot = document.getElementById('dummy-bot');
  dummyBot.setAttribute('opacity', '0.72');
  dummyBot.setAttribute('transform', 'translate(1155, 630) scale(0.84)');
  document.getElementById('dummy-arm').setAttribute('transform', 'translate(0, -90)');
  document.getElementById('foam-cloud').setAttribute('opacity', '0');

  document.getElementById('bay-light-1').setAttribute('fill', 'rgba(0, 216, 255, 0.09)');
  document.getElementById('bay-light-2').setAttribute('fill', 'rgba(0, 216, 255, 0.09)');

  statMode.textContent = 'ШТАТНЫЙ РЕЖИМ';
  statReactor.textContent = '100% // 3.2 ГДж';
  statHolo.textContent = 'ШЛЕМ MARK-85';
  playSound('click');
  setMessage('Д.Ж.А.Р.В.И.С.: Все системы мастерской переведены в штатный режим.');
}

/* EXTRAS-START */
(function () {
  var CFG = {"konami": "konami", "eggs": {"konami": ["Я — Железный человек", "Тони снял шлем и поправил волосы. Спецэффекты тут бесплатные.", "🔴"], "ironman": ["Я — Железный человек", "Всё сказано. Занавес.", "🦾"], "jarvis": ["Старый друг", "Джарвис: «К вашим услугам, сэр. Как всегда.»", "🤖"], "friday": ["Пятница на связи", "Пятница: «Босс, вы снова не спали?»", "💬"], "pepper": ["Пеппер Поттс", "Тони: «Пеппер, я не спал. То есть спал. Ну… немного.»", "💍"], "three": ["Три тысячи", "«Люблю тебя три тысячи раз.»", "❤️"], "avengers": ["Общий сбор", "Мстители собираются. Все с кофе.", "🛡️"], "dume": ["Дам-И обиделся", "Дам-И отъехал в угол. Огнетушитель остался при нём.", "🧯"], "coffee": ["Пятая чашка", "Тони: «Это не кофеин. Это топливо для гения.»", "☕"]}, "words": {"ironman": "ironman", "железный человек": "ironman", "jarvis": "jarvis", "джарвис": "jarvis", "friday": "friday", "пятница": "friday", "pepper": "pepper", "пеппер": "pepper", "3000": "three", "avengers": "avengers", "мстители": "avengers"}, "hot": [{"sel": "#tony-stark", "name": "Тони Старк", "lines": ["Не отвлекай меня, я гений.", "Работаю. Это называется «думать». Ты тоже попробуй.", "Где мой кофе? Кто-то тронул кофе.", "Я миллиардер, плейбой, филантроп. И сегодня ещё и сантехник.", "Джарвис, запиши: пункт первый — не доверять роботам с огнетушителями.", "Говорят, мне нужно спать. Это легенда."]}, {"sel": "#arc-reactor-btn", "name": "Дуговой реактор", "lines": ["Не трогай. Он… ну, мне важен.", "Светится. Ласково так. Как кошка.", "Три тысячи ватт заботы.", "Если нажать — реактор мигнёт. Если нажать вдвое — Джарвис вздохнёт."]}, {"sel": "#coffee-machine", "name": "Кофемашина", "lines": ["Кофе — топливо гения.", "Кофемашина шипит. Тони делает вид, что это не относится к нему.", "Осторожно, горячо. И дорого. Очень.", "Капучино «Железный». Без сахара, без совести."], "egg": [5, "coffee"]}, {"sel": "#dummy-bot", "name": "Дам-И", "lines": ["Дам-И жалобно жужжит. Тянет клешню к огнетушителю.", "Дам-И машет клешнёй. Возможно, это приветствие.", "Дам-И перепутал тебя с кофе. Лучше отойти.", "Дам-И: *звук, похожий на тихий всхлип*", "Дам-И уронил отвёртку. Тони это слышит даже из другого корпуса."], "egg": [7, "dume"]}, {"sel": "#suit-bay-1", "name": "Витрина №1", "lines": ["Mark III. Золото и титан. Я в нём ещё красивее.", "Первая «настоящая» броня. Дальше только прогресс.", "Внутри пахнет победой и немножко пылью."]}, {"sel": "#suit-bay-2", "name": "Витрина №2", "lines": ["Серия экспериментальных костюмов. Ничего не включать.", "Если вы это включили, вам придётся его выключить. А потом объяснить Пеппер.", "Этот костюм — моя гордость и моя головная боль."]}, {"sel": "#workbench-group", "name": "Верстак", "lines": ["Тут вечный беспорядок. Это система.", "Если что-то найдётся, это случайность.", "На верстаке лежит гаечный ключ. Он только что лежал в другом месте.", "Здесь родилась большая часть моих идей. И больших проблем."]}, {"sel": "#holo-helmet", "name": "Голограмма шлема", "lines": ["Д.Ж.А.Р.В.И.С.: Шлем в сборке, сэр. Просьба не тыкать пальцем.", "Голограмма мигнула и показала сборку заново.", "Шлем вращается. Если смотреть долго — хочется потрогать."]}, {"sel": "#holo-reactor", "name": "Голограмма реактора", "lines": ["Д.Ж.А.Р.В.И.С.: Реактор стабилен. Вы — нет.", "Показатели в норме. Кроме энтузиазма."]}, {"sel": "#holo-telemetry", "name": "Телеметрия", "lines": ["Д.Ж.А.Р.В.И.С.: Всё идёт по плану. Это настораживает.", "Графики растут. Это либо успех, либо ошибка."]}, {"sel": "#holo-chest", "name": "Нагрудник", "lines": ["Д.Ж.А.Р.В.И.С.: Нагрудник откалиброван, сэр.", "Голограмма нагрудника просит не щекотать."]}, {"sel": "#jarvis-toast", "name": "Д.Ж.А.Р.В.И.С.", "lines": ["Я вам не телеграф.", "Сэр, я всё слышу.", "Не стучите по сообщению, оно не откроется."]}, {"sel": "#scene", "name": "Мастерская", "lines": ["В мастерской Старка всё стоит дороже, чем кажется.", "Тут столько проводов, что можно запутаться в собственных мыслях.", "Лампы мигнули. Это Джарвис подмигнул.", "Кто-то оставил кружку на детали. Кто-то будет наказан."]}]};
  var counts = {}, bags = {}, typed = '', kpos = 0, bt, nt;
  var KON = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  function mode() { return document.body.classList.contains('diplomator-mode') ? 'diplomator' : 'anton'; }
  function pick(id, lines) {
    if (!bags[id] || !bags[id].length) bags[id] = lines.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    return lines[bags[id].pop()];
  }
  function bubble(name, text, x, y) {
    var old = document.querySelector('.xb'); if (old) old.remove(); clearTimeout(bt);
    var b = document.createElement('div'); b.className = 'xb';
    var n = document.createElement('b'); n.textContent = name; b.appendChild(n); b.appendChild(document.createTextNode(text));
    var below = y < 90;
    b.style.left = Math.min(window.innerWidth - 150, Math.max(150, x)) + 'px';
    b.style.top = (below ? y + 18 : y - 14) + 'px';
    if (below) b.style.transform = 'translate(-50%, 0)';
    document.body.appendChild(b);
    bt = setTimeout(function () { b.style.opacity = 0; setTimeout(function () { b.remove(); }, 400); }, 3800);
  }
  function rain(emoji, n) {
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span'); s.className = 'xb-rain'; s.textContent = emoji;
      s.style.left = Math.random() * 96 + 'vw'; s.style.animationDuration = (2 + Math.random() * 2) + 's'; s.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.appendChild(s); (function (el) { setTimeout(function () { el.remove(); }, 5000); })(s);
    }
  }
  function egg(id) {
    var e = CFG.eggs[id]; if (!e) return;
    var bn = document.querySelector('.xb-banner');
    if (!bn) { bn = document.createElement('div'); bn.className = 'xb-banner'; document.body.appendChild(bn); }
    bn.textContent = '🥚 ' + e[0] + ' — ' + e[1]; bn.classList.add('show');
    clearTimeout(nt); nt = setTimeout(function () { bn.classList.remove('show'); }, 4200);
    rain(e[2] || '✨', 18);
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    for (var i = 0; i < CFG.hot.length; i++) {
      var h = CFG.hot[i], m = null;
      try { m = t.closest(h.sel); } catch (err) {}
      if (!m) continue;
      var c = counts[i] = (counts[i] || 0) + 1;
      var lines = Array.isArray(h.lines) ? h.lines : h.lines[mode()];
      bubble(h.name, pick(i + (Array.isArray(h.lines) ? '' : mode()), lines), e.clientX, e.clientY);
      if (h.egg && c === h.egg[0]) egg(h.egg[1]);
      return;
    }
  }, true);
  document.addEventListener('keydown', function (e) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kpos = k === KON[kpos] ? kpos + 1 : (k === KON[0] ? 1 : 0);
    if (kpos === KON.length) { kpos = 0; egg(CFG.konami); }
    if (e.key.length === 1 && !/^(INPUT|SELECT|TEXTAREA)$/.test((e.target.tagName || ''))) {
      typed = (typed + k).slice(-14);
      for (var w in CFG.words) if (typed.slice(-w.length) === w) { egg(CFG.words[w]); typed = ''; break; }
    }
  });
})();
/* EXTRAS-END */
