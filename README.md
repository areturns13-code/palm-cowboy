# Palm Cowboy

Official website and backend for **Palm Cowboy** — cowboy heritage meets Ford F-Series and custom trucks.

## Frontend
- `index.html` — Main landing page
- `styles.css` — Responsive dark Western theme
- `script.js` — Footer year & inquiry form handler (`/api/inquiries`)

## Backend (Rust)
Axum API (`backend/rust/`):
```bash
cd backend/rust
cargo run
```
Runs on `http://localhost:8080` with `/api/health`, `/api/trucks`, and `/api/inquiries`.

## Backend (TypeScript)
Hono + Node API (`backend/ts/`):
```bash
cd backend/ts
npm install
npm run dev
```
Runs on `http://localhost:3001` with `/api/health` and `/api/inquiries`.
