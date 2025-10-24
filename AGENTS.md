# AGENTS.md - Instructions for GitHub Copilot

## Project Description
Highlight Booster is a Chrome extension that enhances the visibility of titles and highlighted elements (like the `<strong>` tag) in the summary area below Platzi class videos by directly modifying CSS on the page.

## File Structure
- `manifest.json` – Main configuration file.
- `contentScript.js` – Script that injects custom CSS styles.
- `icon48.png` and `icon128.png` – Extension icons.
- `README.md` – Documentation for human users.

## Agent Instructions
- Prioritize generating clear and modular code for `contentScript.js`.
- Use specific CSS selectors to target only the summary area below class videos.
- Ensure that styles for `<strong>` elements are much more visible, with eye-catching color and bold weight.
- Maintain consistency with the manifest V3 format in `manifest.json`.
- When providing examples or code snippets, include comments explaining the visual changes.
- For local testing, load the extension in Chrome developer mode using the project root as the source folder.

## Conventions
- All code (and comments) must be in English.
- Use modern ES6+ JavaScript.
- Avoid intrusive modifications that might break the original Platzi interface.

## Useful Commands
- To load the extension in developer mode: navigate to `chrome://extensions/`, enable "Developer mode," then click "Load unpacked" and select the project folder.
- Use Chrome devtools to debug and test injected CSS styles.

## Testing
- Visually verify that titles and `<strong>` text have the intended enhanced appearance.
- Test with different classes and videos to ensure the extension works consistently.
