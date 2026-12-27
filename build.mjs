import { readdir, readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import matter from "gray-matter";
import { marked } from "marked";

const TITLE = "s3gVd";
const HEADING = "Blog and notes";
const BASE = process.env.BASE ?? "";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fmt = (d) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const chips = (tags) =>
  tags.map((t) => `<a class="chip" href="${BASE}/topics/${slugify(t)}/">${esc(t)}</a>`).join("");

const meta = (p) => `<p class="meta">${fmt(p.date)} · ${p.minutes} min read</p>`;

const layout = (title, body) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${BASE}/style.css">
</head>
<body>
<header class="nav"><a class="brand" href="${BASE}/">${TITLE}</a><nav><a href="https://tlotliso-portfolio.netlify.app/" target="_blank">Portfolio</a><a href="https://github.com/s3gVd" target="blank">GitHub</a></nav></header>
${body}
</body>
</html>`;

const page = async (dir, html) => {
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, html);
};

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("style.css", "dist/style.css");
if (existsSync("images")) await cp("images", "dist/images", { recursive: true });

const posts = [];

for (const file of (await readdir("posts")).filter((f) => f.endsWith(".md"))) {
  const { data, content } = matter(await readFile(`posts/${file}`, "utf8"));
  if (data.draft) continue;

  const html = marked.parse(content).replaceAll('src="/', `src="${BASE}/`);

  posts.push({
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    date: new Date(data.date),
    tags: data.tags ?? [],
    minutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)),
    image: data.cover ? `${BASE}${encodeURI(data.cover)}` : html.match(/<img[^>]+src="([^"]+)"/)?.[1],
    html,
  });
}

posts.sort((a, b) => b.date - a.date);

const topics = [...new Set(posts.flatMap((p) => p.tags))].sort();

const card = (p) => `<article class="card">
<a href="${BASE}/${p.slug}/">
<div class="cover">${p.image ? `<img src="${p.image}" alt="">` : `<span>${esc(p.title)}</span>`}</div>
<h2>${esc(p.title)}</h2>
</a>
${meta(p)}
<div class="chips">${chips(p.tags)}</div>
</article>`;

const recent = posts
  .slice(0, 8)
  .map((p) => `<li><a href="${BASE}/${p.slug}/">${esc(p.title)}</a>${meta(p)}</li>`)
  .join("");

const listing = (heading, items) => `<main class="wrap">
<div class="top"><h1>${esc(heading)}</h1></div>
<div class="chips">${chips(topics)}</div>
<div class="columns">
<aside><h3>Recent posts</h3><ul>${recent}</ul></aside>
<section class="grid">${items.map(card).join("") || "<p>No posts yet.</p>"}</section>
</div>
</main>`;

await page("dist", layout(TITLE, listing(HEADING, posts)));

for (const t of topics) {
  await page(
    `dist/topics/${slugify(t)}`,
    layout(`${t} | ${TITLE}`, listing(t, posts.filter((p) => p.tags.includes(t))))
  );
}

for (const p of posts) {
  await page(
    `dist/${p.slug}`,
    layout(
      `${p.title} | ${TITLE}`,
      `<main class="post"><h1>${esc(p.title)}</h1>${meta(p)}<div class="chips">${chips(p.tags)}</div><hr>${p.html}</main>`
    )
  );
}

console.log(`Built ${posts.length} post(s).`);