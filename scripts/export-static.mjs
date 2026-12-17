import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { routePaths } from "../src/routePaths.js";
import { seoMap } from "../src/seoMap.js";
import { structuredDataMap } from "../src/structuredDataMap.js";
import { generateSitemaps } from "./generate-sitemaps.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const outDir = path.join(rootDir, "out");

function run(command) {
  execSync(command, {
    cwd: rootDir,
    stdio: "inherit",
  });
}

function ensureCleanDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyDirContents(sourceDir, targetDir) {
  fs.mkdirSync(targetDir, { recursive: true });
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDirContents(sourcePath, targetPath);
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
  }
}

function escapeHtmlAttr(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function htmlForRoute(template, appHtml, routePath) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const seo = seoMap[routePath];
  if (!seo) {
    return html;
  }

  const pageCanonical = `https://futurefoundationschool.edu.pk${routePath === "/" ? "/" : routePath}`;
  const pageTitle = seo.title;
  const pageDescription = seo.description;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(pageTitle)}</title>`);
  html = html.replace(/<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i, `<meta name="title" content="${escapeHtmlAttr(pageTitle)}" />`);
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/?>/i, `<meta name="description" content="${escapeHtmlAttr(pageDescription)}" />`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${pageCanonical}" />`);

  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtmlAttr(pageTitle)}" />`);
  html = html.replace(/<meta\s+property="og:description"[\s\S]*?\/?>/i, `<meta property="og:description" content="${escapeHtmlAttr(pageDescription)}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${pageCanonical}" />`);

  html = html.replace(/<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="twitter:title" content="${escapeHtmlAttr(pageTitle)}" />`);
  html = html.replace(/<meta\s+property="twitter:description"[\s\S]*?\/?>/i, `<meta property="twitter:description" content="${escapeHtmlAttr(pageDescription)}" />`);
  html = html.replace(/<meta\s+property="twitter:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="twitter:url" content="${pageCanonical}" />`);

  const structuredData = structuredDataMap[routePath] || structuredDataMap["/"];
  const formattedJsonLd = JSON.stringify(structuredData, null, 2);
  const jsonLdTag = `<script type="application/ld+json">\n${formattedJsonLd}\n    </script>`;

  if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(html)) {
    html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, jsonLdTag);
  } else {
    html = html.replace("</head>", `  ${jsonLdTag}\n  </head>`);
  }

  if (routePath === "/") {
    const heroImgMatch = appHtml.match(/\/website-assets\/hero_img-[A-Za-z0-9_-]+\.webp/);
    let preloads = "";
    if (heroImgMatch) {
      preloads += `    <link rel="preload" as="image" href="${heroImgMatch[0]}" fetchpriority="high" />\n`;
    }
    const fontMatch = html.match(/\/website-assets\/RecoletaAlt-Regular-[A-Za-z0-9_-]+\.ttf/);
    if (fontMatch) {
      preloads += `    <link rel="preload" as="font" type="font/ttf" href="${fontMatch[0]}" crossorigin="anonymous" />\n`;
    }
    if (preloads) {
      html = html.replace("</head>", `${preloads}  </head>`);
    }
  }

  return html;
}

function findTagStart(html, marker, tagName) {
  const markerIndex = html.indexOf(marker);
  if (markerIndex === -1) {
    return -1;
  }

  return html.lastIndexOf(`<${tagName}`, markerIndex);
}

function findElementEnd(html, startIndex, tagName) {
  if (startIndex === -1) {
    return -1;
  }

  let depth = 0;
  let cursor = startIndex;

  while (cursor < html.length) {
    const openIndex = html.indexOf(`<${tagName}`, cursor);
    const closeIndex = html.indexOf(`</${tagName}>`, cursor);

    if (closeIndex === -1) {
      return -1;
    }

    if (openIndex !== -1 && openIndex < closeIndex) {
      depth += 1;
      cursor = openIndex + tagName.length + 1;
      continue;
    }

    depth -= 1;
    cursor = closeIndex + tagName.length + 3;

    if (depth === 0) {
      return cursor;
    }
  }

  return -1;
}

function extractElement(html, marker, tagName = "div") {
  const startIndex = findTagStart(html, marker, tagName);
  const endIndex = findElementEnd(html, startIndex, tagName);

  if (startIndex === -1 || endIndex === -1) {
    return { html: "", startIndex: -1, endIndex: -1 };
  }

  return {
    html: html.slice(startIndex, endIndex),
    startIndex,
    endIndex,
  };
}

function extractRootHtml(pageHtml) {
  const rootStartMarker = '<div id="root">';
  const rootStart = pageHtml.indexOf(rootStartMarker);
  const bodyEnd = pageHtml.lastIndexOf("</body>");

  if (rootStart === -1 || bodyEnd === -1) {
    return "";
  }

  return pageHtml.slice(rootStart + rootStartMarker.length, bodyEnd).trim();
}

function stripOuterWrapper(rootHtml) {
  if (!rootHtml.startsWith("<div>") || !rootHtml.endsWith("</div>")) {
    return rootHtml;
  }

  return rootHtml.slice(5, -6);
}

function routeSlug(routePath) {
  return routePath === "/" ? "home" : routePath.replace(/^\/+/, "");
}

function ensureParentDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeTextFile(filePath, contents) {
  ensureParentDir(filePath);
  fs.writeFileSync(filePath, contents, "utf8");
}

function classifyAsset(fileName) {
  const ext = path.extname(fileName).toLowerCase();

  if ([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"].includes(ext)) {
    return "images";
  }

  if ([".ttf", ".woff", ".woff2", ".otf", ".eot"].includes(ext)) {
    return "fonts";
  }

  if ([".mp4", ".webm", ".mp3", ".wav"].includes(ext)) {
    return "media";
  }

  if (ext === ".css") {
    return "css";
  }

  if (ext === ".js") {
    return "js";
  }

  return "misc";
}

function createAssetCopies() {
  const assetSourceDir = fs.existsSync(path.join(outDir, "website-assets"))
    ? path.join(outDir, "website-assets")
    : path.join(outDir, "assets");
  const organizedAssetsDir = path.join(outDir, "assets-organized");

  ensureCleanDir(organizedAssetsDir);

  if (!fs.existsSync(assetSourceDir)) {
    return;
  }

  for (const fileName of fs.readdirSync(assetSourceDir)) {
    const sourcePath = path.join(assetSourceDir, fileName);
    if (!fs.statSync(sourcePath).isFile()) {
      continue;
    }

    const bucket = classifyAsset(fileName);
    const targetPath = path.join(organizedAssetsDir, bucket, fileName);
    ensureParentDir(targetPath);
    fs.copyFileSync(sourcePath, targetPath);
  }
}

function createSectionFiles(routePath, pageHtml) {
  const slug = routeSlug(routePath);
  const rootHtml = stripOuterWrapper(extractRootHtml(pageHtml));

  const announcement = extractElement(rootHtml, 'class="announcement_banner"');
  const navbar = extractElement(rootHtml, 'class="container-fluid navbar_bg"');
  const footerStart = rootHtml.lastIndexOf("<footer");
  const footerEnd = rootHtml.lastIndexOf("</footer>");
  const footerHtml =
    footerStart !== -1 && footerEnd !== -1
      ? rootHtml.slice(footerStart, footerEnd + "</footer>".length)
      : "";

  const headerHtml = `${announcement.html}${navbar.html}`;
  const bodyStart = navbar.endIndex;
  const bodyEnd = footerStart;
  const bodyHtml =
    bodyStart !== -1 && bodyEnd !== -1 && bodyEnd > bodyStart
      ? rootHtml.slice(bodyStart, bodyEnd).trim()
      : "";

  writeTextFile(path.join(outDir, "header", slug, "index.html"), headerHtml);
  writeTextFile(path.join(outDir, "body", slug, "index.html"), bodyHtml);
  writeTextFile(path.join(outDir, "footer", slug, "index.html"), footerHtml);
}

function outputPathForRoute(routePath) {
  if (routePath === "/") {
    return path.join(outDir, "index.html");
  }

  const cleanRoute = routePath.replace(/^\/+/, "");
  return path.join(outDir, cleanRoute, "index.html");
}

generateSitemaps();
run("npm run build:vite");
run("npx vite build --ssr src/entry-server.jsx --outDir dist-ssr");

ensureCleanDir(outDir);
copyDirContents(distDir, outDir);

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const serverEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
const { render } = await import(serverEntryUrl);

for (const routePath of routePaths) {
  const appHtml = render(routePath);
  const pageHtml = htmlForRoute(template, appHtml, routePath);
  const destination = outputPathForRoute(routePath);

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, pageHtml, "utf8");

  const distDestination =
    routePath === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, routePath.replace(/^\/+/, ""), "index.html");
  fs.mkdirSync(path.dirname(distDestination), { recursive: true });
  fs.writeFileSync(distDestination, pageHtml, "utf8");

  if (routePath !== "/") {
    const cleanRoute = routePath.replace(/^\/+/, "");
    fs.writeFileSync(path.join(outDir, `${cleanRoute}.html`), pageHtml, "utf8");
    fs.writeFileSync(path.join(distDir, `${cleanRoute}.html`), pageHtml, "utf8");
  }
}

for (const routePath of routePaths) {
  const pageHtml = fs.readFileSync(outputPathForRoute(routePath), "utf8");
  createSectionFiles(routePath, pageHtml);
}

createAssetCopies();

fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Static export created in ${outDir}`);
