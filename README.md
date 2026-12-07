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

For production:

```sh
pnpm install --frozen-lockfile
pnpm start
```

`pnpm start` builds both applications and starts a single Node.js server on `0.0.0.0:3000`. Set `PORT` if the platform assigns a different port. Use a process manager to keep the server running.

To build without starting, run `pnpm build`. Run `pnpm typecheck` for the CMS TypeScript check.

### Hypernode deployment

The application is deployed in `/data/web/rare-dissease-hub/`, with its Supervisor configuration in `/data/web/supervisor/rare-disease-hub.conf`. Nginx listens on ports `80` and `443` and proxies requests to the combined Node.js server on `127.0.0.1:8080`. Do not deploy the `public/` directory as a static website.

The project requires pnpm 9, 10, or 11. On a Hypernode with an unsupported pnpm version, either install pnpm 11 with `npm install --global pnpm@11`, or install and build the packages independently with npm:

```sh
cd /data/web/rare-dissease-hub
npm install --legacy-peer-deps
npm --prefix web install --legacy-peer-deps
npm --prefix cms install --legacy-peer-deps
npm --prefix web run build
npm --prefix cms run build
```

The npm `--legacy-peer-deps` option is needed because npm rejects the locked Astro 7 and `@astrojs/node` peer-dependency combination that pnpm accepts. The pnpm lockfile is not used by this npm workaround.

Create `/data/web/supervisor/rare-disease-hub.conf`:

```ini
[program:rare-disease-hub]
directory=/data/web/rare-dissease-hub
command=/usr/bin/env node /data/web/rare-dissease-hub/server.mjs
environment=NODE_ENV="production",HOSTNAME="0.0.0.0",PORT="8080"
autostart=true
autorestart=true
startsecs=10
stopasgroup=true
killasgroup=true
stdout_logfile=/data/web/supervisor/rare-disease-hub.log
stderr_logfile=/data/web/supervisor/rare-disease-hub-error.log
```

Run Supervisor directly with `node server.mjs`, not `pnpm start`, to avoid rebuilding after every process restart. Apply configuration changes with:

```sh
supervisorctl reread
supervisorctl update
supervisorctl restart rare-disease-hub
```

Configure the vhost with its actual Nginx listening ports. `--port-http` and `--port-https` are not the Node.js upstream port:

```sh
hypernode-manage-vhosts hntestmarkdnb2.hypernode.io \
  --type proxy \
  --https \
  --force-https \
  --port-http 80 \
  --port-https 443
```

Create `/data/web/nginx/hntestmarkdnb2.hypernode.io/public.proxy.conf` to route the domain to the application:

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}
```

Use the numeric loopback address rather than `localhost`; the Nginx proxy configuration has no resolver for resolving `localhost`. Reload Nginx and check both the local application and public domain:

```sh
hypernode-servicectl reload nginx
curl -I http://127.0.0.1:8080
curl -I https://hntestmarkdnb2.hypernode.io/
```

For subsequent application updates, install any changed dependencies, run both builds, and restart `rare-disease-hub`. Check `/data/web/supervisor/rare-disease-hub-error.log` for application errors and `/data/web/nginx/nginx_error_output` for Nginx configuration errors.

## Environment and persistence

Set these variables in `cms/.env` or the hosting environment:

- `PAYLOAD_SECRET`: a unique, long random secret.
- `DATABASE_URL`: the SQLite URL, for example `file:./db/cms.db`. The path is relative to `cms/`.
- `CMS_INTERNAL_URL`: the combined server's internal origin. For the documented Hypernode setup, use `http://127.0.0.1:8080`, not the development CMS port `3001`.
- `CMS_PUBLIC_URL`: the browser-facing public HTTPS origin, for example `https://hntestmarkdnb2.hypernode.io`. This must be directly accessible without authentication for externally downloaded CMS media, including PowerPoint for the web.
- `PORT`: optional combined server port; defaults to `3000`. Use `8080` for the documented Hypernode setup.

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
