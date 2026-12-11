// Reads the published portfolio and writes the same-origin snapshot.
// A private or missing GitHub link is dropped so the cards never point at a dead repository.
const fs = require("fs");
const path = require("path");

const PORTFOLIO_URL = "https://rusu-ionut.ro/api/v1/portfolio";
const OUT = path.join(__dirname, "portfolio.json");

function isGithub(value) {
  try {
    const host = new URL(String(value).trim()).hostname.replace(/^www\./i, "");
    return /^github\.com$/i.test(host);
  } catch {
    return false;
  }
}

function repoPath(value) {
  if (!isGithub(value)) return "";
  const parts = new URL(String(value).trim()).pathname.split("/").filter(Boolean);
  return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : "";
}

async function reachableRepo(value, cache) {
  const repo = repoPath(value);
  if (!repo) return "";
  if (!cache.has(repo)) {
    cache.set(
      repo,
      fetch(`https://github.com/${repo}`, {
        method: "HEAD",
        redirect: "follow",
        headers: { "User-Agent": "easy-tools" },
      })
        .then((response) => response.status !== 404 && response.status !== 410)
        .catch(() => true),
    );
  }
  return (await cache.get(repo)) ? `https://github.com/${repo}` : "";
}

async function cleanItem(item, cache) {
  if (!item || typeof item !== "object") return item;
  const next = { ...item };
  next.githubUrl = await reachableRepo(next.githubUrl, cache);
  if (isGithub(next.demoUrl)) next.demoUrl = await reachableRepo(next.demoUrl, cache);
  return next;
}

async function main() {
  const response = await fetch(PORTFOLIO_URL, {
    headers: { Accept: "application/json", "User-Agent": "easy-tools" },
  });
  if (!response.ok) throw new Error("portfolio_read_failed");
  const body = await response.json();
  if (!body || !Array.isArray(body.items) || !body.items.length) {
    throw new Error("portfolio_empty");
  }
  const cache = new Map();
  body.items = await Promise.all(body.items.map((item) => cleanItem(item, cache)));
  const tmp = `${OUT}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(body, null, 2)}\n`);
  fs.renameSync(tmp, OUT);
  console.log(`Wrote ${body.items.length} projects to ${path.basename(OUT)}`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
