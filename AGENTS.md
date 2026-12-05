# Repository guidelines

## Scope

These instructions apply to the entire repository. More specific instructions in `web/AGENTS.md` also apply to frontend work.

## Architecture

- `web/` contains the Astro frontend, with Vue reserved for interactive UI.
- `cms/` is planned for a Payload CMS application but is not implemented yet.
- Disease content currently comes from `web/src/data/diseases.ts`.
- Do not describe the CMS, database, API, or deployment configuration as available until it exists.

## Development principles

- Keep static content in Astro components and use client-side JavaScript only where interaction requires it.
- Preserve existing routes and stable disease slugs.
- Use TypeScript and follow the conventions of nearby files.
- Keep changes focused; avoid unrelated refactoring or dependency upgrades.
- Maintain accessible markup, including keyboard behavior, labels, focus states, and ARIA relationships.
- Keep clinical source attribution, document dates, and resource metadata intact. Do not invent clinical content.
- Keep secrets and connection strings out of source control. Document required environment variables using non-secret examples.

## Payload integration

When adding Payload:

- Place the application in `cms/` and document its runtime, database, storage, and environment requirements.
- Model content explicitly and preserve the frontend's expected disease relationships and slugs.
- Provide typed data access for the frontend rather than importing CMS internals into Vue components.
- Generate static routes from CMS data and define how published changes trigger a rebuild or revalidation.
- Update the root and frontend README files when content ownership changes.

## Validation

- Run `pnpm build` from `web/` after frontend changes.
- Run `pnpm astro check` from `web/` when its diagnostic dependencies are configured.
- Test search, accordions, infinite loading, and presentation keyboard controls after related changes.
- Add and run the Payload application's migration, type-generation, and test commands once implemented.

## Documentation

Update documentation when commands, architecture, environment requirements, or content workflows change. Clearly distinguish current behavior from planned functionality.
