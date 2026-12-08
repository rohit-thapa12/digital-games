// Fills public/specs.js with PC requirements from Steam for any catalog game that lacks them.
// Usage: node scripts/update-specs.mjs   (run after adding games to DEFAULT_GAMES in public/app.js)
import fs from 'node:fs';
import vm from 'node:vm';

const pub = new URL('../public/', import.meta.url);
const specsFile = new URL('specs.js', pub);
const reqs = vm.runInNewContext(`${fs.readFileSync(specsFile, 'utf8')}; GAME_REQS`);
const app = fs.readFileSync(new URL('app.js', pub), 'utf8');
const ids = [...new Set([...app.matchAll(/steam\/apps\/(\d+)\/header/g)].map((m) => m[1]))].filter((id) => !reqs[id]);

const FIELDS = { os: /^OS/i, processor: /^Processor/i, memory: /^Memory/i, graphics: /^(Graphics|Video)/i, storage: /^(Storage|Hard (Drive|Disk))/i };
const clean = (s) => s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
function parse(html) {
  const out = {};
  for (const li of (html || '').split(/<li>/i).slice(1)) {
    const m = li.match(/<strong>([^<]*)<\/strong>([\s\S]*?)(<\/li>|$)/i);
    if (!m) continue;
    let val = clean(m[2]);
    if (val.length > 120) val = `${val.slice(0, 117).replace(/\s\S*$/, '')}…`;
    for (const [k, re] of Object.entries(FIELDS)) if (val && !out[k] && re.test(clean(m[1]))) out[k] = val;
  }
  return Object.keys(out).length ? out : null;
}

const failed = [];
for (const id of ids) {
  try {
    const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${id}&l=english&cc=us`);
    const req = (await res.json())?.[id]?.data?.pc_requirements;
    const minimum = parse(req?.minimum);
    if (minimum) reqs[id] = { minimum, recommended: parse(req?.recommended) };
    else failed.push(id);
  } catch (e) { failed.push(`${id} (${e.message})`); }
  await new Promise((r) => setTimeout(r, 1500)); // Steam allows roughly 200 requests per 5 minutes
}

const header = fs.readFileSync(specsFile, 'utf8').split('const GAME_REQS')[0];
fs.writeFileSync(specsFile, `${header}const GAME_REQS = {\n${Object.entries(reqs).map(([id, v]) => `  ${id}: ${JSON.stringify(v)},`).join('\n')}\n};\n`);
console.log(`Added ${ids.length - failed.length} of ${ids.length}. Failed: ${failed.join(', ') || 'none'}`);
if (failed.length) process.exitCode = 1;
