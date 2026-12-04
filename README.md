# Vinoth Selvam – Portfolio (React + Framer Motion + Three.js)

## Structure
```
index.html        page shell and CDN libraries
css/styles.css    all styling
js/data.js        YOUR CONTENT: ME, SKILLS, PROJECTS, JOBS (edit this file)
js/scene.js       Three.js animated background
js/app.js         React components and page layout
```
Scripts are plain (non-module) files so the site also works when `index.html`
is opened directly from disk. Load order matters: data.js, scene.js, app.js.

## Run locally
Open `index.html` in any browser (needs internet for the CDN libraries).
Or serve it:  `npx serve .`  /  `python3 -m http.server 8000`

## Edit your content
Open `js/data.js` and change ME, SKILLS, PROJECTS and JOBS.

## Deploy free
- Netlify: drag-and-drop this folder at app.netlify.com/drop
- Vercel: `npx vercel`
- GitHub Pages: push to a repo, then Settings > Pages

## Tech
React 18, Framer Motion 10, Three.js r128 (loaded from CDN).
