# SAMA - Recommended Next Steps

Continue in this order so we do not disturb the database unnecessarily:

1. Open the ZIP in VS Code and connect `.env.local` to the existing SAMA Supabase project.
2. Run `npm install`, then `npm run dev` and test Patient, Doctor, and Admin login.
3. Confirm the existing Supabase Phase 2 schema is already applied before running any SQL.
4. Test the full appointment path: patient books -> doctor sees it -> doctor updates it -> prescription/summary appears for patient.
5. Finish/admin-test doctor approval, reviews, posts, care coordination, and payment-status workflows.
6. Deploy the same tested source to Vercel and add the two Vite/Supabase environment variables there.
7. After the MVP workflow is stable, choose the real video provider and then add production messaging/payment integrations separately.

The next development session should start with **Step 1: local VS Code launch and role-by-role smoke test**.
