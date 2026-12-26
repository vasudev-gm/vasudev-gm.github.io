const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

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
  assert.match(read('sitemap.xml'), /<(urlset|sitemapindex)\b/);
  assert.match(read('index.xml'), /<rss\b/);
  assert.ok(JSON.parse(read('index.json')));
  assert.match(read('robots.txt'), /Sitemap: https:\/\/vasudev-gm.github.io\/sitemap.xml/);
  read('css/custom_style.css');
  read('js/site-custom.js');
});
