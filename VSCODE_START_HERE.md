# SAMA - Start Here in VS Code

This package is prepared so the project can be continued entirely from VS Code and deployed to Vercel as a normal Vite SPA.

## 1. Open the project

1. Extract this ZIP to a normal project folder, for example `D:\Projects\SAMA`.
2. In VS Code choose **File > Open Folder** and open the extracted SAMA folder.
3. Open **Terminal > New Terminal** in VS Code.

## 2. First local setup

In the VS Code terminal run:

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

Then open `.env.local` in VS Code and replace the two placeholder values with your existing SAMA Supabase project values:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

Do not commit `.env.local` and do not send it to anyone.

You can also run `START-SAMA.bat` from the VS Code Explorer after `.env.local` is ready.

## 3. Production build check

Before a deployment, run:

```powershell
npm run build
```

A successful build creates the `dist` folder.

## 4. Easy Vercel launch from the VS Code terminal

First deployment/link:

```powershell
npx vercel
```

Production deployment after the project is linked:

```powershell
npx vercel --prod
```

Or run `DEPLOY-SAMA-VERCEL.bat` from the project folder.

The included `vercel.json` sends browser refreshes and deep links such as `/patient/appointments` back to `index.html`, so the SPA router can open the correct page.

## 5. Vercel environment variables

In the Vercel project, add these names with the same values used locally:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Redeploy after changing environment variables.

## 6. What not to change yet

- Keep the existing SAMA Supabase database structure and RLS work intact.
- Do not create a second Supabase project just for deployment.
- Do not put Supabase secrets/service-role keys in frontend files.
- The Phase 2 SQL in `supabase/manual/sama_phase2_features.sql` is included from the previous SAMA work; do not rerun it blindly on a database where it was already applied.

## 7. Where to continue coding

- Home page: `src/routes/index.tsx`
- Patient pages: `src/routes/patient.*.tsx`
- Doctor pages: `src/routes/doctor.*.tsx`
- Admin pages: `src/routes/admin.*.tsx`
- Shared logged-in header/navigation: `src/components/app-shell.tsx`
- Login/signup: `src/components/auth-card.tsx`
- Languages: `src/lib/language.tsx`
- Supabase client: `src/integrations/supabase/client.ts`
- Brand/theme: `src/styles.css`
- Logo files: `public/sama-logo.png`, `public/sama-mark.png`

## 8. Current SAMA brand

- Navy: `#0C0D21`
- Emerald: `#037E76`
- Soft White: `#E5E2F0`

These values are centralized in `src/styles.css` as `--sama-navy`, `--sama-emerald`, and `--sama-white`.
