# Elite Global Energy — Website

Next.js 16 (App Router) site for Elite Global Energy Private Limited: Home (video hero), About, Projects, Services, Contact. Content migrated from the previous site, eliteglobalenergy.in.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where to edit

| What | File |
| --- | --- |
| Company name, phone, email, address, social links, currency | `src/lib/site.ts` → `site` |
| Services, stats, process steps, FAQs, articles | `src/lib/site.ts` |
| Photos & videos | `src/lib/site.ts` → `media` |
| Brand colours (logo navy `#00225F` + green `#19A135`), fonts | `src/app/globals.css` → `:root` |
| Logo | `public/logo-mark.png` (header), `public/logo-full.png` (footer), `src/app/icon.png` (browser tab); original in `public/logo-original.png` |

## Before going live

- [ ] Add LinkedIn / X URLs in `src/lib/site.ts` → `site.social` if those accounts exist (Instagram & Facebook are set).
- [ ] Confirm the Vandalur office PIN code (old site says 600040).
- [ ] Swap stock photos/videos for real project media (put files in `public/` and reference them as `/my-photo.jpg`).
- [ ] Connect the contact form (`src/components/ContactForm.tsx`) to an email/CRM service — it currently only shows a success message.

- [ ] Add real Privacy Policy / Terms pages (footer links are `#` for now).

## Media credits

Stock photos from [Unsplash](https://unsplash.com/license) and videos from [Pexels](https://www.pexels.com/license/) — both free for commercial use. Videos are currently streamed from Pexels; for reliability, download them into `public/` and update `media.heroVideo` / `media.installVideo`.
