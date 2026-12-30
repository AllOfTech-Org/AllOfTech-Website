// Cloudflare's static file server always sends a whole file. Browsers need to ask
// for part of a video to jump ahead in it (and Safari needs that to play it at
// all), so videos pass through here. wrangler.jsonc routes only videos this way
// ahead of the static files.
import app from "./.open-next/worker.js";

/** Reads a single "bytes=start-end" range. Returns null if there is none to honour. */
function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? "");
  if (!match || (match[1] === "" && match[2] === "")) return null;
  // "bytes=-500" means the last 500 bytes.
  if (match[1] === "") return { start: Math.max(size - Number(match[2]), 0), end: size - 1 };
  const start = Number(match[1]);
  const end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
  return { start, end };
}

async function serveVideo(request, env) {
  const wantsPart = request.method === "GET" && request.headers.has("range");
  // A partial answer is cut from the whole file, so ask for it without conditions.
  const file = await env.ASSETS.fetch(wantsPart ? new Request(request.url) : request);
  if (file.status !== 200) return file;

  const headers = new Headers(file.headers);
  headers.set("Accept-Ranges", "bytes");
  // If-Range names the version the browser already holds part of.
  const ifRange = request.headers.get("if-range");
  if (!wantsPart || (ifRange && ifRange !== headers.get("etag"))) {
    return new Response(file.body, { status: 200, headers });
  }

  const bytes = await file.arrayBuffer();
  const range = parseRange(request.headers.get("range"), bytes.byteLength);
  if (!range) return new Response(bytes, { status: 200, headers });

  const { start, end } = range;
  if (start > end || start >= bytes.byteLength) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${bytes.byteLength}` },
    });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${bytes.byteLength}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(new Uint8Array(bytes, start, end - start + 1), { status: 206, headers });
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname.endsWith(".mp4")) {
      const video = await serveVideo(request, env);
      // A missing file may be an old name that the app redirects.
      if (video.status !== 404) return video;
    }
    return app.fetch(request, env, ctx);
  },
};
