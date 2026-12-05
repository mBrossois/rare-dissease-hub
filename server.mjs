import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sirv from "sirv";
import { handler } from "./web/dist/server/entry.mjs";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const hostname = process.env.HOSTNAME || "0.0.0.0";

process.env.PORT = port.toString();
process.env.HOSTNAME = hostname;
process.chdir(path.join(dirname, "cms"));

const { default: next } = await import(
  path.join(dirname, "cms/node_modules/next/dist/server/next.js")
);
const cms = next({
  dev: false,
  dir: path.join(dirname, "cms"),
  hostname,
  port,
});
await cms.prepare();
const handleCms = cms.getRequestHandler();
const serveAssets = sirv(path.join(dirname, "web/dist/client"), { dev: false });

const server = http.createServer((request, response) => {
  if (
    request.url === "/admin" ||
    request.url.startsWith("/admin/") ||
    request.url.startsWith("/_next/")
  ) {
    void handleCms(request, response);
  } else {
    serveAssets(request, response, () => void handler(request, response));
  }
});
server.on("upgrade", (request, socket, head) => {
  if (request.url === "/admin" || request.url.startsWith("/admin/")) {
    cms.getUpgradeHandler()(request, socket, head);
  } else {
    socket.destroy();
  }
});

server.listen(port, hostname, () => {
  console.log(`Rare Disease Hub ready on http://${hostname}:${port}`);
  console.log(`CMS available on http://${hostname}:${port}/admin`);
});
