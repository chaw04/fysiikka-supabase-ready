# Fysiikka: Supabase & Google OAuth Setup

This project is a static HTML/CSS/JavaScript website. It does not use React, Next.js, or a bundler that reads `.env` files at runtime. The browser reads only the **public** Supabase Project URL and **Publishable key** from `dist/supabase-config.js`.

## Implemented Architecture

- `supabase/migrations/202611300001_fysiikka_schema.sql`: `public.profiles` and `public.fysiikka_progress` tables, signup profile trigger, and Row-Level Security (RLS) policies.
- `dist/supabase-config.js`: Public Supabase Project URL and Publishable key.
- `dist/supabase-loader.js`: Lazy-loads `@supabase/supabase-js@2` ESM from jsDelivr when needed.
- `dist/supabase-cloud.js`: Existing `window.FysiikkaCloud` data adapter (`mergeGuestProgress`, `loadCurrentProgress`, `saveCurrentProgress`, `startAutoSync`, `stopAutoSync`, `saveProfile`).
- `dist/supabase-auth.js` & `dist/supabase-auth.css`: Authentication UI (`Continue with Google` and `Continue as Guest`), header account menu, guest banner, automatic guest progress migration on sign-in, strict account isolation on account switching, automatic cloud synchronization, and logout.

## 1. Configure Supabase

1. **Create a project** in [Supabase Dashboard](https://supabase.com/dashboard).
2. **Run the SQL migration**:
   - Open **SQL Editor** -> **New query**.
   - Paste the full contents of `supabase/migrations/202611300001_fysiikka_schema.sql` and run it.
   - Verify in **Database -> Tables** that `public.profiles` and `public.fysiikka_progress` exist with RLS enabled.
3. **Copy public API credentials**:
   - Go to **Project Settings -> API Keys**.
   - Copy **Project URL** (`https://<YOUR_PROJECT_REF>.supabase.co`) and **Publishable key** (`sb_publishable_...` or `anon` public key).
   - Paste them into `dist/supabase-config.js`:

     ```js
     window.FYSIIKKA_SUPABASE_CONFIG = Object.freeze({
       url: 'https://YOUR_PROJECT_REF.supabase.co',
       publishableKey: 'YOUR_SUPABASE_PUBLISHABLE_KEY'
     });
     ```

   - **Security rule**: Never place a `service_role` key, Secret key (`sb_secret_...`), database password, or Google OAuth Client Secret in `dist/supabase-config.js` or any file under `dist/`.
4. **Configure Auth URLs**:
   - Go to **Authentication -> URL Configuration**.
   - Set **Site URL** to your production site URL (or `http://localhost:8000/` while testing locally).
   - Under **Redirect URLs**, add every origin/entry path where the site runs:
     - `http://localhost:8000/`
     - `http://localhost:8000/revision/`
     - `https://<your-production-domain>/`
     - `https://<your-production-domain>/revision/`
5. **Enable Google Provider** (after creating OAuth credentials in Google Cloud below):
   - Go to **Authentication -> Providers -> Google**.
   - Toggle **Enable Sign in with Google** on.
   - Paste the **Client ID** and **Client Secret** from Google Cloud Console and click **Save**.

## 2. Configure Google Cloud Console

1. Open [Google Cloud Console](https://console.cloud.google.com/) and select or create a project.
2. Open **Google Auth Platform** (or **APIs & Services -> OAuth consent screen**):
   - Set **App name** (e.g., `Fysiikka`), **User support email**, and **Developer contact email**.
   - Choose **External** audience.
   - Add authorized domain `supabase.co` (and your production domain if applicable).
   - If the app is in **Testing** publishing status, add your Google test account(s) under **Test users**, or publish the app to **In production** when ready for all students.
3. Create **OAuth 2.0 Client ID**:
   - Go to **Clients** (or **APIs & Services -> Credentials -> Create Credentials -> OAuth client ID**).
   - Choose **Application type: Web application**.
   - Under **Authorized JavaScript origins**, add:
     - `http://localhost:8000`
     - `https://<your-production-domain>`
   - Under **Authorized redirect URIs**, add the Supabase callback URL (found in Supabase Dashboard -> **Authentication -> Providers -> Google**):
     - `https://<YOUR_PROJECT_REF>.supabase.co/auth/v1/callback`
4. Copy the generated **Client ID** and **Client Secret** into **Supabase Dashboard -> Authentication -> Providers -> Google** (never into `dist/`).

## 3. Existing Local Progress Keys Preserved

- `fysiikka-layout-v1`: main app state (completed topics, saved topics, notes, answers, study sessions, weekly goal, timer).
- `fysiikka-exams-v1`: past-paper drafts, self-reviews, multiple-choice attempts, saved items, and revealed solutions.
- `fysiikka-sketch-v1:*`: drawing strokes and sketch notes.
- `fysiikka-fy3-v1`: legacy FY3 app progress.
- `fysiikka-auth-state-v1`: local-only ownership metadata (`owner`, `guestDirty`, `guestAccepted`, `lastSyncAt`), never synced to cloud.

## 4. Verification & Local Testing

Serve `dist/` over HTTP (never `file://`):

```powershell
py -3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000/` in your browser.
