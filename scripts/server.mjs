import http from "node:http";
import { access, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT || 4176);
const types = new Map([[".html", "text/html; charset=utf-8"], [".css", "text/css; charset=utf-8"], [".js", "text/javascript; charset=utf-8"], [".svg", "image/svg+xml"], [".json", "application/json; charset=utf-8"], [".md", "text/markdown; charset=utf-8"], [".mp3", "audio/mpeg"], [".ttf", "font/ttf"]]);

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url || "/", "http://localhost");
  let requested;
  try { requested = decodeURIComponent(url.pathname); } catch { response.writeHead(400).end("Bad request"); return; }
  const relative = requested === "/" ? "index.html" : requested.replace(/^\/+/, "");
  const target = path.resolve(root, relative);
  if (target !== root && !target.startsWith(`${root}${path.sep}`)) { response.writeHead(403).end("Forbidden"); return; }
  try {
    const info = await stat(target);
    const file = info.isDirectory() ? path.join(target, "index.html") : target;
    await access(file);
    const data = await readFile(file);
    response.writeHead(200, { "content-type": types.get(path.extname(file)) || "application/octet-stream", "content-length": data.length, "cache-control": "no-cache", "x-content-type-options": "nosniff" });
    response.end(request.method === "HEAD" ? undefined : data);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

server.listen(port, "127.0.0.1", () => process.stdout.write(`مِداد يعمل محليًا على http://localhost:${port}/\n`));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.close(() => process.exit(0)));
