# Yessica Bandara – Portfolio

A one-page, responsive portfolio. Plain HTML, CSS and JavaScript, so there's no build step.

## Files

- `index.html` – all page content
- `styles.css` – design and responsive layout
- `script.js` – career roadmap data, mobile menu, copy-email button
- `assets/` – photo and favicon
- `.nojekyll` – tells GitHub Pages to serve the files as they are

## Publish on GitHub Pages

1. Create a new public repository on GitHub. For the address `https://<username>.github.io`, name it exactly `<username>.github.io`. Any other name gives `https://<username>.github.io/<repo-name>/`.
2. Upload every file and folder in this directory to the repository's root (on GitHub: **Add file > Upload files**, then drag them in).
3. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Wait a minute or two, then open the address GitHub shows at the top of the Pages settings.

## Editing

- **Text** (experience, projects, skills): edit `index.html`.
- **Roadmap milestones**: edit the `ITEMS` list near the top of `script.js`. Each item has a `lane`, a `year`, a `title`, a `when` and a `body`. Add `bar: { start: [2025, 11], end: [2026, 5] }` for anything with real start and end months, or `planned: true` for future milestones.
- **The "Today" line**: update `TODAY` in `script.js`.
- **Photo**: replace `assets/yessica.jpg` with a square image of the same name (at least 560 × 560 px).
- **Adding a CV download**: put a PDF in `assets/` and add a link such as `<a class="btn btn-ghost" href="assets/Yessica-Bandara-CV.pdf" download>Download CV</a>` inside `.hero-actions` in `index.html`. Remove referees' contact details from the public copy first.
