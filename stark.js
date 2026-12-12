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
    if (e.target.closest && e.target.closest('.holo-switch')) {
      e.preventDefault();
      nextHoloView(holo);
      return;
    }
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
    setHoloView(el, 0);
  });

  const beam = document.getElementById('hand-beam');
  beam.setAttribute('x2', '170');
  beam.setAttribute('y2', '-5');
  setMessage('Д.Ж.А.Р.В.И.С.: Позиции и масштаб голограмм сброшены к исходным.');
}



/* ---------- Дубина: остаётся на месте, двигается только рука и пена ---------- */
const DUMMY_HOME = 'translate(1155, 630) scale(0.84)';
const DUMMY_ARM_HOME = 'translate(0, -90)';
const DUMMY_HEAD_HOME = 'translate(-68, -38)';
let dummyTimer = null;

function dummyEls() {
  return {
    bot: document.getElementById('dummy-bot'),
    arm: document.getElementById('dummy-arm'),
    head: document.getElementById('dummy-head'),
    foam: document.getElementById('foam-cloud')
  };
}

function dummyRest() {
  const d = dummyEls();
  clearInterval(dummyInterval);
  clearTimeout(dummyTimer);
  d.bot.setAttribute('transform', DUMMY_HOME);
  d.bot.setAttribute('opacity', '0.92');
  d.arm.setAttribute('transform', DUMMY_ARM_HOME);
  d.head.setAttribute('transform', DUMMY_HEAD_HOME);
  d.foam.setAttribute('opacity', '0');
}

/* Короткий залп пеной: рука качнётся и вернётся ровно на своё место */
function dummySpray(ms) {
  const d = dummyEls();
  clearTimeout(dummyTimer);
  d.arm.setAttribute('transform', DUMMY_ARM_HOME + ' rotate(-12)');
  d.head.setAttribute('transform', DUMMY_HEAD_HOME + ' rotate(-10)');
  d.foam.setAttribute('opacity', '0.92');
  dummyTimer = setTimeout(() => {
    if (!isAlert && !isParty) dummyRest();
  }, ms);
}

/* Тревога: Дубина машет рукой и пенит на месте */
function dummyPanic() {
  const d = dummyEls();
  clearInterval(dummyInterval);
  d.bot.setAttribute('opacity', '1');
  let step = 0;
  dummyInterval = setInterval(() => {
    step++;
    d.arm.setAttribute('transform', DUMMY_ARM_HOME + ' rotate(' + (Math.sin(step * 1.1) * 16 - 6) + ')');
    d.head.setAttribute('transform', DUMMY_HEAD_HOME + ' rotate(' + (Math.sin(step * 1.7) * 12) + ')');
    d.foam.setAttribute('opacity', step % 2 === 0 ? '0.95' : '0.6');
    if (step % 3 === 0) playSound('servo');
  }, 220);
}

function toggleAlertMode() {
  isAlert = !isAlert;
  isParty = false;
  document.body.classList.remove('party-mode');

  const alertOverlay = document.getElementById('alertOverlay');
  const tonyArmLeft = document.getElementById('tony-arm-left');
  const tonyArmRight = document.getElementById('tony-arm-right');

  if (isAlert) {
    document.body.classList.add('alert-mode');
    alertOverlay.setAttribute('opacity', '0.85');
    statMode.textContent = 'БОЕВАЯ ТРЕВОГА!';
    statReactor.textContent = 'ФОРСАЖ // 140%';
    setMessage('ВНИМАНИЕ! ОБНАРУЖЕНА УГРОЗА ПЕРИМЕТРУ! АКТИВАЦИЯ ПРОТОКОЛА ЗАЩИТЫ!');
    playSound('alarm');
    tonyArmLeft.setAttribute('transform', 'translate(-44, 82) rotate(-32)');
    tonyArmRight.setAttribute('transform', 'translate(44, 82) rotate(-25)');
    dummyPanic();
  } else {
    resetAllSystems();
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
  dummyPanic();
}

function triggerWorkbenchEasterEgg() {
  playSound('servo');
  setMessage('Д.Ж.А.Р.В.И.С.: Эспрессо-машина задымилась. Дубина заливает её пеной, сэр.');
  dummySpray(2600);
}

function pokeDummy() {
  playSound('servo');
  setMessage('Д.Ж.А.Р.В.И.С.: Дубина обиженно жужжит сервоприводами и делает предупредительный «пш».');
  dummySpray(1300);
}

function resetAllSystems() {
  isAlert = false;
  isParty = false;
  document.body.classList.remove('alert-mode', 'party-mode');

  document.getElementById('alertOverlay').setAttribute('opacity', '0');
  document.getElementById('tony-arm-left').setAttribute('transform', 'translate(-44, 82)');
  document.getElementById('tony-arm-right').setAttribute('transform', 'translate(44, 82)');
  dummyRest();

  document.getElementById('bay-light-1').setAttribute('fill', 'rgba(0, 216, 255, 0.09)');
  document.getElementById('bay-light-2').setAttribute('fill', 'rgba(0, 216, 255, 0.09)');

  statMode.textContent = 'ШТАТНЫЙ РЕЖИМ';
  statReactor.textContent = '100% // 3.2 ГДж';
  statHolo.textContent = 'ШЛЕМ MARK-85';
  playSound('click');
  setMessage('Д.Ж.А.Р.В.И.С.: Все системы мастерской переведены в штатный режим.');
}

/* ---------- Голограммы: переключение изображений ---------- */
const HOLO_VIEWS = {
  'holo-helmet': ['ШЛЕМ MARK-85', 'ШЛЕМ MARK III', 'КАРКАС ШЛЕМА'],
  'holo-reactor': ['ДУГОВОЙ РЕАКТОР', 'ТЕМПЕРАТУРА ЯДРА', 'НОВЫЙ ЭЛЕМЕНТ'],
  'holo-telemetry': ['РЕПУЛЬСОРЫ', 'ТЯГА ПО ВРЕМЕНИ', 'РАДАР СИСТЕМ'],
  'holo-chest': ['КАРКАС БРОНИ', 'ПЕРЧАТКА', 'БОТИНОК']
};

function setHoloView(holo, index) {
  const names = HOLO_VIEWS[holo.id];
  const n = ((index % names.length) + names.length) % names.length;
  holo.dataset.view = n;
  holo.querySelectorAll('.holo-view').forEach((v) => {
    v.style.display = Number(v.dataset.view) === n ? '' : 'none';
  });
  const counter = holo.querySelector('.holo-count');
  if (counter) counter.textContent = '↻ ' + (n + 1) + '/' + names.length;
  return names[n];
}

function nextHoloView(holo) {
  const name = setHoloView(holo, Number(holo.dataset.view || 0) + 1);
  playSound('click');
  statHolo.textContent = name;
  setMessage('Д.Ж.А.Р.В.И.С.: Изображение на голограмме сменено — ' + name + '.');
}

function cycleHoloImages() {
  let last = '';
  document.querySelectorAll('.draggable-holo').forEach((h) => {
    last = setHoloView(h, Number(h.dataset.view || 0) + 1);
  });
  playSound('click');
  statHolo.textContent = 'ВСЕ ГОЛОГРАММЫ';
  setMessage('Д.Ж.А.Р.В.И.С.: Изображения на всех голограммах переключены.');
}

/* EXTRAS-START */
(function () {
  var CFG = {"konami": "konami", "eggs": {"konami": ["Я — Железный человек", "Тони снял шлем и поправил волосы. Спецэффекты тут бесплатные.", "🔴"], "ironman": ["Я — Железный человек", "Всё сказано. Занавес.", "🦾"], "jarvis": ["Старый друг", "Джарвис: «К вашим услугам, сэр. Как всегда.»", "🤖"], "friday": ["Пятница на связи", "Пятница: «Босс, вы снова не спали?»", "💬"], "pepper": ["Пеппер Поттс", "Тони: «Пеппер, я не спал. То есть спал. Ну… немного.»", "💍"], "three": ["Три тысячи", "«Люблю тебя три тысячи раз.»", "❤️"], "avengers": ["Общий сбор", "Мстители собираются. Все с кофе.", "🛡️"], "dume": ["Дам-И обиделся", "Дам-И отъехал в угол. Огнетушитель остался при нём.", "🧯"], "coffee": ["Пятая чашка", "Тони: «Это не кофеин. Это топливо для гения.»", "☕"]}, "words": {"ironman": "ironman", "железный человек": "ironman", "jarvis": "jarvis", "джарвис": "jarvis", "friday": "friday", "пятница": "friday", "pepper": "pepper", "пеппер": "pepper", "3000": "three", "avengers": "avengers", "мстители": "avengers"}, "hot": [{"sel": "#tony-stark", "name": "Тони Старк", "lines": ["Не отвлекай меня, я гений.", "Работаю. Это называется «думать». Ты тоже попробуй.", "Где мой кофе? Кто-то тронул кофе.", "Я миллиардер, плейбой, филантроп. И сегодня ещё и сантехник.", "Джарвис, запиши: пункт первый — не доверять роботам с огнетушителями.", "Говорят, мне нужно спать. Это легенда."], "who": "#tony-stark"}, {"sel": "#arc-reactor-btn", "name": "Тони Старк", "lines": ["Реактор — это моё сердце. Не буквально. Почти.", "Не тыкай так! Он тёплый и немного обидчивый.", "Три целых две десятых гигаджоуля, и всё это у меня на груди. Мило, да?", "Пять раз быстро — и будет вечеринка. Я ничего не говорил."], "who": "#tony-stark"}, {"sel": "#coffee-machine", "name": "Тони Старк", "lines": ["Эспрессо-ядро. Сложнее реактора и гораздо важнее.", "Если она задымится, виноват будет Дубина. Всегда Дубина.", "Без кофе я не гений, а просто миллиардер.", "Джарвис, ещё один двойной. Нет, тройной."], "egg": [5, "coffee"], "who": "#tony-stark"}, {"sel": "#dummy-bot", "name": "Тони Старк", "lines": ["Дубина! Я просил кофе, а не пенный душ!", "Он у меня с первой версии. Руки кривые, душа золотая.", "Не обижай его. Он обидится и зальёт меня пеной. Опять.", "Дубина, место! Нет, не «пш». Место!", "Лучший сотрудник месяца. Единственный сотрудник, если честно."], "egg": [7, "dume"], "who": "#tony-stark"}, {"sel": "#suit-bay-1", "name": "Тони Старк", "lines": ["Марк III. Мой первый настоящий. Золото — чтобы красиво, титан — чтобы жить.", "Красный, золотой, и пара вмятин от плохих решений.", "Он стоит тут, потому что мне нравится на него смотреть. Не говори Пеппер."], "who": "#tony-stark"}, {"sel": "#suit-bay-2", "name": "Тони Старк", "lines": ["Марк V. Чемоданный. Не такой мощный, зато в самолёт берут.", "Серебристый, потому что на красный закончилась краска. Шучу.", "Складывается в чемодан. Не спрашивай, как я это придумал."], "who": "#tony-stark"}, {"sel": "#workbench-group", "name": "Тони Старк", "lines": ["Верстак. Тут можно потерять отвёртку и пару лет жизни.", "Каждый винтик здесь подписан. Не мной, но подписан.", "Если что-то дымится — это нормально. Если дымится верстак — это Дубина.", "Не двигай ничего. У меня тут хаос, но строго организованный."], "who": "#tony-stark"}, {"sel": "#holo-helmet", "name": "Тони Старк", "lines": ["Шлем Марк-85. Чуть левее. Нет, левее. Джарвис, ты меня слышишь?", "Развернуть, масштабировать, красиво. Вот так.", "Я нарисовал этот шлем за ночь. А потом перерисовал, потому что утром стало стыдно."], "who": "#tony-stark"}, {"sel": "#holo-reactor", "name": "Тони Старк", "lines": ["Схема реактора. Выглядит как украшение, а на деле — электростанция.", "Стабильность девяносто девять и восемь. Остальное — мой характер."], "who": "#tony-stark"}, {"sel": "#holo-telemetry", "name": "Тони Старк", "lines": ["Телеметрия репульсоров. Высокий столбик — это я, когда нервничаю.", "Калибровка активна. Просто не стой на линии огня."], "who": "#tony-stark"}, {"sel": "#holo-chest", "name": "Тони Старк", "lines": ["Каркас брони. Всё держится на упрямстве и титановом сплаве.", "Целостность сто процентов. На бумаге. В жизни пока тестируем."], "who": "#tony-stark"}, {"sel": "#scene", "name": "Тони Старк", "lines": ["Моя мастерская. Здесь пахнет кофе и паяльником. Лучший запах на свете.", "Идеальный порядок. Это шутка, не смейся.", "Если что-то взорвалось — это запланировано.", "Тут всё работает. Кроме Дубины. И меня, до первого кофе."], "who": "#tony-stark"}]};
  var counts = {}, bags = {}, typed = '', kpos = 0, bt, nt;
  var KON = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  function mode() { return document.body.classList.contains('diplomator-mode') ? 'diplomator' : 'anton'; }
  function pick(id, lines) {
    if (!bags[id] || !bags[id].length) bags[id] = lines.map(function (_, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    return lines[bags[id].pop()];
  }
  function bubble(name, text, x, y, who) {
    var old = document.querySelector('.xb'); if (old) old.remove(); clearTimeout(bt);
    var b = document.createElement('div'); b.className = 'xb say';
    var n = document.createElement('b'); n.textContent = name; b.appendChild(n); b.appendChild(document.createTextNode(text));
    b.style.visibility = 'hidden'; document.body.appendChild(b);
    var el = null; try { el = who ? document.querySelector(who) : null; } catch (err) {}
    var r = el ? el.getBoundingClientRect() : null;
    if (r && !r.width && !r.height) r = null;
    var vw = document.documentElement.clientWidth, bw = b.offsetWidth, bh = b.offsetHeight;
    var cx = r ? r.left + r.width / 2 : x, top = r ? r.top : y;
    var left = Math.min(vw - bw / 2 - 8, Math.max(bw / 2 + 8, cx));
    var ty = Math.max(6, top - bh - 14);
    b.style.left = left + 'px'; b.style.top = ty + 'px';
    b.style.setProperty('--tail', Math.max(-bw / 2 + 18, Math.min(bw / 2 - 18, cx - left)) + 'px');
    b.style.visibility = '';
    bt = setTimeout(function () { b.style.opacity = 0; setTimeout(function () { b.remove(); }, 400); }, 4200);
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
      bubble(h.name, pick(i + (Array.isArray(h.lines) ? '' : mode()), lines), e.clientX, e.clientY, typeof h.who === 'object' ? h.who[mode()] : h.who);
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
