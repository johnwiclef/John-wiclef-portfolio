# John Wiclef Thomas Mathew — Portfolio

A responsive React + Vite portfolio created from the details in your résumé.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal (usually http://localhost:5173).

## Publish to GitHub

1. Create a new **public** repository on GitHub, for example `john-portfolio`.
2. Open a terminal in this project folder and run:

```bash
git init
git add .
git commit -m "Create personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/john-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Deploy on Vercel

1. Sign in at https://vercel.com using GitHub.
2. Select **Add New → Project** and import your `john-portfolio` repository.
3. Vercel should detect Vite automatically. Use:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Future pushes to the `main` branch will trigger a new deployment.

## Before publishing

- Your GitHub profile is linked in the hero social links: https://github.com/johnwiclef.
- Add live demo / GitHub repository links for your academic project when available.
- Review your phone number and email before making the résumé publicly downloadable.
- The résumé PDF is included in `public/` and linked from the hero section.
