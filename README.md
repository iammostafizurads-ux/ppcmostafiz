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
- **Taxi landing page** (`taxi-google-ads.html`): Tailwind CDN and Lucide icons, with its own inline styles.
- **Lead forms** on both pages send through `js/leads.js`.
- `/css` and `/js` are cached for a year, so bump `?v=` on the links when those files change.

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
