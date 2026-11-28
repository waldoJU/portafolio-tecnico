(() => {
    "use strict";

    const root = document.documentElement;
    const key = "portfolio-bento-theme";

    function readTheme() {
        try {
            return localStorage.getItem(key) === "light"
                ? "light" : "dark";
        } catch {
            return "dark";
        }
    }

    let theme = readTheme();

    function applyTheme(value) {
        theme = value === "light" ? "light" : "dark";

        root.dataset.bentoTheme = theme;

        try {
            localStorage.setItem(key, theme);
        } catch {}

        const meta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (meta) {
            meta.content = theme === "dark"
                ? "#000000" : "#ffffff";
        }

        const button = document.getElementById(
            "bento-theme-toggle"
        );

        if (button) {
            button.setAttribute(
                "aria-pressed",
                String(theme === "light")
            );

            button.innerHTML = theme === "dark"
                ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg><span>Tema blanco</span>'
                : '<svg viewBox="0 0 24 24"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg><span>Tema negro</span>';
        }
    }

    applyTheme(theme);

    function init() {
        const main = document.querySelector("main");

        if (main) {
            const sections = Array.from(main.children)
                .filter(el => el.tagName === "SECTION");

            if (sections.length > 1) {
                main.classList.add("bento-layout");

                sections.forEach((section, index) => {
                    section.classList.add("bento-panel");

                    if (
                        index === 0 ||
                        index === sections.length - 1 ||
                        /proyect|academ|evidenc/i.test(section.id)
                    ) {
                        section.classList.add("bento-panel-wide");
                    }
                });
            }
        }

        const cardSelectors = [
            ".project-card",
            ".service-card",
            ".skill-card",
            ".tech-card",
            ".tool-card",
            ".academic-card",
            ".evidence-card",
            ".module-card",
            ".contact-card",
            ".stat-card"
        ];

        document.querySelectorAll(
            cardSelectors.join(",")
        ).forEach(card => {
            card.classList.add("bento-card");
        });

        if (!document.getElementById("bento-theme-toggle")) {
            const button = document.createElement("button");

            button.id = "bento-theme-toggle";
            button.type = "button";
            button.setAttribute(
                "aria-label",
                "Cambiar tema de color"
            );

            button.addEventListener("click", () => {
                applyTheme(
                    theme === "dark" ? "light" : "dark"
                );
            });

            document.body.appendChild(button);
        }

        applyTheme(theme);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
