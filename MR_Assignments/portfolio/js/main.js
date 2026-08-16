const menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
menu?.addEventListener("click", () => nav.classList.toggle("open"));
const progress = document.querySelector(".progress");
addEventListener("scroll", () => {
  progress.style.width =
    (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100 +
    "%";
});
document.querySelector("#form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  document.querySelector("#status").textContent =
    "Form validated. Connect an email/backend service to receive submissions.";
  e.target.reset();
});
