# Contributing & Development Guide

<p align="center">
  <strong>English</strong> · <a href="./CONTRIBUTING.zh-CN.md">简体中文</a>
</p>

This guide is for developers and maintainers of `china-license-plate`. For usage documentation, see [README.md](./README.md).

## Requirements

- Node.js >= 18 (CI release workflow uses Node 24)
- npm >= 9 (npm >= 11.5.1 for npm Trusted Publishing OIDC)

## Project Structure

```text
china-license-plate/
├── src/
│   ├── index.ts         # Package entry exporting API and public types
│   ├── core.ts          # GA 36—2018 (incl. Amendments 1 & 2) specs, themes, and geometry
│   ├── glyphs.ts        # Built-in SVG vector glyph tables and lookup helper
│   └── render.ts        # SVG / HTML string and DOM mounting renderer (inline styles)
├── demo/
│   ├── index.html       # Landing page entry
│   ├── main.ts          # Playground, gallery, filter tabs, and color inference showcase
│   ├── dev-glyphs.ts    # Dev-only glyph overview (stripped from production builds)
│   ├── style.css        # Landing page styles
│   ├── vite-env.d.ts    # Vite client type declarations
│   └── vite.config.ts   # Vite config (PAGES_BASE controls GitHub Pages base path)
├── .github/workflows/
│   ├── ci.yml           # PR / push main: typecheck, library build, demo build
│   ├── pages.yml        # push main: auto-deploy GitHub Pages
│   └── release.yml      # push v* tag: verify version, build, publish to npm & GitHub Release
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

## Common Commands

```bash
# Install dependencies
npm install

# Start demo dev server (http://localhost:5173)
npm run dev

# Type-check TypeScript
npm run typecheck

# Build library bundles (dist/index.js, dist/index.cjs, .d.ts, .d.cts)
npm run build

# Build demo with GitHub Pages base path
PAGES_BASE=/china-license-plate/ npm run demo:build

# Preview built demo locally
npm run demo:preview

# Inspect npm tarball contents (should only include dist, README*, LICENSE, package.json)
npm pack --dry-run
```

## Guidelines

- **Zero runtime dependencies**: Do not add third-party runtime dependencies inside `src/`.
- **Inline styles**: All container styles, font stacks, and SVG attributes emitted by `src/` must remain inline so consumers need no extra CSS or preprocessor setup.
- **HTTP-safe APIs**: Do not use secure-context-only APIs such as `crypto.randomUUID()`. SVG `<defs>` IDs use the incremental counter in `src/render.ts`.
- **Standard compliance**: Visual layout and categories follow **GA 36—2018** and its **Amendments No. 1 & No. 2** (amendments override the original clauses where updated; tractor plates follow NY 345.1).

## CI / CD Workflows

1. **`ci.yml`**: Runs `typecheck`, `build`, and `demo:build` on every PR and push to `main`.
2. **`pages.yml`**: Automatically builds `demo/` and deploys to [GitHub Pages](https://liuyuan22.github.io/china-license-plate/) on push to `main` (or manual `workflow_dispatch`).
3. **`release.yml`**: Triggered only when pushing a `v*` tag (normal pushes to `main` do **not** publish to npm):
   - Verifies that the tag version matches `package.json`'s `version`;
   - Runs `npm ci`, `npm run typecheck`, and `npm run build`;
   - Runs `npm publish --provenance --access public`;
   - Creates a GitHub Release with generated release notes.

## Release Process

### One-time npm Trusted Publishing (OIDC) Setup

After the initial `0.1.0` publish:

1. Open the package **Settings → Trusted Publisher** on [npmjs.com](https://www.npmjs.com/) and select **GitHub Actions**.
2. Fill in:
   - **Organization or user**: `liuyuan22`
   - **Repository**: `china-license-plate`
   - **Workflow filename**: `release.yml`
   - **Environment name**: leave empty
   - **Allowed actions**: check **`Allow npm publish`** (required for direct fully automated `npm publish` in `release.yml`)
3. Save the connection. The first CI tag release validates the configuration.

### Routine Releases

Make sure `main` is clean and checks pass, then run:

```bash
npm version patch   # or minor / major
git push origin main --follow-tags
```

`npm version` updates `package.json` and `package-lock.json`, commits the bump, and creates the matching `vX.Y.Z` tag. Pushing with `--follow-tags` triggers `release.yml`.

> Do not create a `vX.Y.Z` tag manually without updating `package.json`, or the CI version check will fail.
