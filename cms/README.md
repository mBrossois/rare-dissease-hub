# Rare Disease Hub CMS

Payload CMS for the Rare Disease Hub. Run it together with the Astro website from the repository root with `pnpm dev` or `pnpm start`.

The admin interface is available at `/admin` on the same origin as the website. Payload routes and its API are in `src/app/admin/`; the Payload configuration is in `src/payload.config.ts`.

## Configuration

Copy the root `.env.example` to `cms/.env` and set a unique `PAYLOAD_SECRET`. The default SQLite database is `cms/db/cms.db`. Uploaded files are stored in `cms/media/`. Both locations require persistent storage and backups in production.

The current collections are Users, Media, Header, and Diseases. Diseases support a title and slug, an optional Header, a recommendations PDF, PowerPoint uploads or external presentation URLs, and resource links. Disease content is not yet connected to the frontend.

Author is a global containing the `start` and `end` attribution fields used by the frontend header. Database schema changes are managed with migrations rather than interactive schema pushes. Run `pnpm --dir cms migrate` after pulling schema changes; the root development command does this automatically and production applies pending migrations at startup. Back up the SQLite database before running migrations.

## Commands

From the repository root:

- `pnpm build`: build the website and CMS.
- `pnpm --dir cms migrate`: apply pending database migrations.
- `pnpm typecheck`: check CMS TypeScript.
- `pnpm --dir cms test:int`: run CMS integration tests.
- `pnpm --dir cms test:e2e`: run end-to-end tests with a separately running CMS server.
