const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT) || 8080;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function cleanPath(pathname) {
  let p = decodeURIComponent(pathname).replace(/\\/g, "/");
  const hadIndex = /\/index\.html$/.test(p);
  p = p.replace(/\/index\.html$/, "/");
  p = p.replace(/\.html$/, "");
  if (!hadIndex && p.length > 1) p = p.replace(/\/+$/, "");
  return p || "/";
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = new URL(req.url, "http://localhost").pathname;
  } catch (e) {
    return send(res, 400, "Bad request");
  }

  const cleaned = cleanPath(pathname);
  if (cleaned !== pathname) {
    const query = new URL(req.url, "http://localhost").search;
    return send(res, 301, "", { Location: cleaned + query });
  }

  const rel = cleaned === "/" ? "index.html" : cleaned.replace(/^\/+/, "");
  let filePath = path.resolve(root, rel);

  if (!filePath.startsWith(root + path.sep) && filePath !== path.join(root, "index.html")) {
    return send(res, 403, "Forbidden");
  }

  let target = filePath;
  let stat = null;
  try {
    stat = fs.statSync(target);
    if (stat.isDirectory()) {
      target = path.join(target, "index.html");
      stat = fs.statSync(target);
    }
  } catch (e) {
    if (!filePath.endsWith(path.sep) && !path.extname(filePath)) {
      try {
        target = path.join(filePath, "index.html");
        stat = fs.statSync(target);
      } catch (e2) {
        stat = null;
      }
    } else {
      stat = null;
    }
  }

  if (!stat || !stat.isFile()) {
    return send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
  }

  fs.readFile(target, (err, data) => {
    if (err) return send(res, 500, "Server error");
    send(res, 200, data, {
      "Content-Type": types[path.extname(target).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
  });
});

server.listen(port, () => {
  console.log(`Adhams Ispat running at http://localhost:${port}/`);
});
