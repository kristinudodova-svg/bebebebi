(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const stage = $('#stage'), scene = $('#scene'), layer = $('#bubble-layer');
  const state = { loc: 'room', suit: 'classic', mask: true, webs: 0, eggs: new Set(), counts: {} };
  const TOTAL_EGGS = 8;

  /* ---------- звук ---------- */
  let actx = null;
  function sfx(type) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      const set = (wave, f1, f2, dur, vol) => {
        o.type = wave; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.start(t); o.stop(t + dur);
      };
      if (type === 'web') set('triangle', 900, 220, 0.14, 0.15);
      else if (type === 'egg') set('square', 520, 1040, 0.28, 0.1);
      else if (type === 'sense') set('sawtooth', 200, 900, 0.3, 0.08);
      else set('sine', 520, 380, 0.08, 0.08);
    } catch (e) {}
  }

  /* ---------- костюмы ---------- */
  const SUITS = {
    homemade: { body: '#b8323a', legs: '#34406b', mask: '#b8323a', emblem: '#e9dfc3', webs: 0, goggles: 1, patches: 1, glow: 0, label: 'самодельный' },
    classic:  { body: '#d3202a', legs: '#1d3d9a', mask: '#d3202a', emblem: '#111111', webs: 1, goggles: 0, patches: 0, glow: 0, label: 'обычный' },
    stark:    { body: '#c2242c', legs: '#14224a', mask: '#c2242c', emblem: '#e7b84a', webs: 0, goggles: 0, patches: 0, glow: 1, label: 'костюм от Старка' }
  };
  const show = (sel, on) => $$(sel).forEach(el => { el.style.display = on ? '' : 'none'; });
  function applySuit(name) {
    const s = SUITS[name]; state.suit = name;
    $$('#peter [data-part]').forEach(el => {
      const c = s[el.dataset.part];
      if (el.dataset.part === 'emblem') { el.setAttribute('fill', c); el.setAttribute('stroke', c); }
      else if (el.getAttribute('fill') === 'none') el.setAttribute('stroke', c);
      else el.setAttribute('fill', c);
    });
    show('#peter .webs', s.webs); show('#peter .patches', s.patches); show('#peter .glow', s.glow);
    show('#peter .goggles', s.goggles); show('#peter .goldrim', s.glow); show('#lenses', !s.goggles);
    $$('[data-suit]').forEach(b => b.classList.toggle('active', b.dataset.suit === name));
  }
  function applyMask() {
    show('#mask-g', state.mask); show('#face-g', !state.mask); show('#mask-hand', !state.mask);
    $('#mask-btn').textContent = state.mask ? '🎭 Снять маску' : '🎭 Надеть маску';
    $('#badge-icon').textContent = state.mask ? '🕷️' : '🙂';
  }
  function applyLoc(loc) {
    state.loc = loc;
    show('#env-room', loc === 'room'); show('#env-lab', loc === 'lab');
    $('#location-label').textContent = 'Локация: ' + (loc === 'room' ? 'Комната в Куинсе' : 'Лаборатория Старка');
    $$('[data-loc]').forEach(b => b.classList.toggle('active', b.dataset.loc === loc));
    $('#screen-text').textContent = loc === 'lab' ? 'STARK.NET' : 'LEGO.EXE';
    $('#screen-emoji').textContent = loc === 'lab' ? '🔒' : '🧱';
  }

  /* ---------- реплики ---------- */
  const L = {
    peter_homemade: [
      'Это я сам сшил! Ну, почти. Тётя Мэй помогла с рукавом.',
      'Очки от бассейна — отличное решение. Я в них всё вижу. Ну… размыто.',
      'Швы немного расходятся, когда я прыгаю. Зато смотрится круто, да?',
      'Главное — не стирать в горячей воде. Выяснил опытным путём.',
      'Мистер Старк назвал это «толстовкой с амбициями». Я решил, что это комплимент.',
      'Тут есть карман для перекуса. Это важное инженерное решение.'
    ],
    peter_classic: [
      'Классика есть классика. Красное, синее и ничего лишнего.',
      'Сидит как вторая кожа. В буквальном смысле. Это неловко.',
      'Дружелюбный сосед на связи!',
      'Сетка на костюме сама не рисуется, это тебе не принтер.',
      'Висеть вниз головой в таком костюме — отдельное удовольствие.',
      'Нед, напомни про физику. Нет, не сейчас. Потом.'
    ],
    peter_stark: [
      'Костюм от мистера Старка: тут столько кнопок, что я боюсь чихнуть.',
      'Карен, давай без «протоколов», ладно? Я просто хотел проверить.',
      'Он умеет раскрывать парашют! Не спрашивай, как я это узнал.',
      'Золотые детали — это не понты, а термоаккумуляторы. Наверное.',
      'Мистер Старк следит по GPS. Я знаю. Он знает, что я знаю.',
      'Тут встроенный обогреватель. Лучшая функция, честно.'
    ],
    peter_face: [
      'Без маски я просто Питер. Школьник, которому надо сдать лабу.',
      'Только не рассказывайте Флэшу.',
      'У меня от маски на лбу складка. Очень героично, да?',
      'Нед, ты же понимаешь, что вся моя тайна держится на твоём молчании?',
      'Под маской жарко, как в пакете с горячей картошкой.',
      'Если тётя Мэй увидит этот беспорядок, никакая паутина не спасёт.'
    ],
    ned: [
      'Погоди, у меня критически важная сборка. Это не игра. Ну, почти не игра.',
      'Парень из кресла на связи. Что нужно найти?',
      'Я взломал школьный сервер. Шучу. Это был вайфай в столовой.',
      'Если тебя засняли камеры, пиши мне, я подчищу.',
      'Хочешь чипсов? Они за монитором. Только не роняй крошки на плату.',
      'Эй! Там были несохранённые данные!',
      'Я всё слышу, даже когда не смотрю.',
      'Питер, у тебя на форуме больше фанатов, чем у директора.'
    ],
    mj: [
      'Я просто наблюдаю.',
      'Не отвлекай, тут как раз интересное место.',
      'Питер, ты опять завис. Закрой рот.',
      'Люди ведут себя подозрительно ровно в таких комнатах.',
      'Мне нравится, когда никто не разговаривает. Но ты можешь.',
      'Я не говорю, что у тебя новые царапины. Я просто констатирую.',
      'Не смотри так. Я не краснею, это отсвет от лампы.',
      'Ты опять пришёл с паутиной в волосах.'
    ],
    monitor: [
      'Тут я собираю Звезду Смерти. В 3D-симуляторе. Деталей столько же, как и в настоящей.',
      'Это не игра, это моделирование структур.',
      'Видишь код? Значит, я что-то делаю.',
      'Нашёл форум про Паука. Ты там легенда.',
      'Тсс, у меня открыта вкладка со спойлерами.'
    ],
    book: [
      'Эту главу читала только я. И закладка.',
      'Это справочник по человеческой глупости.',
      'Если заглянешь, скажу, что страница 217 — про тебя.',
      'Я читаю. Это уже достаточное объяснение.',
      'Не загораживай свет. Ты прозрачный только в одном месте — когда врёшь.'
    ],
    window: [
      'Огни Нью-Йорка. Отсюда до Башни — три прыжка и один страх.',
      'Через окно быстрее, чем через лифт.',
      'Иногда я просто сижу тут и слушаю город.',
      'Сегодня идеальная луна для ночного патруля.',
      'Кто-то кричит на втором этаже. Ладно, это просто кот.'
    ],
    lego: [
      'Звезда Смерти! Три тысячи восемьсот деталей. Не трогай.',
      'Я собирал её четыре недели. Это не пыль, это историческая патина.',
      'Если развалишь, я тебя разберу. В смысле, ну… тоже по блокам.',
      'У меня есть планы на второй набор. Лучше не знать.'
    ],
    shelf: ['Полка держится на честном слове. Не облокачивайся.', 'Тут стоят награды Неда. Ну, одна. Грамота за тишину.'],
    poster: [
      'Мидтаунская школа наук. Мы продолжаем слабо побеждать.',
      'Знаешь, сколько было участников на Десятиборье? Двенадцать. Ты был седьмым.',
      'Ну да, ты придумал всё это. Мило.',
      'Давно хотела спросить: почему ты уходишь с уроков на тринадцатой минуте?'
    ],
    lamp: [
      'Лампа мигает. Это не заряд, это старая проводка.',
      'Если я упаду на неё в прыжке, Мэй меня убьёт.',
      'Она гудит. Или это мой слух. Он у меня теперь острый.'
    ],
    pizza: [
      'Это мой ужин. Нет, правда, я не шучу.',
      'У паука быстрый обмен веществ. Я проверял.',
      'Она холодная. Ничего, приклею на крышу и подогрею паутиной.'
    ],
    backpack: [
      'Рюкзак с учебниками и запасным костюмом. Секрет!',
      'Там тетрадь по физике. Не открывай, там рисунки.',
      'Этот рюкзак в школе спас меня три раза. И задавил один раз.'
    ],
    holo: [
      'Привет, Питер. Я уже просканировала помещение.',
      'Твой пульс повышен. Это из-за Мишель?',
      'Мистер Старк разрешил тебе переодеваться. Но не пачкать пол.',
      'Напоминание: контрольная по химии в 9:00.',
      'Протокол «Тренировочные колёса» всё ещё активен.'
    ],
    reactor: [
      'Дуговой реактор. Такой питает целую башню.',
      'Не трогай, это не лампочка!',
      'У мистера Старка их несколько. Один на стене, один в сейфе и один… в сердце.'
    ],
    suitcase: [
      'Тут висит броня. Хочу такую!',
      'Один лишний болт здесь стоит как моя машина. Если бы она была.',
      'Это костюм не для тебя, Питер. Пока.'
    ],
    helmet: [
      'Шлем Железного человека. Мистер Старк разрешил смотреть, но не мерить.',
      'Я померил один раз. Он не заметил. Наверное.',
      'Внутри пахнет металлом и кофе.'
    ],
    toolbox: [
      'Здесь гаечные ключи. Один из них — размер вселенной.',
      'Не трогай! У мистера Старка всё по раскладке.',
      'Если уронишь — звонко. Если уронишь на ногу — очень звонко.'
    ],
    fairy: ['Гирлянду вешал Нед. Видно по тому, что она держится на честном слове.', 'Красиво. Если не смотреть на провода.', 'Она мигает в такт моему пульсу. Или это короткое замыкание.'],
    cork: ['Это доска расследований. Нет, не про тебя. Почти.', 'Красная нитка соединяет всё со всем. Я так думаю.', 'Тут вырезки про Человека-Паука. Я их собираю, ничего личного.'],
    miniposter: ['Это мой старый плакат. Ну, почти мой. Висит с девятого класса.', 'Красно-синий. Классика. Никакого значения, просто так.', 'Не смейся. Он у меня с детства, честно.'],
    plant: ['Это кактус. Он выжил, потому что я о нём забывал.', 'Растение Неда. Нед говорит, оно растёт. Я не вижу.', 'Не поливай. Оно и так на ладан дышит.'],
    bookshelf: ['Тут всё про людей и их странности. Хочешь — бери, только верни.', 'Это не беспорядок. Это система, понятная только мне.', 'Третья полка — Питера. Остальное — моё.'],
    skate: ['Скейт? Чтобы не казаться подозрительным, когда спешу.', 'Ездит лучше, чем я хожу. Не рассказывай никому.', 'Нет, на крышу на нём ещё не залезал. Пока.'],
    basket: ['Стирка! Тётя Мэй просила ещё вчера.', 'Там лежит запасной костюм. Под грязными носками. Идеальная маскировка.', 'Я не неряха. Я мотивирую себя стирать.'],
    maskOff: ['Фух, наконец-то воздух.', 'Привет, я Питер. Тот самый. Да, я знаю.'],
    maskOn: ['Маска на месте. Теперь я — Человек-Паук.', 'Лицо спрятано, репутация спасена.'],
    sense: ['Паучье чутьё! Что-то будет!', 'Покалывает затылок… или это сквозняк?', 'Тревога! Нет, подожди, это Нед чихнул.'],
    senseReact: ['Если ты что-то разобьёшь, я не виноват.', 'Это не чутьё, это нервы.', 'Опять драма. Могли бы и без неё.'],
    suitSwitch_homemade: ['Самодельный костюм! Простота и ностальгия.', 'Опять эта толстовка с гордостью.'],
    suitSwitch_classic: ['Обычный костюм. Классика не стареет.', 'Красное с синим — это вечное.'],
    suitSwitch_stark: ['Костюм от Старка! Я надену его с гордостью. И со страхом.', 'Карен, система на связи?'],
    nedSuit: ['Этот костюм мне нравится больше!', 'Погоди, сделаю скриншот!', 'А можно мне такой же? В размере М?'],
    toLab: ['Лаборатория! Здесь всё блестит и пахнет деньгами.', 'Мы в мастерской Старка. Ничего не трогать!'],
    toRoom: ['Дом, милый дом. Только поменьше блестящего.', 'Родная комната. Хоть что-то привычное.'],
    web10: ['Эй, у тебя картриджи не закончатся?', 'Это стена, а не мишень.', 'Мэй увидит — убьёт обоих.'],
    web: ['Твип!', 'Липкая.', 'Попал!']
  };
  const bag = {};
  function next(key) {
    const arr = L[key];
    if (!bag[key] || !bag[key].length) bag[key] = arr.map((_, i) => i).sort(() => Math.random() - 0.5);
    return arr[bag[key].pop()];
  }

  /* ---------- пузыри ---------- */
  const timers = {};
  function say(who, name, text, x, y) {
    const old = layer.querySelector('.bubble.' + who);
    if (old) old.remove();
    clearTimeout(timers[who]);
    const b = document.createElement('div');
    b.className = 'bubble ' + who;
    b.innerHTML = '<b></b><span></span>';
    b.firstChild.textContent = name; b.lastChild.textContent = text;
    b.style.left = Math.min(86, Math.max(14, x / 9)) + '%';
    b.style.top = Math.max(16, y / 5) + '%';
    layer.appendChild(b);
    timers[who] = setTimeout(() => { b.classList.add('fade'); setTimeout(() => b.remove(), 450); }, 4300);
  }
  const POS = { peter: [485, 150], ned: [300, 225], mj: [702, 255] };
  const NAMES = { peter: 'Питер', ned: 'Нед', mj: 'Эм-Джей', karen: 'Карен' };
  const sayKey = (who, key) => { const p = POS[who] || POS.peter; say(who, NAMES[who], next(key), p[0], p[1]); };

  /* ---------- пасхалки ---------- */
  const EGGS = {
    konami: ['⬆⬆⬇⬇⬅➡⬅➡ B A', 'Код Конами! Все танцуют!'],
    chair: ['Парень из кресла', 'Нед: «Я — парень из кресла!» Экран мигает.'],
    lego: ['Звезда Смерти', 'Нед: «3 803 детали! Ты что наделал?!»'],
    sketch: ['Скетчбук Эм-Джей', 'Эм-Джей рисует… кого-то с паутиной. Она захлопнула блокнот.'],
    karen: ['Протокол Карен', 'Карен: «Включить протокол мгновенного уничтожения?» Питер: «НЕТ!»'],
    thwip: ['Твип-шторм', 'Паутина повсюду!'],
    may: ['Звонок от Мэй', '📞 Тётя Мэй: «Питер, ты поел? И не вздумай лазить по крышам!»'],
    pizza: ['Холодная пицца', 'Питер: «Метаболизм паука не терпит пустых коробок.»']
  };
  let bannerT;
  function banner(text) {
    const b = $('#egg-banner'); b.textContent = text; b.classList.add('show');
    clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove('show'), 3600);
  }
  function rain(emoji, n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'rain'; s.textContent = emoji;
      s.style.left = Math.random() * 95 + '%'; s.style.animationDuration = (2 + Math.random() * 2) + 's'; s.style.animationDelay = Math.random() * 0.8 + 's';
      scene.appendChild(s); setTimeout(() => s.remove(), 5000);
    }
  }
  function egg(id) {
    const e = EGGS[id], fresh = !state.eggs.has(id);
    state.eggs.add(id); sfx('egg');
    $('#egg-val').textContent = state.eggs.size + '/' + TOTAL_EGGS;
    banner((fresh ? '🥚 Пасхалка: ' + e[0] + ' — ' : '') + e[1]);
    if (id === 'konami') { dance(); rain('🕷️', 22); }
    if (id === 'thwip') { for (let i = 0; i < 10; i++) setTimeout(() => shootAt(60 + Math.random() * 780, 40 + Math.random() * 380, true), i * 90); }
    if (id === 'may') { rain('📞', 8); say('peter', 'Питер', 'Да, тётя Мэй! Я уже ем. Нет, не пиццу…', 485, 150); }
    if (id === 'chair') { $('#screen-text').textContent = 'ПАРЕНЬ ИЗ КРЕСЛА'; $('#screen-emoji').textContent = '🪑'; sayKey('ned', 'ned'); }
    if (id === 'lego') say('ned', 'Нед', '3 803 детали! Ты что наделал?! Я собирал это четыре недели!', 300, 225);
    if (id === 'sketch') { $('#book-title').textContent = 'СКЕТЧБУК'; say('mj', 'Эм-Джей', 'Это не то, что ты думаешь. Это перспектива.', 702, 255); }
    if (id === 'karen') { say('karen', 'Карен', 'Включить протокол мгновенного уничтожения?', 485, 100); setTimeout(() => say('peter', 'Питер', 'НЕТ-НЕТ-НЕТ! Отмена!', 485, 150), 1400); }
    if (id === 'pizza') rain('🍕', 12);
    if (state.eggs.size === TOTAL_EGGS && fresh) setTimeout(() => { banner('🏆 Все пасхалки найдены! Ты настоящий сосед!'); rain('🕸️', 30); }, 3800);
  }
  function dance() {
    const els = [$('#ned'), $('#mj'), $('[data-hot=peter]')];
    els.forEach(e => e && e.classList.add('dance')); setTimeout(() => els.forEach(e => e && e.classList.remove('dance')), 4000);
  }

  /* ---------- паутина ---------- */
  function svgPoint(cx, cy) {
    const pt = stage.createSVGPoint(); pt.x = cx; pt.y = cy;
    return pt.matrixTransform(stage.getScreenCTM().inverse());
  }
  function shootAt(x, y, silent) {
    const layerEl = $('#web-layer'), sx = 542, sy = 328;
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', `M${sx} ${sy} Q ${(sx + x) / 2} ${Math.min(sy, y) - 40} ${x} ${y}`);
    p.setAttribute('class', 'web-line');
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', x); dot.setAttribute('cy', y); dot.setAttribute('r', 5); dot.setAttribute('fill', '#fff'); dot.setAttribute('opacity', '.9');
    layerEl.append(p, dot);
    setTimeout(() => { p.style.opacity = 0; dot.style.opacity = 0; dot.style.transition = 'opacity 1s'; }, 900);
    setTimeout(() => { p.remove(); dot.remove(); }, 2100);
    if (!silent) { sfx('web'); }
    state.webs++; $('#web-val').textContent = state.webs;
    if (!silent) {
      if (state.webs % 10 === 0) { const w = Math.random() > .5 ? 'ned' : 'mj'; sayKey(w, 'web10'); }
      if (state.webs === 20) egg('thwip');
    }
  }

  /* ---------- горячие точки ---------- */
  const HOT = {
    peter: () => ['peter', state.mask ? 'peter_' + state.suit : 'peter_face', POS.peter],
    nedBody: () => ['ned', 'ned', POS.ned],
    monitor: () => ['ned', 'monitor', [168, 215]],
    mjBody: () => ['mj', 'mj', POS.mj],
    book: () => ['mj', 'book', POS.mj],
    window: () => ['peter', 'window', [485, 30]],
    shelf: () => ['ned', 'shelf', [150, 120]],
    lego: () => ['ned', 'lego', [150, 95]],
    poster: () => ['mj', 'poster', [702, 45]],
    lamp: () => ['peter', 'lamp', [576, 190]],
    pizza: () => ['peter', 'pizza', [366, 415]],
    backpack: () => ['peter', 'backpack', [416, 375]],
    holo: () => ['karen', 'holo', [485, 25]],
    reactor: () => ['peter', 'reactor', [150, 65]],
    suitcase: () => ['ned', 'suitcase', [832, 90]],
    helmet: () => ['peter', 'helmet', [570, 350]],
    toolbox: () => ['ned', 'toolbox', [366, 400]],
    fairy: () => ['mj', 'fairy', POS.mj],
    cork: () => ['ned', 'cork', POS.ned],
    miniposter: () => ['peter', 'miniposter', POS.peter],
    plant: () => ['mj', 'plant', POS.mj],
    bookshelf: () => ['mj', 'bookshelf', POS.mj],
    skate: () => ['peter', 'skate', POS.peter],
    basket: () => ['peter', 'basket', POS.peter]
  };
  function onHot(key) {
    const n = state.counts[key] = (state.counts[key] || 0) + 1;
    const [who, lk, at] = HOT[key]();
    sayKey(who, lk, at); sfx('click');
    if (key === 'monitor') { cycleScreen(); if (n === 5) egg('chair'); }
    if (key === 'book') { cycleBook(); if (n === 5) egg('sketch'); }
    if (key === 'lego' && n === 3) egg('lego');
    if (key === 'backpack' && n === 4) egg('may');
    if (key === 'pizza' && n === 4) egg('pizza');
    if (key === 'peter' && state.suit === 'stark' && state.mask && n % 5 === 0) egg('karen');
    if (key === 'peter') { const h = $('#head'); h.style.transition = 'transform .15s'; h.setAttribute('transform', 'translate(0,-266) rotate(-6)'); setTimeout(() => h.setAttribute('transform', 'translate(0,-262)'), 180); }
    if (key === 'nedBody' && n % 7 === 0) { dance(); }
  }
  const SCREENS = [['LEGO.EXE', '🧱'], ['ВЕБПИК', '🕸️'], ['HOMEWORK.DOC', '📄'], ['ЧАТ: ПИТЕР', '💬'], ['KOD.PY', '💻']];
  let scr = 0;
  function cycleScreen() { scr = (scr + 1) % SCREENS.length; if (state.loc === 'room') { $('#screen-text').textContent = SCREENS[scr][0]; $('#screen-emoji').textContent = SCREENS[scr][1]; } }
  const BOOKS = ['ОПАСНЫЕ ЛЮДИ', 'ТЕОРИЯ ЗАГОВОРОВ', 'ПРЕСТУПЛЕНИЕ…', 'ФИЗИКА 9', 'ТЁМНАЯ КОМНАТА'];
  let bk = 0;
  function cycleBook() { bk = (bk + 1) % BOOKS.length; $('#book-title').textContent = BOOKS[bk]; }

  stage.addEventListener('click', e => {
    const hot = e.target.closest('[data-hot]');
    if (hot && HOT[hot.dataset.hot]) { onHot(hot.dataset.hot); return; }
    const p = svgPoint(e.clientX, e.clientY);
    shootAt(Math.max(5, Math.min(895, p.x)), Math.max(5, Math.min(495, p.y)));
  });

  /* ---------- кнопки ---------- */
  $$('[data-loc]').forEach(b => b.addEventListener('click', () => {
    if (state.loc === b.dataset.loc) return;
    applyLoc(b.dataset.loc); sfx('click');
    const lab = b.dataset.loc === 'lab';
    sayKey(lab ? 'ned' : 'peter', lab ? 'toLab' : 'toRoom', lab ? POS.ned : POS.peter);
    $('#status-hint').textContent = lab ? 'Лаборатория Старка: тронь голограмму, реактор, шлем и витрину.' : 'Комната: окно, полка с Lego, постер, лампа, пицца и рюкзак реагируют на клики.';
  }));
  $$('[data-suit]').forEach(b => b.addEventListener('click', () => {
    applySuit(b.dataset.suit); sfx('click');
    sayKey('peter', 'suitSwitch_' + b.dataset.suit);
    if (Math.random() < 0.5) setTimeout(() => sayKey('ned', 'nedSuit'), 900);
  }));
  $('#mask-btn').addEventListener('click', () => {
    state.mask = !state.mask; applyMask(); sfx('click');
    sayKey('peter', state.mask ? 'maskOn' : 'maskOff');
    if (!state.mask) setTimeout(() => say('mj', 'Эм-Джей', 'Ну привет, Паркер.', 702, 255), 1000);
  });
  let senseT;
  $('#sense-btn').addEventListener('click', () => {
    scene.classList.add('sense'); stage.classList.add('shake'); sfx('sense');
    sayKey('peter', 'sense');
    setTimeout(() => sayKey(Math.random() > 0.5 ? 'ned' : 'mj', 'senseReact'), 1100);
    clearTimeout(senseT); senseT = setTimeout(() => { scene.classList.remove('sense'); stage.classList.remove('shake'); }, 2200);
  });
  let badgeClicks = 0;
  $('#badge-icon').addEventListener('click', () => { if (++badgeClicks % 7 === 0) egg('konami'); });

  /* ---------- клавиатура: Konami и слова ---------- */
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let kpos = 0, typed = '';
  document.addEventListener('keydown', e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kpos = k === KONAMI[kpos] ? kpos + 1 : (k === KONAMI[0] ? 1 : 0);
    if (kpos === KONAMI.length) { kpos = 0; egg('konami'); }
    if (e.key.length === 1) {
      typed = (typed + k).slice(-10);
      if (typed.endsWith('thwip') || typed.endsWith('твип')) egg('thwip');
      else if (typed.endsWith('мэй') || typed.endsWith('may')) egg('may');
      else if (typed.endsWith('karen') || typed.endsWith('карен')) egg('karen');
    }
  });

  applySuit('classic'); applyMask(); applyLoc('room');
})();
