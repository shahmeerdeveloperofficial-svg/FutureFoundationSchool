import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routePaths } from "../src/routePaths.js";
import { videos, isoDurationToSeconds } from "../src/Data/videos.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const BASE_URL = "https://futurefoundationschool.edu.pk";

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbs(p) {
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  return `${BASE_URL}${p.startsWith("/") ? p : `/${p}`}`;
}

export function generateSitemaps() {
  const today = new Date().toISOString().slice(0, 10);

  // 1. Main sitemap.xml (includes /videos and all /videos/<slug> from src/Data/videos.js)
  const mainUrls = routePaths.map((r) => {
    const loc = `${BASE_URL}${r === "/" ? "/" : r}`;
    const priority =
      r === "/"
        ? "1.0"
        : ["/admission-process", "/admissionnow", "/contact-us", "/our-campuses", "/careers", "/videos"].includes(r)
        ? "0.9"
        : r.startsWith("/videos/")
        ? "0.8"
        : "0.7";
    const changefreq = ["/", "/admissionnow", "/admission-process", "/our-campuses", "/careers", "/videos"].includes(r)
      ? "weekly"
      : "monthly";

    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const mainXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${mainUrls.join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), mainXml, "utf8");

  // 2. Video sitemap: /video-sitemap.xml (NEVER includes homepage background DREAM-CNumZBha.mp4)
  const videoEntries = videos.map((v) => {
    const watchUrl = `${BASE_URL}/videos/${v.slug}`;
    const thumbUrl = toAbs(v.thumbnailFallback || v.thumbnail);
    const seconds = isoDurationToSeconds(v.duration);
    const mediaTag = v.youtubeId
      ? `      <video:player_loc>https://www.youtube.com/embed/${escapeXml(v.youtubeId)}</video:player_loc>`
      : `      <video:content_loc>${escapeXml(toAbs(v.videoFile))}</video:content_loc>`;

    return [
      "  <url>",
      `    <loc>${escapeXml(watchUrl)}</loc>`,
      "    <video:video>",
      `      <video:thumbnail_loc>${escapeXml(thumbUrl)}</video:thumbnail_loc>`,
      `      <video:title>${escapeXml(v.title)}</video:title>`,
      `      <video:description>${escapeXml(v.description)}</video:description>`,
      mediaTag,
      ...(seconds > 0 ? [`      <video:duration>${seconds}</video:duration>`] : []),
      ...(v.uploadDate ? [`      <video:publication_date>${escapeXml(v.uploadDate)}</video:publication_date>`] : []),
      "    </video:video>",
      "  </url>",
    ].join("\n");
  });

  const videoXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${videoEntries.join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(publicDir, "video-sitemap.xml"), videoXml, "utf8");
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateSitemaps();
  console.log(`Generated sitemap.xml (${routePaths.length} URLs) and video-sitemap.xml (${videos.length} videos)`);
}
