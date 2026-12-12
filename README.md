# Da Empathora Inc. website

Marketing site for Da Empathora Inc. ("Giving Hope. Changing Lives."). Built by SBS Digital LLC.

- Next.js (App Router) + Tailwind CSS v4, fully static.
- Fonts: Cormorant Garamond (headings) and Montserrat (body), self-hosted via Fontsource.
- Brand colors (sampled from the logo): green `#0E5031`, burgundy `#6B0F26`, gold `#CC9E53`, ivory `#FAF7F0`, beige `#EDE5D4`.

## Editing content

All copy lives in `content/site.ts`. Photo sources are listed in `content/photo-credits.json` (free Unsplash License).

`isPreview` in `content/site.ts` controls the preview banner, `noindex`, the blocking `robots.txt` and the "forms are not live" notes. Set it to `false` at launch.

## Before launch

- Founder portrait and biography (About page placeholder)
- Contact email/phone and social links
- Live form handling (forms currently validate and show success but send nothing)
- Giving setup, confirmed nonprofit/tax status wording
- Grace, Glamour & Glory dates, location and registration
- Vector logo files from the designer (current mark is traced from a JPEG)

## Develop

```bash
npm install
npm run dev
```
