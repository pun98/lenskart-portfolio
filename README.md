# Puneet Madhav — Portfolio

A handcrafted PM portfolio with an eyewear/Lenskart-inspired theme. Built as static HTML/CSS/JS so it deploys to GitHub Pages in two clicks.

## What's in here

```
puneet-portfolio/
├── index.html              # Homepage — hero, frames, lenses, Rx, about, CTA
├── case-claims-tat.html    # Sample detailed case study (duplicate for more)
├── styles.css              # Shared design system
├── case-study.css          # Extra styles for case study pages
├── script.js               # Lens toggle, keyboard shortcuts, scroll reveal
├── assets/
│   └── resume.pdf          # Drop your résumé here
└── README.md
```

## Eyewear theme moves (so recruiters notice the effort)

- **Glasses-frame logo** built in inline SVG (no image dependency).
- **Lens-tint toggle** in the nav (clear / sun / night / reading) — actually changes page theme. Press `1`–`4` to cycle.
- **"Selected Frames"** = your case studies, styled as Lenskart-style product cards with `BESTSELLER` and `NEW` tags, star ratings, and price-chip-style metric callouts.
- **"Browse by Lens"** = filter case studies by industry, mimicking Lenskart's category tiles.
- **"My Prescription"** = your product POV displayed as an actual Rx chart with `SPH / CYL / AXIS / ADD` powers. This is the standout creative touch.
- **"Frame Specs"** = your about-card styled like an eyewear spec sheet.
- **"Try Me On"** CTA banner = adapted from Lenskart's "Try @ Home" — but for booking an intro call.
- **Eye-chart easter egg** in the footer that spells `OPEN TO PM ROLES — LETS TALK — pmadhav204@gmail`.
- **Keyboard shortcuts** (`G F`, `G L`, `G R`, `G A`, `G C`, `?`) — a quiet "I think about power users" signal.
- **Reading progress bar** on case studies.
- **Console signature** for the curious recruiter who opens DevTools.

## Deploy to GitHub Pages (5 minutes)

### 1. Create a GitHub repo

```bash
cd "puneet-portfolio"
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
```

Go to github.com → New repository → name it `portfolio` (or `puneetmadhav.github.io` if you want it at `puneetmadhav.github.io` directly). Don't add a README on GitHub — you already have one.

Then push:

```bash
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to your repo on GitHub → **Settings** → **Pages**.
2. Under **Source**, select **Deploy from a branch**.
3. Under **Branch**, pick `main` and `/ (root)`. Save.
4. Wait 30–60 seconds. GitHub will give you a URL like:
   `https://<your-username>.github.io/portfolio/`

Share this URL with recruiters. Done.

### 3. (Optional) Custom domain

If you buy `puneetmadhav.com`:
1. Add a `CNAME` file in the repo root containing just `puneetmadhav.com`.
2. In your domain registrar, add these DNS records pointing to GitHub Pages:
   - `A` record `@` → `185.199.108.153` (and `.109`, `.110`, `.111`)
   - `CNAME` record `www` → `<your-username>.github.io`
3. In repo Settings → Pages, enter the custom domain.

## How to customise

### Replace the case study text
Open `index.html` and `case-claims-tat.html` in any editor. Search-replace the placeholder metrics and project names with your real numbers. Every metric on the homepage tile cards is in a `<span class="chip">` — easy to find.

### Add more case studies
Duplicate `case-claims-tat.html`, rename to `case-ai-underwriting.html` (etc.), update the copy, and link to it from `index.html` (search for `frame-card--soon` — there are two placeholder cards there).

### Update your résumé
Replace `assets/resume.pdf` with your actual file. The filename must stay the same OR update the `href` in `index.html` and `case-claims-tat.html`.

### Change colours
All design tokens are at the top of `styles.css` under `:root`. Adjust `--gold`, `--coral`, `--teal` if you want a different accent.

### Update "now()" bar
Edit the line in `index.html` that contains `now()` — change "Senior Consultant" and "Reading: Working Backwards" each month. It's a small move that signals the site is alive.

## Performance notes

- All fonts loaded from Google Fonts (cached, fast).
- No build step, no npm, no framework.
- Lighthouse should hit 95+ mobile.
- Optimised inline SVGs for the eyewear motif (no image requests).

## Why this design choice over a Wix/Webflow template

The single biggest credibility signal you can send is "I built this on purpose." A custom HTML portfolio — hand-coded, no template — shows attention to detail, ownership, and that you treat your own surface like a product. Recruiters who hire PMs at consumer-tech companies notice.

---

Built for the Lenskart application. Reusable for any consumer PM role.
