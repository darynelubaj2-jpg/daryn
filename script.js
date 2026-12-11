
"use strict";

// ==========================================
// MONEYWISE — ПОЛНЫЙ JAVASCRIPT
// 20 УРОКОВ: 10 FREE + 10 PREMIUM
// ==========================================

const STORAGE_KEY = "moneywise-state";

// ---------- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ----------

function localDate(daysAgo = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatMoney(value) {
  return new Intl.NumberFormat("ru-RU").format(Number(value) || 0) + " ₸";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getElement(id) {
  return document.getElementById(id);
}

// ---------- 20 УРОКОВ ----------

const lessons = [
  {
    title: "Основы накопления",
    desc: "Как начать копить деньги с нуля",
    category: "НАКОПЛЕНИЯ",
    icon: "🐷",
    time: 5,
    points: 10,
    free: true,
    content: [
      "Накопления — это деньги, которые человек откладывает на будущие покупки и цели.",
      "Начинать можно с небольших сумм. Главное — делать это регулярно.",
      "Полезно заранее определить цель накоплений и следить за прогрессом."
    ],
    example: "Если откладывать по 1 000 ₸ каждую неделю, за 10 недель получится 10 000 ₸.",
    question: "Что помогает регулярно накапливать деньги?",
    answers: [
      "Тратить все деньги сразу",
      "Откладывать часть денег регулярно",
      "Покупать всё, что хочется"
    ],
    correct: 1,
    explanation: "Верно! Регулярные небольшие накопления помогают постепенно достигать финансовых целей."
  },
  {
    title: "Что такое бюджет?",
    desc: "Учимся планировать доходы и расходы",
    category: "ОСНОВЫ",
    icon: "📒",
    time: 5,
    points: 10,
    free: true,
    content: [
      "Бюджет — это план доходов и расходов за определённый период.",
      "Он помогает понять, сколько денег поступает и на что они расходуются.",
      "Планирование бюджета позволяет контролировать расходы и выделять деньги на цели."
    ],
    example: "Если за месяц ты получил 20 000 ₸, можно заранее распределить эту сумму на транспорт, питание и накопления.",
    question: "Для чего нужен бюджет?",
    answers: [
      "Чтобы планировать доходы и расходы",
      "Чтобы увеличить цены",
      "Чтобы брать больше кредитов"
    ],
    correct: 0,
    explanation: "Правильно! Бюджет помогает управлять деньгами."
  },
  {
    title: "Доходы и расходы",
    desc: "Понимаем движение денег",
    category: "ОСНОВЫ",
    icon: "💰",
    time: 5,
    points: 10,
    free: true,
    content: [
      "Доход — это деньги, которые человек получает.",
      "Расход — это деньги, которые человек тратит на товары, услуги и другие нужды.",
      "Чтобы контролировать финансы, важно учитывать обе стороны денежного потока."
    ],
    example: "Карманные деньги — это доход. Покупка обеда — это расход.",
    question: "Что является расходом?",
    answers: [
      "Получение стипендии",
      "Покупка учебника",
      "Получение подарка"
    ],
    correct: 1,
    explanation: "Верно! Покупка учебника означает, что деньги были потрачены."
  },
  {
    title: "Банковские карты",
    desc: "Разбираемся в работе банковских карт",
    category: "БАНКИ",
    icon: "💳",
    time: 6,
    points: 10,
    free: true,
    content: [
      "Банковская карта позволяет оплачивать покупки и получать доступ к банковскому счёту.",
      "Карты бывают дебетовыми и кредитными. Дебетовая карта обычно использует собственные деньги владельца.",
      "Никому нельзя сообщать PIN-код, пароли и коды подтверждения."
    ],
    example: "При оплате покупки картой деньги списываются со счёта, связанного с картой.",
    question: "Что нельзя сообщать посторонним?",
    answers: [
      "Название банка",
      "PIN-код и коды подтверждения",
      "Цвет банковской карты"
    ],
    correct: 1,
    explanation: "Правильно! Секретные коды защищают доступ к деньгам."
  },
  {
    title: "Финансовые цели",
    desc: "Как правильно ставить денежные цели",
    category: "ПЛАНИРОВАНИЕ",
    icon: "🎯",
    time: 5,
    points: 10,
    free: true,
    content: [
      "Финансовая цель — это конкретный результат, которого человек хочет достичь с помощью денег.",
      "Хорошая цель имеет сумму, срок и понятный план накопления.",
      "Большую цель можно разделить на несколько небольших этапов."
    ],
    example: "Цель — накопить 30 000 ₸ за 6 месяцев. Для этого нужно откладывать в среднем 5 000 ₸ в месяц.",
    question: "Что делает финансовую цель понятной?",
    answers: [
      "Конкретная сумма и срок",
      "Отсутствие плана",
      "Покупки без расчётов"
    ],
    correct: 0,
    explanation: "Верно! Сумма и срок помогают составить план."
  },
  {
    title: "Импульсивные покупки",
    desc: "Как принимать обдуманные решения",
    category: "РАСХОДЫ",
    icon: "🛍️",
    time: 5,
    points: 10,
    free: true,
    content: [
      "Импульсивная покупка — это покупка, которую человек совершает спонтанно, без предварительного планирования.",
      "Реклама, скидки и эмоции могут влиять на решение о покупке.",
      "Полезно сравнивать варианты и давать себе время подумать."
    ],
    example: "Ты увидел скидку на наушники. Перед покупкой стоит проверить, нужны ли они сейчас и соответствует ли цена бюджету.",
    question: "Что помогает избежать импульсивных покупок?",
    answers: [
      "Покупать всё по скидке",
      "Заранее планировать покупки",
      "Не проверять цену"
    ],
    correct: 1,
    explanation: "Правильно! Планирование помогает принимать более осознанные решения."
  },
  {
    title: "Потребности и желания",
    desc: "Учимся отличать необходимое от необязательного",
    category: "ОСНОВЫ",
    icon: "🧠",
    time: 5,
    points: 10,
    free: true,
    content: [
      "Потребности — это то, что необходимо человеку для повседневной жизни: питание, одежда, жильё и образование.",
      "Желания — это дополнительные покупки, которые могут сделать жизнь приятнее, но не являются обязательными.",
      "Умение различать потребности и желания помогает принимать осознанные решения."
    ],
    example: "Тебе нужны школьные принадлежности, но хочется купить новую игру. Сначала разумно выделить деньги на необходимые вещи.",
    question: "Что относится к необходимым потребностям?",
    answers: [
      "Покупка новой игровой консоли",
      "Школьные принадлежности для учёбы",
      "Дорогие аксессуары"
    ],
    correct: 1,
    explanation: "Верно! Школьные принадлежности могут быть необходимы для обучения."
  },
  {
    title: "Финансовая подушка",
    desc: "Зачем нужен резерв на непредвиденные ситуации",
    category: "НАКОПЛЕНИЯ",
    icon: "🧰",
    time: 6,
    points: 10,
    free: true,
    content: [
      "Финансовая подушка — это резерв денег на непредвиденные расходы.",
      "Она может помочь при временном снижении доходов или срочной покупке необходимых вещей.",
      "Резерв можно формировать постепенно, откладывая небольшие суммы."
    ],
    example: "Если есть резерв 20 000 ₸, он может помочь оплатить неожиданную необходимую покупку.",
    question: "Для чего нужна финансовая подушка?",
    answers: [
      "Для ежедневных развлечений",
      "Для непредвиденных расходов",
      "Чтобы покупать всё подряд"
    ],
    correct: 1,
    explanation: "Правильно! Финансовый резерв помогает справляться с неожиданными расходами."
  },
  {
    title: "Инфляция",
    desc: "Почему меняется покупательная способность денег",
    category: "ЭКОНОМИКА",
    icon: "📉",
    time: 7,
    points: 10,
    free: true,
    content: [
      "Инфляция — это общий рост цен на товары и услуги в экономике.",
      "Когда цены растут, на одну и ту же сумму денег можно купить меньше товаров и услуг.",
      "Инфляция влияет на сбережения, расходы и финансовое планирование."
    ],
    example: "Если товар стоил 5 000 ₸, а теперь стоит 5 500 ₸, его цена выросла на 10%.",
    question: "Что происходит с покупательной способностью денег при инфляции?",
    answers: [
      "Она всегда увеличивается",
      "Она может снижаться",
      "Она всегда остаётся одинаковой"
    ],
    correct: 1,
    explanation: "Верно! При росте общего уровня цен покупательная способность денег снижается."
  },
  {
    title: "Безналичные платежи",
    desc: "Как работают современные способы оплаты",
    category: "БАНКИ",
    icon: "📱",
    time: 6,
    points: 10,
    free: true,
    content: [
      "Безналичная оплата позволяет оплачивать покупки без бумажных денег.",
      "К таким способам относятся банковские карты, QR-коды и электронные переводы.",
      "Перед подтверждением платежа важно проверять сумму и получателя."
    ],
    example: "При оплате через QR-код проверь название получателя и сумму перед подтверждением.",
    question: "Что нужно проверить перед переводом?",
    answers: [
      "Только цвет приложения",
      "Получателя и сумму",
      "Количество контактов"
    ],
    correct: 1,
    explanation: "Правильно! Проверка получателя и суммы помогает избежать ошибочных переводов."
  },
  {
    title: "Как работают банки",
    desc: "Основные функции банков",
    category: "БАНКИ",
    icon: "🏦",
    time: 7,
    points: 15,
    free: false,
    content: [
      "Банк — это финансовая организация, которая предоставляет различные услуги клиентам.",
      "Банки принимают вклады, проводят платежи и могут выдавать кредиты.",
      "Банки также помогают хранить деньги и управлять счетами."
    ],
    example: "Человек открывает счёт в банке, получает карту и использует её для оплаты покупок.",
    question: "Какая услуга относится к банковским?",
    answers: [
      "Выдача кредитов",
      "Производство одежды",
      "Строительство дорог"
    ],
    correct: 0,
    explanation: "Верно! Выдача кредитов является одной из банковских услуг."
  },
  {
    title: "Кредиты и проценты",
    desc: "Понимаем стоимость заёмных денег",
    category: "КРЕДИТЫ",
    icon: "📃",
    time: 7,
    points: 15,
    free: false,
    content: [
      "Кредит — это деньги, которые банк или другая организация предоставляет заёмщику на определённых условиях.",
      "Проценты — это плата за пользование заёмными деньгами.",
      "Перед заключением договора важно изучить полную стоимость кредита, сроки и условия возврата."
    ],
    example: "Если человек берёт кредит, ему нужно вернуть основную сумму и предусмотренные договором проценты.",
    question: "Что нужно учитывать перед оформлением кредита?",
    answers: [
      "Только размер ежемесячного платежа",
      "Полную стоимость, сроки и условия",
      "Только рекламу банка"
    ],
    correct: 1,
    explanation: "Правильно! Важно понимать все условия кредитного договора."
  },
  {
    title: "Сложный процент",
    desc: "Как проценты могут начисляться на проценты",
    category: "ИНВЕСТИЦИИ",
    icon: "📈",
    time: 8,
    points: 15,
    free: false,
    content: [
      "Сложный процент — это начисление процентов не только на первоначальную сумму, но и на ранее начисленные проценты.",
      "Со временем эффект сложного процента может усиливаться.",
      "Результат зависит от ставки, времени и условий начисления."
    ],
    example: "Если сумма растёт и начисленные проценты остаются на счёте, в следующий период проценты могут начисляться уже на увеличенную сумму.",
    question: "Что отличает сложный процент?",
    answers: [
      "Проценты начисляются только один раз",
      "Проценты могут начисляться на ранее полученные проценты",
      "Сумма всегда уменьшается"
    ],
    correct: 1,
    explanation: "Верно! Это основная особенность сложного процента."
  },
  {
    title: "Акции и облигации",
    desc: "Два распространённых финансовых инструмента",
    category: "ИНВЕСТИЦИИ",
    icon: "📊",
    time: 8,
    points: 15,
    free: false,
    content: [
      "Акция — ценная бумага, которая может давать долю владения в компании.",
      "Облигация — долговая ценная бумага: её эмитент обязуется выплачивать доход и вернуть долг на установленных условиях.",
      "Оба инструмента имеют риски. Их стоимость и доходность не гарантированы."
    ],
    example: "Покупатель акции становится владельцем небольшой доли компании, а покупатель облигации фактически предоставляет деньги в долг её эмитенту.",
    question: "Что представляет собой акция?",
    answers: [
      "Долю владения в компании",
      "Обычный банковский перевод",
      "Договор аренды"
    ],
    correct: 0,
    explanation: "Правильно! Акция может подтверждать долю владения в компании."
  },
  {
    title: "Диверсификация инвестиций",
    desc: "Почему не стоит зависеть от одного актива",
    category: "ИНВЕСТИЦИИ",
    icon: "🧩",
    time: 8,
    points: 15,
    free: false,
    content: [
      "Диверсификация — это распределение вложений между разными активами.",
      "Её задача — снизить зависимость общего результата от одного актива или компании.",
      "Диверсификация не устраняет все риски: разные активы могут одновременно терять стоимость."
    ],
    example: "Портфель может включать активы разных компаний и облигации. Проблемы одной компании не обязательно одинаково повлияют на все остальные активы.",
    question: "Для чего нужна диверсификация?",
    answers: [
      "Чтобы полностью исключить риски",
      "Чтобы распределить риски",
      "Чтобы гарантировать прибыль"
    ],
    correct: 1,
    explanation: "Верно! Диверсификация помогает не зависеть только от одного вложения."
  },
  {
    title: "Доходность и инвестиционные риски",
    desc: "Изучаем связь между риском и потенциальной прибылью",
    category: "ИНВЕСТИЦИИ",
    icon: "⚖️",
    time: 8,
    points: 15,
    free: false,
    content: [
      "Доходность показывает, насколько изменяется стоимость вложения или какой доход оно приносит за определённый период.",
      "Риск — это вероятность того, что фактический результат окажется хуже ожидаемого.",
      "Важно учитывать не только потенциальную прибыль, но и возможные потери и сроки."
    ],
    example: "Два актива могут иметь разную ожидаемую доходность и разный уровень риска. Более высокая ожидаемая доходность не означает гарантированную прибыль.",
    question: "Что важно учитывать при оценке инвестиции?",
    answers: [
      "Только обещанную доходность",
      "Доходность, риски и срок",
      "Только популярность актива"
    ],
    correct: 1,
    explanation: "Правильно! Нужно оценивать несколько факторов."
  },
  {
    title: "Дивиденды",
    desc: "Как компании могут распределять прибыль",
    category: "ИНВЕСТИЦИИ",
    icon: "💵",
    time: 7,
    points: 15,
    free: false,
    content: [
      "Дивиденды — это часть прибыли компании, которую она может распределять между акционерами.",
      "Не каждая компания выплачивает дивиденды. Некоторые направляют прибыль на развитие бизнеса.",
      "Размер и регулярность выплат могут меняться. Получение дивидендов не гарантировано."
    ],
    example: "Если объявлен дивиденд 100 ₸ на акцию, владелец 5 подходящих акций может получить 500 ₸ до возможных налогов.",
    question: "Что такое дивиденды?",
    answers: [
      "Часть прибыли компании, распределяемая акционерам",
      "Обязательный банковский платёж",
      "Сумма кредита"
    ],
    correct: 0,
    explanation: "Верно! Дивиденды — один из возможных способов получения дохода акционером."
  },
  {
    title: "Валюты и обменный курс",
    desc: "Разбираемся в курсах валют и валютных рисках",
    category: "ЭКОНОМИКА",
    icon: "🌍",
    time: 7,
    points: 15,
    free: false,
    content: [
      "Обменный курс показывает, сколько единиц одной валюты можно получить за другую валюту.",
      "Курс может меняться под влиянием спроса и предложения, инфляции и экономических событий.",
      "Изменение курса может повлиять на стоимость покупок и сбережений в разных валютах."
    ],
    example: "Если условный курс составляет 500 ₸ за 1 доллар, то 10 долларов соответствуют 5 000 ₸ без учёта комиссий.",
    question: "Что показывает обменный курс?",
    answers: [
      "Стоимость товара в магазине",
      "Соотношение стоимости двух валют",
      "Размер банковского кредита"
    ],
    correct: 1,
    explanation: "Правильно! Обменный курс показывает соотношение стоимости разных валют."
  },
  {
    title: "Налоги и государственный бюджет",
    desc: "Знакомимся с основами налоговой системы",
    category: "ЭКОНОМИКА",
    icon: "🏛️",
    time: 8,
    points: 15,
    free: false,
    content: [
      "Налоги — обязательные платежи, которые физические лица и организации уплачивают государству в соответствии с законом.",
      "Налоговые поступления помогают финансировать общественные услуги и инфраструктуру.",
      "Государственный бюджет отражает доходы и расходы государства."
    ],
    example: "Налоговые поступления могут направляться на финансирование школ, больниц и дорог.",
    question: "Для чего государство собирает налоги?",
    answers: [
      "Для финансирования общественных услуг",
      "Только для частных покупок",
      "Чтобы отменить бюджет"
    ],
    correct: 0,
    explanation: "Верно! Налоги являются одним из источников государственных доходов."
  },
  {
    title: "Финансовое планирование",
    desc: "Создаём долгосрочный финансовый план",
    category: "ПЛАНИРОВАНИЕ",
    icon: "🗓️",
    time: 8,
    points: 15,
    free: false,
    content: [
      "Финансовое планирование — это постановка денежных целей и разработка способов их достижения.",
      "План может включать бюджет, накопления, крупные покупки и оценку возможных рисков.",
      "Финансовый план нужно периодически пересматривать при изменении обстоятельств."
    ],
    example: "Если планируется покупка ноутбука через год, можно заранее определить стоимость, срок и сумму регулярных накоплений.",
    question: "Что является частью финансового планирования?",
    answers: [
      "Только спонтанные покупки",
      "Цели, бюджет и сроки",
      "Отказ от учёта расходов"
    ],
    correct: 1,
    explanation: "Правильно! Финансовый план связывает цели, бюджет и сроки."
  }
];

// ---------- СОСТОЯНИЕ ПРИЛОЖЕНИЯ ----------

const defaultState = {
  expenses: [
    {
      id: 1,
      title: "Обед",
      amount: 2500,
      category: "Еда",
      date: localDate(0)
    },
    {
      id: 2,
      title: "Транспорт",
      amount: 500,
      category: "Транспорт",
      date: localDate(1)
    },
    {
      id: 3,
      title: "Книга",
      amount: 3500,
      category: "Образование",
      date: localDate(2)
    }
  ],
  goals: [
    {
      id: 1,
      title: "Новый ноутбук",
      target: 300000,
      saved: 50000
    }
  ],
  completed: [0, 1, 2],
  points: 30,
  premium: false
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return structuredClone(defaultState);
    }

    const parsed = JSON.parse(saved);

    return {
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
      completed: Array.isArray(parsed.completed)
        ? parsed.completed.filter(index =>
            Number.isInteger(index) &&
            index >= 0 &&
            index < lessons.length
          )
        : [],
      points: Number(parsed.points) || 0,
      premium: Boolean(parsed.premium)
    };
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
    return structuredClone(defaultState);
  }
}

let state = loadState();
let currentFilter = "all";
let currentLessonIndex = null;
let expenseChart = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ---------- УВЕДОМЛЕНИЯ ----------

function showToast(message) {
  const toast = getElement("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ---------- НАВИГАЦИЯ ----------

function openPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === `page-${pageName}`);
  });

  document.querySelectorAll("[data-page]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageName
    );
  });

  if (pageName === "analytics") {
    renderChart();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");

  if (pageButton) {
    openPage(pageButton.dataset.page);
  }
});

// ---------- РАСХОДЫ ----------

function getTotalExpenses() {
  return state.expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );
}

function getTodayExpenses() {
  return state.expenses
    .filter(expense => expense.date === localDate())
    .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
}

function renderExpenseList() {
  const list = getElement("expense-list");
  const homeList = getElement("home-expenses");

  const sorted = [...state.expenses].sort((a, b) =>
    String(b.date).localeCompare(String(a.date))
  );

  const html = sorted.length
    ? sorted.map(expense => `
        <article class="expense-item">
          <div class="icon-tile">${getCategoryIcon(expense.category)}</div>
          <div class="grow">
            <b>${escapeHTML(expense.title)}</b>
            <p>${escapeHTML(expense.category)} · ${escapeHTML(expense.date)}</p>
          </div>
          <strong>${formatMoney(expense.amount)}</strong>
          <button class="delete-button" data-delete-expense="${expense.id}" aria-label="Удалить">×</button>
        </article>
      `).join("")
    : `<p class="empty-message">Пока расходов нет. Добавь первый расход!</p>`;

  if (list) list.innerHTML = html;

  if (homeList) {
    homeList.innerHTML = sorted.length
      ? sorted.slice(0, 3).map(expense => `
          <article class="expense-item">
            <div class="icon-tile">${getCategoryIcon(expense.category)}</div>
            <div class="grow">
              <b>${escapeHTML(expense.title)}</b>
              <p>${escapeHTML(expense.category)}</p>
            </div>
            <strong>${formatMoney(expense.amount)}</strong>
          </article>
        `).join("")
      : `<p class="empty-message">Добавь свой первый расход.</p>`;
  }
}

function getCategoryIcon(category) {
  const icons = {
    "Еда": "🍔",
    "Транспорт": "🚌",
    "Развлечения": "🎮",
    "Покупки": "🛍️",
    "Образование": "📚",
    "Другое": "📦"
  };

  return icons[category] || "💳";
}

function renderExpenseTotals() {
  const total = formatMoney(getTotalExpenses());
  const today = formatMoney(getTodayExpenses());

  if (getElement("today-total")) {
    getElement("today-total").textContent = today;
  }

  if (getElement("all-expenses-total")) {
    getElement("all-expenses-total").textContent = total;
  }

  if (getElement("analytics-total")) {
    getElement("analytics-total").textContent = total;
  }
}

function openDialog(id) {
  const dialog = getElement(id);
  if (dialog && typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

function closeDialog(id) {
  const dialog = getElement(id);
  if (dialog) dialog.close();
}

getElement("open-expense-form")?.addEventListener("click", () => {
  const dateInput = document.querySelector('#expense-form [name="date"]');
  if (dateInput) dateInput.value = localDate();

  openDialog("expense-dialog");
});

getElement("expense-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const title = String(data.get("title") || "").trim();
  const amount = Number(data.get("amount"));
  const category = String(data.get("category") || "Другое");
  const date = String(data.get("date") || localDate());

  if (!title || !Number.isFinite(amount) || amount <= 0) {
    showToast("Проверь название и сумму.");
    return;
  }

  state.expenses.push({
    id: Date.now(),
    title,
    amount,
    category,
    date
  });

  saveState();
  renderAll();

  form.reset();
  closeDialog("expense-dialog");
  showToast("Расход добавлен!");
});

document.addEventListener("click", event => {
  const deleteButton = event.target.closest("[data-delete-expense]");

  if (!deleteButton) return;

  const id = Number(deleteButton.dataset.deleteExpense);

  state.expenses = state.expenses.filter(expense => expense.id !== id);

  saveState();
  renderAll();
  showToast("Расход удалён.");
});

// ---------- ЦЕЛИ ----------

function renderGoals() {
  const list = getElement("goal-list");
  const homeList = getElement("home-goals");

  const createGoalHTML = goal => {
    const target = Math.max(0, Number(goal.target) || 0);
    const saved = Math.max(0, Number(goal.saved) || 0);
    const percent = target > 0
      ? Math.min(100, Math.round(saved / target * 100))
      : 0;

    return `
      <article class="goal-card">
        <div class="goal-top">
          <div class="icon-tile">🎯</div>
          <div class="grow">
            <b>${escapeHTML(goal.title)}</b>
            <p>${formatMoney(saved)} из ${formatMoney(target)}</p>
          </div>
          <strong>${percent}%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>
        <div class="goal-actions">
          <button class="text-button" data-add-savings="${goal.id}">＋ Пополнить</button>
          <button class="delete-button" data-delete-goal="${goal.id}">Удалить</button>
        </div>
      </article>
    `;
  };

  if (list) {
    list.innerHTML = state.goals.length
      ? state.goals.map(createGoalHTML).join("")
      : `<p class="empty-message">У тебя пока нет целей. Создай первую!</p>`;
  }

  if (homeList) {
    homeList.innerHTML = state.goals.length
      ? state.goals.slice(0, 2).map(createGoalHTML).join("")
      : `<p class="empty-message">Добавь свою первую финансовую цель.</p>`;
  }

  if (getElement("goal-count")) {
    getElement("goal-count").textContent = state.goals.length;
  }
}

getElement("open-goal-form")?.addEventListener("click", () => {
  openDialog("goal-dialog");
});

getElement("goal-form")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const title = String(data.get("title") || "").trim();
  const target = Number(data.get("target"));
  const saved = Number(data.get("saved")) || 0;

  if (!title || !Number.isFinite(target) || target <= 0 || saved < 0) {
    showToast("Проверь данные цели.");
    return;
  }

  state.goals.push({
    id: Date.now(),
    title,
    target,
    saved
  });

  saveState();
  renderAll();

  form.reset();
  closeDialog("goal-dialog");
  showToast("Цель создана!");
});

document.addEventListener("click", event => {
  const deleteButton = event.target.closest("[data-delete-goal]");
  const addButton = event.target.closest("[data-add-savings]");

  if (deleteButton) {
    const id = Number(deleteButton.dataset.deleteGoal);

    state.goals = state.goals.filter(goal => goal.id !== id);

    saveState();
    renderAll();
    showToast("Цель удалена.");
  }

  if (addButton) {
    const id = Number(addButton.dataset.addSavings);
    const goal = state.goals.find(item => item.id === id);

    if (!goal) return;

    const amount = Number(prompt("Сколько добавить к накоплениям?"));

    if (!Number.isFinite(amount) || amount <= 0) {
      showToast("Введи корректную сумму.");
      return;
    }

    goal.saved += amount;

    saveState();
    renderAll();
    showToast("Накопления обновлены!");
  }
});

// ---------- АНАЛИТИКА ----------

function getCategoryTotals() {
  const totals = {};

  state.expenses.forEach(expense => {
    const category = expense.category || "Другое";
    totals[category] = (totals[category] || 0) + Number(expense.amount || 0);
  });

  return totals;
}

function renderCategories() {
  const container = getElement("category-list");
  if (!container) return;

  const totals = getCategoryTotals();

  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  container.innerHTML = entries.length
    ? entries.map(([category, amount]) => `
        <article class="expense-item">
          <div class="icon-tile">${getCategoryIcon(category)}</div>
          <div class="grow"><b>${escapeHTML(category)}</b></div>
          <strong>${formatMoney(amount)}</strong>
        </article>
      `).join("")
    : `<p class="empty-message">Добавь расходы, чтобы увидеть аналитику.</p>`;
}

function renderChart() {
  const canvas = getElement("expense-chart");

  if (!canvas || typeof Chart === "undefined") return;

  const totals = getCategoryTotals();
  const labels = Object.keys(totals);
  const values = Object.values(totals);

  if (expenseChart) {
    expenseChart.destroy();
    expenseChart = null;
  }

  if (!labels.length) {
    return;
  }

  expenseChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: [
          "#4f7cff",
          "#26c6a6",
          "#ff9f43",
          "#a78bfa",
          "#f472b6",
          "#94a3b8"
        ],
        borderWidth: 2,
        borderColor: "#ffffff"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}

// ---------- УРОКИ ----------

function renderLessons() {
  const list = getElement("lesson-list");
  const premiumList = getElement("premium-lessons");

  const filtered = lessons
    .map((lesson, index) => ({ ...lesson, index }))
    .filter(lesson => {
      if (currentFilter === "free") return lesson.free;
      if (currentFilter === "premium") return !lesson.free;
      if (currentFilter === "done") return state.completed.includes(lesson.index);
      return true;
    });

  if (list) {
    list.innerHTML = filtered.map(lesson => {
      const done = state.completed.includes(lesson.index);
      const locked = !lesson.free && !state.premium;

      return `
        <article class="lesson-card">
          <div class="icon-tile">${lesson.icon}</div>
          <div class="grow">
            <b>${escapeHTML(lesson.title)}</b>
            <p>${escapeHTML(lesson.desc)}</p>
            <small>${lesson.time} мин · ${lesson.points} очков · ${lesson.free ? "Бесплатно" : "Premium"}</small>
          </div>
          <button
            class="round-check"
            data-open-lesson="${lesson.index}"
            ${locked ? 'aria-label="Открыть Premium"' : ""}
          >${done ? "✓" : locked ? "🔒" : "→"}</button>
        </article>
      `;
    }).join("") || `<p class="empty-message">Здесь пока нет уроков.</p>`;
  }

  if (premiumList) {
    premiumList.innerHTML = lessons
      .map((lesson, index) => ({ ...lesson, index }))
      .filter(lesson => !lesson.free)
      .map(lesson => `
        <article class="lesson-card">
          <div class="icon-tile">${lesson.icon}</div>
          <div class="grow">
            <b>${escapeHTML(lesson.title)}</b>
            <p>${escapeHTML(lesson.desc)}</p>
          </div>
          <span>${state.premium ? "✓" : "🔒"}</span>
        </article>
      `).join("");
  }

  const progress = `${state.completed.length}/${lessons.length}`;

  if (getElement("lesson-progress")) {
    getElement("lesson-progress").textContent = progress;
  }

  if (getElement("lesson-points")) {
    getElement("lesson-points").textContent = state.points;
  }

  if (getElement("points")) {
    getElement("points").textContent = state.points;
  }

  const lessonHero = document.querySelector("#page-lessons .page-hero p");

  if (lessonHero) {
    lessonHero.innerHTML = `${state.completed.length} пройдено · <span id="lesson-points">${state.points}</span> очков · 10 бесплатных`;
  }

  const premiumDescription = document.querySelector("#page-premium .price-card p");

  if (premiumDescription) {
    premiumDescription.textContent =
      "Полный доступ ко всем 20 урокам, стратегиям и инструментам финансовой грамотности.";
  }

  const premiumButton = getElement("premium-demo");

  if (premiumButton) {
    premiumButton.textContent = state.premium
      ? "Premium активирован ✓"
      : "Попробовать Premium";
  }
}

// ---------- ОКНО УРОКА ----------

function createLessonModal() {
  if (getElement("lesson-modal")) return;

  const style = document.createElement("style");

  style.textContent = `
    #lesson-modal {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(15, 23, 42, .65);
      overflow-y: auto;
    }

    #lesson-modal.open {
      display: flex;
    }

    .lesson-modal-box {
      background: white;
      color: #172033;
      width: min(650px, 100%);
      max-height: 90vh;
      overflow-y: auto;
      border-radius: 22px;
      padding: 26px;
      box-shadow: 0 20px 70px rgba(0,0,0,.2);
    }

    .lesson-modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 15px;
      margin-bottom: 20px;
    }

    .lesson-modal-head h2 {
      margin: 0;
      font-size: 23px;
    }

    .lesson-modal-close {
      border: 0;
      background: #f1f5f9;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      font-size: 25px;
      cursor: pointer;
    }

    .lesson-modal-content {
      line-height: 1.7;
      color: #475569;
    }

    .lesson-modal-example {
      padding: 15px;
      background: #eff6ff;
      border-radius: 13px;
      margin: 18px 0;
      color: #1e40af;
    }

    .lesson-question {
      color: #172033;
      font-size: 18px;
      font-weight: 700;
      margin: 22px 0 12px;
    }

    .lesson-answer {
      display: block;
      width: 100%;
      text-align: left;
      padding: 13px 15px;
      border: 1px solid #dbe3ef;
      background: white;
      border-radius: 12px;
      margin: 9px 0;
      cursor: pointer;
      color: #172033;
      font-size: 15px;
    }

    .lesson-answer:hover {
      background: #eff6ff;
      border-color: #4f7cff;
    }

    .lesson-answer:disabled {
      cursor: default;
      opacity: 1;
    }

    .lesson-feedback {
      margin-top: 15px;
      padding: 13px;
      border-radius: 12px;
      display: none;
      line-height: 1.5;
    }

    .lesson-feedback.success {
      display: block;
      background: #dcfce7;
      color: #166534;
    }

    .lesson-feedback.error {
      display: block;
      background: #fee2e2;
      color: #991b1b;
    }

    .lesson-modal-action {
      width: 100%;
      margin-top: 18px;
      padding: 14px;
      border: 0;
      border-radius: 12px;
      background: #4f7cff;
      color: white;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
  `;

  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "lesson-modal";

  modal.innerHTML = `
    <div class="lesson-modal-box">
      <div class="lesson-modal-head">
        <h2 id="lesson-modal-title">Урок</h2>
        <button class="lesson-modal-close" id="lesson-modal-close">×</button>
      </div>
      <div id="lesson-modal-content" class="lesson-modal-content"></div>
      <div id="lesson-modal-quiz"></div>
      <div id="lesson-feedback" class="lesson-feedback"></div>
      <button id="lesson-modal-action" class="lesson-modal-action" style="display:none">
        Продолжить
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  getElement("lesson-modal-close").addEventListener("click", closeLessonModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeLessonModal();
  });
}

function openLesson(index) {
  const lesson = lessons[index];

  if (!lesson) return;

  if (!lesson.free && !state.premium) {
    showToast("Этот урок доступен в Premium.");
    openPage("premium");
    return;
  }

  currentLessonIndex = index;
  createLessonModal();

  const done = state.completed.includes(index);

  getElement("lesson-modal-title").textContent = lesson.title;

  getElement("lesson-modal-content").innerHTML = `
    <p><b>${escapeHTML(lesson.category)}</b> · ${lesson.time} минут</p>
    ${lesson.content.map(text => `<p>${escapeHTML(text)}</p>`).join("")}
    <div class="lesson-modal-example">
      <b>💡 Пример:</b><br>
      ${escapeHTML(lesson.example)}
    </div>
    ${done ? "<p>✓ Этот урок уже пройден. Можешь повторить тест.</p>" : ""}
  `;

  getElement("lesson-modal-quiz").innerHTML = `
    <div class="lesson-question">${escapeHTML(lesson.question)}</div>
    ${lesson.answers.map((answer, answerIndex) => `
      <button class="lesson-answer" data-answer="${answerIndex}">
        ${String.fromCharCode(65 + answerIndex)}. ${escapeHTML(answer)}
      </button>
    `).join("")}
  `;

  const feedback = getElement("lesson-feedback");
  feedback.className = "lesson-feedback";
  feedback.textContent = "";

  const action = getElement("lesson-modal-action");
  action.style.display = "none";
  action.textContent = "Продолжить";

  getElement("lesson-modal").classList.add("open");
}

function closeLessonModal() {
  getElement("lesson-modal")?.classList.remove("open");
  currentLessonIndex = null;
}

document.addEventListener("click", event => {
  const lessonButton = event.target.closest("[data-open-lesson], [data-lesson]");

  if (!lessonButton) return;

  const index = Number(
    lessonButton.dataset.openLesson ?? lessonButton.dataset.lesson
  );

  openLesson(index);
});

document.addEventListener("click", event => {
  const answerButton = event.target.closest("[data-answer]");

  if (!answerButton || currentLessonIndex === null) return;

  const lesson = lessons[currentLessonIndex];
  const selected = Number(answerButton.dataset.answer);
  const feedback = getElement("lesson-feedback");
  const action = getElement("lesson-modal-action");

  document.querySelectorAll("[data-answer]").forEach(button => {
    button.disabled = true;
  });

  if (selected === lesson.correct) {
    const alreadyCompleted = state.completed.includes(currentLessonIndex);

    if (!alreadyCompleted) {
      state.completed.push(currentLessonIndex);
      state.points += lesson.points;
      saveState();
      renderAll();
    }

    feedback.className = "lesson-feedback success";
    feedback.textContent = `✓ ${lesson.explanation}${
      alreadyCompleted ? " Ты уже получал очки за этот урок." : ` +${lesson.points} очков!`
    }`;

    action.style.display = "block";
    action.textContent = "Закончить урок";

    showToast(alreadyCompleted ? "Ответ правильный!" : `Получено ${lesson.points} очков!`);
  } else {
    feedback.className = "lesson-feedback error";
    feedback.textContent = "Пока неверно. Попробуй ещё раз!";

    document.querySelectorAll("[data-answer]").forEach(button => {
      button.disabled = false;
    });
  }
});

getElement("lesson-modal-action")?.addEventListener("click", closeLessonModal);

// ---------- ФИЛЬТРЫ УРОКОВ ----------

getElement("lesson-filters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  currentFilter = button.dataset.filter;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderLessons();
});

// ---------- PREMIUM ----------

getElement("premium-demo")?.addEventListener("click", () => {
  if (state.premium) {
    showToast("Premium уже активирован!");
    return;
  }

  const confirmed = confirm(
    "Активировать демонстрационный Premium? Это учебная функция, реальная оплата не производится."
  );

  if (!confirmed) return;

  state.premium = true;
  saveState();
  renderAll();

  showToast("Демонстрационный Premium активирован!");
});

// ---------- ЗАКРЫТИЕ ДИАЛОГОВ ----------

document.addEventListener("click", event => {
  const closeButton = event.target.closest("[data-close]");

  if (!closeButton) return;

  closeDialog(closeButton.dataset.close);
});

// ---------- ОБНОВЛЕНИЕ ВСЕГО ПРИЛОЖЕНИЯ ----------

function renderAll() {
  renderExpenseTotals();
  renderExpenseList();
  renderGoals();
  renderCategories();
  renderLessons();

  if (getElement("page-analytics")?.classList.contains("active")) {
    renderChart();
  }
}

// ---------- ЗАПУСК ----------

function initApp() {
  createLessonModal();

  renderAll();

  const dateInput = document.querySelector('#expense-form [name="date"]');

  if (dateInput && !dateInput.value) {
    dateInput.value = localDate();
  }

  console.log("MoneyWise запущен!");
  console.log(`Уроков: ${lessons.length}`);
  console.log(`Бесплатных: ${lessons.filter(lesson => lesson.free).length}`);
  console.log(`Premium: ${lessons.filter(lesson => !lesson.free).length}`);
}

document.addEventListener("DOMContentLoaded", initApp);

if (document.readyState !== "loading") {
  initApp();
}
