# Harmony Steps Website

React website for Harmony Steps Dance Company.

## Run locally

```sh
npm install
npm start
```

The development site runs at `http://localhost:3000`.

## Build

```sh
npm run build
```

## Main routes

- `/` — home
- `/classes-page` — timetable
- `/event-page` — events
- `/gallery-page` — gallery
- `/merch-page` — merchandise
- `/contact-page` — contact form and details
- `/admin` — sign-in protected gallery and events editor

When Supabase is configured, `/admin` uses Supabase Auth and shared Supabase storage for events and gallery photos. Without Supabase environment variables, the app retains its local-browser fallback for development.

Page components live in `src/views`; shared interface components live in `src/components`; static images and other public files live in `public`.

## Supabase admin setup

The `/admin` page can use Supabase for shared event and gallery updates.

1. In your Supabase project, open **SQL Editor**, create a new query, paste in [`supabase/setup.sql`](supabase/setup.sql), and run it.
2. In **Authentication → Users**, create or invite the admin account. Copy its user UID.
3. In SQL Editor, add the UID to the allowlist:

   ```sql
   insert into public.admin_users (user_id)
   values ('PASTE-THE-ADMIN-USER-UID-HERE');
   ```

4. In **Authentication → Sign In / Providers**, turn off new email sign-ups after the admin account exists.
5. Copy `.env.example` to `.env.local` and enter the Supabase project URL and publishable key. Restart `npm start` after changing environment variables.
6. For the deployed site, add `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_PUBLISHABLE_KEY` to the hosting provider’s build environment, then deploy a new build.

The setup script creates public-readable event/gallery metadata, admin-only write policies, the public `studio-photos` bucket, and records for the current bundled gallery photos. Existing event/photo changes saved in a browser’s old IndexedDB store are not automatically copied to Supabase; re-add any events or uploaded photos you want to keep through the connected admin page.

Only use the publishable key in the website. Never put a Supabase secret or service-role key in frontend code or `.env.local`.
