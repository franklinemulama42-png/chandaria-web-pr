
// CHANDARIA INDUSTRIES
// Navigation interactions

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
const navItems = document.querySelectorAll(".nav-item");

// MOBILE MENU

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("mobile-open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// DROPDOWN MENUS

dropdownToggles.forEach((toggle) => {

    toggle.addEventListener("click", () => {

        const parent = toggle.closest(".nav-item");
        const isOpen = parent.classList.contains("open");

        navItems.forEach((item) => {
            item.classList.remove("open");

            const button = item.querySelector(".dropdown-toggle");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }
        });

        if (!isOpen) {
            parent.classList.add("open");
            toggle.setAttribute("aria-expanded", "true");
        }

    });

});

// CLOSE DROPDOWNS WHEN CLICKING OUTSIDE

document.addEventListener("click", (event) => {

    if (!event.target.closest(".nav-item")) {

        navItems.forEach((item) => {

            item.classList.remove("open");

            const button = item.querySelector(".dropdown-toggle");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }

        });

    }

});

// CLOSE MOBILE MENU AFTER NAVIGATION

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("mobile-open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        navItems.forEach((item) => {
            item.classList.remove("open");

            const button = item.querySelector(".dropdown-toggle");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }
        });

    });

});

// CLOSE MENU WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navItems.forEach((item) => {
            item.classList.remove("open");

            const button = item.querySelector(".dropdown-toggle");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }
        });

        navLinks.classList.remove("mobile-open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});
