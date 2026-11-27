# JavaScript LocalStorage CRUD App

Plain HTML, CSS, and JavaScript web app implementing full **CRUD (Create, Read, Update, Delete)** operations persisted in browser `localStorage`.

## Features
- **Create:** Add records (Name, Email, Role) and persist with `JSON.stringify()`.
- **Read:** Render records dynamically into a table with live search filtering.
- **Update:** Edit any row in-place via the form and save changes back to `localStorage`.
- **Delete:** Remove single records with `.filter()` or clear all saved records.

## Files
- `index.html` — Form and records table UI.
- `style.css` — Responsive card, form, and table styles.
- `app.js` — CRUD operations, search filtering, and `localStorage` persistence.

## How to Run
Open `index.html` directly in your browser, or run:
```bash
python -m http.server 8000
```
and visit `http://localhost:8000`.
