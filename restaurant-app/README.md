# Bella Cucina — React Restaurant App (Task 16)

## Run locally
npm install
npm run dev

## Build
npm run build

## Deploy to Netlify
Option A (drag & drop):
1. Run `npm run build` to generate the `dist` folder.
2. Go to https://app.netlify.com/drop and drag the `dist` folder in.

Option B (Git-based, recommended):
1. Push this project to a GitHub repo.
2. In Netlify: "Add new site" -> "Import an existing project" -> pick the repo.
3. Build command: npm run build
   Publish directory: dist
4. Deploy. Netlify will give you a URL like https://your-site-name.netlify.app

The `_redirects` file and `netlify.toml` are already included so all routes
(e.g. /menu/mains) work correctly on Netlify (SPA routing).
