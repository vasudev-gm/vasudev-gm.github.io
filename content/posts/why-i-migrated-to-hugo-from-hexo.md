---
title: "Why I migrated to Hugo from Hexo"
date: 2026-12-27 01:32:12
description: "How an npm audit led me to simplify my blog build with Hugo, and what I checked before retiring 1,370 Hexo posts."
tags:
  - hugo
  - hexo
  - github-pages
  - blogging
  - npm
---

### Quick Report

Too often, a routine npm update broke my Hexo site. Older and newer packages pulled in different versions of the same transitive dependencies, so upgrading one package could break another. When an npm audit flagged 14 vulnerabilities, I had to pin versions of several of those dependencies to get the count back to zero. I moved this blog to Hugo because I wanted fewer dependencies to maintain between writing a Markdown file and publishing it on GitHub Pages.
<!-- more -->

I also spent less time waiting for the site to build. On my machine, Hexo reported about 83 seconds to generate the site, while my Hugo production builds took 55 to 63 seconds. That saved me roughly 20 to 28 seconds per build, though the two setups used different themes and generated different output. I still use Node.js to check posts, but Hugo reads my Microsoft Clarity project ID directly from an environment variable, so the build no longer needs a separate configuration script or an npm install.

The part I was most careful about was the archive. I kept the year, month, day and slug in each post URL so old bookmarks would still follow the same pattern. Before removing the Hexo copies, I compared all 1,370 posts plus the About and Schedule pages. Once I accounted for differences in the Markdown summary markers and surrounding whitespace, all 1,372 bodies matched.

**Written using OpenAI Codex GPT-6 in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [Hexo dependency fixes][deps]
- [Hugo build and deployment workflow][pages]

[deps]: https://github.com/vasudev-gm/vasudev-gm.github.io/commit/ffbbe8492d066a257c7f79af266530358d382d4b
[pages]: https://github.com/vasudev-gm/vasudev-gm.github.io/blob/24a0abb0de4fa306f9be26a0d5b8225f094284f6/.github/workflows/pages.yml
