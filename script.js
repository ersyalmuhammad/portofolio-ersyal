const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");
const navLinks = document.querySelectorAll(".nav-link");
const yearTarget = document.getElementById("current-year");
if (yearTarget) {
yearTarget.textContent = String(new Date().getFullYear());
}
if (navToggle && navList) {
navToggle.addEventListener("click", () => {
navToggle.classList.toggle("open");
navList.classList.toggle("open");
});
}
navLinks.forEach(link => {
link.addEventListener("click", event => {
const hash = link.getAttribute("href");
if (!hash || !hash.startsWith("#")) {
return;
}
const target = document.querySelector(hash);
if (!target) {
return;
}
event.preventDefault();
const rect = target.getBoundingClientRect();
const scrollTop = window.scrollY || window.pageYOffset;
const offset = rect.top + scrollTop - 84;
window.scrollTo({
top: offset,
behavior: "smooth"
});
navLinks.forEach(item => item.classList.remove("active"));
link.classList.add("active");
if (navToggle && navList.classList.contains("open")) {
navToggle.classList.remove("open");
navList.classList.remove("open");
}
});
});
window.addEventListener("scroll", () => {
const sections = document.querySelectorAll("section[id]");
const scrollPosition = window.scrollY || window.pageYOffset;
sections.forEach(section => {
const rect = section.getBoundingClientRect();
const top = scrollPosition + rect.top;
const height = section.offsetHeight;
const id = section.getAttribute("id");
if (!id) {
return;
}
const inView = scrollPosition + 120 >= top && scrollPosition + 120 < top + height;
if (inView) {
navLinks.forEach(link => {
const href = link.getAttribute("href");
if (href === `#${id}`) {
link.classList.add("active");
} else {
link.classList.remove("active");
}
});
}
});
});

