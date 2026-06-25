document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");
  const dropdowns = document.querySelectorAll(".dropdown");

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navbar.classList.toggle("show");
  });

  dropdowns.forEach((drop) => {
    drop.addEventListener("click", function (e) {
      e.stopPropagation();
      this.classList.toggle("open");
    });
  });

  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && !toggleBtn.contains(e.target)) {
      dropdowns.forEach((drop) => drop.classList.remove("open"));
      navbar.classList.remove("show");
    }
  });
});
