# Toolchain

Verified upstream stable release baseline: 2026-12-17.

| Component | Pin | Upstream |
| --- | --- | --- |
| Node.js | 26.15.0 LTS (Lithium) | https://nodejs.org/en/blog/release/v26.15.0 |
| npm CLI | 12.2.3 | https://docs.npmjs.com/cli/using-npm/changelog/ |
| Python | 3.15.3 | https://www.python.org/downloads/release/python-3153/ |
| GitHub checkout | 7.0.1 | https://github.com/actions/checkout/releases/tag/v7.0.1 |
| GitHub setup-node | 7.2.0 | https://github.com/actions/setup-node/releases/tag/v7.2.0 |
| GitHub setup-python | 7.1.0 | https://github.com/actions/setup-python/releases/tag/v7.1.0 |

Node.js 27 is still an alpha at this baseline; production development stays on the latest security-patched stable LTS. Node 26.15.0 ships npm 11.21.3, so CI explicitly installs the current stable npm 12.2.3 CLI. V8, OpenSSL and other native libraries come from the official Node.js binary; do not independently replace them.

The browser application retains zero npm runtime dependencies. Python uses only its standard library. No package installation or build is necessary for end users opening the bundled HTML. The package manifest is marked private to prevent accidental npm registry publication, not to restrict the public MIT source license.

## Developer setup

Install Node and Python using the exact version files, then:

```sh
npm install --global npm@12.2.3 --ignore-scripts
node tools/check-toolchain.cjs
npm run build
npm run check
npm run test:python
npm run serve
```

The workflow uses exact action commit SHAs, explicit runtime installation, toolchain assertions and Ubuntu/Windows release matrix plus independent macOS checks. Weekly Dependabot updates review GitHub Actions pins. Runtime pins are deliberately not floating: review official security and stable releases and update the version files, manifest, toolchain assertions, and CI together. No alpha/nightly is required. Tests do not contact Wikimedia; actual browser visual and live network validation remain separate.

## Release pipeline

Node 26 now runs the local allowlisted HTTP server, native server tests, deterministic SVG README preview compiler, and SHA-256 release payload generator. Browser QA uses [Playwright 1.66.0](https://github.com/microsoft/playwright/releases/tag/v1.66.0) (Chromium 160, Firefox 162, WebKit 27.2); it is installed only for development/CI, not bundled or required by the application. The CI screenshot and release payload uploader is pinned to [upload-artifact 7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2). Browser test commands:

```sh
npm install --no-save --package-lock=false --ignore-scripts playwright@1.66.0
npx --no-install playwright install chromium firefox webkit
npm run test:browser
npm run release
```

Browser tests assert offline isolation, search, category selection, linked chronology, focus navigation, PNG export, note capture and standalone load; viewport screenshots are diagnostic artifacts, not proof of visual design quality or complete accessibility. The release job depends on the engine and browser jobs. Actual job outcomes are available on the Actions page. Live upstream services require separate integration testing. The runtime still has no third-party JS dependencies.

## Hosted edition

`npm run build:pages` checks deterministic outputs and stages only explicit public files in `_site`. The Pages workflow deploys after successful main-branch CI (or by manual dispatch). Configure repository Settings → Pages → Source → GitHub Actions once. It uses configure-pages 6.0.0, upload-pages-artifact 5.0.0 and deploy-pages 5.0.1 pinned by commit SHA. No personal access token is embedded. Until GitHub enables Pages and a deployment succeeds, the hosted URL may not resolve; the offline file remains available.

## Release gates

Ubuntu and Windows offline tests plus Chromium, Firefox and WebKit real-browser tests are required for the release payload. macOS runs in the independent `macos.yml` workflow on demand or weekly and is not a Pages deployment prerequisite. This removes the prior macOS runner queue dependency, not the compatibility test. Pages still requires repository-level activation.

## Product screenshots

Run `node tools/capture-readme.cjs` after installing the pinned Playwright and Chromium. A clean profile captures the first screen and OpenAI search, then downloads that same view's real PNG briefing. The dedicated main-branch workflow commits only the three verified public images, never notes or user data. Browser diagnostic screenshots remain separate.
