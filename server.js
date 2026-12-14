const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer } = require("ws");
const { MAX_BOTS, CheatsSession } = require("./cheats-worker");

const PORT = Number(process.env.PORT) || 8080;
const ROOT_DIR = __dirname;

let wispServer = null;
import("@mercuryworkshop/wisp-js")
  .then((mod) => {
    wispServer = mod.server;
    console.log("Built-in Wisp WebSocket proxy ready.");
  })
  .catch((err) => {
    console.error("Failed to load @mercuryworkshop/wisp-js:", err);
  });

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".wasm": "application/wasm",
  ".bin": "application/octet-stream",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const headers = {
    "Content-Type": contentType,
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "credentialless"
  };

  if (path.basename(filePath) === "sw.js") {
    headers["Service-Worker-Allowed"] = "/";
    headers["Cache-Control"] = "no-store";
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(statusCode, headers);
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  let reqPath = decodeURIComponent(reqUrl.pathname);

  if (reqPath === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ ok: true, service: "mathlab", wisp: !!wispServer }));
  }

  if (reqPath === "/img") {
    try {
      const encoded = reqUrl.search.slice(1);
      const targetUrl = Buffer.from(encoded, "base64").toString("utf8");
      if (!/^https?:\/\//i.test(targetUrl)) {
        res.writeHead(400);
        return res.end("Invalid URL");
      }
      const upstream = await fetch(targetUrl, {
        signal: AbortSignal.timeout(6000),
        headers: { "User-Agent": "Mozilla/5.0 MathLab/1.0" },
      });
      if (!upstream.ok) {
        res.writeHead(upstream.status);
        return res.end();
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      res.writeHead(200, {
        "Content-Type": upstream.headers.get("content-type") || "image/png",
        "Cache-Control": "public, max-age=86400",
        "Access-Control-Allow-Origin": "*",
      });
      return res.end(buf);
    } catch {
      res.writeHead(502);
      return res.end();
    }
  }

  if (reqPath.startsWith("/cg/")) {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(reqPath === "/cg/games" ? "[]" : "{}");
  }

  if (reqPath === "/") {
    reqPath = "/index.html";
  }

  // Block hidden files, node_modules, and backend source files
  if (
    reqPath.includes("/.") ||
    reqPath.startsWith("/node_modules") ||
    reqPath === "/server.js" ||
    reqPath === "/package.json" ||
    reqPath === "/package-lock.json"
  ) {
    return sendFile(res, path.join(ROOT_DIR, "stuff", "404.html"), 404);
  }

  const resolvedPath = path.resolve(ROOT_DIR, "." + reqPath);
  if (!resolvedPath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (!err && stats.isFile()) {
      sendFile(res, resolvedPath, 200);
      return;
    }

    sendFile(res, path.join(ROOT_DIR, "stuff", "404.html"), 404);
  });
});

const cheatsWss = new WebSocketServer({ noServer: true });
cheatsWss.on("connection", (ws) => {
  const session = new CheatsSession(ws);
  ws.send(
    JSON.stringify({
      event: "hello",
      caps: { maxAmount: { kahoot: MAX_BOTS, blooket: MAX_BOTS, quizizz: MAX_BOTS, gimkit: MAX_BOTS } },
    }),
  );
  ws.on("message", (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (msg && typeof msg === "object") {
      session.handle(msg);
    }
  });
  ws.on("close", () => session.destroy());
});

server.on("upgrade", (req, socket, head) => {
  if (req.url && req.url.split("?")[0] === "/cheats") {
    cheatsWss.handleUpgrade(req, socket, head, (ws) => {
      cheatsWss.emit("connection", ws, req);
    });
    return;
  }
  if (wispServer) {
    wispServer.routeRequest(req, socket, head);
  } else {
    socket.destroy();
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`MathLab unified server running at http://0.0.0.0:${PORT}`);
});
