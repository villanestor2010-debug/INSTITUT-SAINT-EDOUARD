// ======================================
// GESTION MENU BURGER & ANIMATIONS FLUIDES
// Pages Secondaires — Institut Saint-Édouard
// Réalisé par KREATECH
// ======================================

document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", function () {
            nav.classList.toggle("active");
            const menuOuvert = nav.classList.contains("active");
            menuBtn.setAttribute("aria-expanded", String(menuOuvert));
            const icon = menuBtn.querySelector(".menu-icon");
            if (icon) icon.textContent = menuOuvert ? "✕" : "☰";
        });

        const liens = nav.querySelectorAll("a");
        liens.forEach(function (lien) {
            lien.addEventListener("click", function () {
                nav.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                const icon = menuBtn.querySelector(".menu-icon");
                if (icon) icon.textContent = "☰";
            });
        });
    }

    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length > 0 && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        reveals.forEach((el) => observer.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }
});
