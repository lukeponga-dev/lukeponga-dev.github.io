# Luke Ponga | Developer portfolio

The [current portfolio](https://lukeponga-dev.github.io/) is a Next.js static site for my Xbox, Android and web projects. GitHub Pages publishes it from `main`.

## Work on the current site

Use Node.js 24, as configured in the Pages workflow.

```bash
cd site
npm ci
npm run dev
npm run build
```

- Pages and layout: `site/app/`
- Reusable components: `site/components/`
- Project descriptions, status and links: `site/lib/projects.ts`
- Current Word CV: `Luke_Ponga_CV.docx`

## Compatibility files

`public/` contains the older static portfolio and its assets. Keep it separate from the current Next.js site. Preview it from the repository root with `python3 -m http.server 8000 --directory public`.

The Pages workflow copies the existing downloads into the export. It creates `/CV.pdf` from `public/CV.pdf` and `/assests/certificates/` from `public/certificates/` so old links still work. Edit only the source copies. The legacy PDF’s HTML source is `cv/cv.html`; the current portfolio links to the Word CV.

[GitHub](https://github.com/lukeponga-dev) · [LinkedIn](https://www.linkedin.com/in/lukeponga/) · [MIT Licence](LICENSE)
