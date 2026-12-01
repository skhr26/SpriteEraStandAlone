# Navbharat Live Backend (REST API)

Industry-standard Express REST API serving content for Navbharat Live frontend (excluding Video, Web Stories, and Photo modules which remain static on the frontend).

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

## Available Endpoints

- `GET /api/v1/health`
- `GET /api/v1/navigation`
- `GET /api/v1/navigation/social/:platform`
- `GET /api/v1/notifications`
- `GET /api/v1/home`
- `GET /api/v1/home/lead`
- `GET /api/v1/home/latest`
- `GET /api/v1/home/viral`
- `GET /api/v1/home/category-trio`
- `GET /api/v1/home/dharm`
- `GET /api/v1/home/vishesh`
- `GET /api/v1/home/entertainment`
- `GET /api/v1/home/career`
- `GET /api/v1/home/lifestyle`
- `GET /api/v1/home/technology`
- `GET /api/v1/home/ads`
- `GET /api/v1/states`
- `GET /api/v1/states/:stateId`
- `GET /api/v1/categories/aur-padho?type=news|astro`
- `GET /api/v1/articles?type=cricket|astro`
- `GET /api/v1/articles/:slug?type=cricket|astro`
