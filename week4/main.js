import { notices } from "./notices.js";

const section = document.querySelector("#notices");
render(notices);

function render(items) {
  section.innerHTML = "";
  items.forEach((n) => {
    const article = document.createElement("article");
    article.classList.add("notice");
    section.appendChild(article);

    //Notice Title
    const h2 = document.createElement("h2");
    h2.textContent = `${n.title}`;
    article.appendChild(h2);

    //Notice metadata
    const metadata = document.createElement("p");
    metadata.classList.add("meta");
    article.appendChild(metadata);
    const timeEl = document.createElement("time");
    timeEl.setAttribute("datetime", `${n.datetime}`);
    timeEl.textContent = `${n.date}`;
    metadata.appendChild(timeEl);
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = `${n.tag}`;
    metadata.appendChild(tag);

    //Notice Message
    const msg = document.createElement("p");
    msg.textContent = `${n.message}`;
    article.appendChild(msg);
  });
}

const search = document.querySelector("#search");
search.addEventListener("input", () => {
  const text = search.value.toLowerCase();
  const matches = notices.filter((n) => n.title.toLowerCase().includes(text));
  render(matches);
});

const screens = document.querySelectorAll(".screen");
const show = (id) => {
  screens.forEach((s) => {
    s.classList.toggle("hidden", s.id !== id);
  });
};

document.addEventListener("click", (b) => {
  const id = b.target.id;
  if (id === "regBtn") show("register");
  if (id === "loginBtn") show("login");
  if (id === "toLogin") show("login");
  if (id === "toRegister") show("register");
});
