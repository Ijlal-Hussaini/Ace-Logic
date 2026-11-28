# Ace Logic Pvt Ltd

Official website for **Ace Logic Pvt Ltd** (`acelogicgroup.com`) — a Rawalpindi-based BPO operating since 2020, specializing in US insurance outbound calling and live transfers.

## Structure

```text
.
├── index.html             # Main landing page
├── CNAME                  # Custom domain binding (acelogicgroup.com)
├── .nojekyll               # Serves static files directly on GitHub Pages
├── .gitignore
├── README.md
└── assets/
    ├── css/styles.css     # Theme tokens, layout, responsive styles
    ├── js/main.js         # Theme toggle, accordion, scroll spy, Apps Script form
    └── img/               # Brand mark (light/dark) and favicon
```

## Updating Content

- **Social & Indeed links:** Edit `ACE_SOCIAL` in `assets/js/main.js`.
- **Contact form endpoint:** Configured via `ACE_FORM_URL` (Google Apps Script) in `assets/js/main.js`.
- **Campaigns, hiring seats & salary:** Edit `#campaigns`, `#offer`, and `#careers` in `index.html`.

## Hosting

Deployed via **GitHub Pages** from the `main` branch (`/ (root)`) with custom domain `acelogicgroup.com`.
