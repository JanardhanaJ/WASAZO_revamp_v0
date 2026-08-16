# WASAZO Backend

Spring Boot 3 (Java 21) REST API backing the inquiry form on the WASAZO website. Deploys separately from the frontend (Railway or Render — Hostinger shared hosting cannot run Java).

## Requirements

- Java 21
- Maven 3.9+
- PostgreSQL 14+ (local dev: create a `wasazo_dev` database)

## Running locally

```
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

Set these environment variables before running (or override the `dev` defaults in `application-dev.yml`):

| Variable | Purpose |
|---|---|
| `DB_USERNAME` / `DB_PASSWORD` | PostgreSQL credentials |
| `CORS_ALLOWED_ORIGINS` | Comma-separated frontend origin(s), e.g. `http://localhost:3000` |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Credentials for `GET /api/inquiries` (HTTP Basic) |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USERNAME` / `SMTP_PASSWORD` | Outbound email for inquiry notifications |
| `NOTIFICATION_EMAIL_TO` / `NOTIFICATION_EMAIL_FROM` | Notification email addresses |
| `NOTIFICATION_WHATSAPP_TO` | Phone number (without country code) to receive SMS/WhatsApp alerts |
| `MSG91_AUTH_KEY` / `MSG91_TEMPLATE_ID` | MSG91 credentials for the SMS/WhatsApp notification channel |

In production, set `spring.profiles.active=prod` and provide `DATABASE_URL`, `DB_USERNAME`, `DB_PASSWORD` for the managed Postgres instance, plus the same notification variables above.

## API

- `POST /api/inquiries` — public. Validates and persists an inquiry, then fires async email + WhatsApp/SMS notifications.
- `GET /api/inquiries` — HTTP Basic auth (`ADMIN_USERNAME`/`ADMIN_PASSWORD`). Returns all inquiries as JSON.

## Database migrations

Schema is managed by Flyway (`src/main/resources/db/migration`), not Hibernate auto-DDL. Add new migrations as `V{n}__description.sql`.
