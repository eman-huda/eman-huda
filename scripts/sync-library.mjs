// Rebuilds library/projects.json from the GitHub API.
// - Matches each configured project by repo ID, so a renamed repo keeps its book and gets the new name and link.
// - Any public, non-fork repo you own that is not in the config shows up on the "new arrivals" shelf.
import fs from "node:fs";

const API = process.env.API_BASE || "https://api.github.com";
const TOKEN = process.env.GITHUB_TOKEN;
const cfgPath = "library/projects.config.json";
const idsPath = "library/.repo-ids.json";
const outPath = "library/projects.json";

const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
const ids = fs.existsSync(idsPath) ? JSON.parse(fs.readFileSync(idsPath, "utf8")) : {};
const headers = { Accept: "application/vnd.github+json", "User-Agent": "library-sync", ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

async function gh(path) {
  const r = await fetch(API + path, { headers });
  if (!r.ok) return null;
  return r.json();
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
    } else {
      // repo gone or private now: keep the book, drop the link
      book.link = null;
      book.title = p.title || p.name;
      book.note = "This repo is private right now. Ask me about it.";
    }
  }
  book.title = book.title || p.name;
  out.push(book);
}

const palette = ["#ffb3da", "#c9a2ff", "#a5d8ff", "#b8f0c8", "#ffd9a0", "#ffc2d6"];
let n = 0;
for (const r of owned) {
  if (r.fork || r.archived || r.name === cfg.profileRepo || used.has(r.id)) continue;
  out.push({ shelf: 3, name: r.name.length > 14 ? r.name.slice(0, 13) + "." : r.name,
    color: palette[n % palette.length], h: 100 + (r.id % 5) * 9, locked: false, title: r.name,
    desc: r.description || "New repo. Details coming soon.", status: "New arrival.",
    tags: [r.language, ...(r.topics || [])].filter(Boolean).slice(0, 4), link: r.html_url });
  n++;
}

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n");
fs.writeFileSync(idsPath, JSON.stringify(ids, null, 2) + "\n");
console.log(`wrote ${out.length} books (${n} new arrivals)`);
