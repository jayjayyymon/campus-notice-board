import { notices } from "./notices.js";

const user = JSON.parse(sessionStorage.getItem("user") || "null");

if (!user) {
  location.href = "splash.html";
} else {
  document.querySelector("#logout").addEventListener("click", () => {
    sessionStorage.removeItem("user");
    location.href = "splash.html";
  });
}

const noticelist = document.querySelector("#notices");
render(notices);
function render(items) {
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
search.addEventListener("input", () => {
  noticelist.innerHTML = "";
  const text = search.value.toLowerCase();
  const matches = notices.filter((n) => n.title.toLowerCase().includes(text));
  render(matches);
});
