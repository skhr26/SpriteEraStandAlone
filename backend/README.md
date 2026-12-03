# Navbharat Live Backend (REST API)

Industry-standard Express REST API serving **page-wise** payloads for Navbharat Live from a **single centralized data store** (`src/data/contentStore.data.js`). Video, Web Stories, and Photo modules remain static on the frontend.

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
    │   ├── content.controller.js
    │   ├── health.controller.js
    │   └── page.controller.js
    ├── data/
    │   └── contentStore.data.js
    ├── middlewares/
    │   ├── errorHandler.js
    │   └── requestLogger.js
    ├── routes/
    │   ├── index.js
    │   ├── content.routes.js
    │   ├── health.routes.js
    │   └── page.routes.js
    ├── services/
    │   ├── content.service.js
    │   └── page.service.js
    └── utils/
        ├── ApiError.js
        ├── ApiResponse.js
        └── asyncHandler.js
```

## Run Locally

```bash
cd backend
npm install
npm run dev
```

API base URL: `http://localhost:5000/api/v1`

## Page-Wise API Endpoints (One API per Page)

| Endpoint | Page / Role |
| :--- | :--- |
| `GET /api/v1/health` | Server health & uptime check |
| `GET /api/v1/pages/layout` | Shared site layout (Header, Breaking Ticker, Footer, Notifications, Leaderboard Ad) |
| `GET /api/v1/pages/home` | Complete Home Page payload in a single call (Lead, Latest, Viral, Category Trio, States, Dharm, Vishesh, Entertainment, Career, Lifestyle, Technology, Ads) |
| `GET /api/v1/pages/category` / `/pages/category/:slug` | Complete Category / Aur Padho / State / Astro listing page (`?type=news\|astro`, `?stateId=gujarat`) |
| `GET /api/v1/pages/article` / `/pages/article/:slug` | Complete Article Detail page (`?type=cricket\|astro`) |
| `GET /api/v1/pages/social/:platform` | Social Redirect page target URL resolution |

## Selective Category Query API

- `GET /api/v1/content/categories` — Lists all available category keys
- `GET /api/v1/content?categories=dharm,career` — Returns only the requested categories from `contentStore.data.js`
- `GET /api/v1/content/:category` — Returns a single category slice
