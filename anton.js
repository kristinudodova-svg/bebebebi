const SCENES = [
  {
    id: "doorway",
    location: "Прихожая • Идеальный порядок",
    emotion: "Сдержанный контроль",
    narration:
      "Ты уже тянешься к ручке входной двери, но щелчок замка опережает тебя. Антон стоит в дверном проёме с безупречно ровной осанкой.",
    speech: {
      anton:
        "Куда ты собрался? На улице сыро, транспорт непредсказуем, а мой график на вечер уже рассчитан на двоих. Снимай обувь, я поставил её ровно по линейке.",
      diplomator:
        "Стой! Покидать крепость Дипломатора без подписанного пакта о безопасности — стратегическая ошибка. Позволь мне изложить три неопровержимых пункта, почему ты остаёшься."
    },
    pool: [
      {
        tag: "Логика",
        text: "«Антон, у меня дома тоже есть дела и своё расписание.»",
        effects: { affection: 2, control: -6, comfort: -2 },
        reply: {
          anton: "Я учёл твои дела. Половина из них нерациональна, а остальное можно решить отсюда.",
          diplomator: "Бюрократия подождёт! Сегодня на повестке дня — твой полноценный отдых под моим надзором."
        }
      },
      {
        tag: "Ирония",
        text: "«Ты меня что, в заложники взял? Где требования выкупа?»",
        effects: { affection: 5, control: 4, comfort: 3 },
        reply: {
          anton: "Не драматизируй. Это не удержание, а превентивная забота о твоём благополучии.",
          diplomator: "Какой грубый термин! Назовём это почётным дипломатическим убежищем без права досрочного выезда."
        }
      },
      {
        tag: "Мягкость",
        text: "«Ладно, но только на пару часов. Не хмурься так.»",
        effects: { affection: 8, control: 6, comfort: 7 },
        reply: {
          anton: "Разумный выбор. Я не хмурюсь, просто анализирую температуру воздуха в комнате.",
          diplomator: "Блестящий компромисс! Стороны пришли к согласию, и я лично гарантирую тебе высший уровень комфорта."
        }
      },
      {
        tag: "Провокация",
        text: "«А если я прямо сейчас закажу билет на самолёт и улечу?»",
        effects: { affection: -3, control: -12, comfort: -6 },
        reply: {
          anton: "Даже не шути так. Самолёты — это полная потеря контроля над ситуацией. Никаких рейсов.",
          diplomator: "Небо хаотично и не поддаётся переговорам! Ни один уважающий себя дипломат не отпустит тебя в металлическую трубу на высоте десять тысяч метров."
        }
      },
      {
        tag: "Дипломатия",
        text: "«Хорошо, я останусь, если ты пообещаешь не проверять мой телефон каждые десять минут.»",
        effects: { affection: 6, control: -4, comfort: 8 },
        reply: {
          anton: "Я проверяю только уровень заряда батареи. Но хорошо — раз в полчаса, не чаще.",
          diplomator: "Условия приняты! Дипломатор всегда уважает суверенитет союзника... в разумных пределах."
        }
      },
      {
        tag: "Наблюдение",
        text: "«У тебя снова тёмные круги под глазами. Ты сам-то когда спал?»",
        effects: { affection: 9, control: -2, comfort: 5 },
        reply: {
          anton: "Не переводи тему на меня. Мой режим сна отлажен, в отличие от твоего.",
          diplomator: "Герои не спят, пока мир нуждается в порядке! Но твоя наблюдательность... весьма трогательна."
        }
      }
    ]
  },
  {
    id: "kitchen",
    location: "Кухня • Стерильная чистота",
    emotion: "Упрямая забота",
    narration:
      "На идеальной столешнице стоит тарелка с чем-то подозрительно подгоревшим по краям, но выложенным с геометрической точностью.",
    speech: {
      anton:
        "Я приготовил ужин строго по рецепту. Да, визуально есть небольшие погрешности, но баланс белков соблюдён. Ешь, пока не остыло.",
      diplomator:
        "Перед тобой кулинарный триумф воли над хаосом! Даже если соус немного темнее запланированного, вкус убедит тебя в моей правоте."
    },
    pool: [
      {
        tag: "Честность",
        text: "«Антон, ты отличный оратор, но готовишь ты откровенно плохо.»",
        effects: { affection: 2, control: -5, comfort: 4 },
        reply: {
          anton: "Это субъективная оценка. В следующий раз я оптимизирую температурный режим.",
          diplomator: "Клевета! Это авторская термическая обработка! Ладно... давай закажем доставку, но оплачиваю я."
        }
      },
      {
        tag: "Героизм",
        text: "Молча взять вилку и попробовать кусок, стараясь не морщиться.",
        effects: { affection: 10, control: 5, comfort: -4 },
        reply: {
          anton: "Видишь? Вполне съедобно. Запей водой, я поставил стакан справа от тарелки.",
          diplomator: "Вот это выдержка! Настоящий союзник познаётся за столом Дипломатора!"
        }
      },
      {
        tag: "Хитрость",
        text: "«Давай лучше я приготовлю, а ты будешь руководить процессом и следить за порядком?»",
        effects: { affection: 8, control: 7, comfort: 9 },
        reply: {
          anton: "Приемлемое распределение ролей. Я проконтролирую нарезку и тайминг.",
          diplomator: "Гениальное разделение полномочий! Ты берёшь на себя практику, а я — стратегическое управление кухней!"
        }
      },
      {
        tag: "Сарказм",
        text: "«Это попытка устранить меня дипломатическим путём?»",
        effects: { affection: 6, control: 2, comfort: 5 },
        reply: {
          anton: "Если бы я хотел тебя устранить, я бы использовал аргументы, а не сковороду.",
          diplomator: "Ха! У Дипломатора нет врагов, которых нельзя переубедить словами. Это чистое проявление заботы!"
        }
      },
      {
        tag: "Забота",
        text: "«Спасибо, что старался. Давай разделим порцию пополам.»",
        effects: { affection: 9, control: 3, comfort: 6 },
        reply: {
          anton: "Я уже поел. Ну... ладно, половину возьму, чтобы ты не чувствовал давления.",
          diplomator: "Разделить трапезу — древний символ доверия. Я принимаю этот жест!"
        }
      },
      {
        tag: "Упрямство",
        text: "«Я не голоден. Я просто хочу забрать куртку и пойти домой.»",
        effects: { affection: -4, control: 8, comfort: -7 },
        reply: {
          anton: "Отказ от еды снижает когнитивные способности. Пока не поешь, разговор об уходе закрыт.",
          diplomator: "Нельзя вести переговоры на пустой желудок! Это нарушает все международные конвенции."
        }
      }
    ]
  },
  {
    id: "livingroom",
    location: "Гостиная • Классика и плед",
    emotion: "Скрытая привязанность",
    narration:
      "Он усаживает тебя в кресло, поправляет плед так, чтобы углы совпадали с подлокотниками, и включает негромкую классическую музыку.",
    speech: {
      anton:
        "Вивальди стабилизирует пульс. Тебе нужно просто посидеть в тишине двадцать минут. И не сбивай складки на пледе.",
      diplomator:
        "Музыка великих мастеров настраивает разум на гармонию! Считай это официальным перемирием между твоим упрямством и моей опекой."
    },
    pool: [
      {
        tag: "Теплота",
        text: "«Знаешь, под эту музыку и правда становится спокойнее. Спой немного, у тебя же отличный голос.»",
        effects: { affection: 11, control: -2, comfort: 10 },
        reply: {
          anton: "Хм... Неожиданно, что ты помнишь. Хорошо, но только вполголоса.",
          diplomator: "Просьба зрителя — закон для сцены! Слушай внимательно, этот номер исполняется эксклюзивно для тебя."
        }
      },
      {
        tag: "Бунт",
        text: "Специально скомкать край пледа, проверяя его реакцию.",
        effects: { affection: 4, control: -8, comfort: 3 },
        reply: {
          anton: "Ты делаешь это нарочно. *вздыхает и молча разглаживает ткань* Не испытывай моё терпение.",
          diplomator: "Коварная диверсия против симметрии! Но Дипломатор не поддаётся на мелкие провокации."
        }
      },
      {
        tag: "Анализ",
        text: "«Ты так всё контролируешь, потому что боишься, что я исчезну, если ослабишь хватку?»",
        effects: { affection: 9, control: -10, comfort: 6 },
        reply: {
          anton: "...Я просто привык, что хаос приводит к потерям. Ты — не тот фактор, которым я готов рисковать.",
          diplomator: "Даже у самого уверенного стратега есть приоритеты, которые он защищает любой ценой. Ты в их числе."
        }
      },
      {
        tag: "Отсылка",
        text: "«А собаку мы сегодня заведём или хотя бы погуляем с соседским псом?»",
        effects: { affection: 8, control: 2, comfort: 8 },
        reply: {
          anton: "Собаки дисциплинированнее большинства людей. Завтра утром мы можем сходить в парк. Значит, ночуешь здесь.",
          diplomator: "Блестящая инициатива! Утром — прогулка с четвероногим другом, а сейчас — обязательный отдых!"
        }
      },
      {
        tag: "Скепсис",
        text: "«Твоя гиперопека выглядит почти как навязчивое проклятие.»",
        effects: { affection: 1, control: 5, comfort: -3 },
        reply: {
          anton: "Мистики не существует. Есть только причинно-следственные связи и моя ответственность за тебя.",
          diplomator: "Никакой магии, чистая логика и харизма! Признай, тебе здесь вполне уютно."
        }
      },
      {
        tag: "Уют",
        text: "Откинуться на спинку кресла и закрыть глаза под музыку.",
        effects: { affection: 10, control: 7, comfort: 11 },
        reply: {
          anton: "Вот так. Наконец-то рациональное поведение. Я побуду рядом.",
          diplomator: "Победа дипломатии! Союзник сложил оружие и принял заслуженный покой."
        }
      }
    ]
  },
  {
    id: "night",
    location: "Поздний вечер • Последний аргумент",
    emotion: "Решительная настойчивость",
    narration:
      "На часах за полночь. Антон приносит запасную подушку и ставит у двери свой зонт, словно закрывая тему твоего возвращения домой.",
    speech: {
      anton:
        "На улице ночной тариф и нулевая видимость. Гостевая комната подготовлена, постель заправлена по стандарту. Вопрос закрыт.",
      diplomator:
        "Финальный раунд переговоров! Я выдвинул все козыри: безопасность, комфорт и моё личное общество. Каков твой вердикт?"
    },
    pool: [
      {
        tag: "Согласие",
        text: "«Сдаюсь. Против твоих аргументов и правда не поспоришь. Остаюсь до утра.»",
        effects: { affection: 12, control: 8, comfort: 10 },
        reply: {
          anton: "Я знал, что ты придёшь к верному выводу. Спокойной ночи.",
          diplomator: "Историческое соглашение подписано! Дипломатор торжествует, а ты отправляешься спать."
        }
      },
      {
        tag: "Встречный план",
        text: "«Я останусь, но завтра маршрут дня составляю я, а ты слушаешься без споров.»",
        effects: { affection: 9, control: -7, comfort: 9 },
        reply: {
          anton: "Хм... Хорошо. Я согласен на эксперимент с передачей управления. Но только на один день.",
          diplomator: "Смелый контрудар! Принимаю вызов — посмотрим, каков твой план действий!"
        }
      },
      {
        tag: "Упрямый рывок",
        text: "«Нет, Антон. Я ценю твою заботу, но я всё равно поеду домой сейчас.»",
        effects: { affection: -2, control: -9, comfort: -4 },
        reply: {
          anton: "Тогда я отвезу тебя сам на своей машине. Одного я тебя не отпущу.",
          diplomator: "Если гора не остаётся в крепости, Дипломатор лично сопроводит её до порога!"
        }
      },
      {
        tag: "Забота в ответ",
        text: "«Только если ты сам сейчас пойдёшь спать, а не будешь сидеть за бумагами до утра.»",
        effects: { affection: 13, control: -3, comfort: 8 },
        reply: {
          anton: "...Договорились. Твоё условие принято к исполнению.",
          diplomator: "Ты бьёшь прямо в слабое место моей защиты! Сдаюсь, отправляюсь отдыхать вместе с тобой."
        }
      },
      {
        tag: "Игривость",
        text: "«Сними маску, Дипломатор. Мне больше нравится, когда ты просто Антон.»",
        effects: { affection: 11, control: -4, comfort: 9 },
        reply: {
          anton: "Маска — лишь инструмент убеждения. Но для тебя мне она действительно не нужна.",
          diplomator: "Как пожелаешь! Театральный занавес опускается, оставляя только искренность."
        }
      }
    ]
  }
];

let state = {
  mode: "anton",
  sceneIndex: 0,
  affection: 75,
  control: 80,
  comfort: 60,
  currentChoices: [],
  finished: false,
  prevReply: null,
  audioCtx: null,
  musicTimer: null
};

const els = {
  personaBadge: document.getElementById("persona-badge"),
  personaName: document.getElementById("persona-name"),
  btnAnton: document.getElementById("btn-anton"),
  btnDiplomator: document.getElementById("btn-diplomator"),
  valAffection: document.getElementById("val-affection"),
  valControl: document.getElementById("val-control"),
  valComfort: document.getElementById("val-comfort"),
  barAffection: document.getElementById("bar-affection"),
  barControl: document.getElementById("bar-control"),
  barComfort: document.getElementById("bar-comfort"),
  sceneCounter: document.getElementById("scene-counter"),
  sceneLocation: document.getElementById("scene-location"),
  emotionPill: document.getElementById("emotion-pill"),
  sceneNarration: document.getElementById("scene-narration"),
  speakerLabel: document.getElementById("speaker-label"),
  characterSpeech: document.getElementById("character-speech"),
  prevReply: document.getElementById("prev-reply"),
  prevReplyLabel: document.getElementById("prev-reply-label"),
  prevReplyText: document.getElementById("prev-reply-text"),
  choicesContainer: document.getElementById("choices-container"),
  endingCard: document.getElementById("ending-card"),
  endingTag: document.getElementById("ending-tag"),
  endingTitle: document.getElementById("ending-title"),
  endingText: document.getElementById("ending-text"),
  endingSummary: document.getElementById("ending-summary"),
  restartBtn: document.getElementById("restart-btn"),
  rerollBtn: document.getElementById("reroll-btn"),
  musicToggle: document.getElementById("music-toggle"),
  canvas: document.getElementById("portrait-canvas")
};

function clamp(val) {
  return Math.max(0, Math.min(100, val));
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickChoicesForScene(scene) {
  return shuffle(scene.pool).slice(0, 3);
}

/* ---------- Портрет: мультяшный образ по фото-образцам + мимика реакций ---------- */
const PORTRAIT = { mood: 'neutral', blink: false };

const MOODS = {
  neutral:   { by: 0, tilt: 0, brL: 0, eye: 1, look: 0, mouth: 'flat', blush: 0 },
  warm:      { by: -1, tilt: -2, eye: 0.82, look: 0, mouth: 'smile', blush: 0.7 },
  flustered: { by: -5, tilt: -5, eye: 1.15, look: -1, mouth: 'wobble', blush: 1, sweat: true },
  stern:     { by: 3, tilt: 7, eye: 0.78, look: 0, mouth: 'frown', blush: 0, vein: true },
  thinking:  { by: -2, tilt: 0, brL: -6, eye: 0.9, look: 1, mouth: 'side', blush: 0, thought: true },
  amused:    { by: -2, tilt: -1, eye: 0.78, look: 0.5, mouth: 'smirk', blush: 0.15 },
  alarmed:   { by: -7, tilt: -4, eye: 1.28, look: 0, mouth: 'o', blush: 0, sweat: true },
  impressed: { by: -4, tilt: -3, eye: 1.1, look: 0, mouth: 'smallsmile', blush: 0.3, sparkle: true }
};

function drawPortrait() {
  const ctx = els.canvas.getContext("2d");
  const W = els.canvas.width;
  const H = els.canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const isDiplo = state.mode === "diplomator";
  const m = Object.assign({}, MOODS.neutral, MOODS[PORTRAIT.mood] || {});
  if (PORTRAIT.mood === "neutral" && isDiplo) m.mouth = "smirk";
  const OUT = "#2e1b12";
  const SKIN = "#f2c8a4";
  const SKIN_SH = "#dca883";

  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 3; ctx.stroke(); }
  };

  // ---- Плащ за спиной (Дипломатор) ----
  if (isDiplo) {
    ctx.fillStyle = "#7d1f25";
    ctx.strokeStyle = OUT; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 440); ctx.quadraticCurveTo(48, 292, 126, 262);
    ctx.lineTo(294, 262); ctx.quadraticCurveTo(372, 292, 380, 440);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // ---- Плечи и одежда ----
  ctx.fillStyle = isDiplo ? "#b13632" : "#4b4c53";
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(70, 440); ctx.quadraticCurveTo(84, 322, 162, 306);
  ctx.lineTo(258, 306); ctx.quadraticCurveTo(336, 322, 350, 440);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  if (isDiplo) {
    // узор на камзоле: золотые «лепестки»
    ctx.fillStyle = "rgba(255, 214, 140, 0.55)";
    [[110, 380], [150, 410], [96, 420], [310, 380], [270, 412], [326, 424], [128, 346], [294, 346]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.ellipse(x, y, 9, 5, 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x + 8, y - 6, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
    });
    // тёмный подклад
    poly([[172, 306], [248, 306], [236, 440], [184, 440]], "#2b1a1d", OUT, 3);
    // золотые пуговицы
    ctx.fillStyle = "#e3b23c";
    [340, 372, 404].forEach((y) => { ctx.beginPath(); ctx.arc(210, y, 5, 0, Math.PI * 2); ctx.fill(); });
  } else {
    // рубашка и красный треугольник
    poly([[170, 306], [250, 306], [238, 440], [182, 440]], "#6a3032", OUT, 3);
    poly([[190, 352], [230, 352], [210, 392]], "#d04040", OUT, 2.5);
    // лацканы пиджака
    ctx.strokeStyle = "#2e2f34"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(164, 308); ctx.lineTo(186, 400); ctx.moveTo(256, 308); ctx.lineTo(234, 400); ctx.stroke();
  }

  // ---- Шея ----
  ctx.fillStyle = SKIN;
  ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(184, 262); ctx.lineTo(184, 316); ctx.quadraticCurveTo(210, 330, 236, 316); ctx.lineTo(236, 262); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(120, 70, 40, 0.22)";
  ctx.beginPath(); ctx.ellipse(210, 282, 30, 14, 0, 0, Math.PI * 2); ctx.fill();

  // ---- Высокий воротник Дипломатора ----
  if (isDiplo) {
    poly([[164, 314], [124, 236], [184, 280], [186, 330]], "#c4302c", OUT, 3);
    poly([[256, 314], [296, 236], [236, 280], [234, 330]], "#c4302c", OUT, 3);
    ctx.strokeStyle = "#e3b23c"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(128, 244); ctx.lineTo(166, 308); ctx.moveTo(292, 244); ctx.lineTo(254, 308); ctx.stroke();
  }

  // ---- Задние пряди волос ----
  ctx.fillStyle = "#5e3823";
  ctx.beginPath();
  ctx.moveTo(142, 190); ctx.quadraticCurveTo(128, 230, 150, 252); ctx.lineTo(160, 210); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(278, 190); ctx.quadraticCurveTo(292, 230, 270, 252); ctx.lineTo(260, 210); ctx.closePath(); ctx.fill();

  // ---- Уши ----
  ctx.fillStyle = SKIN; ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  [[144, 204, -0.15], [276, 204, 0.15]].forEach(([x, y, r]) => {
    ctx.beginPath(); ctx.ellipse(x, y, 11, 20, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });

  // ---- Лицо ----
  const fg = ctx.createLinearGradient(146, 100, 274, 290);
  fg.addColorStop(0, "#f7d3b0"); fg.addColorStop(1, SKIN_SH);
  ctx.fillStyle = fg; ctx.strokeStyle = OUT; ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(146, 160);
  ctx.bezierCurveTo(144, 224, 170, 268, 210, 288);
  ctx.bezierCurveTo(250, 268, 276, 224, 274, 160);
  ctx.bezierCurveTo(272, 112, 246, 96, 210, 96);
  ctx.bezierCurveTo(174, 96, 148, 112, 146, 160);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // ---- Румянец ----
  if (m.blush > 0) {
    ctx.fillStyle = "rgba(232, 92, 104, " + (0.38 * m.blush) + ")";
    ctx.beginPath(); ctx.ellipse(172, 238, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(248, 238, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
  }

  // ---- Красная маска (Дипломатор) ----
  if (isDiplo) {
    ctx.fillStyle = "#cd3430"; ctx.strokeStyle = OUT; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(146, 176); ctx.quadraticCurveTo(168, 160, 210, 168); ctx.quadraticCurveTo(252, 160, 274, 176);
    ctx.quadraticCurveTo(280, 204, 252, 220); ctx.quadraticCurveTo(232, 226, 222, 212);
    ctx.quadraticCurveTo(210, 206, 198, 212); ctx.quadraticCurveTo(188, 226, 168, 220);
    ctx.quadraticCurveTo(140, 204, 146, 176);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(255, 170, 150, 0.5)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(156, 178); ctx.quadraticCurveTo(180, 168, 204, 172); ctx.stroke();
  }

  // ---- Глаза ----
  const eyeY = 196;
  const open = PORTRAIT.blink ? 0.08 : m.eye;
  [[182, -1], [238, 1]].forEach(([cx]) => {
    const ry = 11 * open;
    ctx.fillStyle = "#fffaf0"; ctx.strokeStyle = OUT; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(cx, eyeY, 16, Math.max(1.5, ry), 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (open > 0.3) {
      const ix = cx + m.look * 4;
      ctx.save();
      ctx.beginPath(); ctx.ellipse(cx, eyeY, 16, ry, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = "#e29b1e"; ctx.beginPath(); ctx.arc(ix, eyeY, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#b8700f"; ctx.beginPath(); ctx.arc(ix, eyeY + 2, 6, 0, Math.PI); ctx.fill();
      ctx.fillStyle = "#1b120d"; ctx.beginPath(); ctx.arc(ix, eyeY, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ix - 3, eyeY - 3.5, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // верхнее веко — толстая линия
    ctx.strokeStyle = OUT; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.ellipse(cx, eyeY, 16, Math.max(1.5, ry), 0, Math.PI * 1.06, Math.PI * 1.94); ctx.stroke();
  });

  // ---- Брови ----
  ctx.strokeStyle = isDiplo ? "#4a1a16" : "#4b2c1c";
  ctx.lineWidth = 6;
  const bL = (m.brL || 0) + m.by;
  const bR = m.by;
  ctx.beginPath();
  ctx.moveTo(158, 166 + bL); ctx.quadraticCurveTo(178, 156 + bL, 202, 162 + bL + m.tilt); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(218, 162 + bR + m.tilt); ctx.quadraticCurveTo(242, 156 + bR, 262, 166 + bR); ctx.stroke();

  // ---- Нос ----
  ctx.strokeStyle = "#8b5a3a"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(208, 218); ctx.quadraticCurveTo(203, 232, 213, 234); ctx.stroke();

  // ---- Рот ----
  ctx.strokeStyle = OUT; ctx.lineWidth = 3.2; ctx.fillStyle = "#7a2a2a";
  ctx.beginPath();
  switch (m.mouth) {
    case "smile": ctx.moveTo(190, 250); ctx.quadraticCurveTo(210, 272, 230, 250); break;
    case "smallsmile": ctx.moveTo(194, 252); ctx.quadraticCurveTo(210, 264, 226, 252); break;
    case "smirk": ctx.moveTo(192, 254); ctx.quadraticCurveTo(214, 264, 232, 244); break;
    case "frown": ctx.moveTo(192, 260); ctx.quadraticCurveTo(210, 246, 228, 260); break;
    case "side": ctx.moveTo(194, 256); ctx.lineTo(228, 250); break;
    case "wobble":
      ctx.moveTo(190, 256); ctx.lineTo(198, 251); ctx.lineTo(206, 257); ctx.lineTo(214, 251); ctx.lineTo(222, 257); ctx.lineTo(230, 252); break;
    case "o": ctx.ellipse(210, 258, 7, 9, 0, 0, Math.PI * 2); break;
    default: ctx.moveTo(194, 254); ctx.lineTo(226, 254);
  }
  if (m.mouth === "o") { ctx.fill(); }
  ctx.stroke();

  // ---- Волосы ----
  const hairBase = isDiplo ? "#7b4a2e" : "#6b4128";
  ctx.fillStyle = hairBase; ctx.strokeStyle = OUT; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(144, 178);
  ctx.bezierCurveTo(132, 120, 162, 86, 210, 82);
  ctx.bezierCurveTo(258, 80, 288, 108, 276, 178);
  ctx.bezierCurveTo(270, 142, 252, 124, 228, 122);
  ctx.bezierCurveTo(216, 136, 194, 130, 184, 120);
  ctx.bezierCurveTo(164, 126, 150, 146, 144, 178);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // чёлка-вихор
  ctx.beginPath();
  ctx.moveTo(172, 108);
  ctx.bezierCurveTo(160, 62, 214, 44, 254, 68);
  ctx.bezierCurveTo(292, 86, 296, 124, 276, 138);
  ctx.bezierCurveTo(272, 110, 250, 96, 214, 100);
  ctx.closePath(); ctx.fillStyle = isDiplo ? "#8a5535" : "#774b2f"; ctx.fill(); ctx.stroke();
  // блики
  ctx.strokeStyle = "rgba(214, 160, 110, 0.75)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(190, 88); ctx.quadraticCurveTo(220, 66, 254, 80); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(168, 128); ctx.quadraticCurveTo(176, 108, 196, 104); ctx.stroke();

  // ---- Эффекты эмоций ----
  if (m.sweat) {
    ctx.fillStyle = "#a9dcff"; ctx.strokeStyle = "#4a7fa8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(282, 168); ctx.quadraticCurveTo(294, 190, 282, 198); ctx.quadraticCurveTo(270, 190, 282, 168);
    ctx.fill(); ctx.stroke();
  }
  if (m.vein) {
    ctx.strokeStyle = "#e0312b"; ctx.lineWidth = 4;
    const vx = 262, vy = 128;
    ctx.beginPath();
    ctx.moveTo(vx - 10, vy - 4); ctx.quadraticCurveTo(vx - 2, vy - 4, vx - 2, vy - 12);
    ctx.moveTo(vx + 10, vy - 4); ctx.quadraticCurveTo(vx + 2, vy - 4, vx + 2, vy - 12);
    ctx.moveTo(vx - 10, vy + 6); ctx.quadraticCurveTo(vx - 2, vy + 6, vx - 2, vy + 14);
    ctx.moveTo(vx + 10, vy + 6); ctx.quadraticCurveTo(vx + 2, vy + 6, vx + 2, vy + 14);
    ctx.stroke();
  }
  if (m.sparkle) {
    ctx.fillStyle = "#ffd75e";
    [[300, 120, 9], [320, 150, 6], [128, 124, 7]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.3, y - r * 0.3); ctx.lineTo(x + r, y); ctx.lineTo(x + r * 0.3, y + r * 0.3);
      ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.3, y + r * 0.3); ctx.lineTo(x - r, y); ctx.lineTo(x - r * 0.3, y - r * 0.3);
      ctx.closePath(); ctx.fill();
    });
  }
  if (m.thought) {
    ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.strokeStyle = OUT; ctx.lineWidth = 2;
    [[292, 140, 4], [304, 124, 6], [322, 100, 12]].forEach(([x, y, r]) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = OUT; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("?", 322, 105);
  }
}

/* ---------- Реакции Антона и Дипломатора на ответы игрока ---------- */
const TAG_MOOD = {
  "Мягкость": "warm", "Согласие": "warm", "Теплота": "warm", "Забота": "warm", "Забота в ответ": "warm", "Уют": "warm",
  "Честность": "impressed", "Героизм": "impressed",
  "Игривость": "flustered",
  "Ирония": "amused", "Отсылка": "amused", "Хитрость": "amused",
  "Провокация": "alarmed",
  "Бунт": "stern", "Упрямство": "stern", "Упрямый рывок": "stern", "Сарказм": "stern", "Скепсис": "stern",
  "Логика": "thinking", "Анализ": "thinking", "Дипломатия": "thinking", "Встречный план": "thinking", "Наблюдение": "thinking"
};

const MOOD_LABEL = {
  warm: "Тронут", flustered: "Смущён", stern: "Недоволен", thinking: "Обдумывает ответ",
  amused: "Усмехается", alarmed: "В шоке", impressed: "Впечатлён", neutral: ""
};
const MOOD_EMOJI = { warm: "💗", flustered: "💦", stern: "💢", thinking: "💭", amused: "😏", alarmed: "❗", impressed: "✨" };
const MOOD_MOVE = { warm: "nod", flustered: "wiggle", stern: "shake", thinking: "tilt", amused: "nod", alarmed: "jump", impressed: "nod" };

const REACTION_LINES = {
  anton: {
    warm: ["…Хорошо. Это приятно слышать.", "Мм. Я не улыбаюсь, это просто мышцы лица.", "Спасибо. Серьёзно. Не смотри на меня так."],
    flustered: ["П-подожди, это не по плану!", "Не делай так. Я теряю график.", "Я не краснею. Это отсвет лампы."],
    stern: ["Нет. Это не обсуждается.", "Ты сейчас специально?", "Я это запомню. И подошью в папку."],
    thinking: ["Любопытный довод. Дай мне секунду.", "Хм. Проанализирую.", "Логично. Неприятно, но логично."],
    amused: ["Хм. Неплохо. Почти смешно.", "Остроумие засчитано. Внутренне.", "Я оценил. Не вздумай повторять."],
    alarmed: ["Что?! Ты не посмеешь!", "Так. Стоп. Давай без самолётов.", "Стой. Я пересчитываю все планы."],
    impressed: ["Это… неожиданно. И достойно.", "Признаю. Ход сильный."]
  },
  diplomator: {
    warm: ["Блестяще! Пакт скреплён улыбкой!", "Ты сделал мне приятно. Заносим в протокол!", "Ах, вот это дипломатия сердца!"],
    flustered: ["П-постой! Это нарушение протокола!", "Ты бьёшь ниже линии переговоров!", "Мои щёки — государственная тайна!"],
    stern: ["Отказ принят. Месть откладывается.", "Это что, торговая война?!", "Нет. Нет-нет-нет. Категорически нет."],
    thinking: ["Любопытно. Позиция принята к рассмотрению.", "Хм, хитро. Готовлю контрмеры.", "Параграф пересматривается."],
    amused: ["Ха! Ловко! Но я всё равно выиграю.", "Игра слов! Ценю как профессионал.", "Остроумно. Теперь моя очередь."],
    alarmed: ["Возмутительно! Это угроза безопасности!", "Стража! Нет, подожди, я сам.", "Ты это серьёзно?!"],
    impressed: ["Достойный ход, мой оппонент!", "Браво! Занесу в летопись."]
  }
};

let reactionTimer = null;

function moodForChoice(choice) {
  let mood = TAG_MOOD[choice.tag] || "thinking";
  const eff = choice.effects || {};
  if (eff.affection >= 7 && mood !== "flustered") mood = "warm";
  if (eff.control <= -10 && mood !== "alarmed") mood = "stern";
  return mood;
}

function playReaction(mood) {
  const frame = document.getElementById("portrait-frame");
  const lines = REACTION_LINES[state.mode][mood] || [];
  const line = lines[Math.floor(Math.random() * lines.length)] || "";

  PORTRAIT.mood = mood;
  drawPortrait();
  els.emotionPill.textContent = MOOD_LABEL[mood] || els.emotionPill.textContent;

  // анимация портрета
  frame.classList.remove("react-nod", "react-wiggle", "react-shake", "react-tilt", "react-jump");
  void frame.offsetWidth;
  frame.classList.add("react-" + MOOD_MOVE[mood]);

  // облачко с короткой репликой над портретом + смайлик
  frame.querySelectorAll(".react-bubble, .react-emoji").forEach((n) => n.remove());
  const bub = document.createElement("div");
  bub.className = "react-bubble";
  const who = document.createElement("b");
  who.textContent = state.mode === "diplomator" ? "Дипломатор" : "Антон";
  bub.appendChild(who);
  bub.appendChild(document.createTextNode(line));
  frame.appendChild(bub);
  const em = document.createElement("div");
  em.className = "react-emoji";
  em.textContent = MOOD_EMOJI[mood] || "✨";
  frame.appendChild(em);

  clearTimeout(reactionTimer);
  reactionTimer = setTimeout(() => {
    bub.classList.add("fade");
    em.remove();
    setTimeout(() => bub.remove(), 500);
    frame.classList.remove("react-nod", "react-wiggle", "react-shake", "react-tilt", "react-jump");
    PORTRAIT.mood = "neutral";
    drawPortrait();
    if (!state.finished && SCENES[state.sceneIndex]) els.emotionPill.textContent = SCENES[state.sceneIndex].emotion;
  }, 4600);
}

// Моргание
setInterval(() => {
  PORTRAIT.blink = true; drawPortrait();
  setTimeout(() => { PORTRAIT.blink = false; drawPortrait(); }, 140);
}, 3400);

function updateStatsUI() {
  els.valAffection.textContent = `${state.affection}%`;
  els.valControl.textContent = `${state.control}%`;
  els.valComfort.textContent = `${state.comfort}%`;

  els.barAffection.style.width = `${state.affection}%`;
  els.barControl.style.width = `${state.control}%`;
  els.barComfort.style.width = `${state.comfort}%`;
}

// Ответ на прошлый выбор остаётся над новой фразой до следующего выбора
function renderPrevReply() {
  const isDiplo = state.mode === "diplomator";
  if (!state.prevReply) {
    els.prevReply.classList.add("hidden");
    els.prevReplyText.textContent = "";
    return;
  }
  els.prevReply.classList.remove("hidden");
  els.prevReplyLabel.textContent = isDiplo ? "Дипломатор ответил:" : "Антон ответил:";
  els.prevReplyText.textContent = state.prevReply[state.mode];
}

// После финала доступна только кнопка «Начать заново»
function setControlsLocked(locked) {
  els.rerollBtn.classList.toggle("hidden", locked);
  els.rerollBtn.disabled = locked;
  els.btnAnton.disabled = locked;
  els.btnDiplomator.disabled = locked;
}

function renderScene() {
  const isDiplo = state.mode === "diplomator";
  document.body.classList.toggle("diplomator-mode", isDiplo);

  els.btnAnton.classList.toggle("active", !isDiplo);
  els.btnDiplomator.classList.toggle("active", isDiplo);

  els.personaBadge.textContent = isDiplo ? "СУПЕРГЕРОЙСКОЕ АЛЬТЕР ЭГО" : "ГРАЖДАНСКИЙ ОБРАЗ";
  els.personaName.textContent = isDiplo
    ? "Дипломатор (Антон Звёздочкин)"
    : "Антон Эдуардович Звёздочкин";
  els.speakerLabel.textContent = isDiplo ? "Дипломатор:" : "Антон:";

  renderPrevReply();
  setControlsLocked(state.finished);

  drawPortrait();
  updateStatsUI();

  if (state.finished) {
    renderEnding();
    return;
  }

  els.endingCard.classList.add("hidden");
  els.choicesContainer.classList.remove("hidden");

  const scene = SCENES[state.sceneIndex];
  els.sceneCounter.textContent = `Сцена ${state.sceneIndex + 1} из ${SCENES.length}`;
  els.sceneLocation.textContent = scene.location;
  els.emotionPill.textContent = scene.emotion;
  els.sceneNarration.textContent = scene.narration;

  els.characterSpeech.textContent = scene.speech[state.mode];

  els.choicesContainer.innerHTML = "";
  state.currentChoices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `
      <span class="choice-tag">${choice.tag}</span>
      <span class="choice-text">${choice.text}</span>
    `;
    btn.addEventListener("click", () => handleChoice(choice));
    els.choicesContainer.appendChild(btn);
  });
}

function handleChoice(choice) {
  state.affection = clamp(state.affection + choice.effects.affection);
  state.control = clamp(state.control + choice.effects.control);
  state.comfort = clamp(state.comfort + choice.effects.comfort);

  state.prevReply = choice.reply;

  if (state.sceneIndex + 1 < SCENES.length) {
    state.sceneIndex += 1;
    state.currentChoices = pickChoicesForScene(SCENES[state.sceneIndex]);
  } else {
    state.finished = true;
    state.currentChoices = [];
  }
  renderScene();
  playReaction(moodForChoice(choice));
}

function renderEnding() {
  els.choicesContainer.classList.add("hidden");
  els.endingCard.classList.remove("hidden");
  els.sceneCounter.textContent = "Итог вечера";

  let title = "";
  let text = "";

  if (state.affection >= 90 && state.comfort >= 80) {
    title = "Идеальный пакт о совместном уюте";
    text =
      "Ты не просто остался — ты стал главным пунктом в его расписании. Антон убирает плащ Дипломатора, ставит тихую классику и впервые за долгое время выглядит по-настоящему спокойным рядом с тобой.";
  } else if (state.control <= 65) {
    title = "Перехват инициативы";
    text =
      "Тебе удалось переиграть самого Дипломатора на его же поле. Он всё равно не отпустил тебя одного в ночь, но теперь вынужден подчиняться твоему расписанию и признать, что ты умеешь вести переговоры не хуже него.";
  } else {
    title = "Под надёжным присмотром";
    text =
      "Ни один твой довод не пробил его педантичную оборону. Квартира закрыта, плед выровнен по линейке, а Антон уже расписал ваш завтрашний завтрак и прогулку с собакой по минутам.";
  }

  els.endingTitle.textContent = title;
  els.endingText.textContent = text;
  els.endingSummary.textContent = `Итоговые показатели — Привязанность: ${state.affection}% • Контроль: ${state.control}% • Комфорт: ${state.comfort}%`;
}

function restartGame() {
  state.sceneIndex = 0;
  state.affection = 75;
  state.control = 80;
  state.comfort = 60;
  state.finished = false;
  state.prevReply = null;
  state.currentChoices = pickChoicesForScene(SCENES[0]);
  renderScene();
}

function toggleClassicalMusic(enabled) {
  if (!enabled) {
    if (state.musicTimer) {
      clearInterval(state.musicTimer);
      state.musicTimer = null;
    }
    return;
  }

  if (!state.audioCtx) {
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23];
  let step = 0;

  const playNote = () => {
    if (!els.musicToggle.checked) return;
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = notes[step % notes.length];
    gain.gain.setValueAtTime(0.03, state.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + 0.65);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start();
    osc.stop(state.audioCtx.currentTime + 0.68);
    step += 1;
  };

  playNote();
  state.musicTimer = setInterval(playNote, 750);
}

els.btnAnton.addEventListener("click", () => {
  if (state.finished) return;
  state.mode = "anton";
  renderScene();
});

els.btnDiplomator.addEventListener("click", () => {
  if (state.finished) return;
  state.mode = "diplomator";
  renderScene();
});

els.rerollBtn.addEventListener("click", () => {
  if (state.finished) return;
  state.currentChoices = pickChoicesForScene(SCENES[state.sceneIndex]);
  renderScene();
});

els.restartBtn.addEventListener("click", restartGame);

els.musicToggle.addEventListener("change", (e) => {
  toggleClassicalMusic(e.target.checked);
});

state.currentChoices = pickChoicesForScene(SCENES[0]);
renderScene();

/* EXTRAS-START */
(function () {
  var CFG = {"konami": "konami", "eggs": {"konami": ["Пятилетний план", "Антон составил расписание вашей жизни на пять лет вперёд. С перерывами на чай.", "📅"], "pact": ["Пакт", "Пункт 1: Антон всегда прав. Пункт 2: см. пункт 1.", "📜"], "diplo": ["Нота протеста", "Дипломатор принял ноту. Отклонил. Приложил печать.", "🕊️"], "order": ["Идеальный порядок", "Всё стоит по линейке. Даже настроение.", "📏"], "blink": ["Портрет моргнул", "Антон делает вид, что ничего не произошло.", "👁️"], "name": ["Полное имя", "Антон Эдуардович Звёздочкин. Не сокращать. Ни при каких условиях.", "⭐"]}, "words": {"пакт": "pact", "pact": "pact", "дипломатор": "diplo", "порядок": "order", "звёздочкин": "name"}, "hot": [{"sel": "#portrait-canvas", "name": "Антон", "lines": {"anton": ["Не тыкай. Мой пиджак выглажен.", "Ты ломаешь симметрию экрана.", "Руку убери. Я записываю в журнал.", "Я заметил. Это был третий раз за минуту.", "У меня есть план на твою завтрашнюю прогулку. Он состоит из одного пункта: никуда.", "Если хочешь внимания — просто скажи. Я зачту это как просьбу."], "diplomator": ["Ай! Это нарушение пункта 4 пакта о неприкосновенности.", "Дипломатор не подлежит тыканью!", "Нота протеста принята. Отклонена. Подшита.", "Сохраняй достоинство! Я при исполнении.", "Это вмешательство во внутренние дела портрета.", "За каждый клик я требую компенсацию: чай и благодарность."]}, "egg": [10, "blink"], "who": "#portrait-canvas"}, {"sel": "#persona-name", "name": "Имя", "lines": {"anton": ["Звёздочкин. Да, это моя настоящая фамилия. Нет, я не обижаюсь.", "Эдуардович — потому что я так записан в паспорте. Да, мне нравится.", "Имя не обязательно запоминать. Достаточно слушаться."], "diplomator": ["Дипломатор. Запомни это имя — оно ещё войдёт в учебники.", "Звёздочкин — для документов. Дипломатор — для истории.", "Имя на плащ вышивала бабушка. Она одобрила."]}, "who": "#portrait-canvas"}, {"sel": "#persona-badge", "name": "Образ", "lines": {"anton": ["Гражданский образ — это когда я без плаща и без драматургии. Ты пока не привык.", "Это мой обычный вид. Да, он строгий. Да, так и задумано."], "diplomator": ["Супергеройское альтер эго. Звучит громко, но выглядит ещё громче.", "Маска — это не костюм. Это стратегия."]}, "who": "#portrait-canvas"}, {"sel": "#val-affection,#bar-affection", "name": "Привязанность", "lines": {"anton": ["Привязанность — это не слабость. Это показатель, который я слежу особенно внимательно.", "Не смотри на эту шкалу так. Я не краснею. Просто тепло."], "diplomator": ["Привязанность растёт. Дипломатия творит чудеса, как и положено.", "Шкала симпатии — вот единственный документ, который я подпишу сразу."]}, "who": "#portrait-canvas"}, {"sel": "#val-control,#bar-control", "name": "Контроль", "lines": {"anton": ["Контроль — это когда всё лежит там, где должно лежать. Включая тебя. Шучу. Наполовину.", "Если шкала падает, я просто пересчитаю план."], "diplomator": ["Контроль под полным контролем. Пока цифра падает, я улыбаюсь. Это тактика.", "Мы поддерживаем порядок. Даже когда он сопротивляется."]}, "who": "#portrait-canvas"}, {"sel": "#val-comfort,#bar-comfort", "name": "Комфорт", "lines": {"anton": ["Комфорт — это плед, чай и тишина. Я это организую. Сиди.", "Ты в удобной позе? Я могу подложить подушку. Нет, не спорь."], "diplomator": ["Комфорт — главный пункт пакта. Остальные пункты — на подпись.", "Если тебе уютно, дипломатия работает."]}, "who": "#portrait-canvas"}, {"sel": "#emotion-pill", "name": "Эмоция", "lines": {"anton": ["Эмоции — это не моё. Но если очень надо, то вот одна.", "Я не нервничаю. Это просто выражение лица."], "diplomator": ["Эмоция сыграна идеально. Если это была эмоция.", "Моя мимика — это отдельная ветвь дипломатии."]}, "who": "#portrait-canvas"}, {"sel": "#scene-location", "name": "Локация", "lines": {"anton": ["Здесь всегда порядок. Если нет, это значит, что кто-то зашёл. Обувь — у двери.", "Это моё место. Я его не расширяю, я его оберегаю."], "diplomator": ["Любая комната — это территория переговоров. Но эта мне особенно нравится.", "Локация утверждена. Стороны согласны. Пока."]}, "who": "#portrait-canvas"}]};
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
      bubble(mode() === 'diplomator' ? 'Дипломатор' : 'Антон', pick(i + (Array.isArray(h.lines) ? '' : mode()), lines), e.clientX, e.clientY, typeof h.who === 'object' ? h.who[mode()] : h.who);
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
