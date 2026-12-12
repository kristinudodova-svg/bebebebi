const BASE_SHAPES = [
  { name: "Квадрант астрономов", pts: [[0.25, 0.22], [0.25, 0.78], [0.78, 0.78], [0.68, 0.45], [0.48, 0.30]] },
  { name: "Секстант навигатора", pts: [[0.50, 0.18], [0.22, 0.74], [0.50, 0.82], [0.78, 0.74]] },
  { name: "Блок такелажный", pts: [[0.38, 0.22], [0.62, 0.22], [0.76, 0.50], [0.62, 0.78], [0.38, 0.78], [0.24, 0.50]] },
  { name: "Шпангоут фрегата", pts: [[0.20, 0.25], [0.28, 0.66], [0.50, 0.82], [0.72, 0.66], [0.80, 0.25]] },
  { name: "Якорь двурогий", pts: [[0.50, 0.18], [0.50, 0.80], [0.24, 0.62], [0.32, 0.78], [0.68, 0.78], [0.76, 0.62]] },
  { name: "Астролябия морская", pts: [[0.50, 0.18], [0.75, 0.35], [0.75, 0.65], [0.50, 0.82], [0.25, 0.65], [0.25, 0.35]] },
  { name: "Лафет пушечный", pts: [[0.20, 0.74], [0.80, 0.74], [0.72, 0.44], [0.35, 0.38], [0.22, 0.54]] },
  { name: "Бастион Петропавловский", pts: [[0.22, 0.76], [0.30, 0.46], [0.20, 0.24], [0.50, 0.32], [0.80, 0.24], [0.70, 0.46], [0.78, 0.76]] },
  { name: "Шпиль Адмиралтейства", pts: [[0.50, 0.15], [0.56, 0.52], [0.70, 0.62], [0.70, 0.82], [0.30, 0.82], [0.30, 0.62], [0.44, 0.52]] },
  { name: "Компас адмиралтейский", pts: [[0.50, 0.15], [0.62, 0.42], [0.85, 0.50], [0.62, 0.58], [0.50, 0.85], [0.38, 0.58], [0.15, 0.50], [0.38, 0.42]] }
];

const LEVEL_PREFIXES = [
  "Навигационный",
  "Корабельный",
  "Артиллерийский",
  "Крепостной",
  "Академический"
];

// 50 чертежей (5 уровней сложности * 10 чертежей)
const BLUEPRINTS = [];
for (let lvl = 0; lvl < 5; lvl++) {
  for (let i = 0; i < 10; i++) {
    const base = BASE_SHAPES[i];
    const angle = lvl * 0.14;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const pts = base.pts.map(([x, y]) => {
      if (lvl === 0) return [x, y];
      const dx = x - 0.5;
      const dy = y - 0.5;
      const rx = 0.5 + dx * cosA - dy * sinA;
      const ry = 0.5 + dx * sinA + dy * cosA;
      return [
        Math.max(0.14, Math.min(0.86, Number(rx.toFixed(3)))),
        Math.max(0.14, Math.min(0.86, Number(ry.toFixed(3))))
      ];
    });
    BLUEPRINTS.push({
      level: lvl,
      name: lvl === 0 ? base.name : `${base.name} (${LEVEL_PREFIXES[lvl]})`,
      pts
    });
  }
}

// Реплики: обращение «мин херц» произносит ТОЛЬКО Алексашка!
const DIALOGUES = {
  start: {
    who: "peter",
    text: "«Ну, мастер, берись за циркуль! Веди линию плавно от точки к точке и за казной приглядывай!»"
  },
  lineOk: [
    { who: "peter", text: "«Зело хорошо! Рука твёрдая, как у доброго корабела!»" },
    { who: "menshikov", text: "«Видишь, мин херц, какой у нас мастер толковый сыскался!»" },
    { who: "peter", text: "«Вот это дело! Алексашка, учись, как линии без кривизны вести надо!»" }
  ],
  offTrack: [
    { who: "peter", text: "«Криво ведёшь! Не сходи с пунктира, веди точно по линии!»" },
    { who: "menshikov", text: "«Помилуй, мин херц, чертёжник лишь прицеливается, сейчас ровно проведёт!»" }
  ],
  stealStart: [
    { who: "menshikov", text: "«Пока мин херц в чертёж глядит, потяну-ка я пару червонцев из сундука...»" },
    { who: "menshikov", text: "«Эх, казна полна, а мин херц отвернулся... Тихонько приберу долю!»" }
  ],
  stealStopped: [
    { who: "peter", text: "«Алексашка! Куда руки тянешь?! Спасибо, мастер, что вовремя углядел!»" },
    { who: "menshikov", text: "«Виноват, мин херц, я только крышку сундука поправлял — показалось, сквозит!»" },
    { who: "peter", text: "«Смотри у меня, Данилыч, дубинкой огрею! Казна цела!»" }
  ],
  stealSuccess: [
    { who: "peter", text: "«Проглядели! Алексашка из казны утащил и жалованье твоё урезалось!»" },
    { who: "menshikov", text: "«Не гневайся, мин херц, то мыши казённые золото погрызли!»" }
  ],
  gameOver: {
    who: "menshikov",
    text: "«Виноват, мин херц, пусто в сундуке, хоть шаром покати... Придётся заново начинать!»"
  },
  hintUsed: {
    who: "peter",
    text: "«Подсветил тебе следующую линию! Держи курс прямо по ней!»"
  },
  bpDone: [
    { who: "peter", text: "«Виват! Чертёж принят! Переходим к следующему!»" },
    { who: "menshikov", text: "«Славная работа, мин херц! Мастер у нас золотой!»" }
  ]
};

let currentIdx = 0;
let completedSet = new Set();
let salary = 150;
let treasury = 500;
let thefts = 0;
const maxThefts = 5;

let connectedCount = 0;
let isDrawing = false;
let pointerPos = null;
let hintActive = false;
let isGameOver = false;

let isStealing = false;
let stealProgress = 0;
let stealTimerId = null;
let nextStealTimeout = null;
const STEAL_DURATION_MS = 5000;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const bpTitleEl = document.getElementById("bp-title");
const bpStatusEl = document.getElementById("bp-status");
const speakerLabelEl = document.getElementById("speaker-label");
const dialogueTextEl = document.getElementById("dialogue-text");
const treasuryValEl = document.getElementById("treasury-val");
const salaryValEl = document.getElementById("salary-val");
const theftsValEl = document.getElementById("thefts-val");
const completedValEl = document.getElementById("completed-val");
const difficultySelect = document.getElementById("difficulty-select");
const blueprintSelect = document.getElementById("blueprint-select");
const hintBtn = document.getElementById("hint-btn");
const restartBtn = document.getElementById("restart-btn");
const stealingArmEl = document.getElementById("stealing-arm");
const peterUnit = document.getElementById("peter-unit");
const menshikovUnit = document.getElementById("menshikov-unit");
const chestUnit = document.getElementById("chest-unit");
const overlayScreen = document.getElementById("overlay-screen");
const overlayIcons = document.getElementById("overlay-icons");
const overlayTitle = document.getElementById("overlay-title");
const overlayDesc = document.getElementById("overlay-desc");

BLUEPRINTS.forEach((bp, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = `№ ${idx + 1} — ${bp.name}`;
  blueprintSelect.appendChild(opt);
});

function say(obj) {
  const isPeter = obj.who === "peter";
  speakerLabelEl.textContent = isPeter ? "Пётр I:" : "Алексашка:";
  speakerLabelEl.className = isPeter ? "speaker-label peter" : "speaker-label";
  dialogueTextEl.textContent = obj.text;
}

function sayRandom(list) {
  say(list[Math.floor(Math.random() * list.length)]);
}

function updateUI() {
  treasuryValEl.textContent = `${treasury} ₽`;
  salaryValEl.textContent = `${salary} ₽`;
  theftsValEl.textContent = `${thefts} / ${maxThefts}`;
  theftsValEl.className = thefts >= 4 ? "stat-val danger" : "stat-val";
  completedValEl.textContent = `${completedSet.size} / ${BLUEPRINTS.length}`;
  restartBtn.textContent = `Начать заново (${thefts} / ${maxThefts})`;
}

function scheduleNextSteal() {
  clearTimeout(nextStealTimeout);
  if (isGameOver) return;
  const delay = 10000 + Math.random() * 5000;
  nextStealTimeout = setTimeout(startStealAttempt, delay);
}

function startStealAttempt() {
  if (isGameOver || isStealing) return;
  isStealing = true;
  stealProgress = 0;
  stealingArmEl.classList.add("active");
  stealingArmEl.style.width = "0px";
  peterUnit.classList.add("alert");
  menshikovUnit.classList.add("alert");
  bpStatusEl.textContent = "Алексашка тянется к казне!";
  sayRandom(DIALOGUES.stealStart);

  const startTime = performance.now();
  stealTimerId = setInterval(() => {
    const elapsed = performance.now() - startTime;
    stealProgress = Math.min(1, elapsed / STEAL_DURATION_MS);
    const maxReach = 128;
    stealingArmEl.style.width = `${Math.round(stealProgress * maxReach)}px`;

    if (stealProgress >= 1) {
      finishStealSuccess();
    }
  }, 40);
}

function stopStealAttemptByPlayer() {
  if (!isStealing || isGameOver) return;
  clearInterval(stealTimerId);
  isStealing = false;
  stealingArmEl.style.width = "0px";
  stealingArmEl.classList.remove("active");
  peterUnit.classList.remove("alert");
  menshikovUnit.classList.remove("alert");
  bpStatusEl.textContent = "Казна спасена!";
  sayRandom(DIALOGUES.stealStopped);
  scheduleNextSteal();
}

function finishStealSuccess() {
  clearInterval(stealTimerId);
  isStealing = false;
  stealingArmEl.style.width = "0px";
  stealingArmEl.classList.remove("active");
  peterUnit.classList.remove("alert");
  menshikovUnit.classList.remove("alert");

  thefts++;
  treasury = Math.max(0, treasury - 100);
  salary = Math.max(0, salary - 30);
  updateUI();

  if (thefts >= maxThefts || treasury <= 0) {
    triggerGameOver();
  } else {
    bpStatusEl.textContent = `Казна обокрадена (${thefts}/5)`;
    sayRandom(DIALOGUES.stealSuccess);
    scheduleNextSteal();
  }
}

peterUnit.addEventListener("click", stopStealAttemptByPlayer);
menshikovUnit.addEventListener("click", stopStealAttemptByPlayer);
chestUnit.addEventListener("click", stopStealAttemptByPlayer);

function triggerGameOver() {
  isGameOver = true;
  isDrawing = false;
  clearTimeout(nextStealTimeout);
  clearInterval(stealTimerId);
  bpStatusEl.textContent = "Казна опустошена";
  say(DIALOGUES.gameOver);

  overlayIcons.textContent = "🕸️ 🪙 💨";
  overlayTitle.textContent = "Казна опустошена!";
  overlayDesc.textContent = "Алексашка пять раз обчистил сундук, и в казне не осталось ни гроша. Начните заново и следите за его руками!";
  overlayScreen.classList.add("visible");
}

function triggerFinalFeast() {
  isGameOver = true;
  clearTimeout(nextStealTimeout);
  clearInterval(stealTimerId);

  let feastLevel = "";
  let icons = "";
  if (treasury >= 400) {
    feastLevel = "Царский пир на весь мир! Сберегли почти всю казну — гремят пушки, пылает фейерверк, столы ломятся от яств!";
    icons = "👑 🎆 🍖 🍷 🎺";
  } else if (treasury >= 200) {
    feastLevel = "Славный ассамблейный пир! Денег хватило и на музыку, и на угощение для всех корабелов!";
    icons = "🥂 🍗 🎻 🕯️";
  } else {
    feastLevel = "Скромное чаепитие с сухарями — Алексашка изрядно пощипал казну, но все 50 чертежей готовы!";
    icons = "🫖 🥨 📜";
  }

  say({
    who: "peter",
    text: "«Все 50 чертежей готовы! Объявляю ассамблею и пир в честь Академии!»"
  });

  overlayIcons.textContent = icons;
  overlayTitle.textContent = "Академия завершена!";
  overlayDesc.textContent = `В казне осталось ${treasury} ₽, ваше жалованье: ${salary} ₽. ${feastLevel}`;
  overlayScreen.classList.add("visible");
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function getScaledPoints() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  return BLUEPRINTS[currentIdx].pts.map(([nx, ny]) => ({
    x: nx * w,
    y: ny * h
  }));
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pointToSegmentDist(p, a, b) {
  const l2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
  if (l2 === 0) return dist(p, a);
  let t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  return dist(p, {
    x: a.x + t * (b.x - a.x),
    y: a.y + t * (b.y - a.y)
  });
}

function getLineTolerance() {
  const lvl = BLUEPRINTS[currentIdx].level;
  const tolerances = [24, 20, 17, 14, 12];
  return tolerances[lvl] || 18;
}

function draw() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);

  const pts = getScaledPoints();
  const total = pts.length;

  ctx.save();
  ctx.strokeStyle = "#5e4934";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  if (hintActive && connectedCount < total) {
    const a = pts[connectedCount];
    const b = pts[(connectedCount + 1) % total];
    ctx.save();
    ctx.strokeStyle = "rgba(224, 169, 56, 0.65)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }

  if (connectedCount > 0) {
    ctx.save();
    ctx.strokeStyle = "#1f5631";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i <= connectedCount; i++) {
      const target = pts[i % total];
      ctx.lineTo(target.x, target.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  if (isDrawing && pointerPos && connectedCount < total) {
    const startPt = pts[connectedCount];
    ctx.save();
    ctx.strokeStyle = "#2b5b84";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(startPt.x, startPt.y);
    ctx.lineTo(pointerPos.x, pointerPos.y);
    ctx.stroke();
    ctx.restore();
  }

  pts.forEach((p, idx) => {
    const isCompletedPoint = idx < connectedCount || (connectedCount === total);
    const isCurrent = idx === connectedCount && connectedCount < total;

    if (isCurrent) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(31, 86, 49, 0.45)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = isCompletedPoint || isCurrent ? "#1f5631" : "#6b533b";
    ctx.fill();

    ctx.font = "bold 11px sans-serif";
    ctx.fillStyle = "#3b2d1f";
    ctx.textAlign = "center";
    ctx.fillText(String(idx + 1), p.x, p.y - 8);
  });
}

function getCanvasPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };
}

canvas.addEventListener("pointerdown", (e) => {
  if (isGameOver) return;
  const pts = getScaledPoints();
  if (connectedCount >= pts.length) return;

  const pos = getCanvasPos(e);
  const startPt = pts[connectedCount];
  if (dist(pos, startPt) <= getLineTolerance() + 8) {
    isDrawing = true;
    pointerPos = pos;
    canvas.setPointerCapture(e.pointerId);
    draw();
  }
});

canvas.addEventListener("pointermove", (e) => {
  if (!isDrawing || isGameOver) return;
  const pos = getCanvasPos(e);
  pointerPos = pos;

  const pts = getScaledPoints();
  const startPt = pts[connectedCount];
  const nextIdx = (connectedCount + 1) % pts.length;
  const targetPt = pts[nextIdx];
  const tol = getLineTolerance();

  const deviation = pointToSegmentDist(pos, startPt, targetPt);
  if (deviation > tol + 6) {
    isDrawing = false;
    pointerPos = null;
    bpStatusEl.textContent = "Сошли с линии!";
    sayRandom(DIALOGUES.offTrack);
    draw();
    return;
  }

  if (dist(pos, targetPt) <= tol) {
    connectedCount++;
    hintActive = false;

    if (connectedCount >= pts.length) {
      isDrawing = false;
      pointerPos = null;
      onBlueprintComplete();
    } else {
      bpStatusEl.textContent = `Точка ${connectedCount + 1} из ${pts.length}`;
      if (!isStealing) sayRandom(DIALOGUES.lineOk);
    }
  }
  draw();
});

canvas.addEventListener("pointerup", () => {
  if (!isDrawing) return;
  isDrawing = false;
  pointerPos = null;
  draw();
});

function onBlueprintComplete() {
  const wasNew = !completedSet.has(currentIdx);
  completedSet.add(currentIdx);
  if (wasNew) {
    salary += 25;
    treasury += 15;
  }
  updateUI();

  if (completedSet.size >= BLUEPRINTS.length) {
    triggerFinalFeast();
    return;
  }

  bpStatusEl.textContent = "Чертёж готов!";
  if (!isStealing) sayRandom(DIALOGUES.bpDone);

  setTimeout(() => {
    if (!isGameOver) {
      const nextIdx = (currentIdx + 1) % BLUEPRINTS.length;
      loadBlueprint(nextIdx);
    }
  }, 650);
}

function loadBlueprint(idx) {
  currentIdx = idx;
  blueprintSelect.value = idx;
  difficultySelect.value = BLUEPRINTS[idx].level;
  connectedCount = 0;
  isDrawing = false;
  pointerPos = null;
  hintActive = false;
  bpTitleEl.textContent = `№ ${idx + 1} / ${BLUEPRINTS.length} — ${BLUEPRINTS[idx].name}`;
  bpStatusEl.textContent = "Ведите по линии";
  draw();
}

difficultySelect.addEventListener("change", (e) => {
  const lvl = Number(e.target.value);
  loadBlueprint(lvl * 10);
});

blueprintSelect.addEventListener("change", (e) => {
  loadBlueprint(Number(e.target.value));
});

hintBtn.addEventListener("click", () => {
  if (isGameOver || hintActive) return;
  if (salary < 15) {
    say({
      who: "menshikov",
      text: "«Не хватает жалованья на подсказку, мин херц велел без 15 рублей не подсказывать!»"
    });
    return;
  }
  salary -= 15;
  hintActive = true;
  updateUI();
  if (!isStealing) say(DIALOGUES.hintUsed);
  draw();
});

function resetGame() {
  isGameOver = false;
  isStealing = false;
  clearTimeout(nextStealTimeout);
  clearInterval(stealTimerId);
  stealingArmEl.style.width = "0px";
  stealingArmEl.classList.remove("active");
  peterUnit.classList.remove("alert");
  menshikovUnit.classList.remove("alert");
  overlayScreen.classList.remove("visible");

  completedSet.clear();
  salary = 150;
  treasury = 500;
  thefts = 0;
  updateUI();
  loadBlueprint(0);
  say(DIALOGUES.start);
  scheduleNextSteal();
}

restartBtn.addEventListener("click", resetGame);
document.getElementById("overlay-restart-btn").addEventListener("click", resetGame);

window.addEventListener("resize", resizeCanvas);
resetGame();
resizeCanvas();

/* EXTRAS-START */
(function () {
  var CFG = {"konami": "konami", "eggs": {"konami": ["Окно в Европу", "Пётр прорубил окно в Европу. Алексашка немедленно предложил его застеклить.", "🪟"], "poltava": ["Полтава", "Победа! Шведы так и не поняли, что случилось.", "⚔️"], "narva": ["Нарва", "Урок усвоен. Теперь будем учиться как следует.", "📖"], "pie": ["Пирожок", "Алексашка достал пирожок: «С капустой, государь!»", "🥟"], "chest": ["Тихий сундук", "Сундук пуст? Нет. Он просто тихий.", "💰"], "beard": ["Бородобритие", "Алексашка уже несёт бритву. Все прячутся.", "✂️"], "ship": ["Потешный флот", "Бот дедушки русского флота выплыл из ниоткуда.", "⛵"]}, "words": {"полтава": "poltava", "нарва": "narva", "пирожок": "pie", "борода": "beard", "флот": "ship", "poltava": "poltava"}, "hot": [{"sel": "#peter-unit", "name": "Пётр I", "lines": ["Государь изволит чертить!", "Бороды брить! Чертежи чертить!", "Рост у меня два метра — потолок тесен.", "Алексашка, где казна? Только честно.", "Парусник — это не лодка, это судьба.", "Арбуз — лучший отдых государя. Только Алексашке не показывай.", "Окно в Европу прорубим. Сначала чертёж, потом топор."], "egg": [12, "ship"], "who": "#peter-unit"}, {"sel": "#menshikov-unit", "name": "Алексашка", "lines": ["Ничего не брал, мой государь!", "Я просто проверял замок. Руками.", "Пирожки продам — в казну внесу.", "Кто сказал «воришка»? Я — управляющий!", "Ну да, рука сама тянулась. Но я её отдёрнул. Почти.", "Ваше величество, зачем так громко? Я же рядом."], "egg": [5, "pie"], "who": "#menshikov-unit"}, {"sel": "#chest-unit", "name": "Пётр I", "lines": ["Казна гремит? Значит, на месте. Алексашка, руки на виду!", "Сундук мой, замок мой, и ключ у меня. Вроде.", "Тут деньги на корабли, жалованье и пирожки. Последнее — Алексашке.", "Кто опять пробовал замок? Я слышу, он звякнул!"], "egg": [7, "chest"], "who": "#peter-unit"}, {"sel": "#stealing-arm", "name": "Алексашка", "lines": ["Это не моя рука! Мы не знакомы!", "Она сама потянулась. Я её отдёрнул. Почти.", "Рука? Какая рука? Государь, вам показалось."], "who": "#menshikov-unit"}, {"sel": "#treasury-val", "name": "Пётр I", "lines": ["Цифра дрожит. Я тоже.", "Пустеет казна — чертёж не поможет!"], "who": "#peter-unit"}, {"sel": "#salary-val", "name": "Алексашка", "lines": ["Жалованье чертёжнику. Скромно, но честно. Я бы добавил — из казны.", "Выплаты по средам. Если казна цела. Я не при чём!"], "who": "#menshikov-unit"}, {"sel": "#thefts-val", "name": "Алексашка", "lines": ["Это кражи? Это «непредвиденные перемещения».", "Я веду учёт. Только не своих перемещений."], "who": "#menshikov-unit"}, {"sel": "#completed-val", "name": "Пётр I", "lines": ["Каждый чертёж — шаг к флоту!", "Академия гордится! А Алексашка гордится меньше, он ждёт пирог."], "who": "#peter-unit"}, {"sel": "#bp-title", "name": "Пётр I", "lines": ["Это не рисунок. Это инструкция для корабельных мастеров!", "Название величественное. Чертить его — ещё величественнее."], "who": "#peter-unit"}, {"sel": "#dialogue-text,#speaker-label", "name": "Пётр I", "lines": ["Лучше слушать, чем махать руками.", "Диалог без доверия — это допрос. А допросы я люблю по средам."], "who": "#peter-unit"}]};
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
