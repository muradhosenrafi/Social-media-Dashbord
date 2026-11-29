# DateNexa admin dashboard

## First-time setup

1. In `backend/.env`, set `ADMIN_EMAIL` to the email you will use for the administrator account. Set `ADMIN_SETUP_KEY` to a private random value of at least 32 characters. Generate one in PowerShell with:

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
   ```

2. Set `DASHBOARD_URL=http://localhost:5173` in `backend/.env`. For password reset emails, use either `GMAIL_USER` plus a Gmail app password in `GMAIL_APP_PASSWORD`, or configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and optionally `MAIL_FROM`.

3. Start the backend from `backend/` using `npm start`.

4. Start this dashboard from `dashbord/` using `npm run dev`, then open `http://localhost:5173/register`. Create the one administrator account with the configured email and setup key.

Admin registration is disabled until the server settings exist and is closed after the first admin is created. The setup key is checked by the backend and is never bundled into the app. Admin requests use the backend's signed HttpOnly session cookie. Redux caches only the administrator's display profile in localStorage; the server checks the admin role for each protected API request.

## Current sections

- **Overview:** member counts, verified accounts, recent signups.
- **Members:** filter verified/unverified identities, search accounts, and open member details including profile photos, location, contact/profile fields, and submitted NID/selfie images. The review dropdown updates the member's identity badge in MongoDB.
- **Attention:** add, edit, reorder, show, or hide the scrolling messages in the public website ticker.
- **Website settings:** save site name, announcement, maintenance status, and maintenance message in MongoDB's `AdminDashboard` collection.

The Attention ticker reads its enabled messages from the public API and updates after a visitor reloads the site. Other website settings are stored in MongoDB; the public website still needs to consume those settings before maintenance mode or the general announcement affects visitors.

Identity documents are stored as private verification records and returned only by admin-protected routes. The previous frontend verification flow kept demo results in browser storage and did not retain uploaded images in MongoDB, so existing members must submit their ID and selfie again before they can be reviewed here. New uploads are limited to 4 MB per image.

Useful next sections for operating DateNexa are content moderation, reports and safety review, member account actions, analytics, and security/audit logs.
