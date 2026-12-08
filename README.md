# Omkarnath Jaiswal - Developer Portfolio

React + Vite + plain CSS (CSS variables). All content lives in `src/data/`, so you edit data, not components.

## 1. Install the tools (once)
1. **Node.js (LTS)**: download from https://nodejs.org and run the installer. Check with `node -v` and `npm -v` in a terminal.
2. **VS Code**: https://code.visualstudio.com (optional but recommended).
3. **Git**: https://git-scm.com (needed for GitHub and deployment).

## 2. Run the project
1. Unzip the `portfolio` folder somewhere (for example `Documents/portfolio`).
2. Open VS Code, choose File > Open Folder, select `portfolio`.
3. Open the terminal (Terminal > New Terminal) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the address shown (usually http://localhost:5173). Edits reload automatically.

## 3. Edit your content
| What | File |
|---|---|
| Name, role, typing roles, tagline, email, location, social links, GitHub username, stats, about text | `src/data/profile.js` |
| Skills (set `enabled: true/false`, optional `level`) | `src/data/skills.js` |
| Projects (status, tech, links, image) | `src/data/projects.js` |
| Jobs | `src/data/experience.js` |
| College, years, subjects | `src/data/education.js` |
| Certifications (section is hidden while empty) | `src/data/certifications.js` |
| Colors | `src/styles/variables.css` |

- **Profile image**: put your photo in `public/images/` (e.g. `profile.jpg`) and set `profileImage: 'images/profile.jpg'` in `profile.js`.
- **Project screenshots**: add images to `public/images/`, then set `image: 'images/my-shot.png'`. For a video/GIF preview set `video: 'images/demo.mp4'`.
- **GitHub links**: fill `social.github` and `githubUsername` in `profile.js`; fill `github` / `demo` for each project. Empty links are hidden automatically.
- **Resume**: replace `public/resume.pdf` with your PDF (keep the name `resume.pdf`).
- **Stats**: the numbers in `profile.js` are placeholders from the design. Change them to your real numbers.

## 4. Contact form (Web3Forms, free)
1. Go to https://web3forms.com, register the email address that should receive messages, and create an **Access Key**.
2. Copy `.env.example` to `.env` in the project root and set `VITE_WEB3FORMS_ACCESS_KEY=your_access_key`.
3. Restart `npm run dev` after changing `.env`. The form validates the visitor's name, email, and message, submits directly to Web3Forms, and shows a success or error notification.
4. For deployment, add `VITE_WEB3FORMS_ACCESS_KEY` to your host's environment variables (for example, Vercel / Netlify project settings). Rebuild/redeploy after changing it. For GitHub Pages, provide the variable to the build workflow as a repository secret/environment variable.

The `.env` file is gitignored. However, Vite embeds any `VITE_` variable into the browser bundle, so this access key is visible to site visitors and is **not a private server-side secret**. Web3Forms is designed for browser-side submissions; use its key/domain restrictions where available and never put unrelated private credentials in a `VITE_` variable. If no access key is configured, the form will show a setup error instead of opening an email app.

## 5. Build
```bash
npm run build     # outputs to dist/
npm run preview   # test the production build locally
```

## 6. Deploy
**Vercel**: push to GitHub, import the repo at vercel.com, framework "Vite", add env vars, Deploy.
**Netlify**: import the repo, build command `npm run build`, publish directory `dist`, add env vars.
**GitHub Pages**:
1. Create a repo, then in the project folder: `git init`, `git add .`, `git commit -m "Initial portfolio"`, `git branch -M main`, `git remote add origin <repo-url>`, `git push -u origin main`.
2. If the site URL is `https://username.github.io/repo-name/`, build with the base path:
   - Windows PowerShell: `$env:VITE_BASE_PATH="/repo-name/"; npm run build`
   - Mac/Linux: `VITE_BASE_PATH=/repo-name/ npm run build`
3. Publish `dist/` (for example with the `gh-pages` package: `npm i -D gh-pages`, then `npx gh-pages -d dist`) and enable Pages from the `gh-pages` branch in repo Settings > Pages.
4. Copy `dist/index.html` to `dist/404.html` so unknown URLs show the app's 404 page.

**Updating later**: edit files, `git add . && git commit -m "Update" && git push`. Vercel/Netlify redeploy automatically; for GitHub Pages rebuild and publish again.

## 7. Common errors
- `'npm' is not recognized`: reinstall Node.js and reopen the terminal/VS Code.
- Blank page after deploy to GitHub Pages: you forgot `VITE_BASE_PATH`.
- Images missing: file must be inside `public/` and the path in the data file must not start with `/public`.
- GitHub section says username not configured: set `githubUsername`. "Rate limited": GitHub allows 60 anonymous requests/hour; wait and retry.
- Contact form reports that it is not configured: set `VITE_WEB3FORMS_ACCESS_KEY` in `.env` and restart the dev server.
- Contact form reports a submission error: check the access key, Web3Forms dashboard/domain restrictions, and network connection.

## 8. Final checklist
- [ ] Replace profile image and resume.pdf
- [ ] Fill social links and githubUsername
- [ ] Add real project links/screenshots; correct project statuses
- [ ] Add college name (optional) and check stats
- [ ] Turn on OpenCV / PostgreSQL in skills.js only if you know them
- [ ] Set `VITE_WEB3FORMS_ACCESS_KEY` for local development and deployment
- [ ] `npm run build` succeeds, test at 320px, 375px, 768px, 1024px, 1440px
