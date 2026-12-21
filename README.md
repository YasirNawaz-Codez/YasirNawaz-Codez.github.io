# Yasir Nawaz portfolio

Personal website of Yasir Nawaz: https://yasirnawaz-codez.github.io

© 2026 Yasir Nawaz. All rights reserved. The text, photos and research descriptions on this site may not be reused without permission.

---

## What is where

| You want to change... | Edit this |
| --- | --- |
| Any text, project, job, skill or link | `content.js` |
| Your CV or resume | upload a PDF with the same name into `cv/` |
| Photos | `assets/img/` (keep the same file names, both `.jpg` and `.webp`) |
| Colours or fonts | the `:root` block at the top of `assets/css/style.css` |

You should never need to touch `assets/js/main.js` or the `.html` files.

## Edit content on GitHub (no software needed)

1. Open `content.js` in your repository on github.com.
2. Click the pencil icon, make your change, keep every comma and quote.
3. Click **Commit changes**. The live site updates in about a minute.

If the page goes blank after an edit, a comma or quote is missing near the line you changed. Open the commit history and compare, or undo the commit.

## Update your CV

1. Open the `cv` folder on GitHub, click **Add file → Upload files**.
2. Drop in your new PDF named exactly `Yasir-Nawaz-Resume.pdf` (or `Yasir-Nawaz-Academic-CV.pdf`).
3. Commit. The old file is replaced and every CV button on the site now gives the new one.

## Add a new project

In `content.js`, find `projects: [`, copy one whole `{ ... },` block, paste it where you want it to appear and change the text. `category` must be one of: Health, Vision, NLP, Data, Software.

## Add a new research study

In `content.js`, copy one study inside `research: [` and give it a new `slug`, for example `my-new-paper`. Then copy the folder `research/crisismmd` to `research/my-new-paper` and, inside its `index.html`, change `data-slug="crisismmd"` and the `canonical` link to the new slug. Add the new address to `sitemap.xml`.

## Preview on your own computer

Browsers block scripts on pages opened straight from a folder, so use a small local server:

- **VS Code:** install the "Live Server" extension, right-click `index.html`, choose **Open with Live Server**.
- **Python:** in this folder run `python -m http.server 8000` and open http://localhost:8000

## Security

The site is plain static files: no server, no database, no login and no forms, so there is nothing for an attacker to break into on the site itself. The only way to change it is to change this repository. Protect the repository:

- Two-factor authentication is on for the GitHub account.
- No collaborators have write access.
- `main` is protected against force pushes and deletion.
- **Settings → Pages → Enforce HTTPS** is on.

Built in protections:

- A Content Security Policy only allows scripts, styles, fonts and images from this site. No third-party scripts, trackers or font services.
- Fonts are hosted here (SIL Open Font License, see `assets/fonts/`).
- Content is inserted as plain text, never as HTML.
- External links open with `noopener noreferrer`.
