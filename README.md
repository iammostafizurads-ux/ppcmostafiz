# PPC Mostafiz - High-ROI Google & Meta Ads Consultant Portfolio

A modern, ultra-clean, high-converting single-page portfolio website built for **Mostafizur Rahman** (Brand: **PPC Mostafiz**), targeting `ppcmostafiz.com`.

## 🚀 Live Demo & Deployment

This project is built with static HTML, CSS and vanilla JavaScript. It requires **zero build step** and can be deployed directly to Vercel, Netlify, Cloudflare Pages, or Hostinger.

### Deploy to Vercel (Instant)
1. Push this folder to a GitHub repository or drag-and-drop into [Vercel Dashboard](https://vercel.com/new).
2. Framework Preset: **Other** (Root directory: `./`).
3. Build Command: Leave blank (None).
4. Output Directory: Leave blank (None).
5. Click **Deploy**.

## 🎨 Design
- **Homepage** (`index.html`, `css/home.css`, `js/home.js`): plain HTML, CSS and JavaScript with no framework.
  - Navy `#0f2747` (headings, trust), orange `#f97316` (buttons and accents), cream `#fff4e6`, off-white `#f8fafc`, slate `#1e293b`
  - Outfit font, self-hosted in `fonts/` (SIL Open Font License)
- **Taxi landing page** (`taxi-google-ads.html`): uses the homepage's `css/home.css` and `js/home.js`, plus `css/taxi.css` for its own sections and `js/taxi.js` for its form fields and calculator.
- **Blog articles** (`blog/`): use `css/home.css` plus `css/article.css`, and `js/article.js` for the phone menu. `blog/index.html` is the list at `/blog`: add each new post there (newest first), in its structured data and in `sitemap.xml`.
- **Lead forms** on both pages send through `js/leads.js`.
- `/css` and `/js` are cached for a year, so bump `?v=` on the links in both pages when those files change.

## 🔎 SEO
- The main address is `https://www.ppcmostafiz.com`. Vercel's domain settings already redirect the address without `www` to it.
- When you add a page, give it a title, description and canonical link, and add it to `sitemap.xml`.
- Don't add review or star markup for the site's own client reviews. Google doesn't allow it.

## 🛠️ Local Development
To preview the website locally on your computer:
1. Open terminal in this folder:
   ```bash
   npx serve .
   ```
   Or using Python:
   ```bash
   python -m http.server 3000
   ```
2. Open your browser and navigate to `http://localhost:3000`.
