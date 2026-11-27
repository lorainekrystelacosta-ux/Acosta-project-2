# Kabankalan Catholic College Inc. — Landing Page

A responsive, editorial-inspired institutional landing page for
**Kabankalan Catholic College Inc.**

- **Developer:** Loraine Krystel Acosta
- **Address:** Guanzon St., Brgy. 1, Kabankalan City, Negros Occidental
- **Phone:** +63 34 471 2574
- **Facebook:** Kabankalan Catholic College Inc. (official page name — URL not published)

## Tech Stack

- HTML5, CSS3, Bootstrap 5, Bootstrap Icons
- Vanilla JavaScript (smooth scrolling, sticky navigation, reveal animations)

## Project Structure

```
acosta-project-2/
├── index.html          # Single-page landing site
├── css/
│   └── style.css       # Custom editorial theme (terracotta / warm white / dark brown / muted sand)
├── js/
│   └── script.js       # Navigation, scrollspy, reveal animations
├── assets/
│   └── images/         # Campus imagery (placeholders — replace with official photos)
└── README.md
```

## Running Locally

Serve the folder with any static server, e.g.:

```bash
# with Python
python -m http.server 8000

# with XAMPP, open in browser via Apache
http://localhost/Acosta-project-2/
```

## GitHub Pages Deployment

The site is plain static HTML/CSS/JS with relative paths, so it deploys
directly to GitHub Pages:

1. Create a repository named `acosta-project-2` on GitHub.
2. Push this project:

   ```bash
   git remote add origin https://github.com/<username>/acosta-project-2.git
   git push -u origin main
   ```

3. In the repo, go to **Settings → Pages → Source** and choose the `main`
   branch (root folder).
4. The site will be available at `https://<username>.github.io/acosta-project-2/`.

All asset paths are relative, so no configuration changes are needed.

## Notes

- Academic programs (BSIT, BSBA, BSA) are shown as **sample entries** pending
  verification of current offerings.
- Admissions details marked "To be confirmed" are placeholders — no deadlines,
  fees, or requirements have been invented.
- The contact form is a **demonstration only** — it is not wired to a backend.
- Campus gallery images are placeholders and should be replaced with official
  KCC photography before publication.
- No Facebook URL has been fabricated; the official page name is displayed
  as text only.
