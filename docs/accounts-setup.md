# Turning on Keystone accounts (free)

Accounts are optional. Until they are set up, Keystone works exactly as before and has no
translation limit. Once they are on:

- People without an account get 5 free translations (`FREE_TRANSLATIONS` in
  `src/config/accounts.ts`), then are asked to create a free account or sign in.
- An account saves settings, medical info and past translations, and brings them back on any
  phone, computer or the installed app.
- Everything saved is encrypted on the person's device with a key made from their password.
  The server never receives the password and cannot read what is saved. A forgotten password
  means the saved info cannot be recovered (Keystone says so before anyone signs up).

## 1. Create a free Supabase project (about 5 minutes)

1. Go to https://supabase.com and sign up (the Free plan needs no card).
2. **New project** -> give it a name such as `keystone`, choose a strong database password
   (you will not need it in Keystone), pick the region closest to your users -> **Create**.

## 2. Create the table

1. In the project, open **SQL Editor** -> **New query**.
2. Paste everything in `supabase/setup.sql` and press **Run**.

## 3. Adjust sign-up settings

**Authentication -> Sign In / Providers -> Email**:

- Turn **Confirm email** off. Supabase's built-in email service only sends a few emails per hour,
  which would block sign-ups. Keystone does not need a confirmed address.
  (If you keep it on, add your own email service under Authentication -> Emails -> SMTP.)

**Authentication -> URL Configuration**: set **Site URL** to
`https://wanglucyumich.github.io/keystone/`.

## 4. Give Keystone the two public values

In Supabase: **Project Settings -> API** (or **Data API**). Copy:

- **Project URL** (looks like `https://abcd1234.supabase.co`)
- **anon public** key (a long string). This key is designed to be public: the table's
  row-level security rules only let each person read and change their own row.
  Never use the `service_role` key anywhere in Keystone.

Then add them where the site is built:

- **GitHub** (website + installable app): repository **Settings -> Secrets and variables ->
  Actions -> Variables** -> add `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Then re-run the
  "Publish demo site" workflow (or push any change).
- **Figma Make**: add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the
  project's environment settings.

## Free plan limits worth knowing

- 50,000 monthly active users and 500 MB of database on the Free plan.
- Free projects are **paused after a week with no activity**. A paused project shows
  "Keystone could not connect" on sign-in until you press **Restore** in the Supabase dashboard.
  Any real use keeps it awake.

## Legal

Turning accounts on means Keystone stores email addresses and encrypted health information.
The Privacy Policy and Consumer Health Data Privacy Policy update themselves to describe this
when accounts are on. Have a privacy lawyer review them before launch (the FTC Health Breach
Notification Rule and state laws such as Washington's My Health My Data Act can apply even
though HIPAA generally does not).
