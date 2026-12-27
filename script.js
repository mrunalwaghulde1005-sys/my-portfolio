
/* =========================================
   MRUNAL WAGHULDE - PERSONAL PORTFOLIO
   JavaScript Functionality
========================================= */

const navigationPages = [
    ["home", "Home", "index.html"],
    ["about", "About", "about.html"],
    ["experience", "Experience", "experience.html"],
    ["projects", "Projects", "projects.html"],
    ["education", "Education", "education.html"],
    ["certificates", "Certificates", "certificates.html"],
    ["achievements", "Achievements", "achievements.html"],
    ["contact", "Contact", "contact.html"]
];

const currentPage = document.body.dataset.page || "home";
const activePage = currentPage.startsWith("project-") ? "projects" : currentPage;
const siteHeader = document.querySelector("[data-site-header]");

if (siteHeader) {
    const links = navigationPages.map(function ([page, label, href]) {
        const active = page === activePage;
        const classes = page === "contact" ? "nav-contact" : "nav-link";
        const current = active ? ' aria-current="page"' : "";
        const arrow = page === "contact" ? " <span>↗</span>" : "";

        return `<li><a class="${classes}${active && page !== "contact" ? " active" : ""}" href="${href}"${current}>${label}${arrow}</a></li>`;
    }).join("");

    siteHeader.innerHTML = `
        <nav class="navbar container" aria-label="Main navigation">
            <a class="brand" href="index.html" aria-label="Mrunal Waghulde, home">
                <img class="brand-photo" src="assets/passport-photo.png" alt="">
                <span class="brand-name">Mrunal Waghulde</span>
            </a>
            <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nav-menu">
                <span></span><span></span><span></span>
            </button>
            <ul class="nav-menu" id="nav-menu">
                ${links}
                <li><button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch theme"><span class="theme-icon" aria-hidden="true">☾</span></button></li>
            </ul>
        </nav>`;
}

const siteFooter = document.querySelector("[data-site-footer]");

if (siteFooter) {
    siteFooter.innerHTML = `
        <div class="container footer-inner">
            <a class="brand footer-brand" href="index.html" aria-label="Mrunal Waghulde, home">
                <img class="brand-photo" src="assets/passport-photo.png" alt="">
            </a>
            <p>© <span id="year"></span> Mrunal Waghulde. Built with HTML, CSS &amp; JavaScript.</p>
            <a href="#top" class="back-top">Back to top ↑</a>
        </div>`;
}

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
        ".page-hero, .case-hero, .section-heading, .two-column, .about-story, " +
        ".experience-card, .experience-feature, .experience-detail-grid > div, " +
        ".principle-card, .project-card, .project-feature, .education-item, " +
        ".education-path-item, .education-note, .certificate-card, " +
        ".achievement-card, .achievement-detail, .technology-panel, " +
        ".skill-progress-list li, .interest-list span, .contact-panel, " +
        ".contact-page, .contact-links a, .case-overview, .case-section, " +
        ".case-facts > div, .workflow-steps > div, .project-method, " +
        ".about-next, .case-next"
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

    const pointerGlowSurfaces = document.querySelectorAll(
        ".hero, .page-hero, .case-hero"
    );

    pointerGlowSurfaces.forEach(function (surface) {
        let pointerFrame = 0;
        let pointerX = 0;
        let pointerY = 0;

        surface.addEventListener("pointermove", function (event) {
            if (event.pointerType !== "mouse") {
                return;
            }

            pointerX = event.clientX;
            pointerY = event.clientY;

            if (pointerFrame) {
                return;
            }

            pointerFrame = window.requestAnimationFrame(function () {
                const bounds = surface.getBoundingClientRect();
                const horizontalPosition =
                    Math.max(0, Math.min(100, ((pointerX - bounds.left) / bounds.width) * 100));
                const verticalPosition =
                    Math.max(0, Math.min(100, ((pointerY - bounds.top) / bounds.height) * 100));

                surface.style.setProperty("--pointer-x", `${horizontalPosition}%`);
                surface.style.setProperty("--pointer-y", `${verticalPosition}%`);
                surface.classList.add("has-pointer-glow");
                pointerFrame = 0;
            });
        });

        surface.addEventListener("pointerleave", function () {
            if (pointerFrame) {
                window.cancelAnimationFrame(pointerFrame);
                pointerFrame = 0;
            }

            surface.classList.remove("has-pointer-glow");
        });
    });

    const tiltCards = document.querySelectorAll(
        ".experience-card, .experience-feature, .principle-card, .project-card, " +
        ".project-feature, .education-item, .education-path-item, " +
        ".certificate-card, .achievement-card, .achievement-detail, " +
        ".technology-panel, .workflow-steps > div, .contact-links a"
    );

    tiltCards.forEach(function (card) {
        let pointerFrame = 0;
        let pointerX = 0;
        let pointerY = 0;

        card.addEventListener("pointermove", function (event) {
            if (event.pointerType !== "mouse") {
                return;
            }

            pointerX = event.clientX;
            pointerY = event.clientY;

            if (pointerFrame) {
                return;
            }

            pointerFrame = window.requestAnimationFrame(function () {
                const bounds = card.getBoundingClientRect();
                const horizontalPosition =
                    (pointerX - bounds.left) / bounds.width;
                const verticalPosition =
                    (pointerY - bounds.top) / bounds.height;
                const rotateY = (horizontalPosition - 0.5) * 6;
                const rotateX = (0.5 - verticalPosition) * 6;

                card.style.transform =
                    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
                pointerFrame = 0;
            });

        });

        card.addEventListener("pointerleave", function () {
            if (pointerFrame) {
                window.cancelAnimationFrame(pointerFrame);
                pointerFrame = 0;
            }

            card.style.transform = "";
        });

    });

}


