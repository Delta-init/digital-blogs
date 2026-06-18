# Delta Institutions — Journal

A blog application with a clean **editorial** UI. It is API- and storage-compatible
with the CLT blogs app: identical request/response shapes, API endpoints, MongoDB
schema and Cloudinary storage — only the UI is new (and rewritten to be bug-free).

## Stack
- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- MongoDB via Mongoose · Cloudflare R2 (S3-compatible) for images
- `react-quill-new` rich-text editor

## Setup
```bash
npm install
cp .env.example .env   # fill in MONGO_URI + R2 credentials
npm run dev            # http://localhost:3012
```

### R2 media storage
Set these in `.env` (see `.env.example`):
- `R2_ACCOUNT_ID` — Cloudflare account ID
- `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` — R2 API token
- `R2_BUCKET_NAME` — bucket to store uploads in (under a `blog/` prefix)
- `R2_PUBLIC_BASE_URL` — public base URL for the bucket (r2.dev dev URL or a
  custom domain), used to build the returned image URL

`POST /api/upload` streams the file to R2 and returns `{ secure_url, url, key }`
— `secure_url` is kept for compatibility with the existing client. Legacy
Cloudinary image URLs already stored in the database still render.

## Admin
- URL: `/admin/login`
- Username: `admin_root`
- Password: `admin123`

Auth uses an httpOnly `admin_auth` cookie (7-day expiry), same as the original.

## Routes
| Page | Path |
| --- | --- |
| Journal (home) | `/` |
| Article | `/blog/[id]` |
| Login | `/admin/login` |
| Dashboard | `/admin/dashboard` |
| Create | `/admin/create` |
| Edit | `/admin/edit/[id]` |

## API (unchanged contract)
| Method | Endpoint | Notes |
| --- | --- | --- |
| GET | `/api/blogs` | optional `?category=Tag`; returns serialized posts |
| POST | `/api/blogs` | admin only; create |
| GET | `/api/blogs/[id]` | single post |
| PUT | `/api/blogs/[id]` | admin only; update |
| DELETE | `/api/blogs/[id]` | admin only; delete |
| GET | `/api/blogs/tags` | `{ tag: count }` map |
| GET | `/api/users` | list authors |
| POST | `/api/users` | admin only; create author |
| POST | `/api/upload` | admin only; uploads to R2, returns `{ secure_url, url, key }` |
| POST | `/api/auth/login` | sets `admin_auth` cookie |
| POST | `/api/auth/logout` | clears cookie |
| GET | `/api/auth/verify` | 200 if authed, else 401 |
