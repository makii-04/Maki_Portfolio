(function () {
    "use strict";

    var themeKey = "portfolio-theme";
    var viewKey = "portfolio-view";
    var root = document.documentElement;
    var settingsButton = document.getElementById("settings-button");
    var settingsPanel = document.getElementById("settings-panel");
    var settingsClose = document.getElementById("settings-close");
    var menuButton = document.querySelector(".menu-button");
    var mainNav = document.getElementById("main-nav");
    var resumeButton = document.getElementById("download-resume");
    var lastFocusedElement = null;

    function setTheme(theme) {
        root.dataset.theme = theme;
        localStorage.setItem(themeKey, theme);

        document.querySelector('meta[name="theme-color"]').setAttribute(
            "content",
            theme === "dark" ? "#111827" : "#ffffff"
        );

        var selected = document.querySelector('input[name="theme"][value="' + theme + '"]');
        if (selected) {
            selected.checked = true;
        }
    }

    function setView(view) {
        root.dataset.view = view;
        localStorage.setItem(viewKey, view);

        var selected = document.querySelector('input[name="view"][value="' + view + '"]');
        if (selected) {
            selected.checked = true;
        }

        closeMobileMenu();
    }

    function openSettings() {
        lastFocusedElement = document.activeElement;
        settingsPanel.hidden = false;
        settingsButton.setAttribute("aria-expanded", "true");
        settingsClose.focus();
    }

    function closeSettings() {
        if (settingsPanel.hidden) {
            return;
        }

        settingsPanel.hidden = true;
        settingsButton.setAttribute("aria-expanded", "false");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    function closeMobileMenu() {
        if (!mainNav || !menuButton) {
            return;
        }

        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }

    settingsButton.addEventListener("click", function () {
        if (settingsPanel.hidden) {
            openSettings();
        } else {
            closeSettings();
        }
    });

    settingsClose.addEventListener("click", closeSettings);

    document.addEventListener("click", function (event) {
        if (!settingsPanel.hidden &&
            !settingsPanel.contains(event.target) &&
            !settingsButton.contains(event.target)) {
            closeSettings();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            if (!settingsPanel.hidden) {
                closeSettings();
            }
            closeMobileMenu();
        }
    });

    document.querySelectorAll('input[name="theme"]').forEach(function (input) {
        input.addEventListener("change", function () {
            setTheme(input.value);
        });
    });

    document.querySelectorAll('input[name="view"]').forEach(function (input) {
        input.addEventListener("change", function () {
            setView(input.value);
        });
    });

    menuButton.addEventListener("click", function () {
        var isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });

    resumeButton.addEventListener("click", function () {
        window.print();
    });

    setTheme(root.dataset.theme);
    setView(root.dataset.view);
})();
