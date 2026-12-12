document.addEventListener("DOMContentLoaded", () => {
  const locations = ["sanctum", "kamartaj", "mirror"];
  const locationMeta = {
    sanctum: {
      name: "Санктум Санкторум",
      desc: "Нью-Йорк • Тёплый янтарный свет Окна Розы",
      wongLine: "«Мы снова в Санктум Санкторум. Следи за реликвиями, Стрэндж»."
    },
    kamartaj: {
      name: "Камар-Тадж",
      desc: "Катманду • Двор древней обители мастеров мистических искусств",
      wongLine: "«Камар-Тадж. Здесь каждый ученик знает цену дисциплине и тишине»."
    },
    mirror: {
      name: "Зеркальное измерение",
      desc: "Астральный разлом • Безопасная зона для сдерживания угроз",
      wongLine: "«Зеркальное измерение активно. На реальный мир наши заклинания сейчас не повлияют»."
    }
  };

  let currentLocIndex = 0;
  let ambientEnabled = true;
  let sfxEnabled = true;
  let audioCtx = null;
  let ambientNodes = null;
  let agamottoClicks = 0;
  let wongState = 0;

  const speakerEl = document.getElementById("dialogue-speaker");
  const textEl = document.getElementById("dialogue-text");
  const locDescEl = document.getElementById("location-desc");
  const portalNextEl = document.getElementById("portal-next-label");

  function setDialogue(speaker, message) {
    speakerEl.textContent = speaker;
    textEl.textContent = message;
  }

  /* Процедурный Web Audio синтезатор (фон храма + звуки магии) */
  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    if (ambientEnabled && !ambientNodes) {
      startTempleAmbient();
    }
  }

  function startTempleAmbient() {
    if (!audioCtx || ambientNodes) return;
    const droneOsc = audioCtx.createOscillator();
    const droneGain = audioCtx.createGain();
    droneOsc.type = "sine";
    droneOsc.frequency.value = 68;
    droneGain.gain.value = 0.035;
    droneOsc.connect(droneGain);
    droneGain.connect(audioCtx.destination);
    droneOsc.start();

    // Мягкое потрескивание свечей через фильтрованный шум
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.45 : 0;
    }
    const crackleSource = audioCtx.createBufferSource();
    crackleSource.buffer = noiseBuffer;
    crackleSource.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;

    const crackleGain = audioCtx.createGain();
    crackleGain.gain.value = 0.09;

    crackleSource.connect(filter);
    filter.connect(crackleGain);
    crackleGain.connect(audioCtx.destination);
    crackleSource.start();

    ambientNodes = { droneOsc, droneGain, crackleSource, crackleGain };
  }

  function stopTempleAmbient() {
    if (!ambientNodes) return;
    try {
      ambientNodes.droneOsc.stop();
      ambientNodes.crackleSource.stop();
    } catch (e) {}
    ambientNodes = null;
  }

  function playMagicSfx(type = "spell") {
    if (!sfxEnabled) return;
    initAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (type === "portal") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.45);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    } else if (type === "shield") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.35);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    } else if (type === "time") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.6);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.3);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    }

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.7);
  }

  /* Генерация атмосферных пылинок */
  const dustContainer = document.getElementById("dust-particles");
  for (let i = 0; i < 26; i++) {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", String(380 + Math.random() * 680));
    circle.setAttribute("cy", String(120 + Math.random() * 440));
    circle.setAttribute("r", String(1.2 + Math.random() * 2.2));
    circle.setAttribute("fill", "#ffe19c");
    circle.setAttribute("class", "dust-dot");
    circle.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;
    dustContainer.appendChild(circle);
  }

  /* Переключение локаций и портал */
  function switchLocation(locKey) {
    currentLocIndex = locations.indexOf(locKey);
    if (currentLocIndex === -1) currentLocIndex = 0;

    document.body.className = `loc-${locKey}`;
    document.querySelectorAll(".env-group").forEach((el) => el.classList.add("hidden"));
    document.getElementById(`env-${locKey}`).classList.remove("hidden");

    document.querySelectorAll(".loc-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.loc === locKey);
    });

    locDescEl.textContent = locationMeta[locKey].desc;
    const nextLocKey = locations[(currentLocIndex + 1) % locations.length];
    portalNextEl.textContent = `Кликните для перехода в: ${locationMeta[nextLocKey].name}`;

    setDialogue("Вонг • Верховный Чародей", locationMeta[locKey].wongLine);
    playMagicSfx("portal");
  }

  document.querySelectorAll(".loc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      initAudio();
      switchLocation(btn.dataset.loc);
    });
  });

  document.getElementById("portal-ring").addEventListener("click", () => {
    initAudio();
    const nextLocKey = locations[(currentLocIndex + 1) % locations.length];
    switchLocation(nextLocKey);
  });

  /* Взаимодействие с Вонгом */
  const wongShield = document.getElementById("wong-shield");
  const wongTeaCup = document.getElementById("wong-tea-cup");

  function triggerWongAction(mode) {
    initAudio();
    if (mode === "shield") {
      wongTeaCup.classList.add("hidden");
      wongShield.classList.remove("hidden");
      playMagicSfx("shield");
      setDialogue(
        "Вонг • Верховный Чародей",
        "«Щит Тао-Мандалы развёрнут. Пока я на посту, ни одна сущность не пересечёт порог Санктума»."
      );
    } else if (mode === "tea") {
      wongShield.classList.add("hidden");
      wongTeaCup.classList.remove("hidden");
      playMagicSfx("spell");
      setDialogue(
        "Вонг • Верховный Чародей",
        "«Даже Верховному Чародею нужен горячий зелёный чай после проверки каталога запретных книг»."
      );
    } else {
      wongState = (wongState + 1) % 3;
      if (wongState === 1) triggerWongAction("shield");
      else if (wongState === 2) triggerWongAction("tea");
      else {
        wongShield.classList.add("hidden");
        wongTeaCup.classList.add("hidden");
        playMagicSfx("spell");
        setDialogue(
          "Вонг • Верховный Чародей",
          "«Не трогай Сферу Агамотто без крайней необходимости, Стрэндж. У нас и так хватает работы»."
        );
      }
    }
  }

  document.getElementById("wong-character").addEventListener("click", () => triggerWongAction("cycle"));
  document.getElementById("act-wong-shield").addEventListener("click", () => triggerWongAction("shield"));
  document.getElementById("act-wong-tea").addEventListener("click", () => triggerWongAction("tea"));

  /* Взаимодействие со Стрэнджем и реликвиями */
  document.getElementById("strange-character").addEventListener("click", () => {
    initAudio();
    playMagicSfx("spell");
    setDialogue(
      "Доктор Стивен Стрэндж",
      "«Печати Вишанти стабилизированы. Попробуй перетащить мандалы вверху или покрути над ними колёсико мыши»."
    );
  });

  document.getElementById("act-strange-cast").addEventListener("click", () => {
    initAudio();
    playMagicSfx("spell");
    setDialogue(
      "Доктор Стивен Стрэндж",
      "«Багровые оковы Ситторака и руны защиты приведены в боевую готовность»."
    );
  });

  document.getElementById("act-mirror-shift").addEventListener("click", () => {
    initAudio();
    switchLocation("mirror");
  });

  /* Пасхалка 1: 5 быстрых кликов по Глазу Агамотто = Петля времени */
  document.getElementById("eye-of-agamotto").addEventListener("click", (e) => {
    e.stopPropagation();
    initAudio();
    agamottoClicks += 1;
    if (agamottoClicks >= 5) {
      agamottoClicks = 0;
      document.body.classList.toggle("time-loop-active");
      playMagicSfx("time");
      setDialogue(
        "Петля Времени Агамотто",
        "«Дормамму, я пришёл договориться!» — временной контур замкнут. Кликните по Глазу ещё 5 раз для снятия петли."
      );
    } else {
      playMagicSfx("time");
      setDialogue(
        "Глаз Агамотто",
        `Камень Времени резонирует (${agamottoClicks}/5)... Ещё немного, чтобы активировать временную петлю.`
      );
    }
  });

  /* Пасхалка 2: Книга Калиостро */
  document.getElementById("relic-book").addEventListener("click", () => {
    initAudio();
    triggerWongAction("shield");
    setDialogue(
      "Вонг • Предупреждение",
      "«Эй! Вырванные страницы из Книги Калиостро — не учебник для начинающих! Немедленно закрой её!»"
    );
  });

  document.getElementById("relic-orb").addEventListener("click", () => {
    initAudio();
    playMagicSfx("spell");
    setDialogue(
      "Сфера Агамотто",
      "Хрустальная сфера отображает все точки мистических разломов на Земле. Сейчас всё спокойно."
    );
  });

  /* Перетаскивание и масштабирование магических мандал */
  document.querySelectorAll(".draggable-mandala").forEach((mandala) => {
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let currentX = parseFloat(mandala.getAttribute("transform").match(/translate\(([^,]+),/)[1]);
    let currentY = parseFloat(mandala.getAttribute("transform").match(/,\s*([^)]+)\)/)[1]);
    let scale = 1;

    function updateTransform() {
      mandala.setAttribute("transform", `translate(${currentX}, ${currentY}) scale(${scale})`);
    }

    mandala.addEventListener("pointerdown", (e) => {
      isDragging = true;
      startX = e.clientX - currentX;
      startY = e.clientY - currentY;
      mandala.setPointerCapture(e.pointerId);
    });

    mandala.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      currentX = Math.max(80, Math.min(1360, e.clientX - startX));
      currentY = Math.max(70, Math.min(640, e.clientY - startY));
      updateTransform();
    });

    mandala.addEventListener("pointerup", (e) => {
      isDragging = false;
      mandala.releasePointerCapture(e.pointerId);
    });

    mandala.addEventListener("wheel", (e) => {
      e.preventDefault();
      scale += e.deltaY < 0 ? 0.1 : -0.1;
      scale = Math.max(0.6, Math.min(1.8, Number(scale.toFixed(2))));
      updateTransform();
    }, { passive: false });
  });

  /* Кнопки управления звуком */
  const btnAmbient = document.getElementById("btn-ambient");
  const btnSfx = document.getElementById("btn-sfx");

  btnAmbient.addEventListener("click", () => {
    ambientEnabled = !ambientEnabled;
    btnAmbient.classList.toggle("active", ambientEnabled);
    btnAmbient.textContent = ambientEnabled ? "🕯️ Фон: ВКЛ" : "🕯️ Фон: ВЫКЛ";
    if (ambientEnabled) {
      initAudio();
      startTempleAmbient();
    } else {
      stopTempleAmbient();
    }
  });

  btnSfx.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    btnSfx.classList.toggle("active", sfxEnabled);
    btnSfx.textContent = sfxEnabled ? "🔊 Эффекты: ВКЛ" : "🔇 Эффекты: ВЫКЛ";
  });
});

/* EXTRAS-START */
(function () {
  var CFG = {"konami": "konami", "eggs": {"konami": ["Дормамму", "«Я пришёл договориться». Время зациклилось на шутку.", "🌀"], "thanos": ["Четырнадцать миллионов", "Четырнадцать миллионов шестьсот пять. Только один исход.", "💜"], "wanda": ["Алая ведьма", "В воздухе запахло красным шёлком и горем.", "🔴"], "cloak": ["Плащ взбунтовался", "Плащ левитации утащил тебя в сторону. Он сегодня обижен.", "🧣"], "eye": ["Ты нашёл время", "Агамотто перемотал секунду. Никто не заметил, кроме тебя.", "⏳"], "karaoke": ["Караоке в Камар-Тадже", "Вонг запел. Стрэндж сделал вид, что не знает его.", "🎤"], "tea": ["Секретный сорт", "Это не чай. Это зелье бодрости. Вонг предупреждал.", "🍵"]}, "words": {"thanos": "thanos", "танос": "thanos", "wanda": "wanda", "ванда": "wanda", "плащ": "cloak", "cloak": "cloak", "tea": "tea", "чай": "tea"}, "hot": [{"sel": "#strange-character", "name": "Доктор Стрэндж", "lines": ["Я Верховный маг, а не консьерж.", "Руки не трогай — они у меня дорогие. И слегка дрожат.", "Не наступай на плащ.", "Я хирург. Был. Теперь я хирург реальности.", "Вонг, у нас есть печенье? Хотя бы магическое?", "Если хочешь научиться — приходи в понедельник. Нет, во вторник. Нет, вообще не приходи."]}, {"sel": "#cloak-back", "name": "Плащ Левитации", "lines": ["Плащ дёрнул тебя за рукав. Дважды.", "Плащ ворчит: ему не дали допить чай.", "Плащ потянулся обнять тебя. Или сбить с ног — непонятно.", "Плащ спрятался за Стрэнджа. Стесняется.", "Плащ шлёпнул Вонга по лбу и притворился, что это ветер."], "egg": [8, "cloak"]}, {"sel": "#eye-of-agamotto", "name": "Глаз Агамотто", "lines": ["Время — штука упрямая.", "Лучше не щёлкать. Я могу перемотать твой завтрак.", "Зелёный свет. Это очень солидно.", "Я вижу все вероятности. В большинстве из них ты чихаешь.", "Не крути меня! Мне нужно сосредоточиться на вечности."], "egg": [7, "eye"]}, {"sel": "#wong-character", "name": "Вонг", "lines": ["Здесь три тысячи томов и ни одной минуты тишины.", "Книги не расставят себя сами. Хотя они пытались.", "Я не нянька. Я — библиотекарь. Это хуже.", "Ты не поверишь, сколько раз за день мне говорят «не трогай это».", "Кто опять трогал артефакты? Я вас вижу.", "Если Стрэндж просит «минутку», готовься к вечеру."], "egg": [10, "karaoke"]}, {"sel": "#wong-tea-cup", "name": "Чашка Вонга", "lines": ["Чай. Не трогай.", "Он уже остыл. Но это принципиально.", "В нём плавает магическая заварка. Не пей.", "Вонг смотрит на чашку, как на старого друга.", "Чай с бергамотом. Против астральных простуд."], "egg": [5, "tea"]}, {"sel": "#wong-shield", "name": "Щит Вонга", "lines": ["Щит треснул. Ничего, его потом починит Вонг.", "Щит звякнул, как кастрюля."]}, {"sel": "#relic-book", "name": "Книга Калмистро", "lines": ["Книга шепчет: «не открывай».", "Страницы перелистнулись сами. Тебе показалось, что на тебя посмотрели.", "Заглавие на языке, которого нет.", "Из книги выпала закладка. С адресом пиццерии.", "Эта книга читает тебя, пока ты читаешь её."]}, {"sel": "#relic-orb", "name": "Сфера Агамотто", "lines": ["Шар показывает твоё лицо. Только чуть удивлённее.", "Внутри клубится дымка. Очень похоже на утренний кофе.", "Шар светится. Это либо магия, либо зарядка.", "Видишь свет? Это вселенная подмигивает."]}, {"sel": "#portal-ring", "name": "Портал", "lines": ["Портал ведёт в соседнюю комнату. Или в соседнюю вселенную.", "Из портала дует холодом и запахом пряностей.", "Искры летят. Кажется, кто-то там варит суп.", "Осторожно, закрывается через три секунды. Две. Одна."]}, {"sel": "#mandala-1,#mandala-2", "name": "Мандала", "lines": ["Мандала вращается, если ты её крутишь.", "Узор уходит куда-то за стену. Так и задумано.", "Заклинание готово. Осталось придумать название.", "Руны переливаются, как экран старого телефона."]}, {"sel": "#dust-particles", "name": "Пыль веков", "lines": ["Пыль веков. Не чихать.", "Пылинка сказала: «Я видела Темные века»."]}, {"sel": ".seal-badge", "name": "Печать Санктума", "lines": ["✦ Печать Санктума. Если коснёшься — станешь Верховным магом. Нет, это шутка.", "Знак защиты. Против заклятий и коллекторов."]}, {"sel": ".env-group", "name": "Окружение", "lines": ["Свечи колеблются. Они знают что-то, чего не знаешь ты.", "Здесь пахнет старым деревом, воском и чуть-чуть жареным.", "Стены дышат. Это нормально.", "Тень в углу — это просто тень. Наверное."]}]};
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
