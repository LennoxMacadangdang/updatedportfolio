const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Certificate viewer
const viewer = document.querySelector("#viewer");
const viewerImg = document.querySelector("#viewer-img");
const viewerTitle = document.querySelector("#viewer-title");

document.querySelectorAll(".cert").forEach(btn => {
  btn.addEventListener("click", () => {
    viewerImg.src = btn.dataset.src;
    viewerImg.alt = btn.dataset.alt;
    viewerTitle.textContent = btn.dataset.title;
    viewer.showModal();
  });
});

// Close when clicking the backdrop
viewer.addEventListener("click", e => {
  if (e.target === viewer) viewer.close();
});
