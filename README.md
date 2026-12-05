# Rare Disease Hub

A clinical resource hub for autoimmune and rare diseases. The public site will provide searchable disease information, recommendations, presentations, and trusted external resources.

## Repository structure

```text
/
├── web/        Astro frontend and Vue interactive components
└── cms/        Planned Payload CMS application (not yet implemented)
```

## Architecture

- **Frontend:** Astro, Vue, and TypeScript.
- **Content management:** Payload CMS is planned as the source for diseases, categories, documents, presentations, and resources.
- **Current content:** Disease data temporarily lives in `web/src/data/diseases.ts` until the CMS is connected.

Payload does not exist in this repository yet. Do not assume its environment variables, database configuration, API routes, or content schema have been defined.

## Getting started

### Frontend

Requires Node.js `>=22.23.4` and [pnpm](https://pnpm.io/installation).

```sh
cd web
pnpm install
pnpm dev
```

The frontend is available at `http://localhost:4321`.

```sh
pnpm build       # Generate static output in web/dist
pnpm preview     # Preview the production build
pnpm astro check # Run Astro and TypeScript diagnostics
```

See `web/README.md` for frontend structure and development details.

### Planned CMS

The Payload application will live in `cms/` and expose content to the Astro frontend. Setup instructions, database requirements, environment variables, and migration commands will be documented when that application is introduced.

## Content migration

When implementing Payload:

1. Define collections for disease categories, diseases, presentations, documents, and external resources.
2. Preserve stable disease slugs so existing routes and links continue to work.
3. Replace local data access in `web/src/data/diseases.ts` with a typed content API.
4. Fetch CMS content during the Astro build and generate static disease routes from it.
5. Add a revalidation or rebuild strategy so published CMS changes reach the static site.
6. Document CMS setup and deployment, including database and media storage.

## Deployment

The current frontend builds to `web/dist/` and can be deployed to a static hosting provider. The future Payload application will require separate Node.js hosting, a supported database, persistent media storage, and a frontend rebuild or revalidation workflow.

## Contributing

Read `AGENTS.md` and `web/AGENTS.md` before making changes. Validate frontend changes with a production build from `web/`.
