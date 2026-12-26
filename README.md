# vasudev-gm.github.io

[![Pages](https://github.com/vasudev-gm/vasudev-gm.github.io/actions/workflows/pages.yml/badge.svg)][def]

Tech blog covering the latest news and analysis on AMD, Apple, Intel, NVIDIA, and emerging technologies with in-depth coverage of CPUs, GPUs, AI developments, and industry trends.

## Topics Covered

- CPU and GPU Technology
- AI and Machine Learning Developments
- Technology News and Analysis
- Hardware Benchmarks and Reviews
- Industry Trends and Insights
- Software and Hardware Integration

## Getting Started

Visit the [blog site](https://vasudev-gm.github.io/) to read the latest articles.

### Local development

Install Hugo Extended 0.173.0 and Node.js 24 with npm. The npm scripts use
the Hugo executable on PATH and Node's built-in modules. No npm packages are required.

```bash
git submodule update --init --recursive
npm run server
```

Write articles in `content/posts/`. Run `npm run validate-posts` to check them
or `npm run report-posts` for JSON and CSV reports. Install the optional local
hook with `npm run install-githook`.

- `npm run build` generates a minified production site in `public/`.
- `npm run clean` removes the generated `public/` directory.
- `npm test` validates posts, builds the site and checks the generated pages and assets.
- `npm run deploy` pushes committed changes on the local `feat/migrate_hugo` branch
  to the same branch on `origin`, triggering GitHub Pages when the branch changes.

Pages maps the `MSFT_CLARITY` secret to `HUGO_MSFT_CLARITY`. Local builds omit
Clarity unless that environment variable is set. The Mana theme is a Git submodule.

## SEO and Visibility

This blog uses several techniques to improve search engine visibility:

- Structured metadata and Schema.org markup
- Optimized Open Graph tags for social sharing
- XML sitemap generation
- Search engine verification
- Descriptive meta tags

See the [SEO Guide](docs/SEO-GUIDE.md) for more details on improving search visibility.

## Contributing

Suggestions and feedback are welcome! Feel free to open an issue or submit a pull request.

[def]: https://github.com/vasudev-gm/vasudev-gm.github.io/actions/workflows/pages.yml
