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
