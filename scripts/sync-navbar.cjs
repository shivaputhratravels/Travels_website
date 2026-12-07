const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const pagesDirectory = join(root, 'pages');
const region = /  <header class="site-header">[\s\S]*?^  <\/aside>/m;
const legacyRegion = /  <header>[\s\S]*?^  <\/aside>/m;
const homepage = readFileSync(join(root, 'index.html'), 'utf8');
const source = homepage.match(region)?.[0];

if (!source) throw new Error('Could not find the homepage header and drawer.');

const parentLinks = {
  'local-rental-chennai.html': 'cab-rental',
  'outstation-cab-packages-chennai.html': 'cab-rental',
  'chennai-to-tirupati-car-packages.html': 'packages',
  'temple-tour-packages-chennai.html': 'packages',
  'holiday-tour-packages-chennai.html': 'packages',
};
const check = process.argv.includes('--check');
const stale = [];

// Keep the rendered navbar in each HTML page so links work without JavaScript.
function navbarFor(filename, useRootPaths) {
  const prefix = useRootPaths ? '/' : '../';
  const current = 'pages/' + filename;
  const group = parentLinks[filename];

  return source.replace(/<a\b[^>]*>/g, anchor => {
    const href = anchor.match(/\bhref="([^"]+)"/)?.[1];
    const id = anchor.match(/\bid="((?:nav|drawer)-[^"]+)"/)?.[1];
    const isParent = group && (id === 'nav-' + group || id === 'drawer-' + group);
    const isCurrent = !useRootPaths && href === current && !isParent;

    const clean = anchor.replace(/ class="active"| aria-current="page"/g, '');
    const active = isCurrent || isParent ? ' class="active"' : '';
    const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
    return clean.slice(0, -1).trimEnd() + active + ariaCurrent + '>';
  }).replace(/\b(href|src)="(index\.html|(?:pages|images)\/[^"]+)"/g,
    (_, attribute, target) => {
      const relativeTarget = !useRootPaths && target.startsWith('pages/') ? target.slice(6) : prefix + target;
      return attribute + '="' + relativeTarget + '"';
    });
}

const pages = readdirSync(pagesDirectory)
  .filter(filename => filename.endsWith('.html'))
  .map(filename => [join(pagesDirectory, filename), filename, false]);
pages.push([join(root, '404.html'), '404.html', true]);

for (const [path, filename, useRootPaths] of pages) {
  const html = readFileSync(path, 'utf8');
  const endOfLine = html.includes('\r\n') ? '\r\n' : '\n';
  const navbar = navbarFor(filename, useRootPaths).replace(/\r?\n/g, endOfLine);
  let updated;

  if (region.test(html) || legacyRegion.test(html)) {
    updated = html.replace(region.test(html) ? region : legacyRegion, () => navbar);
  } else if (useRootPaths) {
    updated = html.replace('<body>', '<body>' + endOfLine + navbar);
  } else {
    throw new Error('Could not find the navbar in ' + filename);
  }

  if (updated === html) continue;
  if (check) stale.push(filename);
  else writeFileSync(path, updated);
}

if (stale.length) {
  console.error('Run node scripts/sync-navbar.cjs to update: ' + stale.join(', '));
  process.exitCode = 1;
}
