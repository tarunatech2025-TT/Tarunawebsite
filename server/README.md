# Taruna Technology — Backend Architecture & Request Flow Story

Welcome to the **Taruna Technology** backend! This guide tells the complete story of how `server.js` boots up, connects to PostgreSQL, authenticates admins, and routes every API request through clean, separated layers.

---

## 1. The Startup Story: How Everything Wakes Up

When you run `npm run dev` inside `server/`, here is the exact chain of events:

1. **`src/config/env.js`** loads `.env` (`PORT`, `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`).
2. **`src/server.js`** starts up and calls **`seedDatabase()`** (`src/database/seed.js`).
3. **`src/database/db.js`** opens a **`pg.Pool`** connection to PostgreSQL (`taruna_tech` locally, or **Supabase PostgreSQL** with automatic SSL enabled for remote connections) and wraps it with **Drizzle ORM** and all 9 separated schemas (`src/database/schema/index.js`).
4. **`seedDatabase()`** checks each table (`admins`, `brand_settings`, `home_settings`, `about_settings`, `services_settings`, `products_settings`, `education_settings`, `contact_settings`, `services`, `products`, `courses`, etc.). If a table is empty, it inserts the default data and creates the default admin (`admin` / `123456` hashed with `bcryptjs`).
5. **`src/app.js`** mounts global middleware (`corsMiddleware`, `express.json()`, `/uploads` static file serving), all 11 feature route modules, and the global `errorHandler`.
6. **`app.listen(env.port)`** begins listening on `http://localhost:5000`.

```mermaid
flowchart LR
  A["src/server.js"] --> B["seedDatabase()"]
  B --> C["src/database/db.js (pg.Pool + Drizzle)"]
  C --> D["PostgreSQL (taruna_tech)"]
  A --> E["src/app.js (Express)"]
  E --> F["Listening on :5000"]
```

---

## 2. The Request Lifecycle: Layer by Layer

Every module (`auth`, `brand`, `home`, `about`, `services`, `products`, `education`, `contact`, `consultations`, `demo-requests`, `media`) follows the same 4-layer architecture:

```mermaid
flowchart TD
  Client["React Client (apiClient.js)"] --> App["src/app.js (CORS + JSON parser)"]
  App --> Route["1. Routes (*Routes.js)"]
  Route -->|"Protected routes only"| Auth["requireAuth Middleware (JWT verify)"]
  Auth --> Controller["2. Controller (*Controller.js)"]
  Route -->|"Public routes"| Controller
  Controller --> Service["3. Service (*Service.js)"]
  Service --> Repo["4. Repository (*Repository.js)"]
  Repo --> Drizzle["Drizzle ORM -> PostgreSQL"]
  Controller -->|"next(err)"| Err["errorHandler (AppError.js)"]
```

- **Routes (`routes/*.js`)**: Defines the HTTP method + URL (e.g. `GET /api/about`, `PATCH /api/admin/about`) and attaches `requireAuth` or `uploadSingleMedia` middleware where needed.
- **Controller (`controllers/*.js`)**: Reads `req.body` / `req.params`, calls the Service, and sends `res.json(...)`. Any thrown error is passed to `next(err)`.
- **Service (`services/*.js`)**: Contains business logic, validation, password hashing, JWT creation, and partial `PATCH` filtering (`buildPartialPatch`).
- **Repository (`repositories/*.js`)**: Talks directly to PostgreSQL via Drizzle ORM (`db.select()`, `db.insert()`, `db.update()`, `db.delete()`).

---

## 3. The Login & Protected Route Story

### Step A: Admin Logs In (`POST /api/auth/login`)
1. The user submits `username` (`admin`) and `password` (`123456`) on `/admin/login`.
2. `authRoutes.js` sends the request to `authController.login`.
3. `authService.login` calls `authRepository.findByUsername('admin')` to fetch the admin row from PostgreSQL.
4. `bcrypt.compare(password, admin.passwordHash)` verifies the password against the stored hash.
5. `signToken({ id, username, role })` (`src/common/auth/jwt.js`) signs a **7-day JWT** using `JWT_SECRET`.
6. The server returns `{ token, admin }`, and `apiClient.js` stores `token` in `localStorage` (`taruna_admin_token`).

### Step B: Visiting a Protected Route (`/admin` or `PATCH /api/admin/*`)
1. Before rendering `/admin`, `ProtectedRoute.jsx` calls `GET /api/auth/me` with header `Authorization: Bearer <token>`.
2. On every protected backend route, **`requireAuth`** (`src/common/middleware/authMiddleware.js`) runs **before** the controller:
   - Checks that `Authorization: Bearer <token>` exists.
   - Calls `verifyToken(token)`.
   - If valid, attaches `req.admin = decoded` and calls `next()` to reach the controller.
   - If missing/expired, returns `401 Unauthorized` and the frontend redirects to `/admin/login`.

```mermaid
sequenceDiagram
  participant User as Admin Browser
  participant API as Express Route
  participant Auth as requireAuth
  participant Ctrl as Controller/Service
  participant DB as PostgreSQL

  User->>API: POST /api/auth/login (admin, 123456)
  API->>Ctrl: authController.login
  Ctrl->>DB: SELECT * FROM admins WHERE username='admin'
  DB-->>Ctrl: admin row + passwordHash
  Ctrl-->>User: 200 OK { token, admin }

  User->>API: PATCH /api/admin/about (Bearer token)
  API->>Auth: Verify JWT signature
  Auth-->>API: Valid -> req.admin set
  API->>Ctrl: aboutController.patch
  Ctrl->>DB: UPDATE about_settings SET ... WHERE id=1
  DB-->>Ctrl: Updated row
  Ctrl-->>User: 200 OK { settings }
```

---

## 4. How Partial `PATCH` Updates Work (No Whole-Object Payloads)

When you edit a single field in the Admin Panel (for example, changing only `aboutHeroBgVideoUrl`):
1. `AdminDashboardPage.jsx` compares the edited value against the initial snapshot using **`diffPatch(initial, current)`** (`client/src/app/api/apiClient.js`).
2. Only the changed key (`{ "aboutHeroBgVideoUrl": "/uploads/video.mp4" }`) is sent via `PATCH /api/admin/about`.
3. On the backend, **`buildPartialPatch(req.body, ALLOWED_KEYS)`** (`src/common/utils/patchHelper.js`) whitelists only valid columns for that page's table.
4. Drizzle executes `UPDATE about_settings SET about_hero_bg_video_url = ..., updated_at = NOW() WHERE id = 1` — leaving every other column and every other page untouched.

---

## 5. Complete API Route Reference

| Module | Public Endpoints | Protected Admin Endpoints (`Bearer` JWT) |
|---|---|---|
| **Auth** | `POST /api/auth/login` | `GET /api/auth/me`, `POST /api/auth/change-password` |
| **Brand** | `GET /api/brand` | `PATCH /api/admin/brand` |
| **Home** | `GET /api/home` | `PATCH /api/admin/home/settings`, `POST/PUT/DELETE /api/admin/home/:collection` |
| **About** | `GET /api/about` | `PATCH /api/admin/about` |
| **Services** | `GET /api/services` | `PATCH /api/admin/services/settings`, `POST/PUT/DELETE /api/admin/services` |
| **Products** | `GET /api/products` | `PATCH /api/admin/products/settings`, `POST/PUT/DELETE /api/admin/products` |
| **Education** | `GET /api/education` | `PATCH /api/admin/education/settings`, `POST/PUT/DELETE /api/admin/courses` |
| **Contact** | `GET /api/contact` | `PATCH /api/admin/contact` |
| **Consultations** | `POST /api/consultations` | `GET /api/admin/consultations`, `PATCH/DELETE /api/admin/consultations/:id` |
| **Demo Requests** | `POST /api/demo-requests` | `GET /api/admin/demo-requests`, `PATCH/DELETE /api/admin/demo-requests/:id` |
| **Media** | `GET /uploads/:file` | `POST /api/admin/upload` |
