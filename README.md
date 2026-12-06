# Rare Disease Hub

A clinical resource hub for autoimmune and rare diseases, with an Astro public website and a Payload CMS.

## Running the application

Requires Node.js `>=26.13.1` and pnpm.

```sh
pnpm install
cp .env.example cms/.env
pnpm dev
```

Open `http://localhost:3000` for the website and `http://localhost:3000/admin` for the CMS. Development uses one public proxy; both applications support hot reloading internally.

For production, including Hypernode:

```sh
pnpm install --frozen-lockfile
pnpm start
```

`pnpm start` builds both applications and starts a single Node.js server on `0.0.0.0:3000`. Hypernode should route the domain to this port. Set `PORT` if the platform assigns a different port. Use a process manager to keep the server running.

To build without starting, run `pnpm build`. Run `pnpm typecheck` for the CMS TypeScript check.

## Environment and persistence

Set these variables in `cms/.env` or the hosting environment:

- `PAYLOAD_SECRET`: a unique, long random secret.
- `DATABASE_URL`: the SQLite URL, for example `file:./db/cms.db`. The path is relative to `cms/`.
- `CMS_PUBLIC_URL`: the browser-facing CMS origin when it differs from `CMS_INTERNAL_URL`. Set this to a public HTTPS origin for PowerPoint for the web. The media URL must be directly downloadable without authentication.
- `PORT`: optional public server port; defaults to `3000`.

The SQLite database in `cms/db/` and uploaded media in `cms/media/` must be stored on persistent storage and backed up. They are not included in source control. The CMS currently provides Users and Media collections. An email adapter is not configured.

## Architecture

```text
/
├── web/           Astro website and Vue interactive components
├── cms/           Payload CMS and Next.js routes under /admin
├── server.mjs     Combined production server
└── dev-proxy.mjs  Shared-origin development proxy
```

Disease content remains in `web/src/data/diseases.ts`; it is not yet managed by Payload. Existing public routes and slugs are preserved. Payload's REST API is available under `/admin/api`, with GraphQL at `/admin/api/graphql`.

See `web/README.md` for frontend details and `cms/README.md` for CMS details.

## Contributing

Read `AGENTS.md` and `web/AGENTS.md` before making changes. Run `pnpm build` after frontend or CMS changes.
