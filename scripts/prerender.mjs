import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const SERVER_DIR = path.join(DIST, "server");
const ASSETS_DIR = path.join(DIST, "assets");
const SITEMAP = path.join(DIST, "sitemap.xml");
const SITE_URL = "https://www.autoseedance.site";
const ADSENSE_CLIENT = "ca-pub-2817573116229045";
const ADSENSE_SCRIPT = `<script type="application/json" data-deferred-src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}"></script>`;
const GA_MEASUREMENT_ID = "G-KFFD4XT5W6";
const GA_SCRIPT = `<script type="application/json" data-deferred-src="https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"></script>`;

// Non-indexable app, auth, payment, and search routes that still need valid
// HTTP 200 HTML shells on direct GET/refresh without loading AdSense ads.
const NOINDEX_APP_ROUTES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/auth",
  "/auth/callback",
  "/dashboard",
  "/dashboard/credits",
  "/dashboard/history",
  "/dashboard/billing",
  "/dashboard/profile",
  "/dashboard/admin",
  "/payment/success",
  "/payment/cancel",
  "/blog/search",
];

async function resolveServerEntry() {
  const preferred = path.join(SERVER_DIR, "entry-server.js");
  const fallback = path.join(SERVER_DIR, "entry-client.js");

  try {
    await fs.access(preferred);
    return preferred;
  } catch {
    try {
      await fs.access(fallback);
      console.warn("SSR build emitted entry-client.js; using it as the server bundle for prerendering.");
      return fallback;
    } catch {
      throw new Error(`No SSR entry found in ${SERVER_DIR}. Expected entry-server.js or entry-client.js.`);
    }
  }
}

async function resolveClientAssets() {
  const [assetFiles, distFiles] = await Promise.all([
    fs.readdir(ASSETS_DIR),
    fs.readdir(DIST),
  ]);

  const css = assetFiles.find((file) => /^app-[^/]+\.css$/.test(file));
  const client = distFiles.find((file) => /^entry-client-[^/]+\.js$/.test(file));

  if (!css) throw new Error(`No hashed application CSS found in ${ASSETS_DIR}`);
  if (!client) throw new Error(`No hashed client entry found in ${DIST}`);

  return {
    css: `/assets/${css}`,
    client: `/${client}`,
  };
}

function injectClientAssets(html, assets) {
  const stylesheet = `<link rel="stylesheet" href="${assets.css}" data-autoseedance-client-asset="css" />`;
  const script = `<script type="module" src="${assets.client}" data-autoseedance-client-asset="js"></script>`;

  let output = html;
  if (!output.includes("data-autoseedance-client-asset=\"css\"")) {
    if (!output.includes("</head>")) throw new Error("SSR HTML is missing </head>; cannot inject application CSS");
    output = output.replace("</head>", `${stylesheet}</head>`);
  }

  if (!output.includes("data-autoseedance-client-asset=\"js\"")) {
    if (!output.includes("</body>")) throw new Error("SSR HTML is missing </body>; cannot inject client entry");
    output = output.replace("</body>", `${script}</body>`);
  }

  return output;
}

function injectAdSense(html) {
  if (html.includes(ADSENSE_CLIENT) || html.includes("pagead2.googlesyndication.com/pagead/js/adsbygoogle.js")) {
    return html;
  }

  if (!html.includes("</head>")) {
    throw new Error("HTML is missing </head>; cannot inject Google AdSense Auto Ads script");
  }

  return html.replace("</head>", `\n    <!-- Google AdSense Auto Ads: site-wide script -->\n    ${ADSENSE_SCRIPT}\n  </head>`);
}

function injectGoogleAnalytics(html) {
  if (html.includes(GA_MEASUREMENT_ID) || html.includes("googletagmanager.com/gtag/js")) {
    return html;
  }

  if (!html.includes("</head>")) {
    throw new Error("HTML is missing </head>; cannot inject Google Analytics tag");
  }

  return html.replace("</head>", `\n    <!-- Google Analytics 4: site-wide measurement -->\n    ${GA_SCRIPT}\n  </head>`);
}

function extractUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1]
      .replaceAll("&amp;", "&")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">")
      .replaceAll("&quot;", '"')
      .replaceAll("&apos;", "'"),
  );
}

function outputPathFor(urlString) {
  const url = new URL(urlString);
  const pathname = decodeURIComponent(url.pathname || "/");
  const segments = pathname.split("/").filter(Boolean);

  if (segments.some((segment) => segment === "." || segment === "..")) {
    throw new Error(`Unsafe prerender path: ${pathname}`);
  }

  return segments.length === 0
    ? path.join(DIST, "index.html")
    : path.join(DIST, ...segments, "index.html");
}

const REQUIRED_FAQ_PATHS = new Set([
  "/",
  "/tools/image",
  "/tools/video",
  "/tools/reel-studio",
  "/ai-image-generator",
  "/ai-video-generator",
  "/ai-reel-generator",
]);

function normalizeVisibleText(value) {
  return value
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/\\s+/g, " ")
    .trim()
    .toLocaleLowerCase();
}

function collectFaqPages(value, found = []) {
  if (!value || typeof value !== "object") return found;
  if (Array.isArray(value)) {
    for (const item of value) collectFaqPages(item, found);
    return found;
  }
  const types = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
  if (types.includes("FAQPage")) found.push(value);
  for (const child of Object.values(value)) collectFaqPages(child, found);
  return found;
}

function assertCrawlableContentAndFaq(html, urlString) {
  const pathname = new URL(urlString).pathname;
  const bodyMatch = html.match(/<body\\b[^>]*>([\\s\\S]*?)<\\/body>/i);
  if (!bodyMatch) throw new Error(`Prerender verification failed for ${urlString}: body content is missing`);

  const visibleBody = bodyMatch[1]
    .replace(/<script\\b[^>]*>[\\s\\S]*?<\\/script>/gi, " ")
    .replace(/<style\\b[^>]*>[\\s\\S]*?<\\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  const normalizedBody = normalizeVisibleText(visibleBody);
  if (normalizedBody.length < 160) {
    throw new Error(`Prerender verification failed for ${urlString}: insufficient visible page content in initial HTML (${normalizedBody.length} characters)`);
  }

  const faqScripts = [...html.matchAll(/<script\\b[^>]*type=["']application\\/ld\\+json["'][^>]*>([\\s\\S]*?)<\\/script>/gi)];
  const faqPages = [];
  for (const match of faqScripts) {
    let parsed;
    try {
      parsed = JSON.parse(match[1]);
    } catch (error) {
      throw new Error(`Prerender verification failed for ${urlString}: invalid JSON-LD (${error.message})`);
    }
    collectFaqPages(parsed, faqPages);
  }

  if (REQUIRED_FAQ_PATHS.has(pathname) && faqPages.length === 0) {
    throw new Error(`Prerender verification failed for ${urlString}: required FAQPage structured data is missing`);
  }

  for (const faqPage of faqPages) {
    const questions = Array.isArray(faqPage.mainEntity) ? faqPage.mainEntity : [];
    if (questions.length === 0) {
      throw new Error(`Prerender verification failed for ${urlString}: FAQPage has no questions`);
    }
    for (const question of questions) {
      const name = normalizeVisibleText(String(question?.name || ""));
      const answer = normalizeVisibleText(String(question?.acceptedAnswer?.text || ""));
      if (!name || !answer) {
        throw new Error(`Prerender verification failed for ${urlString}: FAQ question or accepted answer is empty`);
      }
      if (!normalizedBody.includes(name)) {
        throw new Error(`Prerender verification failed for ${urlString}: FAQ question is in JSON-LD but missing from visible initial HTML: ${question.name}`);
      }
      if (!normalizedBody.includes(answer)) {
        throw new Error(`Prerender verification failed for ${urlString}: FAQ answer is in JSON-LD but missing from visible initial HTML: ${question.name}`);
      }
    }
  }
}

function assertPublicHtml(html, urlString) {
  if (!html.includes("<html") || !html.includes("<body")) {
    throw new Error(`Invalid SSR HTML for ${urlString}: document shell is missing`);
  }

  if (html.match(/<div[^>]+id=["']root["'][^>]*>\s*<\/div>/i)) {
    throw new Error(`Prerender verification failed for ${urlString}: empty root div remains in initial HTML`);
  }

  if (!html.match(/<h1\b[^>]*>/i)) {
    throw new Error(`Prerender verification failed for ${urlString}: no H1 in initial HTML`);
  }

  if (!html.match(/<title>[^<]+<\/title>/i)) {
    throw new Error(`Prerender verification failed for ${urlString}: missing title`);
  }

  if (!html.match(/<meta[^>]+name=["']description["'][^>]+content=["'][^"']+[^>]*>/i)) {
    throw new Error(`Prerender verification failed for ${urlString}: missing meta description`);
  }

  if (!html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/www\.autoseedance\.site[^"']*["'][^>]*>/i)) {
    throw new Error(`Prerender verification failed for ${urlString}: missing canonical www URL`);
  }

  if (!html.match(/data-autoseedance-client-asset=\"css\"/)) {
    throw new Error(`Prerender verification failed for ${urlString}: missing hashed application CSS`);
  }

  if (!html.match(/data-autoseedance-client-asset=\"js\"/)) {
    throw new Error(`Prerender verification failed for ${urlString}: missing hashed client entry`);
  }

  if (!html.includes(ADSENSE_CLIENT) || !html.includes("pagead2.googlesyndication.com/pagead/js/adsbygoogle.js")) {
    throw new Error(`Prerender verification failed for ${urlString}: missing Google AdSense Auto Ads script`);
  }

  if (!html.includes(GA_MEASUREMENT_ID) || !html.includes("googletagmanager.com/gtag/js")) {
    throw new Error(`Prerender verification failed for ${urlString}: missing Google Analytics tag ${GA_MEASUREMENT_ID}`);
  }
}

async function writeRoute(urlString, render, assets) {
  const requestUrl = new URL(urlString);
  if (requestUrl.origin !== SITE_URL) {
    throw new Error(`Refusing to prerender non-canonical origin: ${urlString}`);
  }
  if (requestUrl.hash || requestUrl.search) {
    throw new Error(`Refusing to prerender URL with fragment/query: ${urlString}`);
  }

  const response = await render({
    request: new Request(requestUrl, {
      method: "GET",
      headers: { accept: "text/html" },
    }),
  });

  if (!response || !(response instanceof Response)) {
    throw new Error(`SSR renderer did not return a Response for ${urlString}`);
  }

  const html = await response.text();
  if (response.status < 200 || response.status >= 300) {
    throw new Error(`SSR returned HTTP ${response.status} for public URL ${urlString}`);
  }

  let finalHtml = injectClientAssets(html, assets);
  finalHtml = injectAdSense(finalHtml);
  finalHtml = injectGoogleAnalytics(finalHtml);
  assertPublicHtml(finalHtml, urlString);
  assertCrawlableContentAndFaq(finalHtml, urlString);

  const output = outputPathFor(urlString);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, finalHtml, "utf8");

  return { url: urlString, output, status: response.status, bytes: Buffer.byteLength(finalHtml) };
}

function ensureNoindexRobots(html) {
  if (/<meta[^>]+name=["']robots["'][^>]*>/i.test(html)) {
    return html.replace(/<meta[^>]+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex, nofollow" />');
  }
  return html.replace("</head>", '<meta name="robots" content="noindex, nofollow" /></head>');
}

function stripAdSense(html) {
  return html.replace(/<script[^>]+pagead2\.googlesyndication\.com[^>]*><\/script>/gi, "");
}

async function writeNoindexRoute(pathname, render, assets) {
  const urlString = `${SITE_URL}${pathname}`;
  const response = await render({
    request: new Request(new URL(urlString), {
      method: "GET",
      headers: { accept: "text/html" },
    }),
  });

  if (!response || !(response instanceof Response)) {
    throw new Error(`SSR renderer did not return a Response for ${urlString}`);
  }
  if (response.status < 200 || response.status >= 300) {
    throw new Error(`SSR returned HTTP ${response.status} for app route ${urlString}`);
  }

  let finalHtml = injectClientAssets(await response.text(), assets);
  finalHtml = stripAdSense(finalHtml);
  finalHtml = ensureNoindexRobots(finalHtml);
  finalHtml = injectGoogleAnalytics(finalHtml);

  const output = outputPathFor(urlString);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, finalHtml, "utf8");

  return { url: urlString, output, status: response.status, bytes: Buffer.byteLength(finalHtml) };
}

async function main() {
  const entryPath = process.argv[2]
    ? path.resolve(process.argv[2])
    : await resolveServerEntry();
  const entryModule = await import(pathToFileURL(entryPath).href);

  if (typeof entryModule.render !== "function") {
    throw new Error(`Server entry ${entryPath} does not export render()`);
  }

  const assets = await resolveClientAssets();
  console.log(`✓ Client assets: ${assets.css} + ${assets.client}`);

  const sitemapXml = await fs.readFile(SITEMAP, "utf8");
  const urls = [...new Set(extractUrls(sitemapXml))];
  if (urls.length === 0) {
    throw new Error("Sitemap contains no URLs; refusing to deploy an empty prerendered site");
  }

  const results = [];
  for (const url of urls) {
    const result = await writeRoute(url, entryModule.render, assets);
    results.push(result);
    console.log(`✓ ${url} -> ${path.relative(ROOT, result.output)} (${result.bytes} bytes, AdSense ✓, GA ✓)`);
  }

  const noindexResults = [];
  for (const pathname of NOINDEX_APP_ROUTES) {
    const result = await writeNoindexRoute(pathname, entryModule.render, assets);
    noindexResults.push(result);
    console.log(`✓ ${result.url} -> ${path.relative(ROOT, result.output)} (${result.bytes} bytes, noindex, no AdSense)`);
  }

  const notFound = await entryModule.render({
    request: new Request(`${SITE_URL}/__static_404__`, {
      method: "GET",
      headers: { accept: "text/html" },
    }),
  });

  if (!(notFound instanceof Response)) {
    throw new Error("404 renderer did not return a Response");
  }
  if (notFound.status !== 404) {
    throw new Error(`404 verification failed: unknown URL returned HTTP ${notFound.status}, expected 404`);
  }

  const notFoundHtml = await notFound.text();
  let final404 = injectClientAssets(notFoundHtml, assets);
  final404 = stripAdSense(final404);
  final404 = ensureNoindexRobots(final404);
  final404 = injectGoogleAnalytics(final404);
  if (!final404.match(/<h1\b[^>]*>/i)) {
    throw new Error("404 verification failed: 404 page has no H1");
  }
  if (!final404.includes(GA_MEASUREMENT_ID) || !final404.includes("googletagmanager.com/gtag/js")) {
    throw new Error(`404 verification failed: missing Google Analytics tag ${GA_MEASUREMENT_ID}`);
  }
  await fs.writeFile(path.join(DIST, "404.html"), final404, "utf8");

  await fs.rm(SERVER_DIR, { recursive: true, force: true });

  const rootHtml = await fs.readFile(path.join(DIST, "index.html"), "utf8");
  let rootFinal = injectAdSense(rootHtml);
  rootFinal = injectGoogleAnalytics(rootFinal);
  assertPublicHtml(rootFinal, SITE_URL);
  if (rootFinal !== rootHtml) {
    await fs.writeFile(path.join(DIST, "index.html"), rootFinal, "utf8");
  }

  console.log(`\n✓ Prerender complete: ${results.length} public HTML routes + ${noindexResults.length} noindex app routes + 404.html`);
  console.log("✓ Initial HTML, metadata, canonical, H1, visible page content, FAQ answers, JSON-LD, assets, AdSense (public-only) and Google Analytics verification passed");
  console.log("✓ Unknown-route verification passed with HTTP 404");
}

main().catch((error) => {
  console.error("\n✗ Prerender failed:", error?.stack || error);
  process.exit(1);
});
