# Setting up Strapi for this project

Strapi runs as its own separate server/project — not inside this React app.
Do these steps in a folder next to `fashion_shop`, not inside it.

## 1. Create the Strapi project

```bash
cd ..
npx create-strapi-app@latest hers-backend --quickstart
```

This installs Strapi, starts it, and opens `http://localhost:1337/admin` in
your browser where you'll create your admin account (name/email/password —
this is just for you, separate from Clerk).

Keep this server running (`npm run develop` inside `hers-backend`) whenever
you're working on the frontend.

## 2. Create the Product content type

In the admin panel: **Content-Type Builder → Create new collection type**,
name it `product` (singular, lowercase — Strapi pluralizes it to `products`
for the API automatically). Add these fields:

| Field name  | Type                          |
|-------------|-------------------------------|
| name        | Text (Short text)             |
| category    | Text (Short text)             |
| price       | Number (Decimal)              |
| rating      | Number (Decimal)              |
| image       | Text (Short text — a URL)     |
| description | Text (Long text)              |
| images      | JSON                          |
| sizes       | JSON                          |
| colors      | JSON                          |
| stockCount  | Number (Integer)              |
| reviews     | JSON                          |

Click **Save** (Strapi restarts itself, this is normal).

## 3. Allow public read access

**Settings → Users & Permissions Plugin → Roles → Public** → find
**Product** in the permissions list → check **find** and **findOne** →
**Save**.

Without this step, the frontend's product requests will get a 403.

## 4. Create an API token (for seeding only)

**Settings → API Tokens → Create new API Token**
- Name: `seed`
- Token type: **Full access**
- Save, then copy the token shown — it's only displayed once.

## 5. Import your existing 20 products

Back in the `fashion_shop` frontend folder:

```bash
STRAPI_URL=http://localhost:1337 STRAPI_API_TOKEN=paste-your-token-here node strapi/seed.mjs
```

Check **Content Manager → Product** in Strapi to confirm 20 entries showed
up (already published).

## 6. Point the frontend at it

In `fashion_shop/.env`:

```
VITE_STRAPI_URL=http://localhost:1337
```

Run `npm run dev` and the Home/Products/Product Details pages should now
be reading live from Strapi.

## Deploying later

When you're ready to put this online, Strapi needs its own hosting
(Strapi Cloud, Railway, Render, a VPS, etc.) — `localhost:1337` only works
while your own machine is running it. `VITE_STRAPI_URL` just needs to be
updated to wherever it ends up living.
