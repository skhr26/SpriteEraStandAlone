# Navbharat Live Backend (REST API)

Industry-standard Express REST API serving content for Navbharat Live frontend from a **single centralized data store** (`src/data/contentStore.data.js`) with **category-based selective fetching** (Video, Web Stories, and Photo modules remain static on the frontend).

## Folder Structure

```
backend/
├── .env.example
├── package.json
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── env.js
    ├── controllers/
    ├── data/
    │   └── contentStore.data.js   # Single centralized data store indexed by category
    ├── middlewares/
    ├── routes/
    ├── services/
    └── utils/
```

## Run Locally

```bash
cd backend
npm install
npm run dev
```

API base URL: `http://localhost:5000/api/v1`

## Category-Based Fetching (Single or Selective Multi-Category)

- `GET /api/v1/content/categories` — Lists all available category keys
- `GET /api/v1/content?categories=dharm,career` — Returns **only** the requested categories (`{ dharm, career }`)
- `GET /api/v1/content/:category` — Returns a single category (supports `?stateId=gujarat` on `states`, `?type=astro` on `articles` / `aur-padho`)

## Domain Endpoints

- `GET /api/v1/health`
- `GET /api/v1/navigation`
- `GET /api/v1/navigation/social/:platform`
- `GET /api/v1/notifications`
- `GET /api/v1/home/lead`, `/latest`, `/viral`, `/category-trio`, `/dharm`, `/vishesh`, `/entertainment`, `/career`, `/lifestyle`, `/technology`, `/ads`
- `GET /api/v1/states` & `GET /api/v1/states/:stateId`
- `GET /api/v1/categories/aur-padho?type=news|astro`
- `GET /api/v1/articles/:slug?type=cricket|astro`
