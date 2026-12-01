import { notices } from "./notices.js";
const getUsers = () => {
  const raw = localStorage.getItem("users");
  return JSON.parse(raw) ?? [];
};

const splashScreen = document.querySelector("#splashOverlay");
splashScreen.classList.remove("hidden");
setTimeout(() => splashScreen.classList.add("hidden"), 2000);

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

const registerOverlay = document.querySelector("#register");

const regBtn = document.querySelector("#regBtn");

regBtn.addEventListener("click", () => {
  registerOverlay.classList.remove("hidden");
});

document.querySelector("#exit1").addEventListener("click", () => {
  registerOverlay.classList.add("hidden");
});

const loginOverlay = document.querySelector("#login");

const loginBtn = document.querySelector("#loginBtn");
loginBtn.addEventListener("click", () => {
  loginOverlay.classList.remove("hidden");
});

document.querySelector("#exit2").addEventListener("click", () => {
  loginOverlay.classList.add("hidden");
});

document.querySelector("#toLogin").addEventListener("click", () => {
  registerOverlay.classList.add("hidden");
  loginOverlay.classList.remove("hidden");
});

document.querySelector("#toRegister").addEventListener("click", () => {
  loginOverlay.classList.add("hidden");
  registerOverlay.classList.remove("hidden");
});

const regForm = document.querySelector("#regForm");
const regMsg = document.querySelector("#regMsg");
regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = regForm.elements;
  try {
    if (f.password.value.length < 8) throw new Error("Password too short");
    if (f.password.value !== f.confirm.value)
      throw new Error("Passwords do not match");
    const email = f.email.value.trim().toLowerCase();
    if (getUsers().some((u) => u.email === email))
      throw new Error("Email already used");
    const users = [
      ...getUsers(),
      {
        name: f.name.value,
        email,
        password: f.password.value,
      },
    ];
    localStorage.setItem("users", JSON.stringify(users));
    regForm.reset();
    registerOverlay.classList.add("hidden");
    loginOverlay.classList.remove("hidden");
  } catch (error) {
    regMsg.textContent = error.message;
  }
});

const logForm = document.querySelector("#logForm");
const logMsg = document.querySelector("#logMsg");
const logoutBtn = document.querySelector("#logoutBtn");
logForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = logForm.elements;
  const mail = f.email.value.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === mail);
  if (user?.password === f.password.value) {
    const splashScreen = document.querySelector("#splashOverlay");
    login.classList.add("hidden");
    splashScreen.classList.toggle("hidden");
    regBtn.classList.add("hidden");
    loginBtn.classList.add("hidden");
    logoutBtn.classList.remove("hidden");
    setTimeout(() => splashScreen.classList.toggle("hidden"), 2000);
  } else {
    logMsg.textContent = "Wrong email or password";
  }
});

logoutBtn.addEventListener("click", () => {
  const splashScreen = document.querySelector("#splashOverlay");
  splashScreen.classList.toggle("hidden");
  regBtn.classList.remove("hidden");
  loginBtn.classList.remove("hidden");
  logoutBtn.classList.add("hidden");
  setTimeout(() => splashScreen.classList.toggle("hidden"), 2000);
});

const root = document.documentElement;
const toggle = document.querySelector("#themeToggle");
const setTheme = (name) => {
  const dark = name === "dark";
  root.dataset.theme = name;
  toggle.textContent = dark ? "Light" : "Dark";
  localStorage.setItem("theme", name);
};
const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
const saved = localStorage.getItem("theme");
setTheme(saved ?? (systemDark ? "dark" : "light"));
toggle.onclick = () => {
  const dark = root.dataset.theme === "dark";
  setTheme(dark ? "light" : "dark");
};
//TO DO:
//Add hidden class to splash and home screen
//Hide home screen and show splash
//afterwards, show screen and hide splash after a delay
//add dark/light mode toggle
//submit
