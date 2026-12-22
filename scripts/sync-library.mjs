// Rebuilds library/projects.json from the GitHub API.
// - Matches each configured project by repo ID, so a renamed repo keeps its book and gets the new name and link.
// - Any public, non-fork repo you own that is not in the config shows up on the "new arrivals" shelf.
import fs from "node:fs";
import path from "node:path";

const API = process.env.API_BASE || "https://api.github.com";
const TOKEN = process.env.GITHUB_TOKEN;
const cfgPath = "library/projects.config.json";
const idsPath = "library/.repo-ids.json";
const outPath = "library/projects.json";

const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
const ids = fs.existsSync(idsPath) ? JSON.parse(fs.readFileSync(idsPath, "utf8")) : {};
const headers = { Accept: "application/vnd.github+json", "User-Agent": "library-sync", ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

let lastStatus = 200;
async function gh(path) {
  try {
    const r = await fetch(API + path, { headers });
    lastStatus = r.status;
    if (!r.ok) return null;
    return r.json();
  } catch { lastStatus = 0; return null; }
}

// all public repos of the owner
const owned = [];
for (let page = 1; page < 6; page++) {
  const batch = await gh(`/users/${cfg.owner}/repos?per_page=100&type=owner&page=${page}`);
  if (!batch || !batch.length) break;
  owned.push(...batch);
  if (batch.length < 100) break;
}
const byId = new Map(owned.map(r => [r.id, r]));

async function resolve(fullName) {
  // 1) by remembered id (survives renames and transfers within the owner)
  const knownId = ids[fullName];
  if (knownId && byId.has(knownId)) return byId.get(knownId);
  if (knownId) {
    const r = await gh(`/repositories/${knownId}`);
    if (r) return r;
  }
  // 2) by name
  const r = await gh(`/repos/${fullName}`);
  return r;
}

const out = [];
const used = new Set();
const usedNames = new Set();
for (const p of cfg.projects) {
  const book = { shelf: p.shelf, name: p.name, color: p.color, h: p.h, locked: !!p.locked,
    title: p.title, desc: p.desc, status: p.status, tags: p.tags || [], link: null, note: p.note };
  if (p.repo) {
    const repo = await resolve(p.repo);
    if (repo) {
      ids[p.repo] = repo.id;
      used.add(repo.id);
      book.link = repo.html_url;
      book.title = p.title || repo.name;
      book.desc = p.desc || repo.description || "";
      const live = [repo.language, ...(repo.topics || [])].filter(Boolean);
      book.tags = p.tags || live.slice(0, 4);
    } else if (lastStatus === 404) {
      // repo is gone or private now: keep the book, drop the link
      book.link = null;
      book.title = p.title || p.name;
      book.note = "This repo is private right now. Ask me about it.";
    } else {
      // API hiccup (rate limit, network): keep the link from the config instead of losing it
      book.link = `https://github.com/${p.repo}`;
      book.title = p.title || p.name;
      book.desc = p.desc || "";
    }
    usedNames.add(p.repo.toLowerCase());
  }
  book.title = book.title || p.name;
  out.push(book);
}

// ---------- auto-discover repos of other people that you contributed to ----------
async function search(p) {
  const r = await fetch(API + p, { headers });
  return r.ok ? r.json() : null;
}
const ignore = new Set((cfg.ignore || []).map(x => x.toLowerCase()));
const mine = cfg.owner.toLowerCase();
const found = new Map(); // full_name -> { repo, n }
const bump = repo => {
  if (!repo || repo.private || repo.owner.login.toLowerCase() === mine) return;
  if (ignore.has(repo.full_name.toLowerCase()) || used.has(repo.id) || usedNames.has(repo.full_name.toLowerCase())) return;
  const e = found.get(repo.full_name) || { repo, n: 0 };
  e.n++; found.set(repo.full_name, e);
};
const commits = await search(`/search/commits?q=author:${cfg.owner}&per_page=100`);
for (const i of commits?.items || []) bump(i.repository);
const prs = await search(`/search/issues?q=author:${cfg.owner}+type:pr+-user:${cfg.owner}&per_page=100`);
const prRepos = new Set((prs?.items || []).map(i => i.repository_url.replace(API + "/repos/", "")));
for (const full of prRepos) { const r = await gh(`/repos/${full}`); bump(r); }
const palette = ["#ffb3da", "#c9a2ff", "#a5d8ff", "#b8f0c8", "#ffd9a0", "#ffc2d6", "#e0c8ff", "#9de0d8"];
let n = 0;
for (const { repo, n: count } of [...found.values()].sort((x, y) => y.n - x.n).slice(0, cfg.maxDiscovered || 10)) {
  out.push({ shelf: 1, name: repo.name.length > 14 ? repo.name.slice(0, 13) + "." : repo.name,
    color: palette[n % palette.length], h: 100 + (repo.id % 5) * 9, locked: false, title: repo.name,
    desc: repo.description || `A project by ${repo.owner.login}.`, status: `Contributed with ${repo.owner.login}.`,
    tags: [repo.language, ...(repo.topics || [])].filter(Boolean).slice(0, 4), link: repo.html_url });
  n++;
}

// ---------- README bookshelf: one small linked image per book ----------
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dir = "assets/library";
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (f.startsWith("book-") || f === "plank.svg") fs.unlinkSync(path.join(dir, f));
const W = 46, H = 170;
function spine(b) {
  const h = Math.min(H - 6, b.h || 120), y = H - h;
  const label = esc(b.name);
  const dash = b.locked ? ' stroke-dasharray="4 3"' : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img" aria-label="${esc(b.title)}">
<rect x="2" y="${y}" width="${W - 4}" height="${h}" fill="${b.color}" stroke="#4a1d6e" stroke-width="3"${dash}/>
<rect x="2" y="${y + 9}" width="${W - 4}" height="5" fill="#000" opacity=".2"/>
<rect x="2" y="${H - 14}" width="${W - 4}" height="5" fill="#000" opacity=".2"/>
<text transform="translate(${W / 2 + 4} ${H - 20}) rotate(-90)" font-family="ui-monospace,SFMono-Regular,Consolas,monospace" font-size="12" font-weight="700" fill="#2a1840" textLength="${Math.min(h - 40, label.length * 7.4)}" lengthAdjust="spacingAndGlyphs">${label}</text>
</svg>`;
}
fs.writeFileSync(path.join(dir, "plank.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="14" viewBox="0 0 900 14" preserveAspectRatio="none"><rect width="900" height="14" fill="#9a6a46"/><rect y="10" width="900" height="4" fill="#6e4529"/></svg>`);
const shelfNames = ["top shelf: ai projects", "contributions: team and client work"];
let html = "";
let bookNo = 0;
for (let s = 0; s < 2; s++) {
  const row = out.filter(b => b.shelf === s);
  if (!row.length) continue;
  html += `<sub>${shelfNames[s]}</sub><br>\n`;
  for (const b of row) {
    const file = `book-${String(++bookNo).padStart(2, "0")}.svg`;
    fs.writeFileSync(path.join(dir, file), spine(b));
    const tip = esc(`${b.title}: ${b.desc} ${b.status || ""}`.trim());
    const img = `<img src="assets/library/${file}" width="${W}" height="${H}" alt="${esc(b.title)}" title="${tip}">`;
    html += b.link ? `<a href="${b.link}" title="${tip}">${img}</a>` : img;
    html += "\n";
  }
  if (s === 0) html += `<img src="assets/bear.svg" width="44" alt="" align="bottom">\n`;
  html += `<br><img src="assets/library/plank.svg" width="100%" height="14" alt="">\n\n`;
}
const readme = fs.readFileSync("README.md", "utf8");
const A = "<!-- library:start -->", B = "<!-- library:end -->";
if (readme.includes(A) && readme.includes(B)) {
  fs.writeFileSync("README.md", readme.slice(0, readme.indexOf(A) + A.length) + "\n" + html + readme.slice(readme.indexOf(B)));
}

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n");
fs.writeFileSync(idsPath, JSON.stringify(ids, null, 2) + "\n");
console.log(`wrote ${out.length} books (${n} auto-discovered)`);
