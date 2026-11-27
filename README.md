# Pro Clean Jordan

Frontend-only Angular marketing site for **Pro Clean Jordan** (bilingual Arabic / English).

## Stack

- Angular 21 (LTS — used because local Node `v24.14.0` is below Angular 22’s engine requirement)
- Standalone components, lazy routes, SCSS
- Runtime i18n (`assets/i18n/ar.json`, `en.json`)

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Pages

- `/` — Home (hero, services preview, before/after)
- `/about` — Company story and values
- `/contact` — Phone/WhatsApp placeholders, social links, mailto form

## Update company details

Edit [`src/app/core/config/company.config.ts`](src/app/core/config/company.config.ts):

- `phoneDisplay` / `phoneE164` (same number for call + WhatsApp)
- `email`
- Social URLs (already set)
