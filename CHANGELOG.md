# Changelog

All notable changes to the `remove-ac` SDK package (Node.js SDK, CLI, MCP server, GitHub Action, Python SDK) and the standalone desktop app. Dates are UTC release dates. Entries are taken from git history and the GitHub Releases.

## [1.3.4] — 2026-12-12

GitHub Marketplace & documentation alignment release.

- **GitHub Action metadata (`action.yml`)**: Updated `action.yml` line 3 `description` to a concise (`<= 125` chars), CI/CD-native GitHub Marketplace summary (`AI background removal in GitHub Actions for images, folders, or URLs via remove.ac Cloud GPU (up to 50 MP / 25 MB).`).
- **Docs (`README.md`)**: Positioned remove.ac as an independent dual-engine platform while keeping the `remove.bg` migration note secondary, and bumped package/manifest/client version metadata across Node.js, Python, CLI, MCP, and GitHub Action to `1.3.4`.

## [1.3.3] — 2026-12-01

Drop-in `remove.bg` migration & MCP Registry compatibility patch.

- **Node.js CommonJS dual export (`require("remove-ac")`)**: Added `./node/index.cjs`, `./node/net-safety.cjs`, and `./node/index.d.cts` with `"exports"` `"import"` + `"require"` conditions so CommonJS projects on Node 18/20/22+ can `require("remove-ac")` directly with zero dual-package hazard (`RemoveAcError` class identity shared across CJS and ESM).
- **Node.js `removeBackgroundFromImageBase64`**: Added the missing top-level `remove.bg` compat helper supporting raw Base64 and `data:image/...;base64,` URIs, automatic `>4 MB` ticket streaming, and optional `outputFile`.
- **Python `RemoveBg.remove_background_from_img_file` parity**: Restored `brilam/remove-bg` default output path (`<img_file_path>_no_bg.png`) so batch loops no longer overwrite `./no-bg.png`, restored `bg_color` as positional arg #3 while keeping keyword `new_file_name=...` (and `new_file_name=""` to skip writing to disk), and inherited caller `timeout` on `/v1.0/removebg/ticket`.
- **MCP Registry & `npx` symlink fix**: Added `remove-ac --mcp` launcher + `server.json` `packageArguments` (`--mcp`) so MCP Registry clients launch the stdio MCP server instead of CLI help; fixed `fs.realpathSync` main-module checks in `bin/remove-ac-cli.mjs` and `bin/remove-ac-mcp.mjs` so `npx` / global `.bin` symlinks always execute cleanly.
- **Docs**: Added prominent `pip uninstall -y removebg` migration warning, CJS examples, and `>=90s` cold-start timeout guidance.

## [1.3.2] — 2026-11-24

Tag `v1.3.2` (`e3a6f17`, PR #12). Published to npm, PyPI and the MCP Registry as `1.3.2`.

- Added `size=maximum` to the Node.js SDK, CLI, MCP server, GitHub Action and Python SDK.
- MCP server: `format` handling (`auto`, `jpeg`) now matches the SDKs, and `.gif` input files are accepted.
- Combined foreground + background upload is now checked before upload against a 29.5 MiB (30,932,992 bytes) limit.
- Removed the obsolete `smithery.yaml`.
- Docs (`9dc1e1c`, PR #11): added `llms-install.md` (agent install guide) and a 400×400 marketplace icon.

## [1.3.1] — 2026-11-22

Tag `v1.3.1` (`84bbf53`; fixes in `5ad0fd0`, PR #9 and #10). Security and reliability patch.

- Strict `directEndpoint` validation (Node.js SDK, CLI, MCP server, GitHub Action, Python SDK, Desktop). The ticket-issued direct endpoint must be HTTPS on port 443, contain no userinfo, and resolve to an allowed first-party host or the configured `baseUrl` / `base_url` host.
- API origin overrides (CLI `--endpoint`, Action `base_url`, Desktop `baseUrl`) must use HTTPS and contain no userinfo.
- SSRF hardening for `image_url` / `bg_image_url`: resolved public IPs are pinned (`node/net-safety.mjs`, Python pinned HTTPS connection).
- URL fallback when the server returns `413`. Plus CLI file-output edge cases and MCP server error-handling fixes.

## [1.3.0] — 2026-11-17

Tag `v1.3.0` (`e581dcd`, PR #5).

- Client-side limits raised to 25 MB / 50 MP per image across the Node.js SDK, Python SDK, CLI, GitHub Action and MCP server.
- Custom background image upload: `bgImageFile` / `bg_image_file`, CLI `--bg-image`, Action `bg-image-file`, MCP `bgImagePath`.
- New `submitImprove` / `submit_improve` for the zero-charge `POST /v1.0/improve` feedback endpoint.

## Desktop [1.1.1] — 2026-11-22

Tag `desktop-v1.1.1` (`84bbf53`). Assets: `remove-ac-for-windows-1.1.1.exe`, `remove-ac-portable-1.1.1.exe`, `remove-ac-for-macos-1.1.1.dmg`, `remove-ac-for-linux-1.1.1.AppImage`, `SHA256SUMS.txt`.

- Hardened the background removal pipeline and removed legacy fallback URLs.
- First-party host allowlist for the API server and direct GPU endpoints, as in SDK `1.3.1`.
- The builds are not code-signed, and the macOS build is not notarized. See [desktop/README.md](./desktop/README.md#unsigned-binary-notes-first-launch) for first-launch steps.

## Desktop [1.1.0] — 2026-11-17

Tag `desktop-v1.1.0` (`e581dcd`). Raised to 25 MB / 50 MP input and output.
