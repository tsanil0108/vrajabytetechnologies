import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { catalog, groups, origin, pagePath } from "../src/catalog.js";
import { guides } from "../src/data/guides.js";
const read = (path) => readFile(path, "utf8");
const urls = JSON.parse(await read("src/urls.json"));
for (const id of [4, 5])
  assert.equal(urls[id], null, "Name-only projects must not publish a URL");
const pages = ["/", ...catalog.map(pagePath), ...guides.map((g) => g.path)];
const xml = await read("dist/sitemap.xml");
const titles = new Set();
for (const path of pages) {
  const page = await read("dist" + path + "index.html");
  if (!path.startsWith("/guides/")) {
    const count = groups.flatMap((group) => group[2]).length;
    assert.equal(
      (page.match(/class="rate"/g) || []).length,
      count,
      "Missing price on " + path,
    );
    assert.equal(
      (page.match(/class="addRate"/g) || []).length,
      count,
      "Missing estimate action on " + path,
    );
  }
  assert.ok(xml.includes("<loc>" + origin + path + "</loc>"));
  assert.ok(page.includes('rel="canonical" href="' + origin + path + '"'));
  assert.equal((page.match(/<h1[ >]/g) || []).length, 1);
  const title = page.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title));
  titles.add(title);
  JSON.parse(page.match(/application\/ld\+json">(.+?)<\/script>/)[1]);
  for (const anchor of page.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)) {
    assert(
      !/InsuraTrack|InfluGrow/i.test(anchor[0]),
      "Name-only project inside link on " + path,
    );
  }
  if (path === "/")
    for (const name of ["InfluGrow", "InsuraTrack"])
      assert(page.includes("<h3>" + name + "</h3>"));
}
console.log(pages.length + " pages passed metadata and portfolio checks");
