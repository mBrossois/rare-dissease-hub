import http from "node:http";

const port = Number(process.env.PORT || 3000);
const hostname = process.env.HOSTNAME || "0.0.0.0";

const proxy = (request, response) => {
  const isCms =
    request.url === "/admin" ||
    request.url.startsWith("/admin/") ||
    request.url.startsWith("/_next/") ||
    request.url.startsWith("/__nextjs_");
  const upstream = http.request(
    {
      hostname: "127.0.0.1",
      port: isCms ? 3001 : 4321,
      path: request.url,
      method: request.method,
      headers: { ...request.headers, host: request.headers.host },
    },
    (upstreamResponse) => {
      response.writeHead(
        upstreamResponse.statusCode || 502,
        upstreamResponse.headers,
      );
      upstreamResponse.pipe(response);
    },
  );

  upstream.on("error", () => {
    if (!response.headersSent) response.writeHead(502);
    response.end("The application is starting. Please try again shortly.");
  });
  response.on("error", () => upstream.destroy());
  request.on("error", () => upstream.destroy());
  request.pipe(upstream);
};

const server = http.createServer(proxy);
server.on("upgrade", (request, socket, head) => {
  const isCms =
    request.url === "/admin" ||
    request.url.startsWith("/admin/") ||
    request.url.startsWith("/_next/") ||
    request.url.startsWith("/__nextjs_");
  const upstream = http.request({
    hostname: "127.0.0.1",
    port: isCms ? 3001 : 4321,
    path: request.url,
    method: request.method,
    headers: {
      ...request.headers,
      connection: "upgrade",
      upgrade: "websocket",
    },
  });
  upstream.on("upgrade", (upstreamResponse, upstreamSocket, upstreamHead) => {
    socket.write(
      `HTTP/1.1 101 Switching Protocols\r\n${Object.entries(
        upstreamResponse.headers,
      )
        .map(([key, value]) => `${key}: ${value}`)
        .join("\r\n")}\r\n\r\n`,
    );
    if (upstreamHead.length) socket.write(upstreamHead);
    upstreamSocket.pipe(socket).pipe(upstreamSocket);
    upstreamSocket.on("error", () => socket.destroy());
  });
  upstream.on("error", () => socket.destroy());
  socket.on("error", () => upstream.destroy());
  upstream.end(head);
});
server.listen(port, hostname, () => {
  console.log(`Rare Disease Hub ready on http://localhost:${port}`);
  console.log(`CMS available on http://localhost:${port}/admin`);
});
