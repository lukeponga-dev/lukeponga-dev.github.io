# Copilot instructions for `lukeponga-dev.github.io`

- Edit `site/app/` and `site/components/` for the Next.js portfolio deployed to GitHub Pages. Run `npm ci` and `npm run build` in `site/` to verify the static export.
- Edit `public/index.html` and `public/portfolio/` for the static portfolio served by Vercel and available at `/public/` on GitHub Pages. Run `python3 -m http.server 8000 --directory public` from the repository root to preview it.
- Preserve static portfolio section IDs when editing navigation. Verify that the repository browser can use `public/portfolio/repos.json` when the GitHub API is unavailable.
- The GitHub Pages workflow adds the standalone `ai/` case study and existing public downloads to the exported site. `cv/cv.html` is the source for `CV.pdf` and `public/CV.pdf`.
