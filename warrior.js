(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const fx = $('#fx'), tool = $('#tool'), toolPos = $('#tool-pos'), toolIcon = $('#tool-icon'), toolRing = $('#tool-ring');
  const bubble = $('#bubble'), bubbleText = $('#bubble-text');

  const S = { fed: 73, love: 67, clean: 81, hair: 'bun', kimono: 'blue', glasses: false, paused: false, sound: true, busy: false, kiss: 0, tick: 0 };
  const timers = [];
  const T = (ms, fn) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));

  /* ---------- звук ---------- */
  let ac = null;
  function tone(f, d, type, vol, slide, delay) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.06, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) {}
  }
  function noise(d, vol, freq) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const n = ac.sampleRate * d, buf = ac.createBuffer(1, n, ac.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      f.type = 'bandpass'; f.frequency.value = freq || 1800; g.gain.value = vol || 0.05;
      src.buffer = buf; src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
    } catch (e) {}
  }
  const sfx = {
    pop: () => tone(620, 0.1, 'sine', 0.05, 900),
    sparkle: () => [1046, 1318, 1568, 2093].forEach((f, i) => tone(f, 0.18, 'sine', 0.035, 0, i * 0.07)),
    heart: () => { tone(440, 0.16, 'sine', 0.06, 660); tone(660, 0.2, 'sine', 0.05, 880, 0.1); },
    angry: () => tone(180, 0.22, 'sawtooth', 0.04, 120),
    water: () => { noise(0.5, 0.05, 2400); noise(0.6, 0.04, 1500); },
    towel: () => noise(0.35, 0.04, 800),
    comb: () => [0, 1, 2, 3].forEach((i) => tone(900 + i * 40, 0.05, 'square', 0.02, 0, i * 0.08)),
    eat: () => [0, 1, 2].forEach((i) => tone(240, 0.08, 'triangle', 0.05, 160, 0.12 + i * 0.22)),
    sip: () => tone(500, 0.3, 'sine', 0.04, 300),
    click: () => tone(520, 0.06, 'sine', 0.04, 380)
  };

  /* ---------- иконки инструментов (центр 0,0, около 40×40) ---------- */
  const ICONS = {
    hand: '<path d="M-6 14 C-14 10 -16 2 -12 -4 L-10 -2 L-10 -14 a3 3 0 0 1 6 0 V-6 V-17 a3 3 0 0 1 6 0 V-6 V-14 a3 3 0 0 1 6 0 V0 V-6 a3 3 0 0 1 6 0 V8 C12 15 6 18 -6 14Z" fill="#fadcc0" stroke="#d6a584" stroke-width="1.4" stroke-linejoin="round"/>',
    sponge: '<g><circle cx="-10" cy="6" r="9" fill="#fff"/><circle cx="3" cy="8" r="10" fill="#fff"/><circle cx="12" cy="3" r="8" fill="#f4f7ff"/><circle cx="-2" cy="0" r="9" fill="#fff"/><rect x="-11" y="-9" width="22" height="16" rx="4" fill="#f7d647" stroke="#d9b21f" stroke-width="1.4"/><rect x="-11" y="-9" width="22" height="5" rx="3" fill="#fbe97c"/><circle cx="-4" cy="2" r="1.3" fill="#d9b21f"/><circle cx="4" cy="-1" r="1.3" fill="#d9b21f"/><circle cx="2" cy="4" r="1.1" fill="#d9b21f"/></g>',
    towel: '<g><rect x="-15" y="-12" width="30" height="24" rx="5" fill="#f4f7ff" stroke="#bfd0ee" stroke-width="1.4"/><rect x="-15" y="-5" width="30" height="4" fill="#8db6ee"/><rect x="-15" y="2" width="30" height="4" fill="#8db6ee"/><path d="M-15 -12 Q0 -17 15 -12" fill="none" stroke="#bfd0ee" stroke-width="1.4"/></g>',
    comb: '<g transform="rotate(-18)"><rect x="-16" y="-10" width="32" height="9" rx="3" fill="#a56a3b" stroke="#6f4322" stroke-width="1.4"/><g fill="#8a5530"><rect x="-14" y="-1" width="3" height="13" rx="1"/><rect x="-9" y="-1" width="3" height="13" rx="1"/><rect x="-4" y="-1" width="3" height="13" rx="1"/><rect x="1" y="-1" width="3" height="13" rx="1"/><rect x="6" y="-1" width="3" height="13" rx="1"/><rect x="11" y="-1" width="3" height="13" rx="1"/></g></g>',
    noodles: '<g><path d="M-18 -2 H18 Q16 16 0 16 Q-16 16 -18 -2Z" fill="#273146" stroke="#10151f" stroke-width="1.6"/><path d="M-15 -2 Q-8 -12 0 -4 Q8 -13 15 -2Z" fill="#f4c542"/><path d="M-9 -4 Q-4 -9 0 -4 M2 -5 Q7 -10 11 -3" stroke="#d9a21f" stroke-width="1.2" fill="none"/><line x1="-6" y1="-18" x2="6" y2="-2" stroke="#b7803f" stroke-width="2.2" stroke-linecap="round"/><line x1="2" y1="-18" x2="9" y2="-3" stroke="#b7803f" stroke-width="2.2" stroke-linecap="round"/></g>',
    matcha: '<g><path d="M-15 -2 H15 Q14 14 0 14 Q-14 14 -15 -2Z" fill="#6b4630" stroke="#3f2819" stroke-width="1.6"/><ellipse cx="0" cy="-2" rx="15" ry="4.4" fill="#86d24a" stroke="#4b8a24" stroke-width="1.2"/><ellipse cx="0" cy="17" rx="12" ry="2.6" fill="#3a2c24"/></g>',
    onigiri: '<g><ellipse cx="0" cy="12" rx="19" ry="5" fill="#2a2f3d"/><path d="M0 -14 Q6 -14 10 -6 L16 8 Q18 12 12 12 H-12 Q-18 12 -16 8 L-10 -6 Q-6 -14 0 -14Z" fill="#fdfdfd" stroke="#cfd3dc" stroke-width="1.4"/><rect x="-7" y="1" width="14" height="11" rx="2" fill="#1b2230"/></g>',
    dango: '<g><line x1="-4" y1="-18" x2="4" y2="18" stroke="#c89a5b" stroke-width="2.2" stroke-linecap="round"/><circle cx="-1.6" cy="-9" r="7" fill="#f28bb8" stroke="#d1608f" stroke-width="1.2"/><circle cx="0" cy="3" r="7" fill="#f8f8f8" stroke="#cfcfcf" stroke-width="1.2"/><circle cx="1.8" cy="14" r="7" fill="#8fd86a" stroke="#5aa83a" stroke-width="1.2"/></g>'
  };

  /* ---------- лицо ---------- */
  const EYES = ['half', 'closed', 'happy', 'squint', 'wide', 'angry'];
  const MOUTHS = ['neutral', 'smile', 'frown', 'wobble', 'o'];
  const FACES = {
    idle: { eyes: 'half', mouth: 'neutral', bl: 'M236 171 Q250 164 266 171', br: 'M281 169 Q297 163 313 170' },
    happy: { eyes: 'happy', mouth: 'smile', bl: 'M236 168 Q250 160 266 167', br: 'M281 166 Q297 159 313 166' },
    squint: { eyes: 'squint', mouth: 'o', bl: 'M236 172 Q250 168 266 176', br: 'M281 174 Q297 168 313 172' },
    wide: { eyes: 'wide', mouth: 'wobble', bl: 'M236 163 Q250 154 266 162', br: 'M281 161 Q297 153 313 162' },
    shy: { eyes: 'half', mouth: 'wobble', bl: 'M236 168 Q250 163 266 172', br: 'M281 172 Q297 163 313 168' },
    angry: { eyes: 'angry', mouth: 'frown', bl: 'M236 168 L266 180', br: 'M281 180 L313 168' },
    grumpy: { eyes: 'angry', mouth: 'frown', bl: 'M236 172 Q250 170 266 178', br: 'M281 178 Q297 170 313 172' },
    o: { eyes: 'wide', mouth: 'o', bl: 'M236 164 Q250 156 266 163', br: 'M281 162 Q297 155 313 163' },
    calm: { eyes: 'half', mouth: 'smile', bl: 'M236 170 Q250 163 266 170', br: 'M281 168 Q297 162 313 169' }
  };
  let curFace = 'idle';
  function face(name) {
    const f = FACES[name] || FACES.idle; curFace = name;
    EYES.forEach((e) => { $('#eyes-' + e).style.display = e === f.eyes ? '' : 'none'; });
    MOUTHS.forEach((m) => { $('#mouth-' + m).style.display = m === f.mouth ? '' : 'none'; });
    $('#brow-l').setAttribute('d', f.bl); $('#brow-r').setAttribute('d', f.br);
  }

  /* ---------- реплики ---------- */
  function say(text) {
    bubbleText.textContent = text;
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
  }

  /* ---------- шкалы ---------- */
  function paint() {
    [['fed', 'fed'], ['love', 'love'], ['clean', 'clean']].forEach(([k, id]) => {
      $('#v-' + id).textContent = S[k] + ' %';
      $('#b-' + id).style.width = S[k] + '%';
    });
  }
  function add(k, d) { S[k] = clamp(S[k] + d); paint(); }

  /* ---------- эффекты ---------- */
  const STAR = '<path d="M0-9 L2.4-2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4-2.4Z" fill="#ffd54a"/>';
  const HEART = '<path d="M0 8 C-12 -1 -9 -11 -3 -9 C-1 -8 0 -6 0 -6 C0 -6 1 -8 3 -9 C9 -11 12 -1 0 8Z" fill="#ff4d62"/>';
  const KISS = '<path d="M-9 0 Q-5 -6 0 -2 Q5 -6 9 0 Q4 7 0 6 Q-4 7 -9 0Z" fill="#e02a40" opacity=".88"/><path d="M-9 0 Q0 2 9 0" stroke="#8c1424" stroke-width="1" fill="none"/>';
  const BUBBLE = '<circle r="6" fill="rgba(170,215,255,.35)" stroke="#cfe9ff" stroke-width="1.4"/><circle cx="-2" cy="-2" r="1.6" fill="#fff" opacity=".8"/>';
  const DROP = '<path d="M0-7 Q6 1 0 6 Q-6 1 0-7Z" fill="#a9dcff" stroke="#6fb4ea" stroke-width="1"/>';

  function particle(inner, x, y, dx, dy, dur, s0, s1, rot, delay) {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    const i = document.createElementNS(NS, 'g'); i.innerHTML = inner; g.appendChild(i); fx.appendChild(g);
    if (!i.animate) { setTimeout(() => g.remove(), dur); return; }
    const a = i.animate([
      { transform: 'translate(0px,0px) scale(' + s0 + ') rotate(0deg)', opacity: 0 },
      { opacity: 1, offset: 0.2 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s1 + ') rotate(' + rot + 'deg)', opacity: 0 }
    ], { duration: dur, easing: 'ease-out', delay: delay || 0, fill: 'both' });
    a.onfinish = () => g.remove();
  }
  const burst = (inner, n, cx, cy, spread, rise, dur, s0, s1) => {
    for (let i = 0; i < n; i++) particle(inner, cx + (Math.random() - 0.5) * spread, cy + (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 30, -rise - Math.random() * 22, dur + Math.random() * 500, s0, s1, (Math.random() - 0.5) * 120, i * 90);
  };
  const stars = (cx, cy, n) => burst(STAR, n || 8, cx, cy, 70, 38, 1300, 0.5, 1.1);
  const hearts = (cx, cy, n) => burst(HEART, n || 6, cx, cy, 60, 44, 1700, 0.5, 1.15);
  const bubbles = (cx, cy, n) => burst(BUBBLE, n || 12, cx, cy, 80, 26, 1500, 0.5, 1.3);
  const drops = (cx, cy, n) => burst(DROP, n || 6, cx, cy, 70, -34, 1100, 0.7, 0.9);
  function kissMarks() {
    [[244, 208], [304, 204], [272, 140], [262, 240]].forEach(([x, y], i) => particle(KISS, x, y, 0, 0, 2600, 1, 1.05, (i % 2 ? 14 : -12), i * 120));
  }
  function steam(x, y) {
    for (let i = 0; i < 3; i++) particle('<path d="M0 0 Q-5 -8 0 -14 Q5 -20 0 -28" stroke="#dfe6f2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>', x + (i - 1) * 8, y, (i - 1) * 4, -22, 1800, 0.8, 1.1, 0, i * 300);
  }

  /* ---------- инструмент ---------- */
  const REST = [402, 152];
  function setToolPos(x, y, ms) {
    toolPos.style.transition = 'transform ' + (ms || 0) + 'ms cubic-bezier(.4,0,.2,1)';
    toolPos.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  }
  function showTool(icon, ring, at) {
    toolIcon.innerHTML = ICONS[icon];
    toolRing.style.display = ring ? '' : 'none';
    tool.style.display = '';
    setToolPos(at[0], at[1], 0);
    particle('<circle r="30" fill="none" stroke="#fff" stroke-width="2"/>', at[0], at[1], 0, 0, 400, 0.6, 1.2, 0);
  }
  const hideTool = () => { tool.style.display = 'none'; };

  /* ---------- действия ---------- */
  const btns = () => document.querySelectorAll('.act, .food');
  const clearOn = () => btns().forEach((b) => b.classList.remove('on'));
  function closeFood() { $('#food-panel').classList.add('hidden'); $('#food-btn').setAttribute('aria-expanded', 'false'); $('#food-btn').classList.remove('on'); $('#food-chev').style.transform = ''; }
  function openFood() { $('#food-panel').classList.remove('hidden'); $('#food-btn').setAttribute('aria-expanded', 'true'); $('#food-btn').classList.add('on'); $('#food-chev').style.transform = 'rotate(180deg)'; }
  function closeLook() { $('#look-panel').classList.add('hidden'); $('#look-btn').setAttribute('aria-expanded', 'false'); }

  function begin(btn) {
    clearTimers(); fx.innerHTML = ''; hideTool(); clearOn(); S.busy = true;
    if (btn) btn.classList.add('on');
  }
  function finish(ms) {
    T(ms, () => { hideTool(); clearOn(); S.busy = false; face('idle'); if (S.food) closeFoodBtnState(); });
  }
  function closeFoodBtnState() { /* панель еды остаётся открытой, как в оригинале */ }

  const ACTS = {
    pet(btn) {
      begin(btn); sfx.pop();
      showTool('hand', true, REST);
      T(900, () => { setToolPos(272, 104, 700); });
      T(1650, () => {
        face('happy'); say(rnd(['Странное чувство... но неприятным не назовёшь.', 'Хм... ладно. Можешь ещё немного.', 'Только не думай, что я привыкла...']));
        stars(272, 96, 9); sfx.sparkle(); add('love', 35);
        let k = 0; const wig = setInterval(() => { setToolPos(272 + (k++ % 2 ? 10 : -10), 104, 260); if (k > 6) clearInterval(wig); }, 270); timers.push(wig);
      });
      T(3900, () => { setToolPos(REST[0], REST[1], 600); });
      finish(4500);
    },
    kiss(btn) {
      begin(btn); const n = S.kiss++ % 3;
      const lines = ['Ч-что ты себе позволяешь?! Без предупреждения...', 'Не смотри на меня так... я вовсе не смущена!', 'Хмф! Я не разрешала так близко подходить!'];
      face('wide'); sfx.heart();
      T(250, () => {
        face(n === 2 ? 'angry' : (n === 0 ? 'grumpy' : 'shy')); say(lines[n]);
        hearts(272, 130, 7); kissMarks(); if (n === 2) sfx.angry(); else sfx.sparkle();
        add('love', n === 2 ? 4 : 9);
      });
      finish(3900);
    },
    wash(btn) {
      begin(btn); sfx.pop();
      say('В этом доме стало неожиданно тепло.');
      showTool('sponge', true, REST);
      T(1200, () => {
        face('squint'); say('Фух... главное — не открыть глаза, пока не смоешь пену.');
        bubbles(272, 188, 14); drops(272, 214, 6); sfx.water(); add('clean', 26);
        let k = 0; const bob = setInterval(() => { setToolPos(REST[0], REST[1] + (k++ % 2 ? 5 : -5), 300); if (k > 8) clearInterval(bob); }, 310); timers.push(bob);
        T(1300, () => { bubbles(272, 190, 10); drops(272, 214, 4); sfx.water(); });
      });
      T(4300, () => { say('Хм... чисто. Спасибо.'); face('happy'); });
      finish(5000);
    },
    towel(btn) {
      begin(btn); sfx.pop();
      say('Хм... ладно. Можешь ещё немного.');
      showTool('towel', true, REST);
      T(900, () => setToolPos(272, 122, 700));
      T(1600, () => {
        face('happy'); say('Достаточно, я уже почти сухая.');
        stars(272, 112, 6); drops(272, 130, 8); sfx.towel(); add('clean', 7); add('love', 2);
        let k = 0; const rub = setInterval(() => { setToolPos(272 + (k++ % 2 ? 14 : -14), 122, 220); if (k > 7) clearInterval(rub); }, 230); timers.push(rub);
      });
      T(3500, () => { setToolPos(REST[0], REST[1], 600); face('happy'); say('М-м... это действительно помогает согреться.'); stars(330, 130, 3); });
      finish(4700);
    },
    comb(btn) {
      begin(btn); sfx.pop();
      say('Спасибо, что остаёшься рядом.');
      showTool('comb', true, REST);
      T(900, () => setToolPos(316, 130, 700));
      T(1700, () => {
        face('happy'); say(rnd(['Волосы меньше путаются, когда ты рядом.', 'Веди гребнем плавнее... вот так.', 'У тебя удивительно аккуратные движения.']));
        stars(300, 150, 8); sfx.comb(); add('love', 4); add('clean', 2);
        if (S.hair !== 'loose') { setHair('loose'); $('#hair-sel').value = 'loose'; }
        let k = 0; const mv = setInterval(() => { setToolPos(318, k++ % 2 ? 130 : 220, 420); if (k > 6) clearInterval(mv); }, 430); timers.push(mv);
      });
      T(4600, () => setToolPos(REST[0], REST[1], 600));
      finish(5200);
    }
  };

  const FOODS = {
    noodles(btn) {
      begin(btn); sfx.pop(); face('wide');
      showTool('noodles', false, REST);
      T(600, () => setToolPos(272, 250, 700));
      T(1400, () => { say('М-м... не спеши, я сама справлюсь с палочками.'); steam(272, 232); stars(310, 186, 4); sfx.eat(); add('fed', 38); face('wide');
        let k = 0; const mv = setInterval(() => { setToolPos(272, k++ % 2 ? 250 : 242, 260); if (k > 7) clearInterval(mv); }, 270); timers.push(mv); });
      T(3900, () => { face('happy'); setToolPos(REST[0], REST[1], 600); });
      finish(4500);
    },
    matcha(btn) {
      begin(btn); sfx.pop();
      showTool('matcha', false, [398, 212]);
      T(500, () => { steam(398, 196); face('calm'); });
      T(900, () => { say('С каждым глотком мысли становятся яснее.'); sfx.sip(); add('fed', 12); add('love', 2); });
      T(2600, () => steam(398, 196));
      finish(4600);
    },
    onigiri(btn) {
      begin(btn); sfx.pop(); face('o');
      showTool('onigiri', false, REST);
      T(600, () => setToolPos(272, 248, 700));
      T(1400, () => { say('Удобно и сытно. Благодарю.'); face('happy'); sfx.eat(); stars(300, 222, 5); add('fed', 26); });
      T(3600, () => setToolPos(REST[0], REST[1], 600));
      finish(4300);
    },
    dango(btn) {
      begin(btn); sfx.pop(); face('o');
      showTool('dango', true, REST);
      T(600, () => setToolPos(296, 236, 700));
      T(1400, () => { say('Мягкие шарики на шпажке... пожалуй, съем ещё один.'); hearts(272, 120, 4); sfx.heart(); sfx.eat(); add('fed', 16); add('love', 3); });
      T(3400, () => { face('shy'); setToolPos(REST[0], REST[1], 600); say('Сладкие данго?.. Я не сладкоежка, но... очень нежно.'); });
      finish(5300);
    }
  };

  document.querySelectorAll('.act').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.act;
    if (k === 'food') { if ($('#food-panel').classList.contains('hidden')) openFood(); else closeFood(); sfx.click(); return; }
    closeFood(); closeLook(); ACTS[k](b);
  }));
  document.querySelectorAll('.food').forEach((b) => b.addEventListener('click', () => { closeLook(); FOODS[b.dataset.food](b); }));

  /* ---------- внешний вид ---------- */
  function setHair(h) {
    S.hair = h;
    $('#hair-bun').style.display = h === 'bun' ? '' : 'none';
    $('#hair-back-loose').style.display = h === 'loose' ? '' : 'none';
    $('#hair-front-loose').style.display = h === 'loose' ? '' : 'none';
  }
  function setKimono(k) {
    S.kimono = k;
    $('#kimono-blue').style.display = k === 'blue' ? '' : 'none';
    $('#kimono-mikio').style.display = k === 'mikio' ? '' : 'none';
    $('#scarf').style.display = k === 'blue' ? '' : 'none';
  }
  $('#look-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const open = $('#look-panel').classList.toggle('hidden') === false;
    $('#look-btn').setAttribute('aria-expanded', String(open)); sfx.click();
  });
  $('#look-panel').addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => closeLook());
  $('#hair-sel').addEventListener('change', (e) => {
    setHair(e.target.value); face('happy');
    say(e.target.value === 'loose' ? 'Волосы меньше путаются, когда ты рядом.' : 'Пучок... чтобы пряди не мешали клинку.');
    sparkleHead(); T(2200, () => face('idle'));
  });
  $('#kimono-sel').addEventListener('change', (e) => {
    setKimono(e.target.value); face('calm');
    say(e.target.value === 'mikio' ? 'Это кимоно... напоминает о спокойных днях.' : 'Синее... привычное. Спокойное.');
    sparkleHead(); T(2200, () => face('idle'));
  });
  $('#glasses-chk').addEventListener('change', (e) => {
    S.glasses = e.target.checked; $('#glasses').style.display = S.glasses ? '' : 'none'; face('calm');
    say(S.glasses ? 'Оранжевые стёкла? Забавно... мир стал тёплее.' : 'Без стёкол всё ярче. И жёстче.');
    T(2200, () => face('idle'));
  });
  function sparkleHead() { stars(272, 150, 7); sfx.sparkle(); }

  /* ---------- звук и пауза ---------- */
  $('#snd-btn').addEventListener('click', () => {
    S.sound = !S.sound; $('#snd-on').style.display = S.sound ? '' : 'none'; $('#snd-off').style.display = S.sound ? 'none' : ''; if (S.sound) sfx.click();
  });
  $('#pause-btn').addEventListener('click', () => {
    S.paused = !S.paused; $('#pause-ic').style.display = S.paused ? 'none' : ''; $('#play-ic').style.display = S.paused ? '' : 'none';
    $('#scene-card').style.filter = S.paused ? 'saturate(.55) brightness(.85)' : '';
    $('#scene-card').style.setProperty('--p', S.paused ? 1 : 0);
  });

  /* ---------- клики по сцене: говорит героиня ---------- */
  const POKES = {
    hero: ['Ты что-то хотел?', 'Не трогай без спроса.', 'Я слушаю. Говори, если есть что сказать.'],
    sword: ['Клинок трогать нельзя. Он наточен и обидчив.', 'Он ждёт своего часа. Не мешай ему.'],
    cabinet: ['В шкафу — чай, свитки и мои секреты.', 'Там ничего интересного. Совсем.'],
    window: ['Ночь тиха. Хорошая ночь для раздумий.', 'Луна сегодня особенно острая.']
  };
  Object.keys(POKES).forEach((id) => {
    const el = $('#' + id);
    el.addEventListener('click', (e) => { e.stopPropagation(); if (S.busy) return; say(rnd(POKES[id])); face(id === 'hero' ? 'wide' : 'idle'); sfx.click(); T(1800, () => face('idle')); });
  });

  /* ---------- жизнь: убывание шкал, фразы, моргание ---------- */
  const IDLE = ['Клинок требует покоя, как и разум.', 'Ночь тиха. Только ветер в щелях.', 'Я не скучаю. Просто... жду.', 'Если что-то нужно — скажи.'];
  setInterval(() => {
    if (S.paused) return;
    S.tick++;
    S.fed = clamp(S.fed - 1); S.clean = clamp(S.clean - 1);
    if (S.tick % 4 === 0) S.love = clamp(S.love - 1);
    paint();
  }, 3000);
  setInterval(() => {
    if (S.paused || S.busy || curFace !== 'idle') return;
    if (S.fed < 30) say('Кажется, пора что-нибудь съесть...');
    else if (S.clean < 30) say('Хочется смыть дорожную пыль.');
    else if (S.love < 30) say('...Ты вообще здесь?');
    else say(rnd(IDLE));
  }, 14000);
  (function blink() {
    setTimeout(() => {
      if (!S.paused && !S.busy && curFace === 'idle') { face('closed'); curFace = 'idle'; setTimeout(() => { if (curFace === 'idle' && !S.busy) face('idle'); }, 130); }
      blink();
    }, 3000 + Math.random() * 2500);
  })();

  face('idle'); setHair('bun'); setKimono('blue'); paint();
})();
