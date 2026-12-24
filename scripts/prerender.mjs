import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const ROUTES = [
  { url: "/", outFile: "index.html" },
  { url: "/solutions", outFile: "solutions.html" },
  { url: "/workflow", outFile: "workflow.html" },
  { url: "/features", outFile: "features.html" },
  { url: "/governance", outFile: "governance.html" },
  { url: "/security", outFile: "security.html" },
  { url: "/get-started", outFile: "get-started.html" },
  { url: "/contact", outFile: "contact.html" },
  { url: "/privacy", outFile: "privacy.html" },
  { url: "/terms", outFile: "terms.html" },
  { url: "/404", outFile: "404.html" },
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMetaContent(html, attrName, attrValue, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(
    `(<meta\\s+${attrName}="${attrValue}"\\s+content=")([^"]*)("\\s*/?>)`,
    "i"
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$3`);
  }
  return html;
}

async function run() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const ssrEntryUrl = pathToFileURL(
    path.join(ssrDir, "entry-server.js")
  ).href;
  const { render } = await import(ssrEntryUrl);

  for (const route of ROUTES) {
    const { html: appHtml, meta, jsonLd } = render(route.url);

    let pageHtml = template;
    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(meta.title)}</title>`
    );

    pageHtml = replaceMetaContent(pageHtml, "name", "description", meta.description);
    pageHtml = replaceMetaContent(pageHtml, "name", "robots", meta.robots);
    pageHtml = replaceMetaContent(pageHtml, "property", "og:title", meta.title);
    pageHtml = replaceMetaContent(pageHtml, "property", "og:description", meta.description);
    pageHtml = replaceMetaContent(pageHtml, "property", "og:url", meta.canonical);
    pageHtml = replaceMetaContent(pageHtml, "name", "twitter:title", meta.title);
    pageHtml = replaceMetaContent(pageHtml, "name", "twitter:description", meta.description);

    pageHtml = pageHtml.replace(
      /(<link\s+rel="canonical"\s+href=")([^"]*)("\s*\/?>)/i,
      `$1${escapeAttr(meta.canonical)}$3`
    );

    const jsonLdTag = `<script id="vyxel-route-jsonld" type="application/ld+json">${JSON.stringify(
      jsonLd
    )}</script>`;
    pageHtml = pageHtml.replace("<!--ssr-head-->", jsonLdTag);

    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    const targetPath = path.join(distDir, route.outFile);
    fs.writeFileSync(targetPath, pageHtml, "utf-8");
    console.log(`Pre-rendered ${route.url} -> dist/${route.outFile}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error("Pre-render failed:", err);
  process.exit(1);
});
