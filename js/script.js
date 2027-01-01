
/* ======================================
   01. SELECT ELEMENTS
====================================== */

const navbar = document.getElementById("navbar");

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

const themeToggle = document.getElementById("themeToggle");

const dropdown = document.querySelector(".nav-dropdown");

const dropdownTrigger = document.querySelector(".dropdown-trigger");

const navLinks = document.querySelectorAll(".nav-menu a.nav-link");


/* ======================================
   02. MOBILE NAVIGATION
====================================== */

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


/* ======================================
   03. CLOSE MOBILE MENU
====================================== */

function closeMenu() {

    navMenu.classList.remove("open");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");

    dropdown.classList.remove("open");

    dropdownTrigger.setAttribute("aria-expanded", "false");

}

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


/* ======================================
   04. DROPDOWN MENU
====================================== */

dropdownTrigger.addEventListener("click", event => {

    event.stopPropagation();

    const isOpen = dropdown.classList.toggle("open");

    dropdownTrigger.setAttribute("aria-expanded", String(isOpen));

});

document.addEventListener("click", event => {

    if (!dropdown.contains(event.target)) {

        dropdown.classList.remove("open");

        dropdownTrigger.setAttribute("aria-expanded", "false");

    }

});


/* ======================================
   05. STICKY NAVBAR
====================================== */

function updateNavbar() {

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


/* ======================================
   06. ACTIVE NAVIGATION
====================================== */

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            navLinks.forEach(link => {

                const isActive =
                    link.getAttribute("href") === `#${currentId}`;

                link.classList.toggle("active", isActive);

            });

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);

sections.forEach(section => {

    observer.observe(section);

});


/* ======================================
   07. DARK MODE
====================================== */

function setTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    localStorage.setItem("theme", theme);

}

const savedTheme = localStorage.getItem("theme");

setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {

    const isDark = document.body.classList.contains("dark-mode");

    setTheme(isDark ? "light" : "dark");

});


/* ======================================
   08. KEYBOARD ESCAPE
====================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMenu();

    }

});


/* ======================================
   09. WINDOW RESIZE
====================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {

        closeMenu();

    }

});
