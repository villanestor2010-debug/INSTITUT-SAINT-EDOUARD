// =========================================================
// SCRIPT PRINCIPAL UNIFIÉ — INSTITUT SAINT-ÉDOUARD
// Menu burger, Animations au défilement & Diaporama Accueil
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. GESTION DU MENU BURGER RESPONSIVE
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("active");
            const isOpen = nav.classList.contains("active");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            const icon = menuBtn.querySelector(".menu-icon");
            if (icon) icon.textContent = isOpen ? "✕" : "☰";
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                const icon = menuBtn.querySelector(".menu-icon");
                if (icon) icon.textContent = "☰";
            });
        });

        // Fermer le menu si on clique ailleurs sur la page
        document.addEventListener("click", (e) => {
            if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
                nav.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
                const icon = menuBtn.querySelector(".menu-icon");
                if (icon) icon.textContent = "☰";
            }
        });
    }

    // 2. ANIMATIONS FLUIDES AU DÉFILEMENT (EFFET EAU FRAÎCHE)
    const revealItems = document.querySelectorAll(".reveal");
    if (revealItems.length > 0 && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealItems.forEach((el) => observer.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add("visible"));
    }

    // 3. DIAPORAMA PAGE D'ACCUEIL (uniquement si présent sur la page)
    const accueil = document.getElementById("accueil");
    const subtitle = document.getElementById("slideSubtitle");
    const title = document.getElementById("slideTitle");
    const description = document.getElementById("slideDescription");
    const heroContent = document.getElementById("heroContent");
    const indicators = document.getElementById("sliderIndicators");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    if (accueil && heroContent && indicators && prevBtn && nextBtn) {
        const slides = [
            {
                image: "Images/fond.jpeg",
                subtitle: "BIENVENUE SUR NOTRE SITE OFFICIEL",
                title: "Bienvenue à l'Institut Saint-Édouard",
                description: "Un établissement engagé dans l'excellence, l'éducation et la formation de la jeunesse."
            },
            {
                image: "Images/school2.png",
                subtitle: "L'EXCELLENCE SCOLAIRE",
                title: "Construisons ensemble votre avenir",
                description: "Nous accompagnons chaque élève dans son apprentissage et son développement."
            },
            {
                image: "Images/programmes2.png",
                subtitle: "UN CADRE PROPICE À L'APPRENTISSAGE",
                title: "Apprendre dans un environnement adapté",
                description: "Un cadre éducatif qui encourage la discipline, le respect et la réussite."
            },
            {
                image: "Images/ecole4.jpeg",
                subtitle: "FORMER LES LEADERS DE DEMAIN",
                title: "L'éducation est notre priorité",
                description: "Nous préparons les jeunes à devenir des citoyens responsables et compétents."
            }
        ];

        let currentSlide = 0;

        slides.forEach((_, index) => {
            const dot = document.createElement("span");
            dot.addEventListener("click", () => showSlide(index));
            indicators.appendChild(dot);
        });

        function showSlide(index) {
            currentSlide = (index + slides.length) % slides.length;
            const slide = slides[currentSlide];
            heroContent.classList.add("changing");

            setTimeout(() => {
                accueil.style.backgroundImage = `url("${slide.image}")`;
                if (subtitle) subtitle.textContent = slide.subtitle;
                if (title) title.textContent = slide.title;
                if (description) description.textContent = slide.description;
                heroContent.classList.remove("changing");

                indicators.querySelectorAll("span").forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentSlide);
                });
            }, 300);
        }

        prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
        nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
        showSlide(0);

        setInterval(() => showSlide(currentSlide + 1), 6500);
    }
});
