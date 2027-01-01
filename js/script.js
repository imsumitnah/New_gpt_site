
// ======================================
// 1. SELECT ELEMENTS
// ======================================

const navbar = document.getElementById("navbar");

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

const themeToggle = document.getElementById("themeToggle");

const navLinks = document.querySelectorAll(
    ".nav-menu a.nav-link"
);

const dropdown = document.querySelector(".nav-dropdown");

const dropdownTrigger = document.querySelector(
    ".dropdown-trigger"
);


// ======================================
// 2. MOBILE MENU
// ======================================

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// ======================================
// 3. CLOSE MOBILE MENU
// ======================================

function closeMenu() {

    navMenu.classList.remove("open");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    dropdown.classList.remove("open");

    dropdownTrigger.setAttribute("aria-expanded", "false");

}


// Close menu after clicking navigation links

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        closeMenu();

    });

});


// ======================================
// 4. DROPDOWN MENU
// ======================================

dropdownTrigger.addEventListener("click", (event) => {

    event.stopPropagation();

    const isOpen = dropdown.classList.toggle("open");

    dropdownTrigger.setAttribute("aria-expanded", isOpen);

});


// Close dropdown when clicking outside

document.addEventListener("click", (event) => {

    if (!dropdown.contains(event.target)) {

        dropdown.classList.remove("open");

        dropdownTrigger.setAttribute("aria-expanded", "false");

    }

});


// ======================================
// 5. STICKY NAVBAR
// ======================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}, { passive: true });


// ======================================
// 6. ACTIVE NAVIGATION LINK
// ======================================

const sections = document.querySelectorAll(
    "main section[id]"
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") === `#${currentId}`
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach(section => {

    observer.observe(section);

});


// ======================================
// 7. DARK MODE
// ======================================

themeToggle.addEventListener("click", () => {

    const isDark = document.body.classList.toggle("dark-mode");

    themeToggle.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("theme", isDark ? "dark" : "light");

});


// Load saved theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀";

}


// ======================================
// 8. CLOSE MENU ON ESCAPE
// ======================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// ======================================
// 9. RESET MOBILE MENU ON RESIZE
// ======================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {

        closeMenu();

    }

});

