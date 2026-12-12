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

function drawPortrait() {
  const ctx = els.canvas.getContext("2d");
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isDiplo = state.mode === "diplomator";

  // Плечи и пиджак
  ctx.fillStyle = "#48494e";
  ctx.beginPath();
  ctx.moveTo(75, 440);
  ctx.quadraticCurveTo(90, 325, 165, 315);
  ctx.lineTo(255, 315);
  ctx.quadraticCurveTo(330, 325, 345, 440);
  ctx.closePath();
  ctx.fill();

  // Водолазка / футболка
  ctx.fillStyle = isDiplo ? "#342a2c" : "#563232";
  ctx.beginPath();
  ctx.moveTo(165, 315);
  ctx.lineTo(255, 315);
  ctx.lineTo(240, 440);
  ctx.lineTo(180, 440);
  ctx.closePath();
  ctx.fill();

  // Перевёрнутый треугольник у Антона
  if (!isDiplo) {
    ctx.fillStyle = "#c93b3b";
    ctx.beginPath();
    ctx.moveTo(190, 365);
    ctx.lineTo(230, 365);
    ctx.lineTo(210, 405);
    ctx.closePath();
    ctx.fill();
  }

  // Воротник плаща Дипломатора или лацканы Антона
  if (isDiplo) {
    ctx.fillStyle = "#c93838";
    ctx.beginPath();
    ctx.moveTo(168, 325);
    ctx.lineTo(128, 282);
    ctx.lineTo(156, 355);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(252, 325);
    ctx.lineTo(292, 282);
    ctx.lineTo(264, 355);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.strokeStyle = "#2b2c30";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(165, 315);
    ctx.lineTo(185, 395);
    ctx.moveTo(255, 315);
    ctx.lineTo(235, 395);
    ctx.stroke();
  }

  // Шея
  ctx.fillStyle = "#c9b098";
  ctx.fillRect(184, 268, 52, 55);

  // Тень под подбородком
  ctx.fillStyle = "rgba(65, 45, 35, 0.25)";
  ctx.beginPath();
  ctx.ellipse(210, 282, 28, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Уши
  ctx.fillStyle = "#c5ab92";
  ctx.beginPath();
  ctx.ellipse(142, 200, 12, 22, -0.1, 0, Math.PI * 2);
  ctx.ellipse(278, 200, 12, 22, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Лицо
  const faceGrad = ctx.createLinearGradient(145, 110, 275, 280);
  faceGrad.addColorStop(0, "#d7bfa7");
  faceGrad.addColorStop(1, "#bfa388");
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.moveTo(148, 150);
  ctx.quadraticCurveTo(146, 235, 174, 266);
  ctx.quadraticCurveTo(210, 290, 246, 266);
  ctx.quadraticCurveTo(274, 235, 272, 150);
  ctx.quadraticCurveTo(270, 105, 210, 105);
  ctx.quadraticCurveTo(150, 105, 148, 150);
  ctx.closePath();
  ctx.fill();

  // Красная маска Дипломатора
  if (isDiplo) {
    ctx.fillStyle = "#b83333";
    ctx.beginPath();
    ctx.moveTo(152, 174);
    ctx.quadraticCurveTo(210, 164, 268, 174);
    ctx.quadraticCurveTo(266, 212, 236, 212);
    ctx.quadraticCurveTo(210, 200, 184, 212);
    ctx.quadraticCurveTo(154, 212, 152, 174);
    ctx.closePath();
    ctx.fill();
  }

  // Тёмные круги / мешки под глазами
  ctx.strokeStyle = isDiplo ? "rgba(75, 15, 15, 0.65)" : "rgba(70, 52, 46, 0.55)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(182, 193, 15, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(238, 193, 15, 0.25, Math.PI - 0.25);
  ctx.stroke();

  // Глаза (белки)
  ctx.fillStyle = "#f2eee6";
  ctx.beginPath();
  ctx.ellipse(182, 188, 14, isDiplo ? 9 : 7, 0, 0, Math.PI * 2);
  ctx.ellipse(238, 188, 14, isDiplo ? 9 : 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Янтарно-жёлтая радужка
  ctx.fillStyle = "#d99b26";
  ctx.beginPath();
  ctx.arc(182, 188, 5.5, 0, Math.PI * 2);
  ctx.arc(238, 188, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Зрачки
  ctx.fillStyle = "#1d1815";
  ctx.beginPath();
  ctx.arc(182, 188, 2.3, 0, Math.PI * 2);
  ctx.arc(238, 188, 2.3, 0, Math.PI * 2);
  ctx.fill();

  // Веки (у Антона чуть прикрытые)
  ctx.strokeStyle = "#2b221e";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(167, 186);
  ctx.quadraticCurveTo(182, isDiplo ? 177 : 181, 197, 186);
  ctx.moveTo(223, 186);
  ctx.quadraticCurveTo(238, isDiplo ? 177 : 181, 253, 186);
  ctx.stroke();

  // Густые каштановые брови
  ctx.fillStyle = "#3b2921";
  ctx.beginPath();
  ctx.roundRect(164, 165, 34, 8, 3);
  ctx.roundRect(222, 165, 34, 8, 3);
  ctx.fill();

  // Нос
  ctx.strokeStyle = "#5c4638";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(210, 184);
  ctx.lineTo(207, 218);
  ctx.lineTo(216, 221);
  ctx.stroke();

  // Рот (у Антона сдержанный, у Дипломатора уверенная ухмылка)
  ctx.strokeStyle = "#3a2a23";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (isDiplo) {
    ctx.moveTo(190, 240);
    ctx.quadraticCurveTo(212, 250, 234, 236);
  } else {
    ctx.moveTo(193, 242);
    ctx.lineTo(227, 242);
  }
  ctx.stroke();

  // Каштановые волосы
  ctx.fillStyle = isDiplo ? "#5a382c" : "#3a2c26";
  ctx.beginPath();
  if (isDiplo) {
    ctx.moveTo(145, 165);
    ctx.quadraticCurveTo(136, 95, 195, 76);
    ctx.quadraticCurveTo(260, 62, 286, 112);
    ctx.quadraticCurveTo(294, 152, 266, 168);
    ctx.quadraticCurveTo(262, 128, 228, 122);
    ctx.quadraticCurveTo(205, 134, 185, 118);
    ctx.quadraticCurveTo(156, 128, 150, 165);
  } else {
    ctx.moveTo(145, 165);
    ctx.quadraticCurveTo(138, 108, 162, 92);
    ctx.lineTo(155, 82);
    ctx.quadraticCurveTo(185, 76, 212, 82);
    ctx.quadraticCurveTo(268, 84, 275, 165);
    ctx.quadraticCurveTo(266, 120, 230, 116);
    ctx.lineTo(210, 128);
    ctx.lineTo(190, 116);
    ctx.quadraticCurveTo(155, 120, 145, 165);
  }
  ctx.closePath();
  ctx.fill();
}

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
  var CFG = {"konami": "konami", "eggs": {"konami": ["Пятилетний план", "Антон составил расписание вашей жизни на пять лет вперёд. С перерывами на чай.", "📅"], "pact": ["Пакт", "Пункт 1: Антон всегда прав. Пункт 2: см. пункт 1.", "📜"], "diplo": ["Нота протеста", "Дипломатор принял ноту. Отклонил. Приложил печать.", "🕊️"], "order": ["Идеальный порядок", "Всё стоит по линейке. Даже настроение.", "📏"], "blink": ["Портрет моргнул", "Антон делает вид, что ничего не произошло.", "👁️"], "name": ["Полное имя", "Антон Эдуардович Звёздочкин. Не сокращать. Ни при каких условиях.", "⭐"]}, "words": {"пакт": "pact", "pact": "pact", "дипломатор": "diplo", "порядок": "order", "звёздочкин": "name"}, "hot": [{"sel": "#portrait-canvas", "name": "Антон", "lines": {"anton": ["Не тыкай. Мой пиджак выглажен.", "Ты ломаешь симметрию экрана.", "Руку убери. Я записываю в журнал.", "Я заметил. Это был третий раз за минуту.", "У меня есть план на твою завтрашнюю прогулку. Он состоит из одного пункта: никуда.", "Если хочешь внимания — просто скажи. Я зачту это как просьбу."], "diplomator": ["Ай! Это нарушение пункта 4 пакта о неприкосновенности.", "Дипломатор не подлежит тыканью!", "Нота протеста принята. Отклонена. Подшита.", "Сохраняй достоинство! Я при исполнении.", "Это вмешательство во внутренние дела портрета.", "За каждый клик я требую компенсацию: чай и благодарность."]}, "egg": [10, "blink"]}, {"sel": "#persona-name", "name": "Имя", "lines": {"anton": ["Полное имя: Антон Эдуардович Звёздочкин. Не сокращать.", "Звёздочкин — это не шутка. Это фамилия.", "Зови меня Антон. Или Антон Эдуардович, если хочешь выглядеть воспитанно."], "diplomator": ["Моё имя неприкосновенно, как международный договор.", "Дипломатор — это должность и состояние души.", "Звёздочкин — для налоговой. Для народа — Дипломатор."]}}, {"sel": "#persona-badge", "name": "Образ", "lines": {"anton": ["Гражданский образ: пиджак, чай, расписание.", "Образ утверждён. Подпись. Печать. Копия в архив."], "diplomator": ["Супергеройское альтер эго: плащ, пафос, ноты протеста.", "Без плаща я просто Антон. С плащом — всемирная держава."]}}, {"sel": "#val-affection,#bar-affection", "name": "Привязанность", "lines": {"anton": ["Привязанность. Считаю ежедневно. Тебе лучше не знать цифру.", "Если цифра падает, я ставлю чайник. Это метод."], "diplomator": ["Привязанность — ключевой пункт договора. Пункт 1.", "Если шкала просядет, объявляю режим ЧП."]}}, {"sel": "#val-control,#bar-control", "name": "Контроль", "lines": {"anton": ["Контроль — это не давление. Это забота с графиком.", "Всё под контролем. Даже то, о чём ты не знаешь."], "diplomator": ["Контроль — это основа мирного договора.", "Дипломатия без контроля — это просто беседа."]}}, {"sel": "#val-comfort,#bar-comfort", "name": "Комфорт", "lines": {"anton": ["Комфорт — это когда всё стоит на своих местах.", "Плед, чай, тишина. И я рядом. По расписанию."], "diplomator": ["Комфорт сторон обеспечен. Расходы покрывает Дипломатор.", "Объявляю комфорт: плед, чай, мирные переговоры."]}}, {"sel": "#emotion-pill", "name": "Эмоция", "lines": {"anton": ["Эмоция: сдержанное достоинство. Не улыбаюсь. Анализирую.", "Эмоции — для субботы. По расписанию."], "diplomator": ["Эмоция: торжественный пафос. Улыбка в резерве.", "Сейчас у меня «стратегическое спокойствие»."]}}, {"sel": "#scene-location", "name": "Локация", "lines": {"anton": ["Тут всё стоит ровно. Я проверял линейкой.", "Идеальный порядок — это не вкус, это образ жизни."], "diplomator": ["Территория Дипломатора. Нейтральная зона. Проход по пропускам.", "Тут действует особый режим дипломатической неприкосновенности."]}}]};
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
