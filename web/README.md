# Rare Disease Hub

A clinical resource hub for autoimmune and rare diseases, built with Astro and Vue. The site provides a searchable disease directory, category accordions, recommendations, presentation links, and an interactive slide viewer.

## Tech stack

- **Astro** generates the pages and renders static UI at build time.
- **Vue** is used only for interactive features: disease search, category toggles, infinite loading, and presentation controls.
- **TypeScript** provides types for components and disease data.

## Getting started

Run the combined website and CMS from the repository root:

```sh
pnpm install
pnpm dev
```

The website is available at `http://localhost:3000` and Payload at `http://localhost:3000/admin`. Astro runs internally on port `4321` during development. See the root README for CMS environment and production requirements.

## Project structure

```text
/
├── public/                         Static assets
├── src/
│   ├── components/
│   │   ├── AppIcon.vue             Shared SVG icon component
│   │   ├── DiseaseDetail.astro     Static disease resources
│   │   ├── DiseaseDirectory.vue    Searchable, interactive directory
│   │   ├── HubHeader.astro         Static site header
│   │   └── PresentationViewer.vue  Interactive slide viewer
│   ├── data/diseases.ts            Disease, category, and slide data
│   ├── layouts/HubLayout.astro     Shared document layout
│   ├── pages/
│   │   ├── index.astro             Disease directory
│   │   ├── [id].astro              Individual disease pages
│   │   └── [id]/presentation.astro Presentation pages
│   └── styles/global.css           Global styles
├── astro.config.mjs                Astro configuration
└── package.json                    Dependencies and scripts
```

## Development commands

Run commands from the `web` directory.

| Command                | Action                                    |
| ---------------------- | ----------------------------------------- |
| `pnpm install`         | Install dependencies                      |
| `pnpm dev`             | Start the development server              |
| `pnpm build`           | Generate the production site in `./dist/` |
| `pnpm preview`         | Preview the production build locally      |
| `pnpm astro check`     | Run Astro and TypeScript diagnostics      |
| `pnpm astro -- --help` | Show Astro CLI options                    |

## Content

Disease categories, disease details, and presentation slides are maintained in `src/data/diseases.ts`. Disease and presentation pages are generated from that data at build time, so adding a disease automatically creates its corresponding routes.

Some document metadata, downloads, and external resources are placeholders and need real content before production use.

## Deployment

`pnpm build` produces a static site in `dist/`. Deploy that directory to any static hosting provider.
