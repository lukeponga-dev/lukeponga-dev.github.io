# Luke Ponga — Portfolio

I build reliable, deterministic systems — from fleet backends in .NET to AI-assisted applications powered by Gemini. Based in Hamilton, New Zealand.

The GitHub Pages workflow builds the Next.js app in `site/` and deploys `site/out/`. It also includes the existing AI case study and public downloads. The Vercel deployment serves the static portfolio in `public/`.

To develop the GitHub Pages app locally:

```bash
cd site
npm ci
npm run dev
```

Run `npm run build` to generate the static Pages export.

## Structure

```
site/                   # Next.js portfolio source (GitHub Pages)
public/
  index.html            # Static portfolio page with public-relative paths (Vercel)
  portfolio/
    styles.css          # Shared styles
    app.js              # Featured projects, activity and repo browser
    repos.json          # Committed GitHub snapshot, used when the live API is unavailable
  CV.pdf, favicon/      # Copies served by Vercel
cv/cv.html              # Source for CV.pdf
CV.pdf                  # Downloadable CV
assests/                # GitHub Pages favicon and certificate downloads
```

`app.js` loads public, non-fork repositories from the GitHub API in the visitor's browser and falls back to `repos.json`.

## Previewing the legacy static portfolio

```bash
python3 -m http.server 8000 --directory public
# http://localhost:8000/
```

## Regenerating the CV

```bash
google-chrome --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf=CV.pdf cv/cv.html
cp CV.pdf public/CV.pdf
```

## Contact

- Email: lukeponga9@gmail.com
- GitHub: [@lukeponga-dev](https://github.com/lukeponga-dev)
- LinkedIn: [lukeponga](https://www.linkedin.com/in/lukeponga/)

Licensed under the MIT License.
