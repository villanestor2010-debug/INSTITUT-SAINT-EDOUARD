// =======================================================
// SCRIPT UNIVERSEL — INSTITUT SAINT-ÉDOUARD (Par KREATECH)
// =======================================================

document.addEventListener("DOMContentLoaded", function () {
// 1. GESTION DU MENU BURGER MOBILE
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
        nav.classList.toggle("active");
        const isOpen = nav.classList.contains("active");
        menuBtn.setAttribute("aria-expanded", isOpen);
        menuBtn.querySelector(".menu-icon").textContent = isOpen ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(function (lien) {
        lien.addEventListener("click", function () {
            nav.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.querySelector(".menu-icon").textContent = "☰";
        });
    });
}

// 2. ANIMATIONS FLUIDES AU DÉFILEMENT (IntersectionObserver)
const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );
    revealElements.forEach(function (el) {
        observer.observe(el);
    });
} else {
    revealElements.forEach(function (el) {
        el.classList.add("is-visible");
    });
}


});