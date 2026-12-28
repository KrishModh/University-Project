# BrewSync — Cafe POS & Management System

**BrewSync** is a final year project at **Parul University**.

This repository represents an early-stage milestone where **authentication, OTP verification, logout, and role-based portal routing** are wired end-to-end with **PostgreSQL + JWT**. Post-login portals currently show basic/static UI layouts, and Forgot/Reset Password and Profile Management are currently read-only while upcoming milestones are developed.

---

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Axios
- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-JWT-Extended
- **Database:** PostgreSQL (`users`, `employees`, `kitchen_users`)
- **Email:** Resend (used for OTP and password reset emails, with `[DEV OTP]` terminal logging during local development)

---

## Currently Working Features

- **Cashier Portal (`http://localhost:5173`)**
  - Staff signup with 6-digit OTP verification and direct login (no admin approval step)
  - Logout and protected role-based routing
  - Read-only **My Account** profile view (name, email, phone, role, joined date, portal — no editing or password change)
  - Static mock POS UI layout with menu item images

- **Admin Portal (`http://localhost:5174`)**
  - Admin login synced automatically from `.env` (`DEFAULT_ADMIN_EMAIL` / `DEFAULT_ADMIN_PASSWORD`)
  - Logout and protected role-based routing
  - Read-only **My Account** profile view (name, email, phone, role, joined date, portal — no editing or password change)
  - Basic layout sections for Dashboard / Inventory, Coupons, Staff Directory, Customers, Reports, Table Management, and Settings

- **Kitchen Staff Portal (`http://localhost:5175`)**
  - Staff signup with 6-digit OTP verification and direct login (no admin approval step)
  - Logout and protected role-based routing
  - Read-only **My Account** profile view (name, email, phone, role, joined date, portal — no editing or password change)
  - Basic layout sections for Kitchen Display, Completed, Menu, and Settings

- **Read-Only / Inactive at This Stage**
  - **Forgot / Reset Password via OTP** — modal displays a read-only notice (planned for a future update).
  - **Profile Management editing & password change** — view-only; no editing or password updates are active yet.

- **Backend API**
  - `/api/auth/*` — signup, verify-otp, resend-otp, login, logout, me, read-only profile (`GET /api/auth/profile`)
  - `/api/kitchen/auth/*` — kitchen signup, verify-otp, resend-otp, login, logout, me
  - `/api/health` — API health check

---

## Project Structure

```text
BrewSync/
├── backend/    # Flask API, SQLAlchemy auth models, PostgreSQL setup
├── cashier/    # Cashier Portal (Vite + React, port 5173)
├── admin/      # Admin Portal (Vite + React, port 5174)
└── kitchen/    # Kitchen Staff Portal (Vite + React, port 5175)
```

---

## Team Members & Roles

- **Krish Modh** – Team Leader & Full-Stack Developer: Repo setup, architecture, React/Flask/PostgreSQL development, auth, modules, integration, and code reviews.
- **Shiv Patel** – Associate Developer & Technical QA Engineer: Assigned features, API/integration testing, bug fixes, test cases, and pull requests.
- **Mayuresh Wani** – Business Analyst & UI/UX Tester: GitHub issues, UI screenshots, UX review, usability checklists, and fix verification.
- **Mohak Patel** – Project Documentation & Coordination Executive: README, docs, user guides, workflow diagrams, sample data, and testing reports.

---

## Local Setup & Run Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- PostgreSQL running locally

### 1. Backend (Flask API)

```bash
cd backend
python -m venv .venv

# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux
# source .venv/bin/activate

pip install -r requirements.txt
```

Configure `backend/.env` with your PostgreSQL and JWT settings (based on `backend/.env.example`):

```env
DATABASE_URL=postgresql+psycopg://postgres:<password>@localhost:5432/<db_name>
JWT_SECRET_KEY=<long-random-secret>
DEFAULT_ADMIN_EMAIL=admin@velluto.com
DEFAULT_ADMIN_PASSWORD=admin123
FRONTEND_CASHIER_URL=http://localhost:5173
FRONTEND_ADMIN_URL=http://localhost:5174
FRONTEND_KITCHEN_URL=http://localhost:5175
RESEND_API_KEY=<optional-resend-key>
RESEND_FROM_EMAIL=<optional-sender-email>
```

Start the backend server:

```bash
python run.py
```

The backend runs on `http://localhost:5000`. On startup, it ensures the database and auth tables (`users`, `employees`, `kitchen_users`) exist and syncs the default admin account from `.env`.

> **Note:** During signup or OTP resend, the generated 6-digit OTP is printed directly in the backend terminal as `[DEV OTP]` for local testing.

### 2. Frontend Portals

Open a separate terminal for each portal:

**Cashier Portal (`http://localhost:5173`)**
```bash
cd cashier
npm install
npm run dev
```

**Admin Portal (`http://localhost:5174`)**
```bash
cd admin
npm install
npm run dev
```

**Kitchen Staff Portal (`http://localhost:5175`)**
```bash
cd kitchen
npm install
npm run dev
```

---

## License

See [License](./License) for details.
