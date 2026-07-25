# LeadDesk Mini

A small lead-capture product with a public marketing site and a protected admin
console. Built for the Digital Heroes training task.

The public side is **Northbound**, a fictional digital product studio: visitors
submit a project enquiry (name, email, budget range, message) which is validated
on both the client and the server, then persisted to MySQL. Staff sign in at
`/admin` to search, filter, and move leads through a New → Contacted → Closed
pipeline.

The interface is a warm, dark, editorial design — near-black canvas, an
amber→orange signature gradient, oversized Bricolage Grotesque display type with
Fraunces italic accents, bento-grid sections, and a curated photography
showcase. It is heavily but responsibly animated: GSAP scroll reveals, an
ambient cursor-following glow, a custom cursor, a scroll-progress bar, and a
capability marquee — all gated behind `prefers-reduced-motion`.

---

## Stack

| Layer     | Technology                                                      |
| --------- | --------------------------------------------------------------- |
| Frontend  | React 19, Vite, Tailwind CSS v4, Framer Motion, GSAP/ScrollTrigger |
| Backend   | Java 17, Spring Boot 3.3, Spring Security, Spring Data JPA        |
| Database  | MySQL 8 (H2 in-memory for the test profile)                       |

---

## Architecture

```
leaddesk-mini/
├── backend/                     Spring Boot API
│   └── src/main/java/com/digitalheroes/leaddesk/
│       ├── model/               Lead entity, LeadStatus + BudgetRange enums
│       ├── repository/          Spring Data JPA repository + search query
│       ├── service/             Business logic and transaction boundaries
│       ├── controller/          REST endpoints
│       ├── dto/                 Request/response records with Bean Validation
│       ├── config/              Security policy and CORS
│       └── exception/           Global handler -> consistent JSON errors
└── frontend/                    React SPA
    └── src/
        ├── pages/               Landing, Admin (code-split)
        ├── sections/            Hero, Services, SelectedWork, Process, LeadForm
        ├── components/          Reveal, MagneticButton, Counter, Aurora,
        │                        Marquee, CursorGlow, CustomCursor, form fields
        └── lib/                 API client, validation, design tokens, gsap setup
```

### Data model

A `leads` table, with `status` and `created_at` indexed to keep the admin
filter fast as the table grows.

| Column         | Type                                | Notes                              |
| -------------- | ----------------------------------- | ---------------------------------- |
| `id`           | BIGINT, auto-increment              | Primary key                        |
| `name`         | VARCHAR(120), not null              |                                    |
| `email`        | VARCHAR(254), not null              | Normalised to lowercase on write   |
| `budget_range` | ENUM, not null                      | Type-safe bracket, not free text   |
| `message`      | VARCHAR(2000), not null             |                                    |
| `status`       | ENUM, not null                      | `NEW` / `CONTACTED` / `CLOSED`     |
| `created_at`   | TIMESTAMP, not null, immutable      | Set by Hibernate on insert         |
| `updated_at`   | TIMESTAMP, not null                 | Maintained on every update         |

Budget and status are modelled as **enums rather than strings** so the values
are constrained at the type level and stay reportable. Emails are deliberately
**not unique** — the same person may legitimately enquire more than once, and
each enquiry is its own lead.

### API

| Method  | Endpoint                   | Access | Purpose                              |
| ------- | -------------------------- | ------ | ------------------------------------ |
| `POST`  | `/api/leads`               | Public | Submit a lead from the landing form  |
| `GET`   | `/api/leads`               | Admin  | List leads (`q`, `status`, `page`, `size`) |
| `GET`   | `/api/leads/stats`         | Admin  | Aggregate counts by status           |
| `PATCH` | `/api/leads/{id}/status`   | Admin  | Move a lead to a new status          |
| `GET`   | `/api/health`              | Public | Health probe for the host platform   |

Validation failures return `400` with a `fieldErrors` map, so the frontend can
place each message against the field that produced it:

```json
{
  "timestamp": "2026-07-24T11:44:38Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "fieldErrors": { "email": "Enter a valid email address" }
}
```

---

## Running locally

**Prerequisites:** Java 17+, Maven, Node 18+, and a running MySQL 8 instance.

### 1. Backend

The schema is created automatically on first run
(`createDatabaseIfNotExist=true` plus Hibernate DDL), so no manual SQL is
needed. Supply your MySQL password via environment variable:

```bash
cd backend
DB_PASSWORD=your_mysql_password mvn spring-boot:run
```

The API starts on <http://localhost:8080>.

Configuration is environment-driven, with local-development defaults — no
credentials are committed:

| Variable                    | Default                    | Purpose                     |
| --------------------------- | -------------------------- | --------------------------- |
| `DB_URL`                    | `jdbc:mysql://localhost:3306/leaddesk?...` | JDBC connection string |
| `DB_USERNAME`               | `root`                     | Database user               |
| `DB_PASSWORD`               | *(empty)*                  | Database password           |
| `APP_ADMIN_USERNAME`        | `admin`                    | Admin console username      |
| `APP_ADMIN_PASSWORD`        | `admin123`                 | Admin console password      |
| `APP_CORS_ALLOWED_ORIGINS`  | localhost dev ports        | Comma-separated origins     |

> If you prefer not to pass the password on each run, create
> `backend/src/main/resources/application-local.properties` with
> `spring.datasource.password=...`. It is git-ignored and loaded automatically,
> which also makes the IDE Run button work without extra configuration.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The site starts on <http://localhost:5174>. Copy `.env.example` to `.env` if
your backend is not on `http://localhost:8080`.

Sign in to `/admin` with the credentials above (`admin` / `admin123` by
default).

---

## Notable implementation details

**Validation runs on both sides, with one source of truth.** Bean Validation
constraints on the server are mirrored in `frontend/src/lib/validation.js`
using identical wording, so the same rule never surfaces as two different
messages. Client-side checks fire on blur (not on every keystroke) and clear
as soon as the field is corrected. If a rule only the server catches trips,
its `fieldErrors` response is mapped back onto the right inputs. On a failed
submit, focus moves to the first invalid field.

**Auth is stateless HTTP Basic over BCrypt.** `POST /api/leads` is public;
everything else requires an authenticated admin. Credentials are verified
against a protected endpoint before the dashboard renders, and a `401` at any
point returns the user to the sign-in screen rather than leaving them on a
dashboard that cannot load.

**Status updates are optimistic and roll back.** The row updates immediately,
then reverts with an error banner if the server rejects the change.

**Accessibility.** Visible labels and focus rings throughout, errors announced
via `role="alert"`, `aria-invalid` / `aria-describedby` wired to their
messages, a skip link, tap targets at or above the minimum size, and full
support for `prefers-reduced-motion` — motion is built inside
`gsap.matchMedia`, so reduced-motion users get the static layout rather than a
suppressed animation. Animations use `gsap.from`, so content's resting state is
its visible one and nothing depends on JavaScript to be readable.

**Performance.** The admin route is code-split out of the initial bundle,
fonts load with `display=swap`, and the leads table scrolls inside its own
container so the page body never scrolls horizontally. The table collapses to
stacked cards below the `md` breakpoint.

---

## Known limitations

- Admin credentials are a single account held in configuration rather than a
  user table; a real deployment would want proper accounts and rotation.
- The admin session keeps its Basic credentials in `sessionStorage` so a reload
  does not sign you out. A token-based flow with short-lived credentials would
  be the next step.
- Lead listing is paginated server-side but the UI requests a single large
  page; wiring up the pagination controls is the natural follow-up.

---

Built for Digital Heroes Training Task — <https://digitalheroesco.com>
