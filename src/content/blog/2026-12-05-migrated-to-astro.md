---
title: Site Migrated to Astro
date: 2026-12-05
author: Ke
permalink: /2026/12/migrated-to-astro/
categories:
  - programming
tags:
  - astro
  - blogging
---

Ten years after moving from WordPress to Jekyll, I migrated the site to Astro. Maintaining a Ruby toolchain (`rbenv`, Bundler, `Gemfile.lock`) just to build 18 Markdown posts always felt clunky, so I moved to a minimal Astro setup with the same Solarized Light/Dark theme, cleaner monospace code rendering, and GitHub Actions deployment.

What actually stood out this time wasn't the static site generator — it was how much better the agent got.

<!--more-->

Back in [April](/2026/04/modernizing-blog-solarized-actions/), just adding a Solarized theme and a GitHub Actions workflow on Jekyll took ~2.5 hours and required multiple human interventions along the way (Ruby version issues, YAML errors, Sass compatibility fixes, broken deploys).

This time, the entire Jekyll-to-Astro migration was performed by **Antigravity (AGY) with Neon** in about **30 minutes**, almost completely autonomously:

- Audited the existing repo, wrote an incremental migration plan with a rollback tag, and confirmed no DNS or GitHub Pages settings changes were needed.
- Installed Node locally, migrated and normalized all 18 posts (including old WordPress/Jekyll code blocks and image links), and verified the rendered site in a browser.
- Swapped the GitHub Actions workflow, resolved a remote rebase conflict, waited for the live deploy to succeed, and cleaned up ~400 MB of local `rbenv`/Jekyll packages afterward.
- Handled follow-up cleanup on the fly: tested and merged a Dependabot PR, closed duplicates, fixed the failing Ruby CodeQL setup via GitHub API, and fixed a dark-mode page-navigation flash.

My involvement was basically reviewing the plan, approving `git push`, and pointing out the dark-mode flash. Compared to eight months ago, the jump in end-to-end reliability and autonomy is pretty noticeable.

---

### Meta
- **Tool / Model**: Antigravity (AGY) with Neon
- **Total Time**: ~30 minutes
- **Comparison**: [April 2026 theme update](/2026/04/modernizing-blog-solarized-actions/) took ~2.5 hours with multiple manual interventions; this full framework migration ran end-to-end with minimal intervention.
