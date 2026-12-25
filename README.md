# Dima landing page (by Altio)

Founding list page for the Dima app. Each sign-up is emailed to the owner.

## Run
    npm run dev     # http://localhost:4180
    npm test

Without `RESEND_API_KEY`, sign-ups are printed in the terminal and not sent.

## Turn on email
1. Create a free account at resend.com using the address that should receive sign-ups.
2. Create an API key and put it in `.env` as `RESEND_API_KEY`, with that address as `SIGNUP_TO`.
3. Restart. On Vercel, add the same two variables and redeploy.

## Edit
Words are in `src/pages.mjs`, then `npm run build`. Do not edit `public/*.html` by hand.

## Before publishing
- A lawyer reviews the terms and privacy policy (they are drafts, not legal advice).
- Declare the list to the CNDP (Moroccan data protection authority).
- Name and trademark check for "Dima".
- Check that altioagency.com offers a way to write to Altio: the policy sends removal requests there.

## Security
Server-side checks, plain-text email only, JSON from this site only, hidden bot field, timing check,
rate limit (per server instance), strict headers. No database and no third-party scripts.
