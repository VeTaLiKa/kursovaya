const serviceInfo = {
  organization: {
    title: "Организация свадьбы",
    text: "Берём на себя весь путь подготовки: знакомство с вашей историей, разработку концепции, подбор площадки и команды, планирование бюджета, тайминг и координацию всех подрядчиков. Вы принимаете главные решения и наслаждаетесь ожиданием праздника."
  },
  decor: {
    title: "Декор и флористика",
    text: "Создаём цельный визуальный мир вашей свадьбы: от цветовой палитры и флористики до сервировки, света, текстиля и небольших деталей, которые делают пространство по-настоящему вашим."
  },
  coordination: {
    title: "Координация дня",
    text: "В день свадьбы мы следим за таймингом, встречаем подрядчиков и гостей, решаем организационные вопросы и остаёмся на связи со всеми участниками. Вы можете полностью присутствовать в своём моменте."
  }
};
const projectInfo = {
  garden: {
    title: "Садовая церемония",
    location: "ПОДМОСКОВЬЕ · ИЮНЬ 2025",
    image: "images/garden.jpg",
    description: "Тёплая загородная история среди зелени, нежной флористики и мягкого летнего света.",
    className: "image-garden"
  },
  como: {
    title: "Тишина моря",
    location: "КОМО · АВГУСТ 2025",
    image: "images/como.jpg",
    description: "Камерная свадьба на берегу озера Комо: итальянская вилла, вода, горы и ужин при свечах.",
    className: "image-como"
  },
  moscow: {
    title: "Свет и воздух",
    location: "МОСКВА · СЕНТЯБРЬ 2025",
    image: "images/moscow.jpg",
    description: "Современная городская история с панорамными окнами, лаконичным декором и естественным светом.",
    className: "image-moscow"
  }
};
const serviceModal = document.querySelector("#serviceModal");
document.querySelectorAll("[data-open-service]").forEach(btn => btn.addEventListener("click", () => {
  const item = serviceInfo[btn.dataset.openService]; document.querySelector("#modalTitle").textContent = item.title; document.querySelector("#modalText").textContent = item.text; serviceModal.showModal();
}));
const projectModal = document.querySelector("#projectModal");

document.querySelectorAll("[data-project]").forEach(card => {
  card.querySelector(".project-image").addEventListener("click", () => {
    const item = projectInfo[card.dataset.project];
    const art = document.querySelector("#modalProjectImage");

    art.className = "modal-project-image";
    art.replaceChildren();

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    art.appendChild(image);

    document.querySelector("#projectLocation").textContent = item.location;
    document.querySelector("#projectTitle").textContent = item.title;
    document.querySelector("#projectDescription").textContent = item.description;

    projectModal.showModal();
  });
});
document.querySelectorAll(".modal-close").forEach(btn => btn.addEventListener("click", () => btn.closest("dialog").close()));
document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close() }));
const toggle = document.querySelector(".menu-toggle"), nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false") }));
document.querySelector("#allProjects").addEventListener("click", () => document.querySelector(".portfolio-grid").scrollIntoView({ behavior: "smooth", block: "center" }));
document.querySelector("#modalCta").addEventListener("click", () => serviceModal.close());
