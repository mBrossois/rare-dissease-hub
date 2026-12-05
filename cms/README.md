# Rare Disease Hub CMS

Payload CMS for the Rare Disease Hub. Run it together with the Astro website from the repository root with `pnpm dev` or `pnpm start`.

The admin interface is available at `/admin` on the same origin as the website. Payload routes and its API are in `src/app/admin/`; the Payload configuration is in `src/payload.config.ts`.

## Configuration

Copy the root `.env.example` to `cms/.env` and set a unique `PAYLOAD_SECRET`. The default SQLite database is `cms/db/cms.db`. Uploaded files are stored in `cms/media/`. Both locations require persistent storage and backups in production.

The current collections are Users and Media. Disease content is still maintained in the frontend and is not yet connected to Payload.

## Commands

From the repository root:

- `pnpm build`: build the website and CMS.
- `pnpm typecheck`: check CMS TypeScript.
- `pnpm --dir cms test:int`: run CMS integration tests.
- `pnpm --dir cms test:e2e`: run end-to-end tests with a separately running CMS server.
