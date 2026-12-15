// VER-001: a static server for a built browser directory, with the app's index as the fallback route.
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
export async function serve(root) {
  const server = createServer((request, response) => {
    let file = join(
      root,
      normalize(
        decodeURIComponent(new URL(request.url, "http://localhost").pathname),
      ),
    );
    try {
      if (!statSync(file).isFile()) throw new Error("not a file");
    } catch {
      file = join(root, "index.html");
    }
    response.setHeader(
      "content-type",
      types[extname(file)] ?? "application/octet-stream",
    );
    response.end(readFileSync(file));
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    close: () => server.close(),
  };
}
