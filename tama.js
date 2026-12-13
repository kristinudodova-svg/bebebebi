(() => {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const NS = 'http://www.w3.org/2000/svg';
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 100 : b, v));

  /* ======================= СОСТОЯНИЕ ======================= */
  const S = {
    fed: 94, mood: 100, energy: 92,
    pose: 'stand', hair: 'bun', outfit: 0, worn: new Set(),
    lights: true, sleeping: false, pcOn: false,
    weather: 0, place: 0,
    fridgeOpen: false, wardrobeOpen: false, jewelOpen: false, wardPage: 0,
    paused: false, music: false, busy: false, eating: false,
    until: 0, tface: 'happy', stock: { drinks: 3, sushi: 3, pizza: 3 }, slices: 4
  };
  try { const sv = JSON.parse(localStorage.getItem('tama-look') || 'null'); if (sv) { S.outfit = sv.outfit | 0; S.hair = sv.hair === 'loose' ? 'loose' : 'bun'; (sv.worn || []).forEach((w) => S.worn.add(w)); } } catch (e) {}
  const saveLook = () => { try { localStorage.setItem('tama-look', JSON.stringify({ outfit: S.outfit, hair: S.hair, worn: [...S.worn] })); } catch (e) {} };

  /* ======================= ЗВУК И МУЗЫКА ======================= */
  let ac = null, musicTimer = null, musicStep = 0;
  function actx() { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; }
  function tone(f, d, type, vol, delay, slide) {
    try {
      const a = actx(), t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
    } catch (e) {}
  }
  const sfx = {
    pop: () => tone(640, 0.1, 'sine', 0.05, 0, 900),
    chomp: () => { tone(220, 0.08, 'triangle', 0.07, 0, 130); tone(260, 0.08, 'triangle', 0.06, 0.1, 150); },
    sparkle: () => [1046, 1318, 1568, 2093].forEach((f, i) => tone(f, 0.16, 'sine', 0.03, i * 0.06)),
    click: () => tone(520, 0.06, 'square', 0.025, 0, 380),
    dress: () => [660, 880].forEach((f, i) => tone(f, 0.12, 'triangle', 0.04, i * 0.08)),
    door: () => tone(160, 0.18, 'sawtooth', 0.03, 0, 100),
    win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.2, 'triangle', 0.05, i * 0.1))
  };
  // колыбельная: пентатоника до мажор, мягкий тембр
  const MEL = [523, 587, 659, 784, 659, 587, 523, 440, 523, 587, 659, 587, 523, 392, 440, 392];
  const BASS = [131, 131, 110, 110, 98, 98, 131, 131];
  function musicTick() {
    if (S.paused) return;
    const n = MEL[musicStep % MEL.length];
    tone(n, 0.7, 'sine', 0.035);
    tone(n * 2, 0.4, 'triangle', 0.012, 0.02);
    if (musicStep % 2 === 0) tone(BASS[(musicStep / 2) % BASS.length], 1.1, 'triangle', 0.03);
    musicStep++;
  }
  function setMusic(on) {
    S.music = on; $('#music-btn').setAttribute('aria-pressed', String(on));
    $('#m-on').style.display = on ? '' : 'none'; $('#m-off').style.display = on ? 'none' : '';
    clearInterval(musicTimer);
    if (on) { actx(); musicTick(); musicTimer = setInterval(musicTick, 520); caption('Музыка включена ♪'); }
  }

  /* ======================= ПОДПИСЬ ======================= */
  let capTimer = null;
  function caption(t, ms) {
    const c = $('#caption'); c.textContent = t; c.style.opacity = 1;
    clearTimeout(capTimer); capTimer = setTimeout(() => { c.style.opacity = 0; }, ms || 5200);
  }

  /* ======================= ИКОНКИ ======================= */
  const slice = '<path d="M-14,-4 Q0,-19 14,-4 Q12,12 0,14 Q-12,12 -14,-4Z" fill="#ff5a5a" stroke="#1d1220" stroke-width="2.6"/><path d="M-9,-2 Q0,-12 9,-2 Q7,8 0,9 Q-7,8 -9,-2Z" fill="#fff3d6"/><circle cx="-3" cy="1" r="1.2" fill="#6a3b1c"/><circle cx="3" cy="2" r="1.2" fill="#6a3b1c"/>';
  const can = (c, bolt) => '<rect x="-8" y="-17" width="16" height="34" rx="4" fill="' + c + '" stroke="#1d1220" stroke-width="2.6"/><rect x="-8" y="-17" width="16" height="6" rx="3" fill="#cfd5e1" stroke="#1d1220" stroke-width="2"/><path d="M1 -8 L-4 2 H0 L-2 11 L4 0 H0Z" fill="' + bolt + '"/>';
  const sushi = '<circle r="13" fill="#27323a" stroke="#1d1220" stroke-width="2.6"/><circle r="8.5" fill="#fffaf0"/><circle r="4" fill="#ff8a6b"/><circle r="2" fill="#6bd06b" cx="1" cy="-1"/>';
  const pizza = '<path d="M-15,-12 Q0,-20 15,-12 L0,17Z" fill="#ffb84a" stroke="#1d1220" stroke-width="2.6"/><path d="M-15,-12 Q0,-20 15,-12" fill="none" stroke="#e58a2a" stroke-width="5"/><circle cx="-4" cy="-4" r="3.2" fill="#e23b3b"/><circle cx="5" cy="-2" r="3" fill="#e23b3b"/><circle cx="0" cy="6" r="2.6" fill="#e23b3b"/>';
  const combIcon = '<path d="M-17 0 C-19 -18 -3 -23 0 -14 C3 -23 19 -18 17 0Z" fill="#e8283a" stroke="#1d1220" stroke-width="2.6"/><g fill="#fbe8c0" stroke="#1d1220" stroke-width="2.2"><rect x="-14" y="0" width="6" height="14" rx="2"/><rect x="-6" y="0" width="6" height="16" rx="2"/><rect x="2" y="0" width="6" height="16" rx="2"/><rect x="10" y="0" width="6" height="14" rx="2"/></g>';

  /* ---------- украшения: иконки + как носятся ---------- */
  const ACC = [
    { id: 'pin', where: 'head', cap: 'Заколка-яблочко надета!',
      icon: '<circle cx="-3" cy="2" r="11" fill="#e8283a" stroke="#1d1220" stroke-width="2.6"/><path d="M-3 -8 q1 -6 6 -7" stroke="#3aa24a" stroke-width="3" fill="none"/><path d="M12 -6 l2.5 6 6 .6 -4.600 4 1.500 6 -5.400 -3.400 -5.400 3.400 1.500 -6 -4.600 -4 6 -.6z" fill="#ffd23f" stroke="#1d1220" stroke-width="2"/>',
      draw: '<g transform="translate(-38,-46)"><circle r="9" fill="#e8283a"/><path d="M0 -8 q1 -5 5 -6" stroke="#3aa24a" stroke-width="2.6" fill="none"/><path d="M11 -4 l2 5 5 .5 -3.800 3.300 1.200 5 -4.400 -2.800 -4.400 2.800 1.200 -5 -3.800 -3.300 5 -.5z" fill="#ffd23f" stroke-width="2"/></g>' },
    { id: 'pendant', where: 'upper', cap: 'Подвеска с кристаллом-сердцем надета!',
      icon: '<path d="M-14 -16 Q0 6 14 -16" fill="none" stroke="#e7d9ff" stroke-width="2.4"/><path d="M0 18 C-16 6 -10 -6 -3 -2 C-1 -1 0 1 0 1 C0 1 1 -1 3 -2 C10 -6 16 6 0 18Z" fill="#ff5aa5" stroke="#1d1220" stroke-width="2.6"/><path d="M-6 3 l3 -3" stroke="#fff" stroke-width="2.4"/>',
      draw: '<path d="M-13 4 Q0 30 13 4" fill="none" stroke="#efe1ff" stroke-width="2.4"/><path d="M0 40 C-13 30 -9 20 -3 23 C-1 24 0 26 0 26 C0 26 1 24 3 23 C9 20 13 30 0 40Z" fill="#ff5aa5" stroke-width="2.6"/><path d="M-5 29 l2.600 -2.600" stroke="#fff" stroke-width="2.2"/>' },
    { id: 'moon', where: 'head', cap: 'Серьги с полумесяцами и звёздами надеты!',
      icon: '<path d="M-6 -14 a14 14 0 1 0 8 24 a11 11 0 0 1 -8 -24z" fill="#ffd23f" stroke="#1d1220" stroke-width="2.6"/><path d="M12 -4 l2 5 5 .5 -3.800 3.300 1.200 5 -4.400 -2.800 -4.400 2.800 1.200 -5 -3.800 -3.300 5 -.5z" fill="#ffd23f" stroke="#1d1220" stroke-width="2"/>',
      draw: '<g transform="translate(-56,26)"><path d="M0 -6 a8 8 0 1 0 5 13 a6.500 6.500 0 0 1 -5 -13z" fill="#ffd23f" stroke-width="2.4"/></g><g transform="translate(56,26)"><path d="M0 -6 a8 8 0 1 1 -5 13 a6.500 6.500 0 0 0 5 -13z" fill="#ffd23f" stroke-width="2.4"/></g><path transform="translate(-56,44) scale(.6)" d="M0 -8 L2.500 -2.500 8 0 2.500 2.500 0 8 -2.500 2.500 -8 0 -2.500 -2.500Z" fill="#fff6a8" stroke-width="3"/><path transform="translate(56,44) scale(.6)" d="M0 -8 L2.500 -2.500 8 0 2.500 2.500 0 8 -2.500 2.500 -8 0 -2.500 -2.500Z" fill="#fff6a8" stroke-width="3"/>' },
    { id: 'ears', where: 'head', cap: 'Ободок с кошачьими ушками надет!',
      icon: '<path d="M-16 6 C-14 -10 14 -10 16 6" fill="none" stroke="#1d1220" stroke-width="3.500"/><path d="M-18 4 L-16 -14 L-5 -4Z M18 4 L16 -14 L5 -4Z" fill="#2a2030" stroke="#1d1220" stroke-width="2.6"/><path d="M-15 -2 L-14 -9 L-9 -4Z M15 -2 L14 -9 L9 -4Z" fill="#ff8fc0" stroke="none"/>',
      draw: '<path d="M-44 -48 C-30 -78 30 -78 44 -48" fill="none" stroke="#2a2030" stroke-width="6"/><path d="M-52 -50 L-44 -86 L-22 -64Z M52 -50 L44 -86 L22 -64Z" fill="#2a2030" stroke-width="3"/><path d="M-46 -58 L-43 -76 L-31 -66Z M46 -58 L43 -76 L31 -66Z" fill="#ff8fc0" stroke="none"/>' },
    { id: 'glasses', where: 'head', cap: 'Розовые очки-звёздочки надеты!',
      icon: '<path transform="translate(-9,0)" d="M0 -12 L3.500 -4 12 -3 5.500 3 7.500 12 0 7.500 -7.500 12 -5.500 3 -12 -3 -3.500 -4Z" fill="#ff8fc0" stroke="#1d1220" stroke-width="2.4"/><path transform="translate(9,0)" d="M0 -12 L3.500 -4 12 -3 5.500 3 7.500 12 0 7.500 -7.500 12 -5.500 3 -12 -3 -3.500 -4Z" fill="#ffd23f" stroke="#1d1220" stroke-width="2.4"/>',
      draw: '<g transform="translate(-21,-4) scale(1.25)"><path d="M0 -14 L4 -5 14 -4 6.500 3.500 8.500 14 0 8.500 -8.500 14 -6.500 3.500 -14 -4 -4 -5Z" fill="#ff8fc0" fill-opacity=".72" stroke="#ff4f9a" stroke-width="2.4"/></g><g transform="translate(21,-4) scale(1.25)"><path d="M0 -14 L4 -5 14 -4 6.500 3.500 8.500 14 0 8.500 -8.500 14 -6.500 3.500 -14 -4 -4 -5Z" fill="#ffd23f" fill-opacity=".72" stroke="#ff4f9a" stroke-width="2.4"/></g><path d="M-6 -6 Q0 -10 6 -6" fill="none" stroke="#ff4f9a" stroke-width="3"/>' },
    { id: 'bracelet', where: 'upper', cap: 'Браслет из яблок надет!',
      icon: '<circle cx="-11" cy="2" r="6" fill="#e8283a" stroke="#1d1220" stroke-width="2.4"/><circle cx="0" cy="5" r="6" fill="#e8283a" stroke="#1d1220" stroke-width="2.4"/><circle cx="11" cy="2" r="6" fill="#e8283a" stroke="#1d1220" stroke-width="2.4"/><path d="M-11 -4 q1 -4 4 -5 M0 -1 q1 -4 4 -5 M11 -4 q1 -4 4 -5" stroke="#3aa24a" stroke-width="2.400" fill="none"/>',
      draw: '<g fill="#e8283a" stroke-width="2.2"><circle cx="-62" cy="78" r="4.800"/><circle cx="-56" cy="81" r="4.800"/><circle cx="-50" cy="78" r="4.800"/><circle cx="62" cy="78" r="4.800"/><circle cx="56" cy="81" r="4.800"/><circle cx="50" cy="78" r="4.800"/></g>' },
    { id: 'bow', where: 'head', cap: 'Красный бантик надет!',
      icon: '<path d="M0 0 L-16 -10 V10Z M0 0 L16 -10 V10Z" fill="#e8283a" stroke="#1d1220" stroke-width="2.6"/><circle r="4.500" fill="#ff6b6b" stroke="#1d1220" stroke-width="2.4"/>',
      draw: '<g transform="translate(34,-52) rotate(18)"><path d="M0 0 L-18 -11 V11Z M0 0 L18 -11 V11Z" fill="#e8283a" stroke-width="3"/><circle r="5" fill="#ff6b6b" stroke-width="2.600"/></g>' },
    { id: 'choker', where: 'upper', cap: 'Чокер со звёздочкой надет!',
      icon: '<path d="M-16 -6 Q0 6 16 -6" fill="none" stroke="#2a2030" stroke-width="5"/><path transform="translate(0,6)" d="M0 -9 L2.800 -3 9 -2.500 4.200 2 5.600 9 0 5.600 -5.600 9 -4.200 2 -9 -2.500 -2.800 -3Z" fill="#ffd23f" stroke="#1d1220" stroke-width="2.200"/>',
      draw: '<path d="M-10 3 Q0 11 10 3" fill="none" stroke="#2a2030" stroke-width="5.500"/><path transform="translate(0,12) scale(.8)" d="M0 -9 L2.800 -3 9 -2.500 4.200 2 5.600 9 0 5.600 -5.600 9 -4.200 2 -9 -2.500 -2.800 -3Z" fill="#ffd23f" stroke-width="2.600"/>' },
    { id: 'flowers', where: 'head', cap: 'Венок из цветов надет!',
      icon: '<g stroke="#1d1220" stroke-width="2"><circle cx="-12" cy="2" r="5.500" fill="#ff8fc0"/><circle cx="0" cy="-4" r="5.500" fill="#fff"/><circle cx="12" cy="2" r="5.500" fill="#ffd23f"/><circle cx="-6" cy="10" r="4.500" fill="#b58cff"/><circle cx="7" cy="10" r="4.500" fill="#ff8fc0"/></g>',
      draw: '<g stroke-width="2"><circle cx="-40" cy="-46" r="7" fill="#ff8fc0"/><circle cx="-22" cy="-58" r="7" fill="#fff"/><circle cx="0" cy="-62" r="7" fill="#ffd23f"/><circle cx="22" cy="-58" r="7" fill="#b58cff"/><circle cx="40" cy="-46" r="7" fill="#ff8fc0"/></g><g fill="#ff9a2a" stroke="none"><circle cx="-40" cy="-46" r="2.200"/><circle cx="-22" cy="-58" r="2.200"/><circle cx="0" cy="-62" r="2.200"/><circle cx="22" cy="-58" r="2.200"/><circle cx="40" cy="-46" r="2.200"/></g>' },
    { id: 'butterfly', where: 'head', cap: 'Заколка-бабочка надета!',
      icon: '<path d="M0 0 C-6 -14 -20 -12 -16 -2 C-14 6 -6 6 0 0Z M0 0 C6 -14 20 -12 16 -2 C14 6 6 6 0 0Z M0 0 C-4 8 -12 14 -8 18 C-2 18 0 8 0 0Z M0 0 C4 8 12 14 8 18 C2 18 0 8 0 0Z" fill="#6fb6ff" stroke="#1d1220" stroke-width="2.400"/>',
      draw: '<g transform="translate(40,-30) scale(.8) rotate(14)"><path d="M0 0 C-6 -14 -20 -12 -16 -2 C-14 6 -6 6 0 0Z M0 0 C6 -14 20 -12 16 -2 C14 6 6 6 0 0Z M0 0 C-4 8 -12 14 -8 18 C-2 18 0 8 0 0Z M0 0 C4 8 12 14 8 18 C2 18 0 8 0 0Z" fill="#6fb6ff" stroke-width="3"/></g>' },
    { id: 'halo', where: 'head', cap: 'Золотой нимб надет!',
      icon: '<ellipse cx="0" cy="0" rx="15" ry="6" fill="none" stroke="#1d1220" stroke-width="8"/><ellipse cx="0" cy="0" rx="15" ry="6" fill="none" stroke="#ffd23f" stroke-width="4.500"/>',
      draw: '<ellipse cx="0" cy="-86" rx="30" ry="8" fill="none" stroke="#1d1220" stroke-width="10"/><ellipse cx="0" cy="-86" rx="30" ry="8" fill="none" stroke="#ffd23f" stroke-width="5.500"/>' },
    { id: 'pearls', where: 'upper', cap: 'Жемчужное ожерелье надето!',
      icon: '<g stroke="#1d1220" stroke-width="1.800" fill="#fff"><circle cx="-14" cy="-6" r="4.500"/><circle cx="-8" cy="1" r="4.500"/><circle cx="0" cy="4" r="4.500"/><circle cx="8" cy="1" r="4.500"/><circle cx="14" cy="-6" r="4.500"/></g>',
      draw: '<g stroke-width="1.800" fill="#fff"><circle cx="-15" cy="6" r="4.200"/><circle cx="-10" cy="13" r="4.200"/><circle cx="-4" cy="17" r="4.200"/><circle cx="4" cy="17" r="4.200"/><circle cx="10" cy="13" r="4.200"/><circle cx="15" cy="6" r="4.200"/></g>' }
  ];
  const ACC_NAMES = { pin: 'Заколка-яблочко', pendant: 'Подвеска-сердце', moon: 'Серьги-полумесяцы', ears: 'Ободок с ушками', glasses: 'Очки-звёздочки', bracelet: 'Браслет из яблок', bow: 'Бантик', choker: 'Чокер', flowers: 'Венок', butterfly: 'Бабочка', halo: 'Нимб', pearls: 'Жемчуг' };

  /* ======================= ПЕРСОНАЖ: ГОЛОВА ======================= */
  const HAIR = '#ff6a1c', HAIR_D = '#d9460a';
  function buildHead() {
    $('#head').innerHTML =
      '<g id="hb"><path d="M-58,-10 C-64,-60 -28,-72 0,-72 C28,-72 64,-60 58,-10 C60,16 54,34 46,40 L-46,40 C-54,34 -60,16 -58,-10Z" fill="' + HAIR + '"/></g>' +
      '<g id="tufts" fill="' + HAIR + '"><path d="M-50,6 C-72,-2 -88,10 -82,26 C-72,18 -60,18 -50,22Z"/><path d="M-50,18 C-68,22 -78,38 -70,46 C-62,38 -56,34 -48,32Z"/><path d="M50,6 C72,-2 88,10 82,26 C72,18 60,18 50,22Z"/><path d="M50,18 C68,22 78,38 70,46 C62,38 56,34 48,32Z"/></g>' +
      '<path d="M-50,-30 C-50,-50 -30,-54 0,-54 C30,-54 50,-50 50,-30 L50,14 C50,40 28,56 0,56 C-28,56 -50,40 -50,14Z" fill="#fdfdfd"/>' +
      '<g stroke="none"><circle cx="-34" cy="18" r="7.500" fill="#ffb3c6" opacity=".85"/><circle cx="34" cy="18" r="7.500" fill="#ffb3c6" opacity=".85"/><circle cx="-26" cy="12" r="1.400" fill="#6a4a4a"/><circle cx="-31" cy="9" r="1.400" fill="#6a4a4a"/><circle cx="-22" cy="16" r="1.400" fill="#6a4a4a"/></g>' +
      '<path d="M-3 12 L3 12 L0 17Z" fill="#1d1220" stroke-width="2"/>' +
      '<g transform="translate(34,24) rotate(32)"><rect x="-11" y="-6" width="22" height="12" rx="3" fill="#fff2d8" stroke-width="2.4"/><path d="M-4 -6 v12 M4 -6 v12" stroke-width="1.6"/></g>' +
      /* глаза */
      '<g id="e-open"><circle cx="-21" cy="-4" r="15" fill="#d6c0f6" stroke="#7a4fc2" stroke-width="3"/><circle cx="21" cy="-4" r="15" fill="#d6c0f6" stroke="#7a4fc2" stroke-width="3"/>' +
      '<circle cx="-21" cy="-4" r="9.500" fill="#fff" stroke="none"/><circle cx="21" cy="-4" r="9.500" fill="#fff" stroke="none"/>' +
      '<path transform="translate(-21,-3)" d="M0 7 C-9 0 -6 -7 -2.500 -5 C-1 -4 0 -2.500 0 -2.500 C0 -2.500 1 -4 2.500 -5 C6 -7 9 0 0 7Z" fill="#ff4f9a" stroke="none"/>' +
      '<path transform="translate(21,-4)" d="M0 -8 L2.400 -2.600 8 -2 3.800 2 5 8 0 5 -5 8 -3.800 2 -8 -2 -2.400 -2.600Z" fill="#8a3fc7" stroke="none"/><circle cx="-24" cy="-8" r="1.800" fill="#fff" stroke="none"/><circle cx="18" cy="-8" r="1.800" fill="#fff" stroke="none"/></g>' +
      '<g id="e-happy" style="display:none"><path d="M-35 0 Q-21 -17 -7 0" fill="none" stroke-width="4.500"/><path d="M7 0 Q21 -17 35 0" fill="none" stroke-width="4.500"/></g>' +
      '<g id="e-sleep" style="display:none"><path d="M-35 -4 Q-21 6 -7 -4" fill="none" stroke-width="4.500"/><path d="M7 -4 Q21 6 35 -4" fill="none" stroke-width="4.500"/></g>' +
      '<g id="e-wide" style="display:none"><circle cx="-21" cy="-4" r="16" fill="#fff"/><circle cx="21" cy="-4" r="16" fill="#fff"/><circle cx="-21" cy="-4" r="8.500" fill="#8a3fc7" stroke="none"/><circle cx="21" cy="-4" r="8.500" fill="#8a3fc7" stroke="none"/><circle cx="-23" cy="-7" r="2.600" fill="#fff" stroke="none"/><circle cx="19" cy="-7" r="2.600" fill="#fff" stroke="none"/></g>' +
      '<g id="e-sad" style="display:none"><circle cx="-21" cy="-2" r="14" fill="#d6c0f6" stroke="#7a4fc2" stroke-width="3"/><circle cx="21" cy="-2" r="14" fill="#d6c0f6" stroke="#7a4fc2" stroke-width="3"/><circle cx="-21" cy="0" r="8.500" fill="#fff" stroke="none"/><circle cx="21" cy="0" r="8.500" fill="#fff" stroke="none"/><circle cx="-21" cy="1" r="4.500" fill="#8a3fc7" stroke="none"/><circle cx="21" cy="1" r="4.500" fill="#8a3fc7" stroke="none"/><path d="M-36 -18 L-8 -12 M36 -18 L8 -12" fill="none" stroke-width="3.500"/><path d="M-30 16 q-4 7 0 10 q4 -3 0 -10z" fill="#8fd3ff" stroke-width="2"/></g>' +
      /* усталые глаза: верхнее веко непрозрачное */
      '<g id="e-sleepy" style="display:none"><circle cx="-21" cy="-2" r="14" fill="#d6c0f6" stroke="#7a4fc2" stroke-width="3"/><circle cx="21" cy="-2" r="14" fill="#d6c0f6" stroke="#7a4fc2" stroke-width="3"/><circle cx="-21" cy="3" r="7" fill="#fff" stroke="none"/><circle cx="21" cy="3" r="7" fill="#fff" stroke="none"/><circle cx="-21" cy="4" r="3.600" fill="#8a3fc7" stroke="none"/><circle cx="21" cy="4" r="3.600" fill="#8a3fc7" stroke="none"/>' +
      '<path d="M-36 -3 A15 15 0 0 1 -6 -3 Q-21 4 -36 -3Z" fill="#fdfdfd" stroke-width="3.500"/><path d="M6 -3 A15 15 0 0 1 36 -3 Q21 4 6 -3Z" fill="#fdfdfd" stroke-width="3.500"/></g>' +
      /* рты */
      '<g id="m-grin"><path d="M-30 24 Q0 46 30 24" fill="none" stroke-width="5"/><path d="M-20 31 V37 M-10 34 V41 M0 35 V43 M10 34 V41 M20 31 V37" fill="none" stroke-width="2.600"/></g>' +
      '<g id="m-laugh" style="display:none"><path d="M-28 22 Q0 24 28 22 Q24 50 0 50 Q-24 50 -28 22Z" fill="#2a1220"/><path d="M-22 23 Q0 25 22 23 L20 30 Q0 32 -20 30Z" fill="#fff" stroke="none"/><ellipse cx="0" cy="45" rx="10" ry="5" fill="#ff7aa0" stroke="none"/></g>' +
      '<g id="m-flat" style="display:none"><path d="M-22 30 H22" fill="none" stroke-width="5"/><path d="M-14 27 V33 M-5 27 V33 M5 27 V33 M14 27 V33" fill="none" stroke-width="2.600"/></g>' +
      '<g id="m-sad" style="display:none"><path d="M-24 38 Q0 22 24 38" fill="none" stroke-width="5"/><path d="M-14 33 V28 M-5 30 V25 M5 30 V25 M14 33 V28" fill="none" stroke-width="2.600"/></g>' +
      '<g id="m-o" style="display:none"><ellipse cx="0" cy="33" rx="10" ry="11" fill="#2a1220"/><ellipse cx="0" cy="38" rx="6" ry="4" fill="#ff7aa0" stroke="none"/></g>' +
      '<g id="m-o2" style="display:none"><ellipse cx="0" cy="32" rx="13" ry="7" fill="#2a1220"/></g>' +
      '<g id="m-sleep" style="display:none"><path d="M-8 32 Q0 36 8 32" fill="none" stroke-width="4"/></g>' +
      /* чёлка */
      '<path d="M-56,-18 C-60,-62 -22,-72 6,-68 C36,-66 58,-48 56,-14 C48,-36 30,-46 8,-44 C-6,-30 -26,-26 -56,-18Z" fill="' + HAIR + '"/>' +
      '<path d="M-40 -48 Q-22 -60 0 -58 M14 -60 Q34 -56 44 -42" fill="none" stroke="' + HAIR_D + '" stroke-width="2.600"/>' +
      '<g id="acc-head"></g>';
  }
  const EYES = ['open', 'happy', 'sleep', 'wide', 'sad', 'sleepy'];
  const MOUTHS = ['grin', 'laugh', 'flat', 'sad', 'o', 'o2', 'sleep'];
  let curEyes = 'open', curMouth = 'grin';
  function setFace(e, m) {
    curEyes = e; curMouth = m;
    EYES.forEach((k) => { const n = $('#e-' + k); if (n) n.style.display = k === e ? '' : 'none'; });
    MOUTHS.forEach((k) => { const n = $('#m-' + k); if (n) n.style.display = k === m ? '' : 'none'; });
  }

  /* длинные распущенные волосы */
  function buildLongHair() {
    $('#hair-long-back').innerHTML = '<path d="M-60,-10 C-74,60 -78,150 -72,200 L-34,210 L-28,60 L28,60 L34,210 L72,200 C78,150 74,60 60,-10Z" fill="' + HAIR + '"/><path d="M-56 70 C-58 120 -56 160 -52 196 M56 70 C58 120 56 160 52 196" fill="none" stroke="' + HAIR_D + '" stroke-width="3"/>';
    $('#hair-long-front').innerHTML = '<path d="M-52,22 C-64,70 -66,124 -60,176 L-36,180 C-40,124 -38,76 -34,44Z" fill="' + HAIR + '"/><path d="M52,22 C64,70 66,124 60,176 L36,180 C40,124 38,76 34,44Z" fill="' + HAIR + '"/>';
  }

  /* ======================= ТЕЛО: ОДЕЖДА ======================= */
  const hand = (x, y) => '<g transform="translate(' + x + ',' + y + ')"><circle r="9" fill="#fdfdfd" stroke-width="3"/><path d="M-3 3 V8 M2 3 V8" stroke-width="1.800" fill="none"/></g>';
  const puffSleeve = (fill, hi) => ['-1', '1'].map((s) => '<g><circle cx="' + 52 * s + '" cy="26" r="25" fill="' + fill + '"/><path d="M' + (52 * s - 14 * s) + ' 14 q' + 8 * s + ' -8 ' + 18 * s + ' -2" fill="none" stroke="' + hi + '" stroke-width="3.600" stroke-linecap="round" opacity=".9"/><rect x="' + (52 * s - 9) + '" y="45" width="18" height="9" rx="4" fill="#fdfdfd" stroke-width="2.800"/></g>').join('');
  const forearm = () => ['-1', '1'].map((s) => '<rect x="' + (55 * s - 5.500) + '" y="52" width="11" height="32" rx="5" fill="#fdfdfd" stroke-width="3"/>').join('') + hand(-56, 88) + hand(56, 88);
  const longSleeve = (fill, cuff) => ['-1', '1'].map((s) => '<path d="M' + 40 * s + ' 6 L' + 66 * s + ' 12 L' + 64 * s + ' 80 L' + 44 * s + ' 80 Z" fill="' + fill + '"/><rect x="' + (s < 0 ? -66 : 44) + '" y="72" width="22" height="9" rx="3" fill="' + cuff + '" stroke-width="2.600"/>').join('') + hand(-55, 90) + hand(55, 90);
  const shortSleeve = (fill) => ['-1', '1'].map((s) => '<ellipse cx="' + 50 * s + '" cy="22" rx="17" ry="16" fill="' + fill + '"/>').join('') + ['-1', '1'].map((s) => '<rect x="' + (54 * s - 5) + '" y="30" width="10" height="52" rx="5" fill="#fdfdfd" stroke-width="3"/>').join('') + hand(-54, 88) + hand(54, 88);
  const torso = (fill) => '<path d="M-44,4 C-40,-6 40,-6 44,4 L38,74 L-38,74 Z" fill="' + fill + '"/>';
  const starPath = (x, y, k, c) => '<path transform="translate(' + x + ',' + y + ') scale(' + k + ')" d="M0 -8 L2.400 -2.600 8 -2 3.800 2 5 8 0 5 -5 8 -3.800 2 -8 -2 -2.400 -2.600Z" fill="' + c + '" stroke-width="2.600"/>';
  const bandana = (c) => '<path d="M-20 -4 L20 -4 L0 28Z" fill="' + c + '" stroke-width="3"/><path d="M-12 -4 L0 10 L12 -4" fill="none" stroke-width="2" opacity=".6"/>';
  const zip = () => '<path d="M0 6 V74" stroke="#cfd5e1" stroke-width="3" stroke-dasharray="3 2.500" fill="none"/><rect x="-3" y="22" width="6" height="9" rx="2" fill="#dfe6f2" stroke-width="2"/>';

  const OUTFITS = [
    { id: 'base', name: 'Базовый образ (тёмная майка со значком, жёлтый платок и розовый бомбер)', c: '#ff5aa5', c2: '#1f1b22',
      build: () => torso('#1f1b22') + zip() + '<circle cx="-18" cy="30" r="6" fill="#6f6bff" stroke-width="2.400"/><circle cx="-18" cy="30" r="2" fill="#fff" stroke="none"/>' + puffSleeve('#ff5aa5', '#ffa6d1') + forearm() + bandana('#ffc83a') },
    { id: 'star', name: 'Звёздный верх', c: '#74b8f2', c2: '#2b2f78',
      build: () => torso('#2b2f78') + starPath(-18, 28, 1.2, '#ffd23f') + starPath(16, 44, 1, '#ffd23f') + starPath(2, 60, .8, '#fff6a8') + puffSleeve('#74b8f2', '#bfe1ff') + forearm() + starPath(0, 6, 1.700, '#ffd23f') },
    { id: 'cardigan', name: 'Уютный розовый кардиган', c: '#f6a6c1', c2: '#fff1d6',
      build: () => torso('#fff1d6') + '<path d="M-44,4 C-40,-6 -8,-6 -6,2 L-8,74 L-38,74Z M44,4 C40,-6 8,-6 6,2 L8,74 L38,74Z" fill="#f6a6c1"/><g stroke="#fff" stroke-width="3" opacity=".8"><path d="M-30 4 V74 M-20 2 V74 M30 4 V74 M20 2 V74" fill="none"/></g><circle cx="0" cy="30" r="3" fill="#ff5a8a" stroke-width="2"/><circle cx="0" cy="52" r="3" fill="#ff5a8a" stroke-width="2"/>' + longSleeve('#f6a6c1', '#fff1d6') },
    { id: 'cat', name: 'Свитер с котом и шарфом', c: '#5a3a2a', c2: '#ffc83a',
      build: () => torso('#5a3a2a') + '<circle cx="0" cy="44" r="14" fill="#fff1d6" stroke-width="2.600"/><path d="M-12 36 L-10 24 L-3 32Z M12 36 L10 24 L3 32Z" fill="#fff1d6" stroke-width="2.600"/><circle cx="-5" cy="43" r="1.800" fill="#1d1220" stroke="none"/><circle cx="5" cy="43" r="1.800" fill="#1d1220" stroke="none"/><path d="M-2 48 L0 50 L2 48" fill="none" stroke-width="1.800"/>' + longSleeve('#5a3a2a', '#ffc83a') + '<rect x="-22" y="-6" width="44" height="14" rx="7" fill="#ffc83a" stroke-width="3"/><path d="M12 6 l6 24 h-12z" fill="#ffc83a" stroke-width="3"/>' },
    { id: 'red', name: 'Красная куртка с паутиной', c: '#e23b3b', c2: '#e23b3b',
      build: () => torso('#e23b3b') + '<g stroke="#1d1220" stroke-width="2" fill="none"><path d="M0 6 V74 M-30 8 L30 70 M30 8 L-30 70 M-36 40 H36"/><path d="M-18 24 Q0 30 18 24 M-24 42 Q0 52 24 42"/></g>' + longSleeve('#e23b3b', '#1f1b22') },
    { id: 'yellow', name: 'Жёлтая толстовка', c: '#ffd84a', c2: '#ffd84a',
      build: () => torso('#ffd84a') + '<circle cx="0" cy="44" r="13" fill="#6bd06b" stroke-width="2.600"/><circle cx="0" cy="44" r="5" fill="#fff" stroke="none"/><path d="M-10 4 V30 M10 4 V30" stroke="#fff" stroke-width="3" fill="none"/>' + longSleeve('#ffd84a', '#f2b81a') + '<path d="M-24 -4 Q0 12 24 -4 L24 4 Q0 20 -24 4Z" fill="#f2b81a" stroke-width="3"/>' },
    { id: 'crown', name: 'Тёмный камзол с короной', c: '#2a2030', c2: '#ffd23f',
      build: () => torso('#2a2030') + '<path d="M-14 52 L-14 36 L-7 44 L0 32 L7 44 L14 36 L14 52Z" fill="#ffd23f" stroke-width="2.600"/><path d="M-40 70 H40 M-38 8 L-10 74 M38 8 L10 74" stroke="#ffd23f" stroke-width="2.400" fill="none"/>' + longSleeve('#2a2030', '#ffd23f') },
    { id: 'shirt', name: 'Голубая рубашка с галстуком', c: '#9ed0f5', c2: '#e23b3b',
      build: () => torso('#9ed0f5') + '<path d="M-20 -2 L0 20 L20 -2 L24 6 L0 30 L-24 6Z" fill="#fff" stroke-width="2.600"/><path d="M0 18 L-6 30 L0 66 L6 30Z" fill="#e23b3b" stroke-width="2.600"/><path d="M0 6 V74" stroke="#7fb2d9" stroke-width="2" opacity=".6"/>' + longSleeve('#9ed0f5', '#fff') },
    { id: 'mush', name: 'Зелёный худи с грибочком', c: '#4fb36c', c2: '#4fb36c',
      build: () => torso('#4fb36c') + '<path d="M-14 48 Q-14 30 0 30 Q14 30 14 48Z" fill="#e8283a" stroke-width="2.600"/><rect x="-5" y="48" width="10" height="12" rx="3" fill="#fff1d6" stroke-width="2.400"/><circle cx="-5" cy="40" r="2.400" fill="#fff" stroke="none"/><circle cx="5" cy="38" r="2" fill="#fff" stroke="none"/>' + longSleeve('#4fb36c', '#2f8a4c') + '<path d="M-24 -4 Q0 12 24 -4 L24 4 Q0 20 -24 4Z" fill="#3a9a58" stroke-width="3"/>' },
    { id: 'tee', name: 'Белая футболка с сердцем', c: '#f4f4fa', c2: '#ff5aa5',
      build: () => torso('#f4f4fa') + '<path transform="translate(0,44) scale(1.700)" d="M0 8 C-12 -1 -9 -11 -3 -9 C-1 -8 0 -6 0 -6 C0 -6 1 -8 3 -9 C9 -11 12 -1 0 8Z" fill="#ff5aa5" stroke-width="1.800"/>' + shortSleeve('#f4f4fa') },
    { id: 'sailor', name: 'Полосатая матроска', c: '#2b4a8a', c2: '#fff',
      build: () => torso('#fff') + '<g fill="#2b4a8a" stroke="none"><rect x="-40" y="14" width="80" height="8"/><rect x="-39" y="32" width="78" height="8"/><rect x="-38" y="50" width="76" height="8"/><rect x="-38" y="66" width="76" height="8"/></g>' + longSleeve('#fff', '#2b4a8a') + '<path d="M-14 -2 L14 -2 L0 22Z" fill="#e23b3b" stroke-width="3"/>' },
    { id: 'vest', name: 'Фиолетовый жилет со звёздочками', c: '#8a5bd1', c2: '#1f1b22',
      build: () => torso('#1f1b22') + '<path d="M-44,4 C-40,-6 -8,-6 -6,2 L-8,74 L-38,74Z M44,4 C40,-6 8,-6 6,2 L8,74 L38,74Z" fill="#8a5bd1"/>' + starPath(-24, 30, 1, '#e7dcff') + starPath(22, 48, 1, '#e7dcff') + longSleeve('#1f1b22', '#8a5bd1') }
  ];
  const shirtIcon = (o, sel) => '<g class="o"><path d="M-16,-18 L-8,-22 L8,-22 L16,-18 L26,-4 L16,2 L12,-4 L12,26 L-12,26 L-12,-4 L-16,2 L-26,-4Z" fill="' + o.c + '" stroke-width="3"/><path d="M-12 -4 H12 V26 H-12Z" fill="' + o.c2 + '" opacity=".55" stroke="none"/></g>';

  /* ======================= ПОЗЫ ======================= */
  const POSES = {
    stand: { head: [410, 190], upper: [410, 250, 1], legs: 'stand', shadow: [410, 420, 54] },
    chair: { head: [248, 238], upper: [248, 290, 0.78], legs: 'chair', shadow: [248, 392, 62] },
    floor: { head: [412, 266], upper: [412, 318, 0.86], legs: 'floor', shadow: [412, 414, 76] }
  };
  const boot = (x, y, flip) => '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -1 : 1) + ',1)"><path d="M-22,0 h38 v14 q0,8 -8,8 h-24 q-8,0 -8,-8z" fill="#e9e0d0" stroke-width="3.200"/><rect x="-24" y="14" width="42" height="9" rx="4" fill="#fff" stroke-width="3"/><path d="M-12 3 l8 4 M-4 3 l8 4" stroke-width="2" fill="none"/></g>';
  const pants = '#241f28';
  function buildLegs() {
    $('#legs-stand').innerHTML =
      '<path d="M377,330 L409,330 L406,394 L381,394Z" fill="' + pants + '"/><path d="M413,330 L445,330 L440,394 L416,394Z" fill="' + pants + '"/>' +
      '<rect x="364" y="350" width="17" height="26" rx="3" fill="#2d2733" stroke-width="3"/><rect x="439" y="350" width="17" height="26" rx="3" fill="#2d2733" stroke-width="3"/>' +
      '<path d="M382 342 V390 M440 342 V390" stroke="#4a4256" stroke-width="2" fill="none" opacity=".7"/>' +
      boot(392, 394, false) + boot(428, 394, true) +
      '<path d="M446 338 Q466 354 454 388 M446 338 Q460 346 452 366" fill="none" stroke="#cfd5e1" stroke-width="3" stroke-dasharray="4 3"/>';
    $('#legs-chair').innerHTML =
      '<ellipse cx="226" cy="342" rx="25" ry="15" fill="' + pants + '"/><ellipse cx="270" cy="342" rx="25" ry="15" fill="' + pants + '"/>' +
      '<rect x="210" y="344" width="32" height="16" rx="6" fill="' + pants + '"/><rect x="254" y="344" width="32" height="16" rx="6" fill="' + pants + '"/>' +
      boot(228, 354, false) + boot(268, 354, true);
    $('#legs-floor').innerHTML =
      '<path d="M388 384 Q410 370 456 394 L448 410 Q410 392 380 402Z" fill="' + pants + '"/><path d="M436 384 Q414 370 368 394 L376 410 Q414 392 444 402Z" fill="' + pants + '"/>' +
      boot(374, 396, false) + boot(450, 396, true);
  }

  function renderBody() {
    const P = POSES[S.pose];
    $('#head-wrap').setAttribute('transform', 'translate(' + P.head[0] + ',' + P.head[1] + ')' + (S.sleeping ? ' rotate(9 0 50)' : ''));
    ['hair-long-back', 'hair-long-front'].forEach((id) => $('#' + id).setAttribute('transform', 'translate(' + P.head[0] + ',' + P.head[1] + ')' + (S.sleeping ? ' rotate(9 0 50)' : '')));
    $('#legs-stand').style.display = P.legs === 'stand' ? '' : 'none';
    $('#legs-chair').style.display = P.legs === 'chair' ? '' : 'none';
    $('#legs-floor').style.display = P.legs === 'floor' ? '' : 'none';
    const sh = $('#shadow'); sh.setAttribute('cx', P.shadow[0]); sh.setAttribute('cy', P.shadow[1]); sh.setAttribute('rx', P.shadow[2]);
    const o = OUTFITS[S.outfit];
    const accU = ACC.filter((a) => a.where === 'upper' && S.worn.has(a.id)).map((a) => a.draw).join('');
    $('#upper').innerHTML = '<g transform="translate(' + P.upper[0] + ',' + P.upper[1] + ') scale(' + P.upper[2] + ')"><rect x="-9" y="-14" width="18" height="22" rx="5" fill="#fdfdfd" stroke-width="3"/>' + o.build() + accU + '</g>';
    // пояс и ремень — часть штанов, остаются при любых нарядах
    if (S.pose === 'stand') $('#upper').insertAdjacentHTML('beforeend', '<rect x="372" y="322" width="76" height="12" rx="3" fill="#15111a" stroke-width="3"/><rect x="404" y="323" width="12" height="10" rx="2" fill="#cfd5e1" stroke-width="2"/>');
    $('#acc-head').innerHTML = ACC.filter((a) => a.where === 'head' && S.worn.has(a.id)).map((a) => a.draw).join('');
    // причёска
    const loose = S.hair === 'loose';
    $('#tufts').style.display = loose ? 'none' : '';
    $('#hair-long-back').style.display = loose ? '' : 'none';
    $('#hair-long-front').style.display = loose ? '' : 'none';
    // поза: длинные волосы позади тела
    $('#zzz').setAttribute('transform', 'translate(' + (P.head[0] + 52) + ',' + (P.head[1] - 40) + ')');
  }

  /* ======================= ЭФФЕКТЫ ======================= */
  const fxl = () => $('#fx');
  function spawn(inner, x, y, dx, dy, dur, s0, s1, rot, delay) {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    const i = document.createElementNS(NS, 'g'); i.innerHTML = inner; g.appendChild(i); fxl().appendChild(g);
    if (!i.animate) { setTimeout(() => g.remove(), dur); return; }
    i.animate([{ transform: 'translate(0px,0px) scale(' + s0 + ') rotate(0deg)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s1 + ') rotate(' + (rot || 0) + 'deg)', opacity: 0 }], { duration: dur, delay: delay || 0, easing: 'ease-out', fill: 'both' }).onfinish = () => g.remove();
  }
  const STAR = '<path d="M0 -9 L2.600 -2.600 9 0 2.600 2.600 0 9 -2.600 2.600 -9 0 -2.600 -2.600Z" fill="#ffd23f" stroke="#1d1220" stroke-width="2"/>';
  const HEART = '<path d="M0 8 C-12 -1 -9 -11 -3 -9 C-1 -8 0 -6 0 -6 C0 -6 1 -8 3 -9 C9 -11 12 -1 0 8Z" fill="#ff5aa5" stroke="#1d1220" stroke-width="2"/>';
  const CRUMB = '<circle r="3" fill="#e8c48a"/>';
  function burst(inner, n, cx, cy, spread, rise, dur) {
    for (let i = 0; i < n; i++) spawn(inner, cx + (Math.random() - 0.5) * spread, cy + (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 36, -rise - Math.random() * 24, dur + Math.random() * 500, 0.6, 1.1, (Math.random() - 0.5) * 100, i * 70);
  }
  const headPos = () => { const p = POSES[S.pose].head; return [p[0], p[1]]; };
  const sparkles = (n) => { const [x, y] = headPos(); burst(STAR, n || 8, x, y - 50, 90, 40, 1300); sfx.sparkle(); };
  const hearts = (n) => { const [x, y] = headPos(); burst(HEART, n || 5, x, y - 50, 70, 46, 1700); };

  /* ======================= ВИД ИЗ ОКНА ======================= */
  const WEATHERS = [
    { k: 'sun', n: 'Ясно ☀️', sky: ['#7fcdfb', '#c5ecff'], sun: 1 },
    { k: 'cloud', n: 'Облачно ☁️', sky: ['#a9bccd', '#d6e0e9'], clouds: 3 },
    { k: 'rain', n: 'Дождь 🌧', sky: ['#6f8196', '#a1b0c0'], clouds: 4, rain: 1 },
    { k: 'storm', n: 'Гроза ⛈', sky: ['#434f66', '#6b7890'], clouds: 5, rain: 1, flash: 1 },
    { k: 'snow', n: 'Снег ❄️', sky: ['#c7d3de', '#eef3f8'], clouds: 2, snow: 1 },
    { k: 'sunset', n: 'Закат 🌇', sky: ['#ff9a62', '#7a5aa8'], sun: 2 },
    { k: 'night', n: 'Ночь 🌙', sky: ['#141b3d', '#2d3a6b'], moon: 1, stars: 1 }
  ];
  const PLACES = [{ k: 'city', n: 'Город 🏙' }, { k: 'forest', n: 'Лес 🌲' }, { k: 'beach', n: 'Пляж 🏖' }, { k: 'mountains', n: 'Горы ⛰' }, { k: 'village', n: 'Деревня 🏡' }];
  function scenery(p, w) {
    const dark = w.k === 'night' || w.k === 'storm', snow = !!w.snow, rain = !!w.rain;
    let ground = { city: '#33405a', forest: '#4f9a4a', beach: '#f2d48a', mountains: '#6aa84f', village: '#7fbf5a' }[p];
    if (dark && !snow) ground = { city: '#1f2740', forest: '#2e5a30', beach: '#a89560', mountains: '#3d6a30', village: '#4a7a35' }[p];
    if (snow) ground = '#f7fbff';
    let g = '';
    if (p === 'city') {
      const b = [[308, 104, 30], [340, 84, 26], [368, 110, 34], [404, 94, 28], [434, 76, 32], [468, 106, 36]];
      b.forEach(([x, y, wd], i) => {
        g += '<rect x="' + x + '" y="' + y + '" width="' + wd + '" height="' + (150 - y) + '" fill="' + (dark ? '#1a2240' : '#2f3f5c') + '" stroke="#1d1220" stroke-width="2"/>';
        if (snow) g += '<rect x="' + (x - 1) + '" y="' + (y - 4) + '" width="' + (wd + 2) + '" height="6" rx="2" fill="#fff"/>';
        for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) if ((i + r + c) % 2 === 0) g += '<rect x="' + (x + 6 + c * 12) + '" y="' + (y + 10 + r * 14) + '" width="5" height="5" fill="' + (dark ? '#ffd86b' : '#ffd23f') + '" opacity="' + (dark ? 1 : 0.9) + '"/>';
      });
    } else if (p === 'forest') {
      for (let i = 0; i < 9; i++) { const x = 316 + i * 22, h = 46 + (i % 3) * 12; g += '<path d="M' + x + ' 150 L' + (x - 13) + ' 150 L' + x + ' ' + (150 - h) + ' L' + (x + 13) + ' 150Z" fill="' + (dark ? '#1c4a2c' : '#2f7a3f') + '" stroke="#1d1220" stroke-width="2"/>' + (snow ? '<path d="M' + x + ' ' + (150 - h) + ' L' + (x - 6) + ' ' + (150 - h + 14) + ' L' + (x + 6) + ' ' + (150 - h + 14) + 'Z" fill="#fff"/>' : ''); }
    } else if (p === 'beach') {
      g += '<rect x="308" y="112" width="196" height="38" fill="' + (dark ? '#1f4a7a' : '#3f9ad6') + '"/><path d="M308 122 q16 -6 32 0 t32 0 t32 0 t32 0 t32 0 t32 0" fill="none" stroke="#bfe3ff" stroke-width="2" opacity=".7"/>';
      g += '<path d="M330 150 Q336 120 332 96" stroke="#7a4e32" stroke-width="5" fill="none"/><path d="M332 98 q-18 -4 -26 8 M332 98 q16 -12 28 -2 M332 98 q-4 -14 10 -18 M332 98 q-14 -10 -12 -20" stroke="#2f8a3f" stroke-width="5" fill="none" stroke-linecap="round"/>';
    } else if (p === 'mountains') {
      g += '<path d="M308 150 L350 84 L384 128 L420 70 L470 150Z" fill="' + (dark ? '#4a5878' : '#7d8fb0') + '" stroke="#1d1220" stroke-width="2"/><path d="M420 70 L406 92 L416 88 L424 96 L434 88Z M350 84 L340 100 L350 96 L360 102Z" fill="#fff"/><path d="M430 150 L470 100 L504 150Z" fill="' + (dark ? '#3a4766' : '#6a7da0') + '" stroke="#1d1220" stroke-width="2"/>';
    } else {
      g += '<ellipse cx="350" cy="152" rx="80" ry="26" fill="' + (dark ? '#40703a' : '#8bc96a') + '"/><ellipse cx="460" cy="156" rx="90" ry="30" fill="' + (dark ? '#37632f' : '#79b75a') + '"/>';
      g += '<rect x="440" y="120" width="28" height="26" fill="#f2d9b6" stroke="#1d1220" stroke-width="2"/><path d="M436 122 L454 104 L472 122Z" fill="#c4553a" stroke="#1d1220" stroke-width="2"/><rect x="450" y="132" width="8" height="14" fill="#7a4e32"/>' + (snow ? '<path d="M436 122 L454 104 L472 122Z" fill="#fff"/>' : '');
    }
    g += '<rect x="308" y="146" width="196" height="26" fill="' + ground + '" stroke="#1d1220" stroke-width="2"/>';
    if (p === 'city') g += '<line x1="308" y1="160" x2="504" y2="160" stroke="#fff" stroke-width="2" stroke-dasharray="10 8" opacity=".6"/>';
    if (snow) g += '<path d="M308 148 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0" fill="#fff" stroke="none"/>';
    if (rain) for (let i = 0; i < 4; i++) g += '<ellipse cx="' + (340 + i * 46) + '" cy="' + (156 + (i % 2) * 8) + '" rx="16" ry="3.500" fill="#a9d8ff" stroke="#6fb4ea" stroke-width="1.500"/><ellipse cx="' + (340 + i * 46) + '" cy="' + (156 + (i % 2) * 8) + '" rx="7" ry="1.500" fill="none" stroke="#fff" stroke-width="1" opacity=".8"/>';
    return g;
  }
  function drawView() {
    const w = WEATHERS[S.weather], p = PLACES[S.place].k;
    let g = '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + w.sky[0] + '"/><stop offset="1" stop-color="' + w.sky[1] + '"/></linearGradient></defs><rect x="308" y="46" width="196" height="126" fill="url(#sky)"/>';
    if (w.stars) for (let i = 0; i < 16; i++) g += '<circle cx="' + (314 + (i * 37) % 184) + '" cy="' + (52 + (i * 23) % 60) + '" r="' + (1 + (i % 3) * 0.5) + '" fill="#fff" opacity=".85"/>';
    if (w.sun === 1) g += '<circle cx="470" cy="74" r="17" fill="#ffd84a" stroke="#1d1220" stroke-width="3"/>';
    if (w.sun === 2) g += '<circle cx="430" cy="132" r="26" fill="#ffcf6b" stroke="#1d1220" stroke-width="3"/>';
    if (w.moon) g += '<path d="M470 60 a17 17 0 1 0 10 30 a14 14 0 0 1 -10 -30z" fill="#fff6c8" stroke="#1d1220" stroke-width="2.500"/>';
    if (w.clouds) [[344, 72], [404, 96], [462, 66], [374, 58], [440, 88]].slice(0, w.clouds).forEach(([x, y]) => { g += '<path d="M' + (x - 22) + ' ' + y + ' q-4 -14 12 -14 q6 -12 20 -4 q16 -4 18 12 q8 2 6 8z" fill="' + (w.rain ? '#8796a8' : '#fff') + '" stroke="#1d1220" stroke-width="2.500"/>'; });
    g += scenery(p, w);
    if (w.rain) { let r = ''; for (let i = 0; i < 26; i++) r += '<line x1="' + (312 + i * 7.6) + '" y1="' + (30 + (i * 17) % 70) + '" x2="' + (308 + i * 7.6) + '" y2="' + (42 + (i * 17) % 70) + '" stroke="#d6ecff" stroke-width="1.800"/>'; g += '<g class="rain-l">' + r + '</g><g class="rain-l" style="animation-delay:.25s" transform="translate(4,30)">' + r + '</g>'; }
    if (w.snow) { let r = ''; for (let i = 0; i < 24; i++) r += '<circle cx="' + (312 + (i * 31) % 190) + '" cy="' + (30 + (i * 19) % 110) + '" r="' + (1.500 + (i % 3) * 0.6) + '" fill="#fff"/>'; g += '<g class="snow-l">' + r + '</g><g class="snow-l" style="animation-delay:1.2s" transform="translate(0,-30)">' + r + '</g>'; }
    if (w.flash) g += '<rect x="308" y="46" width="196" height="126" fill="#fff" class="flash" opacity="0"/>';
    $('#view').innerHTML = g;
  }

  /* ======================= ФИГУРКИ НА ПОЛКАХ ======================= */
  const eye2 = (x, y, c) => '<circle cx="' + (x - 5) + '" cy="' + y + '" r="2" fill="' + (c || '#1d1220') + '" stroke="none"/><circle cx="' + (x + 5) + '" cy="' + y + '" r="2" fill="' + (c || '#1d1220') + '" stroke="none"/>';
  const FIGS = [
    { n: 'Фигурка-яблочко со спиралью! 🍎', p: [0, 0], s: '<path d="M0,-3 C-16,-1 -16,-26 -4,-28 C-1,-29 0,-27 0,-27 C0,-27 1,-29 4,-28 C16,-26 16,-1 0,-3Z" fill="#e8283a" stroke-width="2.800"/><circle cx="-10" cy="-27" r="5.500" fill="#6a5361" stroke="none"/><path d="M0 -27 q2 -7 8 -8" stroke="#3aa24a" stroke-width="3" fill="none"/>' + eye2(0, -15) + '<path d="M-2 -10 q2 2 4 0" fill="none" stroke-width="1.800"/>' },
    { n: 'Фигурка: призрачный котик! 👻', s: '<path d="M-14,0 V-22 Q-14,-34 0,-34 Q14,-34 14,-22 V0 L8,-5 L0,0 L-8,-5Z" fill="#fff" stroke-width="2.800"/><path d="M-13 -28 L-12 -40 L-4 -33Z M13 -28 L12 -40 L4 -33Z" fill="#fff" stroke-width="2.800"/>' + eye2(0, -20) + '<circle cx="-9" cy="-15" r="2.400" fill="#ffb3c6" stroke="none"/><circle cx="9" cy="-15" r="2.400" fill="#ffb3c6" stroke="none"/>' },
    { n: 'Фигурка: фиолетовый роботёнок! 🤖', s: '<rect x="-14" y="-16" width="28" height="16" rx="4" fill="#6d4cc4" stroke-width="2.800"/><rect x="-15" y="-36" width="30" height="22" rx="8" fill="#8a63e6" stroke-width="2.800"/><circle cx="-6" cy="-26" r="3.500" fill="#fff" stroke="none"/><circle cx="6" cy="-26" r="3.500" fill="#fff" stroke="none"/><path d="M0 -36 V-42" stroke-width="2.600"/><circle cx="0" cy="-43" r="2.600" fill="#ffd23f" stroke-width="1.800"/>' },
    { n: 'Фигурка: лягушонок! 🐸', s: '<ellipse cx="0" cy="-12" rx="15" ry="12" fill="#6bd06b" stroke-width="2.800"/><circle cx="-8" cy="-26" r="6" fill="#6bd06b" stroke-width="2.800"/><circle cx="8" cy="-26" r="6" fill="#6bd06b" stroke-width="2.800"/><circle cx="-8" cy="-26" r="2.400" fill="#1d1220" stroke="none"/><circle cx="8" cy="-26" r="2.400" fill="#1d1220" stroke="none"/><path d="M-6 -10 q6 5 12 0" fill="none" stroke-width="2"/>' },
    { n: 'Фигурка: уточка! 🦆', s: '<ellipse cx="0" cy="-10" rx="15" ry="10" fill="#ffd84a" stroke-width="2.800"/><circle cx="8" cy="-24" r="9" fill="#ffd84a" stroke-width="2.800"/><path d="M15 -24 l9 3 -9 3z" fill="#ff9a2a" stroke-width="2"/><circle cx="10" cy="-27" r="1.800" fill="#1d1220" stroke="none"/>' },
    { n: 'Фигурка: чёрно-белый котик! 🐱', s: '<circle cx="0" cy="-18" r="15" fill="#fff" stroke-width="2.800"/><path d="M-13 -26 L-12 -40 L-3 -31Z M13 -26 L12 -40 L3 -31Z" fill="#2a2030" stroke-width="2.800"/><circle cx="-6" cy="-18" r="3.200" fill="#52b9ff" stroke-width="1.600"/><circle cx="6" cy="-18" r="3.200" fill="#52b9ff" stroke-width="1.600"/><path d="M-1 -12 h2" stroke-width="2"/>' },
    { n: 'Фигурка: розовая куколка! 🎀', s: '<circle cx="0" cy="-32" r="8" fill="#fff" stroke-width="2.800"/><path d="M-12 0 L-7 -24 H7 L12 0Z" fill="#ff9ccd" stroke-width="2.800"/><path d="M-8 -38 q8 -6 16 0" fill="#ff5aa5" stroke-width="2.600"/>' + eye2(0, -32) },
    { n: 'Фигурка: пёсик с рожками! 🐶', s: '<circle cx="0" cy="-17" r="15" fill="#d9a066" stroke-width="2.800"/><path d="M-12 -28 L-16 -40 L-6 -32Z M12 -28 L16 -40 L6 -32Z" fill="#fbe8c0" stroke-width="2.600"/><ellipse cx="0" cy="-10" rx="10" ry="7" fill="#5a4535" stroke="none"/>' + eye2(0, -20) },
    { n: 'Фигурка: грибочек! 🍄', s: '<rect x="-5" y="-14" width="10" height="14" rx="3" fill="#fff1d6" stroke-width="2.800"/><path d="M-16 -12 Q-16 -34 0 -34 Q16 -34 16 -12Z" fill="#e8283a" stroke-width="2.800"/><circle cx="-6" cy="-24" r="2.800" fill="#fff" stroke="none"/><circle cx="5" cy="-27" r="2.400" fill="#fff" stroke="none"/><circle cx="8" cy="-18" r="2.200" fill="#fff" stroke="none"/>' },
    { n: 'Фигурка: ракета! 🚀', s: '<path d="M0 -42 Q12 -30 10 -8 H-10 Q-12 -30 0 -42Z" fill="#fff" stroke-width="2.800"/><circle cx="0" cy="-26" r="4.500" fill="#6fb6ff" stroke-width="2.200"/><path d="M-10 -12 L-17 -2 L-10 -4Z M10 -12 L17 -2 L10 -4Z" fill="#e8283a" stroke-width="2.400"/><path d="M-4 -8 L0 2 L4 -8" fill="#ffb84a" stroke-width="2"/>' },
    { n: 'Фигурка: кактусик! 🌵', s: '<path d="M-9 0 L-7 -12 H7 L9 0Z" fill="#c4553a" stroke-width="2.800"/><rect x="-6" y="-34" width="12" height="24" rx="6" fill="#4fb36c" stroke-width="2.800"/><path d="M-6 -24 q-8 0 -8 -8 M6 -20 q8 0 8 -8" fill="none" stroke="#4fb36c" stroke-width="5"/><circle cx="0" cy="-36" r="3.500" fill="#ff8fc0" stroke-width="1.800"/>' },
    { n: 'Фигурка: плюшевый мишка! 🧸', s: '<circle cx="-9" cy="-30" r="5" fill="#a0693f" stroke-width="2.600"/><circle cx="9" cy="-30" r="5" fill="#a0693f" stroke-width="2.600"/><circle cx="0" cy="-22" r="12" fill="#b8794a" stroke-width="2.800"/><ellipse cx="0" cy="-17" rx="6" ry="4.500" fill="#f2d3a8" stroke="none"/><rect x="-10" y="-11" width="20" height="11" rx="5" fill="#b8794a" stroke-width="2.600"/>' + eye2(0, -25) }
  ];
  const FIG_POS = [[580, 74], [626, 74], [672, 74], [718, 74], [764, 74], [580, 146], [626, 146], [672, 146], [718, 146], [764, 146], [584, 214], [628, 214]];
  function drawFigures() {
    $('#figures').innerHTML = FIGS.map((f, i) => '<g class="hot fig" data-i="' + i + '" transform="translate(' + FIG_POS[i][0] + ',' + FIG_POS[i][1] + ')"><g class="o fg">' + f.s + '</g><rect x="-20" y="-46" width="40" height="48" fill="transparent" stroke="none"/></g>').join('');
    $$('#figures .fig').forEach((el) => el.addEventListener('click', () => {
      const i = +el.dataset.i, g = $('.fg', el); g.classList.remove('hop'); void g.getBoundingClientRect(); g.classList.add('hop');
      caption(FIGS[i].n); sfx.pop(); S.mood = clamp(S.mood + 1); setTransient('happy', 1800);
    }));
  }

  /* ======================= ШКАФ ======================= */
  function drawWardrobe() {
    const xs = [58, 102, 146], rails = [107, 213]; let h = '';
    OUTFITS.slice(S.wardPage * 6, S.wardPage * 6 + 6).forEach((o, i) => {
      const idx = S.wardPage * 6 + i, x = xs[i % 3], r = rails[Math.floor(i / 3)];
      h += '<g class="hot hanger" data-i="' + idx + '" transform="translate(' + x + ',' + (r + 2) + ')"><path d="M0 0 v8 M-15 20 L0 8 L15 20Z" fill="none" stroke="#e0b4ff" stroke-width="2.600"/><g transform="translate(0,52) scale(.95)">' + shirtIcon(o) + '</g>' + (idx === S.outfit ? '<circle cx="0" cy="92" r="4.500" fill="#3ddc84" stroke-width="2"/>' : '') + '<rect x="-30" y="8" width="60" height="86" fill="transparent" stroke="none"/></g>';
    });
    h += '<g stroke="none" fill="#e0b4ff"><circle cx="90" cy="330" r="3" opacity="' + (S.wardPage === 0 ? 1 : 0.35) + '"/><circle cx="114" cy="330" r="3" opacity="' + (S.wardPage === 1 ? 1 : 0.35) + '"/></g>';
    $('#hangers').innerHTML = h;
    $$('#hangers .hanger').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); wear(+el.dataset.i); }));
  }
  function setWardrobe(open) {
    S.wardrobeOpen = open;
    $('#wd-closed').style.display = open ? 'none' : ''; $('#wd-open').style.display = open ? '' : 'none';
    if (open) { drawWardrobe(); sfx.door(); caption('Шкаф открыт! Выбери наряд — джинсы останутся прежними.'); }
  }
  function wear(i) {
    S.outfit = i; renderBody(); drawWardrobe(); saveLook(); sfx.dress();
    caption('Надет наряд: ' + OUTFITS[i].name); setTransient('happy', 2200); sparkles(5);
  }

  /* ======================= ХОЛОДИЛЬНИК ======================= */
  const FR = { drinks: [['#3ad06a', '#fff35a'], ['#3a9bff', '#fff'], ['#a45bff', '#ffe65a']], xs: [470, 489, 508] };
  S.items = { drinks: [1, 1, 1], sushi: [1, 1, 1], pizza: [1, 1, 1] };
  function drawFridge() {
    let h = '';
    S.items.drinks.forEach((on, i) => { if (on) h += '<g class="hot fitem" data-k="drink" data-i="' + i + '" transform="translate(' + FR.xs[i] + ',302) scale(.78)"><g>' + can(FR.drinks[i][0], FR.drinks[i][1]) + '</g></g>'; });
    S.items.sushi.forEach((on, i) => { if (on) h += '<g class="hot fitem" data-k="sushi" data-i="' + i + '" transform="translate(' + FR.xs[i] + ',346) scale(.72)">' + sushi + '</g>'; });
    S.items.pizza.forEach((on, i) => { if (on) h += '<g class="hot fitem" data-k="pizza" data-i="' + i + '" transform="translate(' + FR.xs[i] + ',384) scale(.62)">' + pizza + '</g>'; });
    $('#fridge-items').innerHTML = h;
    $$('#fridge-items .fitem').forEach((el) => {
      const k = el.dataset.k, i = +el.dataset.i;
      const icon = k === 'drink' ? can(FR.drinks[i][0], FR.drinks[i][1]) : (k === 'sushi' ? sushi : pizza);
      makeDraggable(el, () => icon, () => { if (feedItem(k, i)) { drawFridge(); } });
    });
  }
  function setFridge(open) {
    S.fridgeOpen = open;
    $('#fr-closed').style.display = open ? 'none' : ''; $('#fr-open').style.display = open ? '' : 'none';
    if (open) { drawFridge(); sfx.door(); caption('Холодильник открыт! Перетащи еду на персонажа'); }
  }
  function restock() {
    S.items = { drinks: [1, 1, 1], sushi: [1, 1, 1], pizza: [1, 1, 1] };
    if (!S.fridgeOpen) setFridge(true); else drawFridge();
    caption('Холодильник снова заполнен энергетиками, суши и пиццей!'); sfx.sparkle();
  }

  /* ======================= СТОЛ: ДОЛЬКИ, ПК ======================= */
  function drawSlices() {
    const pos = [[594, 288], [608, 284], [622, 288], [634, 284]];
    $('#slices-on-desk').innerHTML = pos.slice(0, S.slices).map((p) => '<g transform="translate(' + p[0] + ',' + p[1] + ') scale(.5) rotate(' + (p[0] % 30 - 15) + ')">' + slice + '</g>').join('');
  }
  let pcTimer = null, pcT = 0;
  function setPC(on) {
    S.pcOn = on; $('#pc-off').style.display = on ? 'none' : ''; $('#pc-on').style.display = on ? '' : 'none';
    clearInterval(pcTimer);
    if (on) {
      caption('Компьютер: запущена мини-игра! Настроение растёт'); sfx.pop(); setTransient('happy', 2000);
      pcT = 0;
      pcTimer = setInterval(() => {
        if (S.paused) return; pcT++;
        const sx = 706 + Math.sin(pcT / 6) * 34, starY = 236 + (pcT * 3) % 40, starX = 706 + Math.sin(pcT / 6 + 0.4) * 34 + ((Math.floor(pcT / 14) % 2) ? 14 : -14);
        $('#pc-game').innerHTML = '<rect x="' + (sx - 6) + '" y="262" width="12" height="12" rx="2" fill="#ff4f6b" stroke="none"/><path transform="translate(' + starX + ',' + starY + ') scale(.7)" d="M0 -9 L2.600 -2.600 9 0 2.600 2.600 0 9 -2.600 2.600 -9 0 -2.600 -2.600Z" fill="#ffd23f" stroke="none"/><rect x="668" y="228" width="' + (18 + (pcT % 40)) + '" height="4" rx="2" fill="#35d07f" stroke="none"/><line x1="662" y1="278" x2="750" y2="278" stroke="#4b82ff" stroke-width="2"/>';
      }, 90);
    } else { caption('Компьютер выключен'); }
  }

  /* ======================= ПЕРЕТАСКИВАНИЕ ======================= */
  const ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.style.display = 'none'; document.body.appendChild(ghost);
  function overChar(x, y) {
    const rs = [$('#head-wrap'), $('#upper')].map((e) => e.getBoundingClientRect());
    return rs.some((r) => x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 14);
  }
  function makeDraggable(el, getIcon, onDrop) {
    el.addEventListener('pointerdown', (ev) => {
      if (ev.button > 0) return; ev.preventDefault(); ev.stopPropagation();
      const icon = getIcon(); if (!icon) return;
      const sx = ev.clientX, sy = ev.clientY; let moved = false;
      const move = (e) => {
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 7) { moved = true; ghost.innerHTML = '<svg viewBox="-24 -24 48 48">' + icon + '</svg>'; ghost.style.display = 'block'; }
        if (moved) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; }
      };
      const up = (e) => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        ghost.style.display = 'none';
        if (moved) { if (overChar(e.clientX, e.clientY)) onDrop(true); else caption('Перетащи прямо на персонажа 🙂', 2200); } else onDrop(false);
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
  }

  /* ======================= ЕДА ======================= */
  const wait = (ms, fn) => setTimeout(fn, ms);
  function eatSeq(bites, perBite, finishText, textFor) {
    S.eating = true; const [hx, hy] = headPos();
    for (let i = 0; i < bites; i++) {
      wait(300 + i * 850, () => {
        sfx.chomp(); setFace('happy' === 'x' ? 'open' : 'happy', i % 2 ? 'o2' : 'o');
        S.fed = clamp(S.fed + perBite.fed); S.mood = clamp(S.mood + (perBite.mood || 0)); S.energy = clamp(S.energy + (perBite.energy || 0));
        burst(CRUMB, 4, hx, hy + 34, 24, 8, 600);
        caption(textFor ? textFor(i + 1, bites - i - 1) : finishText);
        updateUI();
      });
    }
    wait(300 + bites * 850, () => { S.eating = false; if (bites > 1 || finishText) caption(finishText); setTransient('happy', 2200); hearts(3); });
  }
  function feedItem(kind, idx) {
    if (S.sleeping) { caption('Тсс... питомец спит 🌙'); return false; }
    if (S.eating) { caption('Сначала дожуём 🙂', 1800); return false; }
    if (kind === 'slice') {
      if (S.slices <= 0) { caption('В пиале пусто — скоро появятся новые дольки 🍎'); return false; }
      S.slices--; drawSlices(); eatSeq(2, { fed: 3, mood: 1 }, 'Хрум-хрум! Вкусная долька яблока 🍎');
    } else if (kind === 'sushi') {
      S.items.sushi[idx] = 0; eatSeq(2, { fed: 5, mood: 2 }, 'Свежий ролл съеден! 🍣');
    } else if (kind === 'pizza') {
      S.items.pizza[idx] = 0; eatSeq(3, { fed: 5, mood: 1 }, 'Кусочек пиццы съеден! 🍕', (n, left) => 'Укус ' + n + ' из 3! ' + (left ? 'Осталось ещё ' + left + ' ' + (left === 1 ? 'укус' : 'укуса') + ' 🍕' : 'Последний укус! 🍕'));
    } else if (kind === 'drink') {
      S.items.drinks[idx] = 0; sfx.pop(); S.energy = clamp(S.energy + 14); S.mood = clamp(S.mood + 2); setTransient('wow', 2400); caption('Заряд бодрости от энергетика! ⚡'); sparkles(8); updateUI();
    }
    return true;
  }

  /* ======================= ЗАБОТА ======================= */
  function pet() {
    if (S.sleeping) { caption('Не будим: питомец сладко спит 🌙'); return; }
    S.mood = clamp(S.mood + 4); setTransient('happy', 3000); hearts(6); sparkles(4);
    const where = S.pose === 'chair' ? ' в кресле-клубнике' : (S.pose === 'floor' ? ' на коврике' : '');
    caption('Хи-хи! Погладили персонажа' + where + ' 💗');
    const [hx, hy] = headPos();
    const handSvg = '<g class="o"><path d="M-6 14 C-14 10 -16 2 -12 -4 L-10 -2 L-10 -14 a3 3 0 0 1 6 0 V-6 V-17 a3 3 0 0 1 6 0 V-6 V-14 a3 3 0 0 1 6 0 V0 V-6 a3 3 0 0 1 6 0 V8 C12 15 6 18 -6 14Z" fill="#fff" stroke-width="2.600"/></g>';
    spawn(handSvg, hx - 20, hy - 70, 40, 0, 1400, 1.3, 1.3, 0);
    updateUI();
  }
  function comb() {
    if (S.sleeping) { caption('Не будим: питомец сладко спит 🌙'); return; }
    const [hx, hy] = headPos();
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'o'); g.setAttribute('transform', 'translate(' + (hx + 48) + ',' + (hy - 64) + ') scale(1.4) rotate(-25)'); g.innerHTML = combIcon; fxl().appendChild(g);
    if (g.animate) g.animate([{ transform: 'translate(' + (hx + 48) + 'px,' + (hy - 64) + 'px) scale(1.4) rotate(-25deg)' }, { transform: 'translate(' + (hx + 30) + 'px,' + (hy - 20) + 'px) scale(1.4) rotate(-10deg)' }, { transform: 'translate(' + (hx + 46) + 'px,' + (hy - 70) + 'px) scale(1.4) rotate(-25deg)' }, { transform: 'translate(' + (hx + 30) + 'px,' + (hy - 20) + 'px) scale(1.4) rotate(-10deg)' }, { transform: 'translate(' + (hx + 48) + 'px,' + (hy - 64) + 'px) scale(1.4) rotate(-25deg)', opacity: 0 }], { duration: 1800, easing: 'ease-in-out' }).onfinish = () => g.remove(); else setTimeout(() => g.remove(), 1800);
    sfx.sparkle(); sparkles(10); S.mood = clamp(S.mood + 6); setTransient('happy', 3200);
    caption('Волосы расчёсаны! Настроение растёт ✨'); updateUI();
  }

  /* ======================= СОН И СВЕТ ======================= */
  function setLights(on, silent) {
    S.lights = on;
    $('#night').setAttribute('opacity', on ? 0 : 0.5); $('#moonbeam').setAttribute('opacity', on ? 0 : 1);
    $('#switch-knob').setAttribute('y', on ? 184 : 197);
    sfx.click();
    if (!on && S.pose === 'chair') { S.sleeping = true; if (!silent) caption('Свет выключен! Персонаж крепко заснул в кресле-клубнике 🌙'); }
    else if (!on) { if (!silent) caption('Свет выключен. Чтобы уснуть, посади питомца в кресло 🌙'); }
    if (on && S.sleeping) { S.sleeping = false; if (!silent) caption('Персонаж проснулся и сидит в кресле-клубнике с открытыми глазами!'); }
    else if (on && !silent) caption('Свет включён ☀️');
    renderBody(); updateUI();
  }
  function goSleep() { if (S.sleeping) { setLights(true); return; } setPose('chair', true); setLights(false); }
  function setPose(p, silent) {
    if (S.sleeping && p !== 'chair') { S.sleeping = false; S.lights = true; $('#night').setAttribute('opacity', 0); $('#moonbeam').setAttribute('opacity', 0); $('#switch-knob').setAttribute('y', 184); }
    S.pose = p;
    $$('[data-group="pose"] button').forEach((b) => b.classList.toggle('on', b.dataset.v === p));
    renderBody(); updateUI();
    if (!silent) caption({ stand: 'Персонаж встал в полный рост на коврике!', floor: 'Персонаж сел на коврик, скрестив ноги', chair: 'Персонаж уютно устроился в кресле-клубнике' }[p]);
  }
  function setHair(h) {
    S.hair = h; $$('[data-group="hair"] button').forEach((b) => b.classList.toggle('on', b.dataset.v === h));
    renderBody(); saveLook(); sparkles(5); caption(h === 'loose' ? 'Волосы распущены!' : 'Волосы снова собраны в пучок');
  }

  /* ======================= МИМИКА И СТАТУС ======================= */
  function setTransient(face, ms) { S.tface = face; S.until = performance.now() + ms; applyFace(); }
  let idleUntil = 0;
  function computeFace() {
    const now = performance.now();
    if (S.sleeping) return { e: 'sleep', m: 'sleep', st: 'Спит', cls: 'sleep' };
    if (S.eating) return { e: curEyes === 'happy' ? 'happy' : 'happy', m: curMouth === 'o' || curMouth === 'o2' ? curMouth : 'o', st: 'Кушает', cls: '' };
    if (now < S.until) return S.tface === 'wow' ? { e: 'wide', m: 'o', st: 'Восторг', cls: '' } : { e: 'happy', m: 'laugh', st: 'Восторг', cls: '' };
    if (S.fed < 22) return { e: 'sad', m: 'sad', st: 'Голоден', cls: 'bad' };
    if (S.energy < 25) return { e: 'sleepy', m: 'flat', st: 'Устал', cls: 'bad' };
    if (S.mood < 35) return { e: 'sad', m: 'sad', st: 'Грустит', cls: 'bad' };
    if (S.pcOn) return { e: 'open', m: 'grin', st: 'Играет', cls: '' };
    if (S.mood < 55) return { e: 'open', m: 'flat', st: 'Скучает', cls: 'bad' };
    if (now < idleUntil) return { e: 'happy', m: 'grin', st: 'Счастлив', cls: '' };
    return { e: 'open', m: 'grin', st: S.mood >= 95 ? 'Восторг' : 'Счастлив', cls: '' };
  }
  function applyFace() {
    const f = computeFace(); setFace(f.e, f.m);
    $('#status-text').textContent = f.st; const st = $('#status'); st.className = 'status ' + f.cls;
    $('#zzz').style.display = S.sleeping ? '' : 'none';
  }
  function updateUI() {
    [['fed', 'fed'], ['mood', 'mood'], ['energy', 'energy']].forEach(([k, id]) => { const v = Math.round(S[k]); $('#v-' + id).textContent = v + ' %'; $('#b-' + id).style.width = v + '%'; });
    applyFace();
  }

  /* ======================= ЖИЗНЬ ======================= */
  setInterval(() => {
    if (S.paused) return; const dt = 0.5;
    if (S.sleeping) { S.energy = clamp(S.energy + dt * 0.9); S.fed = clamp(S.fed - dt / 100); S.mood = clamp(S.mood + dt * 0.05); }
    else {
      S.fed = clamp(S.fed - dt / 45); S.energy = clamp(S.energy - dt / 55);
      const extra = (S.fed < 20 ? 1 : 0) + (S.energy < 20 ? 1 : 0);
      S.mood = clamp(S.mood - dt / 60 * (1 + extra) + (S.pcOn ? dt * 0.5 : 0));
    }
    updateUI();
  }, 500);
  setInterval(() => { if (!S.paused && S.slices < 4) { S.slices++; drawSlices(); } }, 20000);
  setInterval(() => { if (!S.paused && !S.sleeping && !S.eating && performance.now() > S.until && curEyes === 'open') { idleUntil = performance.now() + 1700; applyFace(); } }, 7000);
  (function blink() {
    setTimeout(() => {
      if (!S.paused && curEyes === 'open') { const m = curMouth; setFace('sleep', m); setTimeout(applyFace, 130); }
      blink();
    }, 2800 + Math.random() * 2400);
  })();

  /* ======================= ПРИВЯЗКА ЭЛЕМЕНТОВ ======================= */
  function jewelDraw() {
    const g = $('#jgrid');
    g.innerHTML = ACC.map((a) => '<div class="jslot ' + (S.worn.has(a.id) ? 'empty' : '') + '" data-id="' + a.id + '">' + (S.worn.has(a.id) ? '' : '<svg viewBox="-22 -22 44 44">' + a.icon + '</svg>') + '</div>').join('');
    $$('#jgrid .jslot').forEach((el) => {
      if (el.classList.contains('empty')) return; const a = ACC.find((x) => x.id === el.dataset.id);
      makeDraggable(el, () => a.icon, () => putOn(a));
    });
  }
  function putOn(a) { S.worn.add(a.id); renderBody(); jewelDraw(); saveLook(); caption(a.cap); sfx.dress(); setTransient('happy', 2200); sparkles(5); }
  function setJewel(open) { S.jewelOpen = open; $('#jewel-pop').classList.toggle('hidden', !open); if (open) { jewelDraw(); sfx.door(); caption('Шкатулка открыта! Перетащи украшение на персонажа'); } }

  function wire() {
    $('#wardrobe').addEventListener('click', (e) => { if (!S.wardrobeOpen) setWardrobe(true); });
    $('#wd-close').addEventListener('click', (e) => { e.stopPropagation(); setWardrobe(false); sfx.door(); });
    $('#wd-prev').addEventListener('click', (e) => { e.stopPropagation(); S.wardPage = (S.wardPage + 1) % 2; drawWardrobe(); sfx.click(); });
    $('#wd-next').addEventListener('click', (e) => { e.stopPropagation(); S.wardPage = (S.wardPage + 1) % 2; drawWardrobe(); sfx.click(); });
    $('#switch').addEventListener('click', () => setLights(!S.lights));
    $('#win-left').addEventListener('click', () => { S.weather = (S.weather + 1) % WEATHERS.length; drawView(); sfx.pop(); caption('Погода за окном: ' + WEATHERS[S.weather].n); });
    $('#win-right').addEventListener('click', () => { S.place = (S.place + 1) % PLACES.length; drawView(); sfx.pop(); caption('Вид из окна: ' + PLACES[S.place].n); });
    $('#fr-closed').addEventListener('click', () => setFridge(true));
    $('#fr-open').addEventListener('click', (e) => { if (e.target.closest('.fitem')) return; setFridge(false); sfx.door(); });
    $('#fr-plus').addEventListener('click', (e) => { e.stopPropagation(); restock(); });
    $('#pc').addEventListener('click', () => setPC(!S.pcOn));
    $('#jewelbox').addEventListener('click', () => setJewel(!S.jewelOpen));
    $('#jewel-close').addEventListener('click', () => setJewel(false));
    $('#undress').addEventListener('click', () => { S.worn.clear(); renderBody(); jewelDraw(); saveLook(); caption('Все украшения вернулись в шкатулку'); sfx.click(); });
    $('#magazine').addEventListener('click', () => { if (window.Journal) { window.Journal.open(); sfx.click(); caption('Журнал игр: судоку, крестики-нолики и пятнашки 🧩'); } });
    $('#head-wrap').addEventListener('click', () => { if (S.sleeping) { setLights(true); } else pet(); });
    makeDraggable($('#bowl'), () => slice, (dragged) => feedItem('slice'));
    makeDraggable($('#comb'), () => combIcon, () => comb());
    $$('[data-group="care"] button').forEach((b) => b.addEventListener('click', () => {
      b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 900);
      ({ feed: () => feedItem('slice'), pet, sleep: goSleep })[b.dataset.v]();
    }));
    $$('[data-group="pose"] button').forEach((b) => b.addEventListener('click', () => setPose(b.dataset.v)));
    $$('[data-group="hair"] button').forEach((b) => b.addEventListener('click', () => setHair(b.dataset.v)));
    $('#music-btn').addEventListener('click', () => setMusic(!S.music));
    $('#pause-btn').addEventListener('click', () => {
      S.paused = !S.paused; $('#app').classList.toggle('paused', S.paused);
      $('#p-pause').style.display = S.paused ? 'none' : ''; $('#p-play').style.display = S.paused ? '' : 'none';
      caption(S.paused ? 'Пауза' : 'Продолжаем!', 1500);
    });
    document.addEventListener('click', (e) => { if (S.jewelOpen && !e.target.closest('#jewel-pop') && !e.target.closest('#jewelbox') && !e.target.closest('.ghost')) setJewel(false); });
  }

  window.TamaAPI = { reward(d, text) { S.mood = clamp(S.mood + d); setTransient('happy', 3000); hearts(4); if (text) caption(text); updateUI(); }, sfx };

  /* ======================= СТАРТ ======================= */
  buildHead(); buildLongHair(); buildLegs(); drawView(); drawFigures(); drawSlices(); drawFridge();
  $$('[data-group="hair"] button').forEach((b) => b.classList.toggle('on', b.dataset.v === S.hair));
  renderBody(); wire(); updateUI();
  caption('Привет! Я твой питомец. Загляни в шкаф, к холодильнику и в журнал 🙂', 6000);
})();
