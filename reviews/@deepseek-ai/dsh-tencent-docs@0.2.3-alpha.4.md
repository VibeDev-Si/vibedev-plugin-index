# 审核记录 · Review record：`@deepseek-ai/dsh-tencent-docs@0.2.3-alpha.4`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.4; reviewed by VibeDev and listed beside 0.2.3-alpha.2 and 0.2.3-alpha.3.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.2.3-alpha.4: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.3; not install-trialled.
- Package integrity: sha512-uQcqzi3pk5mbO7VPPAOieAM8fhgK1ZX9DFtbUgb9OwzYM1DvGig7flcO0NIO21EkVCtansTu7uvPdVs1sUjdAg==
- Unpacked: 352604 bytes; the package states no DSH requirement; it peers @deepseek-ai/cordis ~4.2.0-alpha.3, which DSH 0.2.3-alpha.4 ships, so the entry's dshGuard lists it with engines.dsh ">=0.2.3-alpha.4 <0.3.0-0".

## 行为 · Behaviour

- Network: the hosted MCP server https://docs.qq.com/openapi/mcp, through the shared MCP manager, which owns the OAuth grant; no telemetry.
- Files: the MCP manager saves the OAuth grant locally; no DSH profile config.
- Child processes: none.
- Install scripts: none.
- Self-update: none.

## 与 0.2.3-alpha.3 相比 · Changes since 0.2.3-alpha.3

- The Cordis peer moves from ~4.2.0-alpha.2 to ~4.2.0-alpha.3, so this release is listed only from DSH 0.2.3-alpha.4.
- Only package.json changed (the version, the Cordis peer, schemastery ~3.20.0-alpha.3 and devDependencies); every other file is byte-identical.
