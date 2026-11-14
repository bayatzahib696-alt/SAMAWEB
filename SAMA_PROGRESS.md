# SAMA Project - Current Progress

## What was already built before this package

SAMA is a React/Vite + Supabase telehealth MVP with three user areas:

### Patient

- Patient login/signup and role dashboard.
- Doctor directory and doctor detail pages.
- Doctor search/filter flow and appointment booking.
- Appointment list/status tracking.
- Visit summary/prescription viewing and print page.
- Medical profile fields including allergies, current medicines, medical notes, blood type, and emergency contact.

### Doctor

- Doctor login/signup with specialty, medical license, experience, and consultation fee.
- Doctor dashboard and appointment management.
- Prescription/visit-summary writing flow.
- Professional profile editor with biography, education, languages, clinic/city, availability, profile photo URL, and banner URL.
- Doctor posts.
- Care-coordination requests for the MVP.

### Admin

- Admin dashboard.
- Doctor approval workflow.
- Appointment oversight.
- User list.
- Payments view.
- Doctor posts/reviews oversight.
- Care-coordination request view.

### Shared platform work

- Supabase Authentication and database integration.
- Existing SQL migrations/manual setup files and role/RLS work.
- English, Dari, and Pashto language support.
- A prototype video-call route exists, but it is still a placeholder rather than a production video provider.

## What was added/changed in this package

1. **New SAMA logo everywhere**
   - Website assets are based on the supplied SAMA PDF logo.
   - Header/app-shell branding, login screens, homepage, footer, favicon, and error pages now use the new identity.

2. **New approved colors across the website**
   - Navy: `#0C0D21`
   - Emerald: `#037E76`
   - Soft White: `#E5E2F0`
   - Semantic Tailwind theme tokens were remapped so existing patient/doctor/admin pages inherit the SAMA palette.

3. **Homepage refresh**
   - Responsive SAMA landing page.
   - Patient, Doctor, and Admin portal shortcuts.
   - SAMA feature overview, doctor examples, specialties, and simple workflow section.
   - Language switcher stays available.

4. **Simpler VS Code local launch**
   - The project now uses a normal static Vite SPA config for both `npm run dev` and `npm run build`.
   - The old server/SSR entry files were removed from this clean package so local development is easier to understand.
   - `START-SAMA.bat` is included for Windows.

5. **Simpler Vercel deployment**
   - `vercel.json` is already configured for a Vite SPA.
   - Deep-link rewrites are included.
   - `DEPLOY-SAMA-VERCEL.bat` is included.
   - `.env.example` contains only the two public frontend Supabase variable names and no real credentials.

6. **Previous Phase 2 work is preserved**
   - The earlier SAMA feature patch and `supabase/manual/sama_phase2_features.sql` remain in the package.
   - No live Supabase database was changed by preparing this ZIP.

## Verification performed for this package

- TypeScript project check: `tsc --noEmit` passed after cleaning three pre-existing type errors.
- Real `.env.local`, `.git`, `node_modules`, `dist`, and Vercel local metadata are excluded from the delivery ZIP.
- A Linux production bundle could not be executed inside the artifact sandbox because the recovered historical `node_modules` came from Windows and contains Windows-only native Rollup/Tailwind binaries. The final ZIP intentionally excludes those old modules; a normal `npm install` on your computer or Vercel installs the correct platform packages.
