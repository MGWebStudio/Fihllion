// Puts this working copy on the preview site, https://fihllion-preview.mgstudiogame.workers.dev, so
// changes can be tried before they go live. The preview site talks only to the preview server and
// its own empty database (js/server.js, worker/wrangler.jsonc "env.preview"); deploy that first with
// `npm run deploy:preview` in worker/ when the server changed.
//   node scripts/deploy-preview.mjs
// It copies just the site's files into a temporary folder, marks the page as a preview that search
// engines skip, and uploads them as a static Worker named fihllion-preview, using a config written
// right there, so it can never pick up the live server's worker/wrangler.jsonc by mistake.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const work = mkdtempSync(join(tmpdir(), 'fihllion-preview-'));
const site = join(work, 'site');
mkdirSync(site);
for (const part of ['index.html', 'css', 'js', 'data', 'assets', 'preview']) {
  try {
    cpSync(join(root, part), join(site, part), { recursive: true });
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

const flag = `<div style="position:fixed;left:50%;bottom:calc(6px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;padding:3px 10px 2px;font:700 11px/1.4 Silkscreen,monospace;letter-spacing:.08em;color:#030b18;background:#ff7fb2;pointer-events:none">PREVIEW · NOT THE REAL GAME</div>`;
const page = join(site, 'index.html');
writeFileSync(page, readFileSync(page, 'utf8')
  .replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow">')
  .replace('</body>', `${flag}\n</body>`));

const config = join(work, 'wrangler.json');
writeFileSync(config, JSON.stringify({
  name: 'fihllion-preview',
  compatibility_date: '2026-10-01',
  workers_dev: true,
  assets: { directory: './site' },
}, null, 2));

const wrangler = join(root, 'worker', 'node_modules', 'wrangler', 'bin', 'wrangler.js');
try {
  execFileSync(process.execPath, [wrangler, 'deploy', '--config', config], { cwd: work, stdio: 'inherit' });
} finally {
  rmSync(work, { recursive: true, force: true });
}
