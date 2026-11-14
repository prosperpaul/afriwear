# Switching on AfriWear accounts (Supabase)

Customer accounts (sign in, create account, Google sign-in, password resets) run
on **Supabase**, a free service that stores accounts and passwords securely.
Until the steps below are done, the site works normally and the sign-in page
says accounts are coming soon.

It takes about 20 minutes. You'll need a Google account.

---

## 1. Create the Supabase project (5 min)

1. Go to <https://supabase.com> and sign up (free).
2. Click **New project**. Name it `afriwear`, choose a strong database
   password (save it somewhere safe), and pick the region closest to most of
   your customers (e.g. *West EU (London)* or *Central EU (Frankfurt)*).
3. Wait a minute for it to finish setting up.

## 2. Connect the site to Supabase (2 min)

1. In Supabase, open **Project Settings → API** (or **Connect**).
2. Copy the **Project URL** and the **publishable key** (older projects call it
   the `anon` `public` key). Both are safe to use in a website.
   **Never copy the `service_role` / secret key.**
3. In the project folder, copy `.env.example` to a new file called
   `.env.local` and paste the two values in:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxx
   ```

4. Restart the dev server (`pnpm dev`). A **Sign in** button now appears in
   the header.

`.env.local` is never committed to git. When the site goes live on Vercel, add
the same two values under **Vercel → Project → Settings → Environment
Variables**.

## 3. Tell Supabase your website addresses (2 min)

In Supabase, open **Authentication → URL Configuration**:

- **Site URL**: your live address (e.g. `https://afriwear.vercel.app`), or
  `http://localhost:3000` while testing.
- **Redirect URLs**: add each of these (use your real addresses):
  - `http://localhost:3000/**`
  - `http://localhost:3002/**` (use whichever port `pnpm dev` shows)
  - `https://your-live-site.vercel.app/**`

## 4. Switch on Google sign-in (10 min)

1. Go to <https://console.cloud.google.com>, create a project called
   `AfriWear`.
2. **APIs & Services → OAuth consent screen**: choose *External*, fill in the
   app name (AfriWear), your support email and the logo if you like. Save.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized redirect URI**: copy it from Supabase
     (**Authentication → Sign In / Providers → Google**, shown as
     *Callback URL*). It looks like
     `https://xxxxxxxx.supabase.co/auth/v1/callback`.
4. Copy the **Client ID** and **Client secret** Google gives you.
5. Back in Supabase, **Authentication → Sign In / Providers → Google**: turn it
   on, paste the Client ID and Client secret, and save.

## 5. Make the emails look like AfriWear (optional, 5 min)

Supabase sends "confirm your email" and "reset your password" emails. In
**Authentication → Emails** you can change their wording. For many sign-ups,
connect your own email sender under **Authentication → Emails → SMTP
settings**, because Supabase's built-in sender is limited to a few emails per hour.

## 6. Test it

1. Open `/account/sign-in` and create an account with your email.
2. Click the link in the confirmation email. You land on your account page.
3. Sign out, then try **Continue with Google**.
4. Try **Forgot password?** and follow the email.

---

### What's stored

Supabase keeps each customer's email, name, country and an encrypted
password (or their Google link). AfriWear never sees passwords. Order history
in accounts will come with the next stage (saving orders in the database).
