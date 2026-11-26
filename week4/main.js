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

const regBtn = document.querySelector("#regBtn");
const regForm = document.querySelector("#registerForm");

regBtn.addEventListener("click", () => {
  regForm.style.display = "block";
});

const loginBtn = document.querySelector("#loginBtn");
const loginForm = document.querySelector("#loginForm");

loginBtn.addEventListener("click", () => {
  loginForm.style.display = "block";
});
