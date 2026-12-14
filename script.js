// Список работ. Чтобы добавить сайт, допишите объект в этот массив.
// badge: необязательная метка («Демо», «Концепт» и т.п.)
const projects = [
  {
    name: "Royal Snow",
    niche: "Сайт для бизнеса",
    text: "Сайт для клиента.",
    url: "https://royalsnow.ru",
    mono: "RS",
    colors: ["#1d2b4a", "#3b6fd1"],
  },
  {
    name: "Ортус",
    niche: "Стоматология, Казань",
    text: "Сначала объясняем, потом лечим. Клиника с 2006 года, КТ, хирурги, ортодонты и детские врачи.",
    url: "https://ortus-flax.vercel.app/",
    img: "assets/ortus.jpg",
    mono: "Ор",
    badge: "Концепт",
    colors: ["#0f3b3a", "#2fb5a0"],
  },
  {
    name: "Ibragimov Clinic",
    niche: "Стоматология, Москва",
    text: "Базальная имплантация, лечение под микроскопом, ортодонтия. Запись на консультацию.",
    url: "https://ibragimov-clinic.vercel.app/",
    img: "assets/ibragimov-clinic.jpg",
    mono: "IC",
    colors: ["#2a2350", "#7a62e0"],
  },
  {
    name: "WoW auto",
    niche: "Тонировка и плёнки, Марьино",
    text: "Показываем разницу плёнок до оплаты. Тонировка от 15 минут, бесплатная мойка после работ.",
    url: "https://wow-auto-kovagor.vercel.app/",
    img: "assets/wow-auto.jpg",
    mono: "W",
    colors: ["#3a1f1f", "#e0653b"],
  },
  {
    name: "МДМ-Технология",
    niche: "Производство, Москва",
    text: "Алюминиевые фермы, сцены и подъёмные системы. Собственное производство с 2004 года.",
    url: "https://mdmt.vercel.app/",
    img: "assets/mdmt.jpg",
    mono: "М",
    colors: ["#222831", "#8a94a6"],
  },
  {
    name: "Ясный приём",
    niche: "Медицинский центр",
    text: "Многопрофильный центр: кардиолог, невролог, ЛОР, УЗИ, анализы. Онлайн-запись.",
    url: "https://pravlech.vercel.app/",
    img: "assets/yasny-priem.jpg",
    mono: "Яп",
    badge: "Демо",
    colors: ["#143247", "#3aa0d8"],
  },
  {
    name: "Заводь",
    niche: "Ветклиника, Москва",
    text: "Сеть из трёх клиник с 2012 года. Круглосуточный приём, хирургия, реанимация, стационар и зоотакси.",
    url: "https://mdmtru.vercel.app/",
    img: "assets/zavod.jpg",
    mono: "З",
    badge: "Демо",
    colors: ["#1f3a33", "#5fa58e"],
  },
  {
    name: "Mirikom",
    niche: "Сервис BMW, Кунцево",
    text: "Независимый сервис BMW с 2000 года. Чиним то, что нужно, и объясняем почему.",
    url: "https://mirikom.vercel.app/",
    img: "assets/mirikom.jpg",
    mono: "Mk",
    colors: ["#1b2233", "#4f7bd9"],
  },
  {
    name: "KOVAGOR",
    niche: "Сайт моей команды",
    text: "Сайты под ключ: дизайн, анимации, разработка и запуск.",
    url: "https://kovagor.vercel.app/",
    img: "assets/kovagor.jpg",
    mono: "K",
    badge: "Команда",
    colors: ["#2b1f3d", "#c05fd1"],
  },
];

const grid = document.getElementById("projects");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

for (const p of projects) {
  const card = el("a", "project reveal");
  card.href = p.url;
  card.target = "_blank";
  card.rel = "noopener";

  const cover = el("div", "project__cover");
  cover.style.background = `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`;
  if (p.img) {
    cover.classList.add("project__cover--shot");
    const shot = el("img");
    shot.src = p.img;
    shot.alt = `Скриншот сайта «${p.name}»`;
    shot.loading = "lazy";
    cover.append(shot);
  } else {
    cover.append(el("span", "project__mono", p.mono));
  }
  if (p.badge) cover.append(el("span", "badge", p.badge));

  const body = el("div", "project__body");
  const link = el("span", "project__link");
  link.append(document.createTextNode("Открыть сайт "), el("span", "", "↗"));
  body.append(
    el("span", "project__niche", p.niche),
    el("h3", "", p.name),
    el("p", "", p.text),
    link
  );

  card.append(cover, body);
  grid.append(card);
}

// Плавное появление блоков при прокрутке
const targets = document.querySelectorAll(".reveal, .job, .card, .steps li, .stats li");
targets.forEach((t) => t.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  targets.forEach((t) => io.observe(t));
} else {
  targets.forEach((t) => t.classList.add("is-in"));
}

document.getElementById("year").textContent = new Date().getFullYear();
