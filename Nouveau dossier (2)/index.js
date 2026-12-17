// ======================================
// SCRIPT PRINCIPAL — INSTITUT SAINT-ÉDOUARD
// Réalisé par KREATECH
// ======================================

document.addEventListener("DOMContentLoaded", function () {
    // 1. MENU BURGER (Mobile & Tablette)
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

    // 2. DIAPORAMA HERO
    const slides = [
        {
            image: "fond.jpeg",
            subtitle: "BIENVENUE SUR NOTRE SITE OFFICIEL",
            title: "Bienvenue à l'Institut Saint-Édouard",
            description: "Un établissement engagé dans l'excellence, l'éducation et la formation de la jeunesse."
        },
        {
            image: "school2.png",
            subtitle: "L'EXCELLENCE SCOLAIRE",
            title: "Construisons ensemble votre avenir",
            description: "Nous accompagnons chaque élève dans son apprentissage et son développement."
        },
        {
            image: "programmes2.png",
            subtitle: "UN CADRE PROPICE À L'APPRENTISSAGE",
            title: "Apprendre dans un environnement adapté",
            description: "Un cadre éducatif qui encourage la discipline, le respect et la réussite."
        },
        {
            image: "ecole4.jpeg",
            subtitle: "FORMER LES LEADERS DE DEMAIN",
            title: "L'éducation est notre priorité",
            description: "Nous préparons les jeunes à devenir des citoyens responsables et compétents."
        }
    ];

    let currentSlide = 0;
    const accueil = document.getElementById("accueil");
    const subtitle = document.getElementById("slideSubtitle");
    const title = document.getElementById("slideTitle");
    const description = document.getElementById("slideDescription");
    const heroContent = document.getElementById("heroContent");
    const indicators = document.getElementById("sliderIndicators");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    function showSlide(index) {
        if (!accueil || !heroContent) return;
        currentSlide = (index + slides.length) % slides.length;
        const slide = slides[currentSlide];

        heroContent.classList.add("changing");

        setTimeout(() => {
            accueil.style.backgroundImage = `url("${slide.image}")`;
            if (subtitle) subtitle.textContent = slide.subtitle;
            if (title) title.textContent = slide.title;
            if (description) description.textContent = slide.description;

            heroContent.classList.remove("changing");

            if (indicators) {
                indicators.querySelectorAll("span").forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentSlide);
                });
            }
        }, 280);
    }

    if (indicators) {
        slides.forEach((_, index) => {
            const dot = document.createElement("span");
            dot.addEventListener("click", () => showSlide(index));
            indicators.appendChild(dot);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
    }

    if (accueil) {
        showSlide(0);
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000);
    }

    // 3. ANIMATIONS FLUIDES AU DÉFILEMENT (.reveal)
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
