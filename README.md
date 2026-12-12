# Gangadhar Patamsetti – Portfolio

Personal portfolio site, live at **https://gangadhar-patamsetti.github.io**

Built with React, TypeScript, Vite, Tailwind CSS and Motion (Framer Motion) for animations. It is deployed to GitHub Pages automatically by GitHub Actions.

## Run it on your laptop

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Edit the content

- **All text** (intro, projects, skills, experience, education, links): `src/data.ts`
- **Resume download**: replace `public/resume.pdf`. Keep it a public copy **without your phone number**.
- **Link preview image** (shown on LinkedIn, WhatsApp and so on): `public/og-image.png`, 1200 × 627 px
- **Colours, fonts and design tokens**: `src/index.css`
- **Sections**: one file each in `src/components/` (Navbar, Hero, HeroVisual, About, Skills, Projects, Experience, Contact)
- **Shared pieces** (section wrapper, reveal animation, buttons, badges): `src/components/ui.tsx`

## Publish it (first time)

1. On GitHub, create a **public** repository named exactly `gangadhar-patamsetti.github.io`. Don't add a README, .gitignore or licence there.
2. In this folder, run:

   ```bash
   git init
   git add .
   git commit -m "First version of portfolio"
   git branch -M main
   git remote add origin https://github.com/gangadhar-patamsetti/gangadhar-patamsetti.github.io.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. When the "Deploy to GitHub Pages" run shows a green tick (about 1–2 minutes), the site is live at https://gangadhar-patamsetti.github.io

If the first run failed because step 3 wasn't done yet, open the failed run and click **Re-run all jobs**.

## Update it later

Edit files, then:

```bash
git add .
git commit -m "Describe your change"
git push
```

The site updates by itself in about 1–2 minutes.

## Custom domain (optional)

Buy a domain, add it under **Settings → Pages → Custom domain**, and follow GitHub's DNS instructions. Then change `https://gangadhar-patamsetti.github.io` to your domain in `index.html` (the canonical link and the `og:` tags).
