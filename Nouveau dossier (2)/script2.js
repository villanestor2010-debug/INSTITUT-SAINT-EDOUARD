document.addEventListener("DOMContentLoaded", () => {
    // 1. MENU BURGER (Pages secondaires)
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");

    if (menuBtn && nav) {
        const toggleIcon = (open) => {
            const icon = menuBtn.querySelector(".menu-icon");
            if (icon) icon.textContent = open ? "✕" : "☰";
        };

        menuBtn.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("active");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            toggleIcon(isOpen);
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                toggleIcon(false);
            });
        });
    }

    // 2. APPARITION FLUIDE AU DÉFILEMENT (.reveal)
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
    }
});