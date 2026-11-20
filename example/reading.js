(() => {
    "use strict";

    const labels = ["large", "contrast", "pause"];
    const root = document.documentElement;
    const panel = document.getElementById("preferences");

    function loadPreference(key) {
        try {
            return localStorage.getItem("reading-demo." + key) === "true";
        } catch {
            return false;
        }
    }

    function storePreference(key, value) {
        try {
            localStorage.setItem("reading-demo." + key, String(value));
        } catch {
            // The in-page setting stays available when browser storage is disabled.
        }
    }

    for (const label of labels) {
        const button = panel.querySelector('[data-preference="' + label + '"]');
        let enabled = loadPreference(label);

        function update() {
            root.toggleAttribute("data-" + label, enabled);
            button.setAttribute("aria-pressed", String(enabled));
        }

        button.addEventListener("click", () => {
            enabled = !enabled;
            update();
            storePreference(label, enabled);
        });

        update();
    }

    root.setAttribute("data-controls", "");
    panel.hidden = false;
})();
