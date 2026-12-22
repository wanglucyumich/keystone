# Keystone

Keystone helps people understand medical instructions in their own language, find affordable care, and get help paying for it. It has no accounts: everything it remembers stays in the visitor's browser.

## No API keys, no running costs

Every feature runs free, on the visitor's own device. Nothing needs an API key or a billing account.

| Feature | How it works |
| --- | --- |
| Medical translation | Chrome and Edge's built-in Translator API, or (Spanish, French, Portuguese) open-source OPUS-MT models run in a Web Worker with Transformers.js (`src/lib/local-translate.ts`, `public/translate-worker.js`). Otherwise the visitor can copy the plain-English text into Google Translate's free website. |
| Photo to text | Tesseract.js OCR in the browser (`src/lib/photo-text.ts`). |
| Read aloud | The device's own voices (Web Speech API). |
| Feedback | A Google Form (`src/config/feedback.ts`); responses go to the owner's Google Sheet. |
| My medical info, settings | Saved only in the browser's `localStorage`. |
| Medicare reminder | A calendar file made in the browser (`src/lib/calendar.ts`). |
| Accounts (optional) | Supabase free plan. Saved info is encrypted on the device with a key from the person's password (`src/lib/account.ts`, `src/lib/vault-crypto.ts`). Off until set up: see `docs/accounts-setup.md`. |

The browser downloads open-source files from jsDelivr and Hugging Face the first time a feature is used. They never receive the visitor's text or photos.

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
- Text, photos and medical info never leave the device.
- Before translating, the browser checks for names, phone numbers, emails, dates, Social Security and record numbers and offers to remove them (`src/lib/phi-detect.ts`).
- Fonts are bundled with the app. There are no analytics, ads or tracking cookies.
- Site-wide security headers are set in `next.config.ts`.

Figma does not sign HIPAA Business Associate Agreements. For use by a HIPAA-covered clinic or health plan, host the app on a platform that will sign one.

## Languages

The interface supports 15 written languages plus an ASL access mode. Safety, consent, emergency and onboarding text is hand-written for every language in `src/app/(frontend)/i18n/locales/` and should be reviewed by native speakers. All other interface text is translated in `src/app/(frontend)/i18n/full/`. A sentence that has not been translated yet shows in English.

After changing interface text, run:

```bash
pnpm i18n:extract   # rebuild the list of translatable sentences
pnpm test:logic     # check locales, plain-language rules and personal-detail detection
pnpm typecheck
```
