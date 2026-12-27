# Secondread

Landing page for Secondread, a plain-English security scorecard for founders who built an app with Lovable, Bolt, or Replit and can't read the code it produced.

**Live:** https://secondread-sigma.vercel.app

This repo is the validation page only. It explains the offer and collects emails. The scanner itself is not built yet, and the scorecard shown on the page is a sample for a fictional app.

## Stack

- React and Vite, with plain CSS
- Supabase (Postgres) for signups, called directly over its REST API
- Vercel for hosting

## Run it locally

Requires Node 20.19+ or 22.12+.

```bash
npm install
cp .env.example .env   # then fill in the two values below
npm run dev
```

| Variable | Where to find it |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase dashboard, **Connect** button |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase dashboard, **Settings → API Keys** (starts with `sb_publishable_`) |

Both values end up in the browser bundle, which is expected for a publishable key. Never put a secret or `service_role` key in a `VITE_` variable.

## Database

Run [`supabase/migrations/20261227090000_create_leads.sql`](supabase/migrations/20261227090000_create_leads.sql) in the Supabase SQL editor of a new project. It creates one table, `leads`:

| Column | Contents |
| --- | --- |
| `email` | The address submitted |
| `created_at` | Set by the database |
| `source` | Which button or form was used, such as `hero` or `pricing_monitor` |
| `tier` | Pricing tier, if one was clicked |

The public site can insert a lead and nothing else. Reading, updating, and deleting are blocked by both table privileges and row level security. View signups in the Supabase **Table Editor**.

When adding a new form or tier, add its `source` or `tier` value to the table's check constraints too, or the insert will be rejected.

## Project layout

| Path | Contents |
| --- | --- |
| `src/content.js` | Most page copy: problem, steps, sample findings, benefits, pricing, FAQ |
| `src/App.jsx` | Page sections, hero and final call-to-action copy, signup dialog |
| `src/CaptureForm.jsx` | Email form, validation, honeypot, success state |
| `src/leads.js` | Saves a signup to Supabase |
| `src/visuals.jsx` | Score gauge, hero illustration, icons |
| `src/styles.css` | Design tokens at the top, then styles |
| `index.html` | Title, description, and social share tags |

## Deploy

Set both environment variables for Production in Vercel, then:

```bash
vercel deploy --prod
```

Share tags use the project's production domain, read at build time. After adding a custom domain, redeploy to update them.
