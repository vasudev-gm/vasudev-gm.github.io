const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

function read(file) {
  const text = fs.readFileSync(path.join(__dirname, '..', 'public', file), 'utf8');
  assert.ok(text.trim(), file + ' is empty');
  return text;
}

test('Hugo renders the homepage, standalone pages and archives', () => {
  for (const file of ['index.html', 'about/index.html', 'schedule/index.html', 'archives/index.html']) {
    const html = read(file);
    assert.match(html, /<title>.+?<\/title>/i);
    assert.match(html, /<body\b/i);
    assert.doesNotMatch(html, /js\/clarity-(config|init)\.js/);
  }
});

test('Dated post URLs preserve the Markdown slug and metadata', () => {
  const html = read('2026/12/26/modder-runs-steam-on-playstation-portal/index.html');
  assert.match(html, /Quick Report/i);
  assert.match(html, /name=["']?description/i);
});

test('Search, feeds, crawler rules and site assets are published', () => {
  assert.match(read('index.xml'), /<rss\b/);
  assert.ok(JSON.parse(read('index.json')));
  assert.match(read('robots.txt'), /Sitemap: https:\/\/vasudev-gm.github.io\/sitemap.xml/);
  read('css/custom_style.css');
  read('js/site-custom.js');
});

test('Sitemap covers every published post and main page exactly once', () => {
  const xml = read('sitemap.xml');
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.match(xml, /<\/urlset>\s*$/);
  const expected = new Set(['/', '/posts/', '/archives/', '/about/', '/schedule/']);
  for (const file of fs.readdirSync(path.join(__dirname, '..', 'public'), { recursive: true })) {
    const name = file.split(path.sep).join('/');
    if (/^\d{4}\/\d{2}\/\d{2}\/[^/]+\/index\.html$/.test(name)) {
      expected.add('/' + name.slice(0, -'index.html'.length));
    }
  }
  const dates = new Map();
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert.ok(loc?.startsWith('https://vasudev-gm.github.io/'), loc);
    const url = decodeURIComponent(new URL(loc).pathname);
    assert.ok(!dates.has(url), 'Duplicate URL: ' + url);
    assert.ok(expected.delete(url), 'Unexpected URL: ' + url);
    const date = Date.parse(entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]);
    assert.ok(Number.isFinite(date), 'Invalid lastmod: ' + url);
    assert.match(entry, /<changefreq>daily<\/changefreq>/, url);
    assert.match(entry, /<priority>0\.8<\/priority>/, url);
    dates.set(url, date);
  }
  assert.deepEqual([...expected], [], 'Missing sitemap URLs');

  const slug = 'why-i-migrated-to-hugo-from-hexo';
  const commit = execFileSync('git', ['log', '-1', '--format=%aI', '--', 'content/posts/' + slug + '.md'],
    { cwd: path.join(__dirname, '..'), encoding: 'utf8' }).trim();
  const modified = dates.get('/2026/12/27/' + slug + '/');
  assert.equal(modified, Date.parse(commit));
  for (const page of ['/', '/posts/', '/archives/']) {
    assert.ok(dates.get(page) >= modified, 'Stale listing: ' + page);
  }
});
