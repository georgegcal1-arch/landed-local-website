---
name: Astro static route guards
description: Keep validation used by dynamic static routes available during prerendering.
---

Put helpers used by `getStaticPaths()` inside the function or in an imported module. A file-local frontmatter helper may be absent from Astro's generated prerender chunk, and an empty path list can hide the problem.

**Why:** A case-study route with no published entries built successfully, but enabling a published entry exposed a missing helper during prerendering.

**How to apply:** Test conditional static routes with a real temporary path before relying on their validation in production builds.
