import { notices as defaultNotices } from "./notices.js";

const STORAGE_KEY = "notices";
let notices;
try {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  notices = Array.isArray(stored) ? stored : defaultNotices;
} catch {
  notices = defaultNotices;
}
function saveNotices() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notices));
}

const user = JSON.parse(sessionStorage.getItem("user") || "null");

if (!user) {
  location.href = "splash.html";
} else {
  document.querySelector("#logout").addEventListener("click", () => {
    sessionStorage.removeItem("user");
    location.href = "splash.html";
  });
}

const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#mainNav");
const navOverlay = document.querySelector("#navOverlay");
const navClose = document.querySelector("#navClose");

function setSidebar(open) {
  nav.classList.toggle("open", open);
  navOverlay.classList.toggle("open", open);
  document.body.classList.toggle("nav-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setSidebar(!nav.classList.contains("open"));
});
navClose.addEventListener("click", () => setSidebar(false));
navOverlay.addEventListener("click", () => setSidebar(false));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setSidebar(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setSidebar(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) setSidebar(false);
});

const noticelist = document.querySelector("#notices");
render(notices);
function render(items) {
  noticelist.innerHTML = "";
  items.forEach((n) => {
    const article = document.createElement("article");
    article.classList.add("notice");
    noticelist.appendChild(article);

    const header = document.createElement("h2");
    header.textContent = `${n.title}`;
    article.appendChild(header);

    const meta = document.createElement("p");
    meta.classList.add("meta");
    article.appendChild(meta);

    const time = document.createElement("time");
    time.setAttribute("datetime", `${n.datetime}`);
    time.textContent = `${n.date}`;
    meta.appendChild(time);

    const span = document.createElement("span");
    span.classList.add("tag");
    span.textContent = `${n.tag}`;
    meta.appendChild(span);

    const message = document.createElement("p");
    message.textContent = `${n.message}`;
    article.appendChild(message);
  });
}

const search = document.querySelector("#search");
function renderFiltered() {
  const text = search.value.toLowerCase();
  const matches = notices.filter((n) => n.title.toLowerCase().includes(text));
  render(matches);
}
search.addEventListener("input", renderFiltered);

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  if (Number.isNaN(parsed.getTime())) {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

const noticeForm = document.querySelector("#noticeForm");
noticeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.querySelector("#title").value.trim();
  const category = document.querySelector("#category").value;
  const dateInput = document.querySelector("#date").value;
  const message = document.querySelector("#message").value.trim();

  if (!title || !message) return;

  const datetime = dateInput || new Date().toISOString().slice(0, 10);
  const tag = category.charAt(0).toUpperCase() + category.slice(1);
  const nextId = notices.reduce((max, n) => Math.max(max, n.id), 0) + 1;

  notices.unshift({
    id: nextId,
    title,
    datetime,
    date: formatDate(datetime),
    tag,
    message,
  });

  saveNotices();
  noticeForm.reset();
  renderFiltered();
});

const statusEl = document.querySelector("#status");
const postsEl = document.querySelector("#posts");
let allPosts = [];

async function loadPosts() {
  statusEl.textContent = "Loading...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error(`Server answered ${res.status}`);
    allPosts = await res.json();
    statusEl.textContent = "";
    renderpost(allPosts);
  } catch (err) {
    statusEl.textContent =
      "Sorry, the posts could not be loaded. Please try again.";
  }
}
function renderpost(posts) {
  postsEl.innerHTML = "";
  posts.slice(0, 10).forEach((p) => {
    const card = document.createElement("article");
    card.classList.add("notice");
    card.innerHTML = `<h3>${p.title}</h3><p>${p.body}</p>`;
    postsEl.appendChild(card);
  });
}

loadPosts();
