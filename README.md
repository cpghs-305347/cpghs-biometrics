# CPGHS TORCH-ID v2: Offline-First Smart Faculty Biometric & DTR System
**Carlos P. Garcia High School — Quezon City (Est. 1972)**

## How Offline Mode Works
1. **Zero-Internet Biometric Kiosk:** Open the web app once while connected to the internet so the Service Worker (`sw.js`) caches the app shell, CSS, school logo, and facial recognition neural network models. Afterward, the site opens and scans faces + QR badges **100% offline**.
2. **Local IndexedDB Vault:** Every faculty registration, Monday–Friday schedule, and `ARRIVAL A.M.` / `DEPARTURE P.M.` scan is saved immediately to the device's built-in `IndexedDB` database.
3. **Offline CSC Form No. 48 DTR:** The **CSC Form 48 DTR** tab computes daily undertime and generates the dual side-by-side printable DTR directly from local device storage—even when completely offline. You can also click **Export Offline Backup** to save a `.json` backup file anytime.
4. **Automatic Cloud Sync:** The moment internet connectivity returns (or when you tap **Sync Offline Item(s)**), all offline registrations and attendance timestamps automatically upload to your Google Sheet and populate your `DTR_Master_Template` tabs.
