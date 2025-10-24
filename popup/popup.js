"use strict";

const DEFAULT_COLOR = "#DC143C"; // crimson
const DEFAULT_SETTINGS = {
    enabled: true,
    colors: {
        h1: DEFAULT_COLOR,
        h2: DEFAULT_COLOR,
        h3: DEFAULT_COLOR,
        h4: DEFAULT_COLOR,
        strong: DEFAULT_COLOR
    }
};

const checkbox = document.getElementById("enableBooster");
const statusDiv = document.getElementById("status");
const colorInputs = {
    h1: document.getElementById("color-h1"),
    h2: document.getElementById("color-h2"),
    h3: document.getElementById("color-h3"),
    h4: document.getElementById("color-h4"),
    strong: document.getElementById("color-strong")
};

/**
 * Load current settings from chrome.storage.sync and update the UI
 */
async function loadSettings() {
    try {
        const result = await chrome.storage.sync.get(DEFAULT_SETTINGS);
        checkbox.checked = result.enabled;
        const colors = (result.colors || DEFAULT_SETTINGS.colors);
        for (const key of Object.keys(colorInputs)) {
            if (colorInputs[key]) colorInputs[key].value = colors[key] || DEFAULT_SETTINGS.colors[key];
        }
        console.log("Settings loaded:", result);
    } catch (error) {
        console.error("Error loading settings:", error);
        checkbox.checked = DEFAULT_SETTINGS.enabled;
        for (const key of Object.keys(colorInputs)) {
            if (colorInputs[key]) colorInputs[key].value = DEFAULT_SETTINGS.colors[key];
        }
    }
}

/**
 * Save settings to chrome.storage.sync
 */
async function saveSettings(settings) {
    try {
        await chrome.storage.sync.set(settings);
        console.log("Settings saved:", settings);
        showStatus("✓ Configuración guardada");
        
        // Notify all tabs to reload their settings
        const tabs = await chrome.tabs.query({ url: ["https://platzi.com/*", "https://www.platzi.com/*"] });
        for (const tab of tabs) {
            chrome.tabs.sendMessage(tab.id, { type: "settingsChanged", settings }).catch(() => {
                // Tab might not have content script loaded yet, ignore
            });
        }
    } catch (error) {
        console.error("Error saving settings:", error);
        showStatus("✗ Error al guardar");
    }
}

/**
 * Show temporary status message
 */
function showStatus(message) {
    statusDiv.textContent = message;
    statusDiv.classList.add("success");
    setTimeout(() => {
        statusDiv.textContent = "";
        statusDiv.classList.remove("success");
    }, 2000);
}

/**
 * Handle checkbox change
 */
checkbox.addEventListener("change", async () => {
    const existing = await chrome.storage.sync.get(DEFAULT_SETTINGS);
    const settings = {
        ...existing,
        enabled: checkbox.checked
    };
    saveSettings(settings);
});

for (const key of Object.keys(colorInputs)) {
    const input = colorInputs[key];
    if (!input) continue;
    input.addEventListener("input", async () => {
        const existing = await chrome.storage.sync.get(DEFAULT_SETTINGS);
        const colors = { ...(existing.colors || DEFAULT_SETTINGS.colors), [key]: input.value };
        const settings = { ...existing, colors };
        saveSettings(settings);
    });
}

// Load settings when popup opens
loadSettings();
