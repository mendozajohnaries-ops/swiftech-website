const THEME_STORAGE_KEY = "swiftech-theme";

function getPreferredTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function updateThemeToggle(toggle, theme) {
    const isDark = theme === "dark";
    toggle.textContent = isDark ? "☀️" : "🌙";
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggle.setAttribute("aria-pressed", String(isDark));
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
        updateThemeToggle(toggle, theme);
    }
}

const savedTheme = getPreferredTheme();
setTheme(savedTheme);

const currentPage = window.location.pathname.split("/").pop().toLowerCase() || "landing.html";
document.querySelectorAll(".nav-links a, .nav-actions a").forEach((link) => {
    const linkPage = new URL(link.href, window.location.href).pathname.split("/").pop().toLowerCase();
    if (linkPage === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});

let themeToggle = document.getElementById("theme-toggle");
if (!themeToggle) {
    themeToggle = document.createElement("button");
    themeToggle.id = "theme-toggle";
    themeToggle.className = "theme-toggle";
    themeToggle.type = "button";

    const navbar = document.querySelector(".navbar");
    if (navbar) {
        const navActions = navbar.querySelector(".nav-actions");
        navbar.insertBefore(themeToggle, navActions || null);
    }
}

if (themeToggle) {
    updateThemeToggle(themeToggle, document.documentElement.dataset.theme);
    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
    });
}

const navbar = document.querySelector(".navbar");
if (navbar && themeToggle) {
    const navControls = document.createElement("div");
    navControls.className = "nav-controls";

    [
        navbar.querySelector(".nav-button"),
        themeToggle,
        navbar.querySelector(".nav-actions")
    ].forEach((control) => {
        if (control) {
            navControls.appendChild(control);
        }
    });

    navbar.appendChild(navControls);
}