// Turns a build into the /dev/ preview: adds the access code screen and the DEV badge to every page.
// Usage: node scripts/prepare-dev.mjs <browser output folder>
//
// The code screen only keeps casual visitors out. The repository and the built files are public,
// so never put anything secret in the preview.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** SHA-256 of the access code. To change it: printf %s 'new-code' | sha256sum */
const CODE_HASH =
  'd732dcaf3ed7d4a75eb94d119cb1731e6bdcec3c6caa6cb033ec17ea8a694abf';

const dir = process.argv[2];
if (!dir) throw new Error('Pass the browser output folder.');

const style = `<style id="kc-dev-style">
html.kc-locked { background: #0a0a0a; }
html.kc-locked body { display: none !important; }
#kc-gate { position: fixed; inset: 0; z-index: 2147483647; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; background: #0a0a0a; color: #f3e5ab; font: 16px Georgia, serif; }
#kc-gate input, #kc-gate button { box-sizing: border-box; width: min(280px, 100%); min-height: 48px; padding: 10px 14px; border: 1px solid #d4af37; border-radius: 6px; font: inherit; }
#kc-gate input { background: #1a1410; color: #fff; }
#kc-gate button { background: #d4af37; color: #1a1410; font-weight: 700; }
#kc-gate p { min-height: 1.4em; margin: 0; }
#kc-dev-badge { position: fixed; top: 8px; right: 8px; z-index: 2147483646; padding: 2px 8px; border-radius: 4px; background: #b3261e; color: #fff; font: 700 12px sans-serif; pointer-events: none; }
</style>`;

const script = `<script id="kc-dev-gate">
(function () {
  var HASH = '${CODE_HASH}', KEY = 'kc_dev_access', root = document.documentElement;
  function badge() {
    var b = document.createElement('div');
    b.id = 'kc-dev-badge';
    b.textContent = 'DEV';
    root.appendChild(b);
  }
  function saved() {
    try { return localStorage.getItem(KEY) === HASH; } catch (e) { return false; }
  }
  if (saved()) { badge(); return; }
  root.classList.add('kc-locked');
  var form = document.createElement('form');
  form.id = 'kc-gate';
  form.innerHTML = '<label for="kc-code">Kod dostępu do wersji DEV</label><input id="kc-code" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><button>Wejdź</button><p role="alert"></p>';
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var code = form.querySelector('input').value.trim().toLowerCase();
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(code)).then(function (buffer) {
      var hex = Array.from(new Uint8Array(buffer), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      if (hex !== HASH) { form.querySelector('p').textContent = 'Zły kod'; return; }
      try { localStorage.setItem(KEY, HASH); } catch (e) { /* Asked again next time. */ }
      form.remove();
      root.classList.remove('kc-locked');
      badge();
    });
  });
  root.appendChild(form);
})();
</script>`;

const pages = readdirSync(dir, { recursive: true }).filter((file) =>
  file.endsWith('.html')
);
if (pages.length === 0) throw new Error(`No HTML files in ${dir}.`);

for (const page of pages) {
  const path = join(dir, page);
  const source = readFileSync(path, 'utf8');
  // Redirects from old addresses hold no content, and the page they open has the code screen.
  if (source.includes('http-equiv="refresh"')) continue;
  const html = source
    // The client-only shell keeps the tag from index.html; the other pages already say noindex.
    .replace(/(<meta name="robots" content=")[^"]*"/, '$1noindex, nofollow"')
    .replace('</head>', () => `${style}${script}</head>`);
  if (!html.includes('kc-dev-gate') || !html.includes('noindex, nofollow')) {
    throw new Error(`Could not prepare ${page}.`);
  }
  writeFileSync(path, html);
}

// These describe the production site only.
for (const file of ['robots.txt', 'sitemap.xml']) {
  rmSync(join(dir, file), { force: true });
}

console.log(`Prepared ${pages.length} preview pages.`);
