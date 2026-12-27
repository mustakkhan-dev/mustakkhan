# Professional Video CV & Portfolio Website

A clean, zero-dependency static **Video CV & Portfolio** ready to deploy for **$0 free** on **Vercel**, **GitHub Pages**, or **Cloudflare Pages**.

## Files

- `index.html` — Executive layout with split Video CV hero, resume sections, and native modals
- `styles.css` — Minimal light/dark design system, responsive grid, hairline dividers & print-to-PDF stylesheet
- `cv-data.js` — **Edit this single file** to update your name, role, video source, experience, projects, skills & education
- `app.js` — Built-in animated Video CV showreel player, `.webm` video exporter, live customizer & theme switcher
- `vercel.json` — Clean URLs, security headers, and cache rules for Vercel

## Quick Local Preview

Double-click **`index.html`** to open it in any browser. No build step is needed.

## Deploy Free on Vercel (Recommended)

### Option A: One-command CLI deploy (Fastest)
1. Open a terminal inside this folder.
2. Run:
   ```bash
   npx vercel
   ```
3. Sign in when prompted and accept the default settings.
4. For your permanent production URL, run:
   ```bash
   npx vercel --prod
   ```
   You'll get a free public HTTPS link like `https://your-name.vercel.app` that works anytime on phones and laptops.

### Option B: Auto-deploy from GitHub
1. Create a free account at https://github.com and push this folder to a new repository.
2. Go to https://vercel.com → **Add New → Project** → import your GitHub repository.
3. Click **Deploy** (no build command needed — leave framework as **Other**).
4. Every time you update `cv-data.js` on GitHub, Vercel updates your live site automatically.

## Other Free Forever Options

- **GitHub Pages:** Public repo named `<username>.github.io` → **Settings → Pages** → Deploy from `main` branch (`https://<username>.github.io`).
- **Cloudflare Pages:** https://dash.cloudflare.com → **Workers & Pages → Upload assets** (`https://<project>.pages.dev`, unlimited bandwidth).

> **Note:** Free subdomains (`*.vercel.app`, `*.github.io`, `*.pages.dev`) cost **$0 forever**. Only custom `.com` domains cost money.
