
/* =========================================
   MRUNAL WAGHULDE - PERSONAL PORTFOLIO
   JavaScript Functionality
========================================= */


/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link, .nav-contact");


/* Open and Close Mobile Menu */

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuToggle.setAttribute(
            "aria-label",
            isExpanded
                ? "Open navigation menu"
                : "Close navigation menu"
        );

        navMenu.classList.toggle("is-open", !isExpanded);

    });


    /* Close Menu After Clicking a Navigation Link */

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    /* Close Menu When Clicking Outside */

    document.addEventListener("click", function (event) {

        const clickedInsideMenu =
            navMenu.contains(event.target);

        const clickedMenuButton =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {

            navMenu.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });


    /* Close Menu Using Escape Key */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.focus();

        }

    });


    /* Close Mobile Menu When Switching to Desktop */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {

            navMenu.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


/* =========================================
   2. AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   3. ACTIVE NAVIGATION LINK
========================================= */

const allNavLinks = document.querySelectorAll(".nav-link");

allNavLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        allNavLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* =========================================
   4. LIGHT AND DARK THEME
========================================= */

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = savedTheme || "light";

function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    if (themeToggle) {

        const isDark = theme === "dark";

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀" : "☾";
        }

    }

}

applyTheme(initialTheme);

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-theme") || "light";
        const nextTheme = currentTheme === "dark" ? "light" : "dark";

        localStorage.setItem("portfolio-theme", nextTheme);
        applyTheme(nextTheme);

    });

}


/* =========================================
   5. MOTION AND INTERACTIVE EFFECTS
========================================= */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* Typing Role Animation */

const typingText = document.querySelector(".typing-text");

if (typingText && !prefersReducedMotion.matches) {

    const phrases = typingText.dataset.words.split("|");
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;

    function updateTypingText() {

        const phrase = phrases[phraseIndex];

        if (deleting) {
            characterIndex -= 1;
        } else {
            characterIndex += 1;
        }

        typingText.textContent = phrase.slice(0, characterIndex);

        if (!deleting && characterIndex === phrase.length) {
            deleting = true;
            window.setTimeout(updateTypingText, 1400);
            return;
        }

        if (deleting && characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            window.setTimeout(updateTypingText, 350);
            return;
        }

        window.setTimeout(updateTypingText, deleting ? 45 : 85);
    }

    window.setTimeout(updateTypingText, 1400);

}


/* Reveal Content as It Enters the Viewport */

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {

    const revealElements = document.querySelectorAll(
        ".section-heading, .two-column, .experience-card, .project-card, " +
        ".education-item, .certificate-card, .achievement-card, " +
        ".technology-panel, .contact-panel"
    );

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(function (element, index) {
        element.classList.add("scroll-reveal");
        element.style.setProperty(
            "--reveal-delay",
            `${(index % 4) * 70}ms`
        );
        revealObserver.observe(element);
    });

}


/* Mouse-Responsive 3D Card Tilt */

const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
);

if (finePointer.matches && !prefersReducedMotion.matches) {

    const tiltCards = document.querySelectorAll(
        ".project-card, .certificate-card, .achievement-card"
    );

    tiltCards.forEach(function (card) {

        card.addEventListener("pointermove", function (event) {

            if (event.pointerType !== "mouse") {
                return;
            }

            const bounds = card.getBoundingClientRect();
            const horizontalPosition =
                (event.clientX - bounds.left) / bounds.width;
            const verticalPosition =
                (event.clientY - bounds.top) / bounds.height;
            const rotateY = (horizontalPosition - 0.5) * 8;
            const rotateX = (0.5 - verticalPosition) * 8;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;

        });

        card.addEventListener("pointerleave", function () {
            card.style.transform = "";
        });

    });

}


