# Zoey Cao Portfolio

A responsive English, Korean and Chinese portfolio. No build step or translation service is required.

## Files

- `index.html` opens the last selected language, defaulting to English.
- `en/index.html`, `ko/index.html`, `zh/index.html` contain the three editable versions.
- `styles.css` controls the shared design.
- `site.js` controls mobile navigation and language preferences.
- `.nojekyll` tells GitHub Pages to serve the files directly.

## Preview

From this folder run `python3 -m http.server 8000`, then open http://localhost:8000/. You can also open the language-specific HTML files directly.

## Publish on GitHub Pages

1. Create a public GitHub repository named `YOUR-USERNAME.github.io` for a root-level site on GitHub Free.
2. Upload the **contents** of this folder to the repository root, including the three language folders and `.nojekyll`.
3. Open Settings → Pages. Under Build and deployment choose Deploy from a branch, then `main` and `/ (root)`. Save.
4. Visit `https://YOUR-USERNAME.github.io/` after deployment. Direct links are `/en/`, `/ko/` and `/zh/`.

For a differently named repository, the site lives under `https://YOUR-USERNAME.github.io/REPOSITORY/`. Relative links support both forms.

## Edit on GitHub

Open a file in your repository, click the pencil icon, edit, and commit the changes to the publishing branch. GitHub Pages will redeploy after a successful build. Use Settings → Pages or the Actions tab to check deployment status.

Edit each language's HTML separately when updating content. For shared design changes edit `styles.css`. You can also edit files locally and push changes with Git.

## Before publishing

Confirm the name, education wording, research descriptions and experience figures. The first two experience entries are thematic summaries and still need employer names and dates if desired. Replace the contact placeholder in all three language files with your preferred professional contact details. Publish only information you are comfortable sharing publicly.

The abstract illustration is original inline SVG. No external assets or trackers are used.
