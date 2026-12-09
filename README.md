# Product Store

A full-stack product management app: **Express + MongoDB** backend with a **React + Vite** frontend.

## Features
- View all products with stock status, category, and price
- Search by name/description and filter by category
- Add, edit, and delete products
- Responsive modern UI

## Tech Stack
- **Backend:** Node.js, Express, Mongoose (MongoDB)
- **Frontend:** React 18, Vite 5

## Getting Started

### 1. Backend (`backend/`)
```bash
cd backend
npm install
# Create a .env file with:
#   MONGO_URI=<your mongodb connection string>
#   PORT=5000
npm run dev
```
Backend runs at `http://localhost:5000` (API base: `/api/products`).

### 2. Frontend (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`. In development, Vite proxies `/api` → `http://localhost:5000`, so no CORS setup is needed.

### Production build
```bash
cd frontend
npm run build
```
Set `VITE_API_URL` at build time to point at your deployed backend (e.g. `https://api.example.com/api/products`).

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Project Structure
```
product-store/
├── backend/          # Express + Mongoose API
│   ├── config/       # DB connection
│   ├── controllers/  # Request handlers
│   ├── models/       # Mongoose schemas
│   └── routes/       # Express routers
└── frontend/         # React + Vite SPA
    └── src/
        ├── components/  # UI components
        └── api.js       # API service layer
```
