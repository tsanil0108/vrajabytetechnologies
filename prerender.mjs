import { films } from "./src/data/films.js";
import { build } from "vite";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { catalog, groups, origin, pagePath } from "./src/catalog.js";

import { guides } from "./src/data/guides.js";
const template = await readFile("dist/index.html", "utf8");
const serverDir = "node_modules/.vb-render";
await build({
  build: {
    ssr: "src/App.jsx",
    outDir: serverDir,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "entry.mjs" } },
  },
});
globalThis.matchMedia = () => ({ matches: true });
const { default: App } = await import("./" + serverDir + "/entry.mjs");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const business = {
  "@type": "Organization",
  "@id": origin + "/#organization",
  name: "VrajaByte Technologies",
  url: origin + "/",
  logo: origin + "/vrajabyte.webp",
  email: "vrajabytetechnologies@gmail.com",
  telephone: "+917304603314",
  sameAs: ["https://www.instagram.com/vrajabyte_technologies/"],
};
const pages = [];
for (const entry of [null, ...catalog, ...guides]) {
  const row = Array.isArray(entry) ? entry : null;
  const guide = entry && !row ? entry : null;

  const path = guide ? guide.path : row ? pagePath(row) : "/";
  const url = origin + path;
  const name = guide
    ? guide.title
    : row
      ? row[3]
      : "Website Development, CRM & Digital Marketing";
  const title = name + " | VrajaByte Technologies";
  const desc = guide
    ? guide.summary
    : row
      ? row[4]
      : "Explore websites, custom software, Android apps, WhatsApp automation and Google & Meta Ads for Indian businesses. See our work and get a quote.";
  const graph = [
    business,
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      url: origin + "/",
      name: business.name,
      publisher: { "@id": business["@id"] },
    },
    {
      "@type": "WebPage",
      "@id": url + "#page",
      url,
      name: title,
      description: desc,
      inLanguage: "en-IN",
      isPartOf: { "@id": origin + "/#website" },
    },
  ];
  if (row) {
    const [service, amount, monthly] = groups[row[0]][2][row[1]];
    graph.push(
      {
        "@type": "Service",
        name,
        serviceType: name,
        description: desc,
        url,
        provider: { "@id": business["@id"] },
        areaServed: "India",
        offers:
          amount === null
            ? undefined
            : {
                "@type": "Offer",
                url: url + "#pricing",
                name:
                  service + " starting price" + (monthly ? " per month" : ""),
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: amount,
                  priceCurrency: "INR",
                },
              },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: origin + "/",
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    );
  }
  if (guide) {
    graph.push(
      {
        "@type": "Article",
        headline: name,
        url,
        description: desc,
        author: { "@id": business["@id"] },
        publisher: { "@id": business["@id"] },
        mainEntityOfPage: { "@id": url + "#page" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: origin + "/",
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    );
  }
  if (row?.[2] === "ai-video-production") {
    films.forEach(([title, description, duration], i) =>
      graph.push({
        "@type": "VideoObject",
        name: title,
        description,
        thumbnailUrl: origin + "/media/cover" + i + ".webp",
        contentUrl: origin + "/media/move" + i + ".mp4",
        duration: "PT" + Number(duration.slice(3)) + "S",
        uploadDate: "2026-12-19",
        publisher: { "@id": business["@id"] },
      }),
    );
  }
  const metadata = `<title>${escape(title)}</title>
 <meta name="description" content="${escape(desc)}">
 <link rel="canonical" href="${url}">
 <meta name="robots" content="index,follow,max-image-preview:large">
 <meta property="og:type" content="${guide ? "article" : "website"}"><meta property="og:locale" content="en_IN">
 <meta property="og:site_name" content="VrajaByte Technologies">
 <meta property="og:url" content="${url}"><meta property="og:title" content="${escape(title)}">
 <meta property="og:description" content="${escape(desc)}">
 <meta property="og:image" content="${origin}/vrajabyte.webp"><meta property="og:image:alt" content="VrajaByte Technologies logo">
 <meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(desc)}"><meta name="twitter:image" content="${origin}/vrajabyte.webp">
 <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>`;
  const markup = renderToStaticMarkup(React.createElement(App, { path }));
  if (!markup.includes("<h1")) throw Error("Missing heading " + path);
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[^>]*>/, "")
    .replace("</head>", metadata + "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + markup + "</div>",
    );
  await mkdir("dist" + path, { recursive: true });
  await writeFile("dist" + path + "index.html", html);
  pages.push(url);
}
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map((url) => "<url><loc>" + url + "</loc></url>").join("\n") +
    "</urlset>",
);
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
await rm(serverDir, { recursive: true, force: true });
console.log("Rendered " + pages.length + " public pages");
