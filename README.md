# Smart Agriculture Monitoring System

This repository is organized as a classic two-folder layout:

- `backend/` — Node.js + Express + MongoDB API (authentication and sensor endpoints)
- `frontend/` — static HTML + JS demo that calls the backend `/api` endpoints
- `docs/` — copy of the frontend used by GitHub Pages (enable Pages: main branch, `/docs` folder)
- `backend-legacy/` — preserved older backend scaffold; keep or delete after you confirm which one you want

## Run backend locally

1. `cd backend`
2. `npm install`
3. copy `.env.example` to `.env` and set values:
   - `MONGO_URI=mongodb://localhost:27017/smart_agri`
   - `JWT_SECRET=your_secret`
   - `PORT=3000`
4. `npm start` (or `npm run dev` if you add nodemon)

## Test frontend locally

Open `frontend/index.html` in your browser. If your backend runs on a different URL, set it before `app.js` loads:

```html
<script>window.API_BASE = 'http://localhost:3000/api';</script>
<script src="./app.js"></script>
```

## Publish frontend to GitHub Pages

`docs/` already contains a copy of the frontend. Enable Pages in repo Settings → Pages → Source: main, Folder: `/docs`.

## Commit and push

From the repo root:

```
git add .
git commit -m "Restructure: backend/ + frontend/ and publish docs/"
git push
```
