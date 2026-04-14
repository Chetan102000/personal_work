## 💖 Proposal for Sakshi — Full‑Stack App

This repo contains:

- **Frontend**: React (Vite) + Tailwind CSS + Framer Motion (cinematic UI/animations)
- **Backend**: Java Spring Boot (REST API, layered architecture, DTOs)
- **Database**: MySQL

---

## ✅ Prerequisites

- Node.js 18+ (or 20+ recommended)
- Java 17+
- Maven (or use your IDE’s Maven integration)
- MySQL 8+

---

## 🗄️ Database setup (MySQL)

1) Create database:

```sql
CREATE DATABASE sakshi_proposal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2) Run the schema:

- File: `db/schema.sql`

3) (Optional) Seed sample data:

- File: `db/seed.sql`

---

## 🔧 Backend setup (Spring Boot)

### Configure environment variables

Create `backend/.env` (recommended) or set environment variables in your shell/IDE:

- `DB_URL=jdbc:mysql://localhost:3306/sakshi_proposal?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
- `DB_USERNAME=root`
- `DB_PASSWORD=REPLACE_ME`
- `SERVER_PORT=8080`

> Important: don’t commit your real DB password. Use env vars.

### Run

From `proposal-sakshi/backend`:

```bash
mvn spring-boot:run
```

Backend will start at `http://localhost:8080`.

---

## 🎀 Frontend setup (React)

### Configure environment variables

Create `frontend/.env`:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

### Add background music (optional but recommended)

Put a romantic audio file at:

- `frontend/public/music.mp3`

(Autoplay is restricted by browsers; the site shows a Play button.)

### Run

From `proposal-sakshi/frontend`:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

---

## 🔌 API endpoints

- **GET** `/api/memories`
- **POST** `/api/memories`
- **GET** `/api/messages`
- **POST** `/api/messages`
- **POST** `/api/responses`

---

## 🚀 Deployment notes

### Frontend (Vercel/Netlify)

- Set env var `VITE_API_BASE_URL` to your backend URL.
- **Frontend-only (private passcode)**:
  - Deploy only `proposal-sakshi/frontend`
  - Set `VITE_API_BASE_URL` to empty (or leave unset) to run fully standalone
  - Set `VITE_VIEW_PASSCODE` to a secret you will share only with Sakshi

### Backend (Render/Railway)

- Provision MySQL (or connect to existing).
- Set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `SERVER_PORT` (Render sets port via `PORT`; Railway varies).

---

## 🧡 Personalization

- Update timeline and “Things I Love About You” in `frontend/src/content/loveContent.ts`
- Add/modify memories and messages via POST APIs or SQL seed files

