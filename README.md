# ETR Engine

Full-stack project: **FastAPI** backend + **Vite/React** frontend.

## Structure

```
etr-engine/
├── backend/          # FastAPI application
│   ├── app/
│   │   ├── main.py       # App entry point + CORS
│   │   ├── api/
│   │   │   └── routes/   # Add route modules here
│   │   ├── core/
│   │   │   └── config.py # Settings via pydantic-settings
│   │   └── models/       # Pydantic/ORM models
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
└── frontend/         # Vite + React application
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── hooks/
    │   ├── services/
    │   │   └── api.js    # Fetch wrapper
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── vite.config.js    # Dev proxy → backend :8000
```

## Getting started

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Backend runs on http://localhost:8000
Frontend runs on http://localhost:5173 (proxies `/api` → backend)
