"use strict";

(() => {
    console.log("HighlightBooster content script initializing...");

    const STYLE_ID = "hb-style";

    const DEFAULT_SETTINGS = {
        enabled: true,
        colors: {
            h1: "crimson",
            h2: "crimson",
            h3: "crimson",
            h4: "crimson",
            strong: "crimson"
        }
    };

    let currentSettings = { ...DEFAULT_SETTINGS };

    // Build CSS string targeting HTML tags directly with only the color property
    function buildCssFromSettings(settings) {
        const colors = settings.colors || DEFAULT_SETTINGS.colors;
        const safe = (v) => (typeof v === "string" && v.trim() ? v.trim() : "crimson");
        return `
/* Tag color rules injected by HighlightBooster */
h1 { color: ${safe(colors.h1)} !important; }
h2 { color: ${safe(colors.h2)} !important; }
h3 { color: ${safe(colors.h3)} !important; }
h4 { color: ${safe(colors.h4)} !important; }
strong { color: ${safe(colors.strong)} !important; }
`;
    }

    // Inject or remove style tag based on enabled state
    function applyStyles() {
        const existingStyle = document.getElementById(STYLE_ID);
        if (currentSettings.enabled) {
            const css = buildCssFromSettings(currentSettings);
            if (!existingStyle) {
                const style = document.createElement("style");
                style.id = STYLE_ID;
                style.textContent = css;
                document.documentElement.appendChild(style);
                console.log("HighlightBooster styles injected");
            } else {
                existingStyle.textContent = css;
                console.log("HighlightBooster styles updated");
            }
        } else if (existingStyle) {
            existingStyle.remove();
            console.log("HighlightBooster styles removed");
        }
    }

    // No need for class toggling or observers when using direct tag selectors

    // Load settings from storage and apply
    async function loadSettings() {
        try {
            const result = await chrome.storage.sync.get(DEFAULT_SETTINGS);
            currentSettings = { ...DEFAULT_SETTINGS, ...result, colors: { ...DEFAULT_SETTINGS.colors, ...(result.colors || {}) } };
            console.log("HighlightBooster settings loaded:", currentSettings);
            applyStyles();
        } catch (error) {
            console.error("HighlightBooster: Error loading settings, using defaults:", error);
            currentSettings = { ...DEFAULT_SETTINGS };
            applyStyles();
        }
    }

    // Respond to messages from popup
    chrome.runtime.onMessage.addListener((message) => {
        if (message.type === "settingsChanged") {
            currentSettings = { ...DEFAULT_SETTINGS, ...message.settings, colors: { ...DEFAULT_SETTINGS.colors, ...(message.settings.colors || {}) } };
            console.log("HighlightBooster: Settings changed:", currentSettings);
            applyStyles();
        }
    });

    // React to storage changes (other tabs/devices)
    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "sync") return;
        if (changes.enabled) currentSettings.enabled = changes.enabled.newValue;
        if (changes.colors) currentSettings.colors = { ...DEFAULT_SETTINGS.colors, ...(changes.colors.newValue || {}) };
        applyStyles();
    });

    // Init
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            loadSettings();
        });
    } else {
        loadSettings();
    }
})();
