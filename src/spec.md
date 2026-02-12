# Specification

## Summary
**Goal:** Make SYLER installable on Windows as a Progressive Web App (PWA) and use the uploaded SYLER icon for the app’s manifest icons and favicon.

**Planned changes:**
- Add a web app manifest and link it from the HTML entry point with required installability metadata.
- Add a service worker and frontend registration to provide basic offline app-shell caching and a friendly offline fallback after the first visit.
- Add static PWA icon assets (multiple sizes) and configure manifest + HTML metadata (favicon/app icons) to use them.
- Add an in-app English help section with step-by-step instructions for installing SYLER on Windows via Edge/Chrome (without claiming an EXE/MSI installer).

**User-visible outcome:** On Windows (Edge/Chrome), users will see an Install option for SYLER and can install it to run in a standalone window, with basic offline support and clear in-app installation instructions.
