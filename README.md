# Da Empathora Inc. website

Website for Da Empathora Inc. ("Giving Hope. Changing Lives."), live at https://www.daempathora.org. Built by [SBS Digital LLC](https://sitesbystephen.com).

- Next.js (App Router) + Tailwind CSS v4. Pages are static; one server route (`/api/submit`) handles forms.
- Fonts: Cormorant Garamond (headings) and Montserrat (body), self-hosted via Fontsource.
- Brand colors: green `#0E5031`, burgundy `#6B0F26`, gold `#CC9E53`, ivory `#FAF7F0`, beige `#EDE5D4`.

## Pages

Home, About, Initiatives, Grace Glamour & Glory, Upcoming Events (`/events`), Get Involved (with the Give section at `/get-involved#give`), Contact, Privacy Policy, Terms of Service.

## Common edits (all in `content/site.ts`)

| To do this | Change |
| --- | --- |
| Turn on online giving | Paste the Clover payment link into `site.giveUrl` |
| Open event registration | Paste the Eventbrite link into the event's `registration.url`. The Events page, GGG page and popup switch to "Reserve Your Spot". |
| Add the President's name | `president.name` |
| Use the save-the-date image in the popup | Put the file at `public/images/save-the-date.webp` and set `saveTheDate.image` to `/images/save-the-date.webp` |
| Take the site out of preview | `isPreview = false` (removes `noindex` and the blocking `robots.txt`; the preview banner was removed on December 20, 2026) |

Other copy also lives in `content/site.ts`. Reworded lines from the December 2026 pass are listed in `docs/copy-changes.md`. Photo and video sources are in `content/photo-credits.json`.

## Forms

Every form posts to `/api/submit`, which checks the entry (honeypot field, at least 3 seconds on the page, required fields), saves it in Supabase through the `da_empathora_submit` database function, and emails an alert through Resend. The database function allows 5 entries per visitor per 10 minutes and keeps one signup per email per list. The website's key can only call that function; it cannot read the table.

- SQL: `supabase/migrations/`
- Form ids and rules: `lib/forms.ts`
- Environment variables: see `.env.example`. Set real values only in Vercel. This repository is public: never commit keys.

To read entries, open the `da_empathora_submissions` table in the Supabase dashboard.

## Develop

```bash
npm install
npm run dev
```

`npm run lint` type-checks; run it and `npm run build` before pushing. Vercel deploys every push to `main`.
