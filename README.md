# CLOUD SEVEN VACATIONS

A multi-page travel agency website built on the existing Lovable TanStack Start project.

## Run locally

Use Bun and a current Node.js release compatible with Vite 8.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bunx tsc --noEmit`, `bun run test` and `bun run build` to check the project.

## Pages

Home, About, Destinations, International, India, Services, Packages, Honeymoon, Family, Contact and Enquiry are available through the navigation. Destination and package cards also open individual detail pages.

## Enquiries

The existing server function writes to the `travel_enquiries` Supabase table. Email, traveller count and travel type are included in the existing message column. After a successful save, the browser opens the prefilled WhatsApp conversation. The Lovable owner notification is attempted after saving. Its failure does not discard the saved enquiry.

For live operation, configure the server environment variables `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `LOVABLE_API_KEY` in the hosting environment. The owner email integration must also be enabled in the connected Lovable project. Keep server credentials in the hosting secret store. The included local environment file does not contain the service-role or Lovable API key. Live database writes and notification delivery therefore require verification in the configured environment.

The production build uses the existing TanStack Start / Nitro configuration. Deploy its server output to a compatible hosting target and configure the environment there. A static-only host cannot run the enquiry server function.

## Images

Optimized travel photographs are stored in `public/travel`. See `PHOTO_CREDITS.md` for attribution and license information. Package durations and highlights are illustrative planning ideas and require confirmation.
