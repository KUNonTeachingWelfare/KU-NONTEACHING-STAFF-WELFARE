# Kenyatta University Non-Teaching Staff Welfare — Website (Vite + React + Tailwind)

Quick start (local):

1. Install Node.js (LTS recommended).
2. Extract the project folder.
3. In the project root, run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:5173 in your browser.

Build for production:

```bash
npm run build
npm run preview
```

Deploy options (best choices):

1. Vercel – easiest for Vite/React. Create a repo on GitHub, push the code, then import the repo on Vercel. Build command: `npm run build`, Output directory: `dist`.
2. Netlify – also straightforward. Link your Git repo and set build command `npm run build` and publish directory `dist`.
3. GitHub Pages – can be used with a small deploy action or using `gh-pages` package. Not as seamless for SPA routing without tweaks.

Notes:
- The project uses Tailwind CSS for styling. After `npm install`, Tailwind will work out of the box.
- Replace placeholder contact details with real ones before publishing.
