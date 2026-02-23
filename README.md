# IamSMART website (www.iamsmart.in)

Static pages for the public website.

## forget-password

- **URL:** `https://www.iamsmart.in/forget-password` or `https://www.iamsmart.in/forget-password?userId=...`
- **File:** `forget-password.html`

**Two flows on one page:**
1. **No `userId` in URL:** User enters **email** → calls `POST /api/users/forgot-password` → shows “Check your email”.
2. **`userId` in URL** (from email link): User enters **new password** and **confirm password** → calls `POST /api/users/set-password` → shows “Password updated”.

Deploy so that `/forget-password` serves this file (rewrite or SPA fallback).

## change-password

- **URL:** `https://www.iamsmart.in/change-password?userId=...`
- **File:** `change-password.html`

Users land here from the “password expired” email link. The page shows:
- New password
- Confirm password

On submit it calls `POST https://api.iamsmart.in/api/users/set-password` (no auth) with `{ userId, newPassword, confirmPassword }`.

### Deployment

- **Option A:** Serve `change-password.html` at path `/change-password` (server rewrite or SPA fallback).
- **Option B:** Serve as `/change-password.html` and use redirect from `/change-password` to `/change-password.html?userId=...` (link in email must include `.html` if you use this).

### API base URL

The page uses `https://api.iamsmart.in` by default. To override (e.g. for staging), set before load:

```html
<script>window.IAMSMART_API_BASE = 'https://testapi.iamsmart.in';</script>
<script src="..."></script>
```

Or host a copy of the page with the variable set.

---

## APK download (Download Our App button)

The “Get it on Google Play” button on the website triggers a download of the **latest APK** from the server. It calls `GET https://api.iamsmart.in/api/public/latest-apk` (no auth). The API streams the APK file from S3 and the browser downloads it. To use a different API (e.g. staging), set `window.IAMSMART_API_BASE = 'https://testapi.iamsmart.in'` before the script runs.
