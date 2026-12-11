const state = {
  target: 'konig',
  konigTrust: 98,
  ghostTrust: 97,
  hunger: 65,
  energy: 95,
  konigPatCount: 0,
  ghostPatCount: 0,
  sfxEnabled: true,
  musicEnabled: false
};

const dialogText = document.getElementById('dialog-text');
const fxContainer = document.getElementById('fx-container');
const konigChar = document.getElementById('konig-char');
const ghostChar = document.getElementById('ghost-char');
const konigBlush = document.getElementById('konig-blush');

const closeupModal = document.getElementById('closeup-modal');
const closeupCard = document.getElementById('closeup-card');
const closeupBadge = document.getElementById('closeup-badge');
const closeupKonigSvg = document.getElementById('closeup-konig-svg');
const closeupGhostSvg = document.getElementById('closeup-ghost-svg');
const closeupTitle = document.getElementById('closeup-title');
const closeupQuote = document.getElementById('closeup-quote');

// ==================== ЗВУКОВОЙ СИНТЕЗАТОР (WEB AUDIO API) ====================
let audioCtx = null;
let musicOsc = null;
let musicGain = null;

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSfx(type) {
  if (!state.sfxEnabled) return;
  ensureAudio();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'soft') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(790, now + 0.14);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.start(now);
    osc.stop(now + 0.2);
  } else if (type === 'hug') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.28);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.start(now);
    osc.stop(now + 0.32);
  } else if (type === 'warn') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.linearRampToValueAtTime(85, now + 0.25);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.28);
  } else if (type === 'click') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.start(now);
    osc.stop(now + 0.06);
  }
}

document.getElementById('toggle-music').addEventListener('change', (e) => {
  state.musicEnabled = e.target.checked;
  ensureAudio();
  if (state.musicEnabled) {
    musicOsc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    musicGain = audioCtx.createGain();
    musicOsc.type = 'triangle';
    musicOsc.frequency.value = 72;
    filter.type = 'lowpass';
    filter.frequency.value = 160;
    musicGain.gain.value = 0.04;
    musicOsc.connect(filter);
    filter.connect(musicGain);
    musicGain.connect(audioCtx.destination);
    musicOsc.start();
  } else if (musicOsc) {
    musicOsc.stop();
    musicOsc.disconnect();
    musicOsc = null;
  }
});

const sfxBtn = document.getElementById('btn-sfx');
sfxBtn.addEventListener('click', () => {
  state.sfxEnabled = !state.sfxEnabled;
  sfxBtn.classList.toggle('active', state.sfxEnabled);
  sfxBtn.textContent = state.sfxEnabled ? '🔊 SFX' : '🔇 SFX';
});

// ==================== ОБНОВЛЕНИЕ ИНТЕРФЕЙСА ====================
function clamp(v) {
  return Math.max(0, Math.min(100, v));
}

function updateUI() {
  document.getElementById('val-konig-trust').textContent = `${state.konigTrust}%`;
  document.getElementById('bar-konig-trust').style.width = `${state.konigTrust}%`;

  document.getElementById('val-ghost-trust').textContent = `${state.ghostTrust}%`;
  document.getElementById('bar-ghost-trust').style.width = `${state.ghostTrust}%`;

  document.getElementById('val-hunger').textContent = `${state.hunger}%`;
  document.getElementById('bar-hunger').style.width = `${state.hunger}%`;

  document.getElementById('val-energy').textContent = `${state.energy}%`;
  document.getElementById('bar-energy').style.width = `${state.energy}%`;
}

function spawnFx(emoji, leftPct) {
  const el = document.createElement('div');
  el.className = 'fx-float';
  el.textContent = emoji;
  el.style.left = `${leftPct}%`;
  el.style.top = '38%';
  fxContainer.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function wiggle(el) {
  el.classList.remove('wiggle-anim');
  void el.offsetWidth;
  el.classList.add('wiggle-anim');
}

// ==================== СЦЕНЫ КРУПНОГО ПЛАНА ====================
function openCloseup(who) {
  closeupModal.classList.remove('hidden');
  if (who === 'konig') {
    closeupCard.classList.remove('ghost-warning');
    closeupKonigSvg.classList.remove('hidden');
    closeupGhostSvg.classList.add('hidden');
    closeupBadge.textContent = 'КЁНИГ • КРЕПКИЕ ДРУЖЕСКИЕ ОБЪЯТИЯ';
    closeupTitle.textContent = 'Кёниг не выдержал и обнял тебя!';
    closeupQuote.textContent = '«П-прости, я слишком сильно тебя сжал?.. Я-я просто очень рад нашей дружбе!»';
    playSfx('hug');
  } else {
    closeupCard.classList.add('ghost-warning');
    closeupGhostSvg.classList.remove('hidden');
    closeupKonigSvg.classList.add('hidden');
    closeupBadge.textContent = 'ГОУСТ • НАРУШЕНИЕ ДИСТАНЦИИ';
    closeupTitle.textContent = 'Гоуст резко прижал тебя к стене';
    closeupQuote.textContent = '«Ещё раз тронешь мою маску — пожалеешь. Соблюдай дистанцию. Ясно?»';
    playSfx('warn');
  }
}

document.getElementById('btn-close-closeup').addEventListener('click', () => {
  closeupModal.classList.add('hidden');
  playSfx('click');
});

// ==================== ВЫБОР ПЕРСОНАЖА И ДЕЙСТВИЯ ====================
document.querySelectorAll('.seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.target = btn.dataset.target;
    playSfx('click');
  });
});

function handlePat(target) {
  if (target === 'konig') {
    state.konigPatCount++;
    state.konigTrust = clamp(state.konigTrust + 2);
    wiggle(konigChar);
    spawnFx('💖', 24);
    konigBlush.style.opacity = '1';

    if (state.konigPatCount >= 3) {
      state.konigPatCount = 0;
      dialogText.textContent = '«П-прости, я слишком сильно тебя сжал?.. Я-я просто очень рад нашей дружбе!»';
      openCloseup('konig');
    } else {
      playSfx('soft');
      dialogText.textContent = `«Ой!.. Т-ты снова гладишь меня по шлему... (${state.konigPatCount}/3)»`;
    }
  } else if (target === 'ghost') {
    state.ghostPatCount++;
    wiggle(ghostChar);
    spawnFx('💢', 74);

    if (state.ghostPatCount >= 3) {
      state.ghostPatCount = 0;
      state.ghostTrust = clamp(state.ghostTrust - 5);
      dialogText.textContent = '«Ещё раз тронешь мою маску — пожалеешь. Соблюдай дистанцию. Ясно?»';
      openCloseup('ghost');
    } else {
      playSfx('warn');
      dialogText.textContent = `«Убери руку. Последнее предупреждение. (${state.ghostPatCount}/3)»`;
    }
  } else {
    state.konigPatCount++;
    state.ghostPatCount++;
    wiggle(konigChar);
    wiggle(ghostChar);
    spawnFx('💖', 24);
    spawnFx('💢', 74);
    if (state.konigPatCount >= 3) {
      state.konigPatCount = 0;
      openCloseup('konig');
    } else {
      playSfx('soft');
      dialogText.textContent = 'Кёниг смущённо наклонил голову, а Гоуст смерил тебя ледяным взглядом.';
    }
  }
}

document.getElementById('btn-execute').addEventListener('click', () => {
  const action = document.getElementById('action-select').value;
  const t = state.target;

  if (action === 'pat') {
    handlePat(t);
  } else if (action === 'praise') {
    playSfx('soft');
    if (t === 'konig') {
      state.konigTrust = clamp(state.konigTrust + 3);
      wiggle(konigChar);
      spawnFx('✨', 25);
      dialogText.textContent = '«М-мне?! Danke... Я просто выполнял приказ, не смотри так пристально!»';
    } else if (t === 'ghost') {
      state.ghostTrust = clamp(state.ghostTrust + 2);
      spawnFx('💀', 75);
      dialogText.textContent = '«Обычная работа. Нечего тут расхваливать.»';
    } else {
      state.konigTrust = clamp(state.konigTrust + 2);
      state.ghostTrust = clamp(state.ghostTrust + 2);
      wiggle(konigChar);
      spawnFx('✨', 50);
      dialogText.textContent = 'Кёниг густо покраснел под вуалью, а Гоуст лишь коротко кивнул.';
    }
  } else if (action === 'feed') {
    playSfx('soft');
    state.hunger = clamp(state.hunger + 18);
    state.energy = clamp(state.energy + 8);
    if (t === 'konig') {
      wiggle(konigChar);
      spawnFx('🍖', 25);
      dialogText.textContent = '«Венский шницель?! Ты запомнила?.. Спасибо, я поем в углу!»';
    } else if (t === 'ghost') {
      spawnFx('☕', 75);
      dialogText.textContent = '«Крепкий чай. То, что нужно после вылазки.»';
    } else {
      wiggle(konigChar);
      spawnFx('🍖', 25);
      spawnFx('☕', 75);
      dialogText.textContent = 'Кёниг аккуратно прячется с тарелкой, а Гоуст молча пьёт чай.';
    }
  } else if (action === 'charm') {
    playSfx('soft');
    state.konigTrust = clamp(state.konigTrust + 4);
    wiggle(konigChar);
    spawnFx('🎀', 25);
    dialogText.textContent = '«Это мне?! С ушками?! Я повешу его прямо на разгрузку, пока Гоуст не видит!»';
  } else if (action === 'gear') {
    playSfx('click');
    state.energy = clamp(state.energy + 10);
    state.ghostTrust = clamp(state.ghostTrust + 3);
    spawnFx('🔫', 50);
    dialogText.textContent = '«Чистый ствол — залог тишины», — одобрил Гоуст, пока Кёниг протирал оптику.';
  } else if (action === 'crowd') {
    playSfx('warn');
    state.energy = clamp(state.energy - 15);
    wiggle(konigChar);
    wiggle(ghostChar);
    spawnFx('💦', 24);
    spawnFx('💢', 75);
    dialogText.textContent = 'Кёниг: «О нет, люди, я спрячусь за тобой!» — Гоуст: «Фу, люди... Сворачиваемся.»';
  }

  updateUI();
});

// Клик по персонажам на сцене тоже засчитывается как поглаживание
konigChar.addEventListener('click', () => handlePat('konig'));
ghostChar.addEventListener('click', () => handlePat('ghost'));

updateUI();
