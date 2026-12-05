# Keystone

Keystone helps people understand medical instructions in their own language, find affordable care, and get help paying for it. It has no accounts: everything it remembers stays in the visitor's browser.

## Turn on translation (required)

Medical translation and the automatic translation of interface text use **Google Cloud Translation**. Without a key, only the English plain-language rewrite works.

1. Create a Google Cloud project and enable the **Cloud Translation API**. The first 500,000 characters each month are free.
2. If you will handle patient information for a clinic or health plan, accept the **Google Cloud HIPAA Business Associate Addendum** in the Cloud console.
3. Create an API key and **restrict it to the Cloud Translation API**.
4. Set a **budget alert** in Google Cloud Billing.
5. In Figma Make, add the key as a secret environment variable named `GOOGLE_TRANSLATE_API_KEY`. Never put it in a `NEXT_PUBLIC_` variable.

## Fill in the legal details (required before launch)

The legal pages read these public environment variables (see `src/config/operator.ts`):

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_OPERATOR_NAME` | Person or organization responsible for the app |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address for privacy requests, accessibility feedback and complaints |
| `NEXT_PUBLIC_MAILING_ADDRESS` | Postal address for legal notices (optional, recommended) |
| `NEXT_PUBLIC_GOVERNING_STATE` | State whose law governs the Terms of Use |

Until the first two are set, the legal pages show a "Setup needed" notice. Have a health-privacy lawyer review the Privacy Policy, Consumer Health Data Privacy Policy and Terms of Use before launch.

## How privacy works

- Preferences, onboarding answers and consent records live in `localStorage` under `keystone-` keys. Settings → Delete my data removes them.
- `/keystone-api/translate` translates in memory, never logs request bodies, sets `no-store`, checks the request's origin, requires consent and rate-limits by hashed IP.
- Before sending, the browser checks for names, phone numbers, emails, dates, Social Security and record numbers and offers to remove them (`src/lib/phi-detect.ts`).
- `/keystone-api/ui-strings` only translates the app's own fixed sentences (`i18n/catalog.generated.ts`), never user text.
- Fonts are bundled with the app. There are no analytics, ads or tracking cookies.
- Site-wide security headers are set in `next.config.ts`.

Figma does not sign HIPAA Business Associate Agreements. For use by a HIPAA-covered clinic or health plan, host the app on a platform that will sign one.

## Languages

The interface supports 15 written languages plus an ASL access mode. Safety, consent, emergency and onboarding text is hand-written for every language in `src/app/(frontend)/i18n/locales/` and should be reviewed by native speakers. All other interface text is translated automatically by Google and cached.

After changing interface text, run:

```bash
pnpm i18n:extract   # rebuild the list of translatable sentences
pnpm test:logic     # check locales, plain-language rules and personal-detail detection
pnpm typecheck
```
