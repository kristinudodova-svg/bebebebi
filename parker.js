const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const sceneEl = document.getElementById('scene');
const locationLabel = document.getElementById('location-label');
const statusHint = document.getElementById('status-hint');

const scoreEl = document.getElementById('score-val');
const comboEl = document.getElementById('combo-val');
const timerEl = document.getElementById('timer-val');

const introCard = document.getElementById('intro-card');
const resultCard = document.getElementById('result-card');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const finalScoreEl = document.getElementById('final-score-val');
const accuracyEl = document.getElementById('accuracy-val');
const maxComboEl = document.getElementById('max-combo-val');
const nedCommentEl = document.getElementById('ned-comment');
const mjCommentEl = document.getElementById('mj-comment');

let isPlaying = false;
let score = 0;
let combo = 1;
let maxCombo = 1;
let shotsFired = 0;
let shotsHit = 0;
let timeLeft = 30;
let timerInterval = null;
let spawnTimeout = null;
let animationFrameId = null;

let drones = [];
let webs = [];
let flashes = [];

function resizeCanvas() {
  canvas.width = sceneEl.clientWidth;
  canvas.height = sceneEl.clientHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'web') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
    osc.start(now);
    osc.stop(now + 0.12);
  } else if (type === 'hit') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.22);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.22);
  } else if (type === 'miss') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.15);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    osc.start(now);
    osc.stop(now + 0.15);
  }
}

function spawnDrone() {
  if (!isPlaying) return;

  const radius = 22 + Math.random() * 10;
  const fromLeft = Math.random() > 0.5;
  const x = fromLeft ? -radius : canvas.width + radius;
  const y = 60 + Math.random() * (canvas.height - 170);
  const speed = (2.2 + Math.random() * 2.5) * (fromLeft ? 1 : -1);
  const waveOffset = Math.random() * Math.PI * 2;

  drones.push({
    x,
    y,
    baseY: y,
    radius,
    speed,
    waveOffset,
    angle: 0
  });

  const nextSpawn = Math.max(450, 950 - (30 - timeLeft) * 15);
  spawnTimeout = setTimeout(spawnDrone, nextSpawn);
}

canvas.addEventListener('mousedown', (e) => {
  if (!isPlaying) return;

  const rect = canvas.getBoundingClientRect();
  const targetX = e.clientX - rect.left;
  const targetY = e.clientY - rect.top;

  shotsFired++;
  playSound('web');

  webs.push({
    startX: canvas.width / 2,
    startY: canvas.height - 20,
    endX: targetX,
    endY: targetY,
    alpha: 1
  });

  let hitIndex = -1;
  for (let i = drones.length - 1; i >= 0; i--) {
    const d = drones[i];
    const dist = Math.hypot(targetX - d.x, targetY - d.y);
    if (dist <= d.radius + 8) {
      hitIndex = i;
      break;
    }
  }

  if (hitIndex !== -1) {
    const hitDrone = drones[hitIndex];
    drones.splice(hitIndex, 1);

    shotsHit++;
    const earned = 100 * combo;
    score += earned;
    combo++;
    if (combo > maxCombo) maxCombo = combo;

    playSound('hit');

    flashes.push({
      x: hitDrone.x,
      y: hitDrone.y,
      radius: 10,
      maxRadius: 52,
      alpha: 1,
      text: `+${earned}`
    });
  } else {
    if (combo > 1) {
      playSound('miss');
    }
    combo = 1;
  }

  updateHUD();
});

function updateHUD() {
  scoreEl.textContent = score;
  comboEl.textContent = `x${combo}`;
  timerEl.textContent = timeLeft;
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = drones.length - 1; i >= 0; i--) {
    const d = drones[i];
    d.x += d.speed;
    d.angle += 0.08;
    d.y = d.baseY + Math.sin(d.angle + d.waveOffset) * 18;

    if ((d.speed > 0 && d.x - d.radius > canvas.width) || (d.speed < 0 && d.x + d.radius < 0)) {
      drones.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.translate(d.x, d.y);

    ctx.strokeStyle = '#8fa8c8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-d.radius - 8, -6);
    ctx.lineTo(d.radius + 8, -6);
    ctx.stroke();

    ctx.fillStyle = '#2b3648';
    ctx.beginPath();
    ctx.arc(0, 0, d.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#56aeff';
    ctx.stroke();

    ctx.fillStyle = '#ff2a32';
    ctx.beginPath();
    ctx.arc(0, 2, d.radius * 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  for (let i = webs.length - 1; i >= 0; i--) {
    const w = webs[i];
    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${w.alpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w.startX, w.startY);
    ctx.lineTo(w.endX, w.endY);
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 255, 255, ${w.alpha})`;
    ctx.beginPath();
    ctx.arc(w.endX, w.endY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    w.alpha -= 0.07;
    if (w.alpha <= 0) webs.splice(i, 1);
  }

  for (let i = flashes.length - 1; i >= 0; i--) {
    const f = flashes[i];
    ctx.save();
    const grad = ctx.createRadialGradient(f.x, f.y, 2, f.x, f.y, f.radius);
    grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
    grad.addColorStop(0.5, `rgba(86, 174, 255, ${f.alpha * 0.8})`);
    grad.addColorStop(1, 'rgba(230, 36, 41, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 209, 102, ${f.alpha})`;
    ctx.font = 'bold 16px Segoe UI, sans-serif';
    ctx.fillText(f.text, f.x - 18, f.y - f.radius * 0.5);
    ctx.restore();

    f.radius += 2.5;
    f.alpha -= 0.05;
    if (f.alpha <= 0) flashes.splice(i, 1);
  }

  if (isPlaying) {
    animationFrameId = requestAnimationFrame(gameLoop);
  }
}

function startGame() {
  isPlaying = true;
  score = 0;
  combo = 1;
  maxCombo = 1;
  shotsFired = 0;
  shotsHit = 0;
  timeLeft = 30;
  drones = [];
  webs = [];
  flashes = [];

  introCard.classList.add('hidden');
  resultCard.classList.add('hidden');
  sceneEl.classList.add('rooftop-mode');

  locationLabel.textContent = 'Локация: Крыша ночного Нью-Йорка (Тренировка)';
  statusHint.textContent = 'Кликайте по движущимся дронам, чтобы сбивать их паутиной без промаха!';

  updateHUD();
  spawnDrone();
  gameLoop();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateHUD();
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  isPlaying = false;
  clearInterval(timerInterval);
  clearTimeout(spawnTimeout);
  cancelAnimationFrame(animationFrameId);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const accuracy = shotsFired > 0 ? Math.round((shotsHit / shotsFired) * 100) : 0;

  finalScoreEl.textContent = score;
  accuracyEl.textContent = `${accuracy}%`;
  maxComboEl.textContent = `x${maxCombo}`;

  if (score >= 2500) {
    nedCommentEl.textContent = `«ЧУВАК! ${score} очков?! Это же уровень Мстителей! Нам срочно нужно сделать об этом секретный подкаст!»`;
  } else if (score >= 1000) {
    nedCommentEl.textContent = `«Ого, ${score} очков! Твои веб-шутеры работают просто идеально, датчик движения не врал!»`;
  } else {
    nedCommentEl.textContent = `«${score} очков — отличная разминка, Питер! Давай я подкручу давление в картриджах, и побьём рекорд!»`;
  }

  if (accuracy >= 80) {
    mjCommentEl.textContent = `«Точность ${accuracy}%. Ладно, признаю, было неплохо. Но не зазнавайся, неудачник.»`;
  } else if (accuracy >= 50) {
    mjCommentEl.textContent = `«${accuracy}% попаданий. Видимо, сегодня ты почти не отвлекался на спасение сэндвичей.»`;
  } else {
    mjCommentEl.textContent = `«Точность ${accuracy}%? Похоже, ты залепил паутиной пол-Куинса, но точно не дронов. Попробуй ещё раз.»`;
  }

  statusHint.textContent = 'Раунд завершён. Ознакомьтесь с отчётом команды или запустите повтор.';
  resultCard.classList.remove('hidden');
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
