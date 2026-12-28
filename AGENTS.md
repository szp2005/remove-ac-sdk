# AGENTS.md — remove-ac-sdk

Official zero-dependency SDKs, CLI, GitHub Action, MCP server, and Electron desktop app for [remove.ac](https://remove.ac), an independent dual-engine AI background removal platform (free on-device WebAssembly studio + 50 MP / 25 MB Cloud GPU API at `POST https://remove.ac/v1.0/removebg`).

This is a public repo. Everything committed here is visible to users and registries (npm, PyPI, MCP Registry, GitHub Marketplace). Write commits, docs, and comments accordingly. Never commit API keys, tokens, or internal URLs.

## Layout

- `node/` — Node.js SDK (ESM + CJS dual export, Node >= 18). `node/index.mjs` exports `SDK_VERSION`.
- `bin/` — `remove-ac-cli.mjs` (CLI, `CLI_VERSION`), `remove-ac-mcp.mjs` (stdio MCP server, `SERVER_VERSION`), `remove-ac-action.mjs` (GitHub Action entry, `ACTION_VERSION`).
- `remove_ac/` + `removebg.py` — Python SDK (zero dependencies, Python 3.8+).
- `desktop/` — Electron desktop app. **Separate version line** (1.1.1 as of 2026-12) and the only place with npm dependencies (electron, electron-builder) and a `package-lock.json`.
- `test/` — Node tests (`node --test`): SDK, MCP server, GitHub Action. `tests/` — Python tests (`unittest`). `desktop/test/` — desktop core/SSRF tests.
- `action.yml`, `server.json`, `glama.json`, `llms-install.md` — registry/marketplace metadata. `server.json` is the MCP Registry manifest (ID `io.github.szp2005/remove-ac`).

## Hard rules

1. **Zero dependencies outside `desktop/`.** Do not add runtime or dev dependencies to the root `package.json` or Python package. "Zero-dependency" is a headline product claim in the README and registry listings.
2. **Version parity is enforced by CI.** A release requires the same version in all of: `package.json`, `pyproject.toml`, `server.json` (both fields), and the `*_VERSION` constants in `bin/remove-ac-mcp.mjs`, `bin/remove-ac-cli.mjs`, `bin/remove-ac-action.mjs`, `node/index.mjs`. The publish workflow fails on any mismatch. Desktop version is exempt (own line, `desktop-v*` tags).
3. **Never break the CJS/ESM dual export.** `require("remove-ac")` and `import` must share the same `RemoveAcError` class identity. Changes to `node/index.cjs` / `node/index.d.cts` need the same care as the ESM entry.
4. **SSRF and endpoint safety are features, not boilerplate.** The direct-endpoint allowlist, IP pinning, and upload size caps (25 MB / 50 MP, combined-stream cap) were added after audits. Do not loosen them to make a test or integration pass.
5. **Do not delete or weaken tests to make CI green.** Fix the code, or explain in the PR why the test expectation changed.

## Verify before pushing

```bash
npm test                                              # Node SDK + MCP + Action
node ./bin/remove-ac-cli.mjs --help                   # smoke checks (CI runs all three)
node ./bin/remove-ac-mcp.mjs --help
node ./bin/remove-ac-action.mjs --help
node --test desktop/test/desktop-core.test.mjs
python3 -m unittest discover -s tests -v
```

CI (`.github/workflows/ci.yml`) runs exactly this on Node 20 / Python 3.11 and normally finishes in under 30 seconds. If your change makes CI slow, something is wrong.

## Release flow

1. Bump all version locations (rule 2) in one PR; update `CHANGELOG.md` (entries are dated UTC, taken from git history/releases) and any version strings in `README.md`.
2. Merge to `main`, then publish a GitHub Release with tag `v<version>`. That triggers:
   - `publish-registries.yml` — GitHub Packages, npm, PyPI (OIDC trusted publishing; no tokens to manage).
   - `publish-mcp-registry.yml` — Official MCP Registry; waits for the npm version to go live first, verifies tag == `server.json` version.
3. Desktop releases are separate: tag `desktop-v<version>` triggers `desktop-release.yml` (Windows NSIS + portable, macOS, Linux). Do not fold desktop changes into an SDK release PR unless they are the point.

Do not publish manually to npm/PyPI/MCP Registry outside these workflows, and do not create release tags without the maintainer's go-ahead — a tag is a public release.

## Working style in this repo

- Branch + PR; do not push directly to `main`. Delete your branch after merge.
- Commit style follows history: `fix(sdk,mcp,cli): ...`, `docs(readme): ...`, `chore(release): ...`.
- README claims must be verifiable (latency numbers, limits, pricing, dates). If you cannot verify a number, do not write it. The README is marketing surface and support surface at once.
- The `remove.bg` migration story is secondary positioning now; remove.ac is an independent platform first. Keep that framing in docs.
- Related repos: `cutout-next` (private Cloud GPU engine), `n8n-nodes-remove-ac` (n8n node, own version line — README references its version, keep in sync), `remove-ac-model-foundry` (private model training).
