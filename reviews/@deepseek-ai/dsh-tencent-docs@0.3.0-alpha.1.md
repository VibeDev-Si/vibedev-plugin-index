# 审核记录 · Review record：`@deepseek-ai/dsh-tencent-docs@0.3.0-alpha.1`

> Official DeepSeek Harness connector, the release for DSH 0.3.0-alpha.1; reviewed by VibeDev and listed beside the 0.2.3 releases.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.3.0-alpha.1: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.4; not install-trialled.
- Package integrity: sha512-6golfRIYF25C90owgMkHVWF36+slOtc6FW0YYslTMr+ttbCxRV/LDD41tcFiJNjBNasI8GW2b13P/Jq06VOnpA==
- Unpacked: 352604 bytes; the package states no DSH requirement; it peers @deepseek-ai/cordis ~4.2.0-alpha.4, which DSH 0.3.0-alpha.1 ships, so the entry's dshGuard lists it with engines.dsh ">=0.3.0-alpha.1 <0.4.0-0".

## 行为 · Behaviour

- Network: the hosted MCP server https://docs.qq.com/openapi/mcp, through the shared MCP manager, which owns the OAuth grant; no telemetry.
- Files: the MCP manager saves the OAuth grant locally; no DSH profile config.
- Child processes: none.
- Install scripts: none.
- Self-update: none.

## 与 0.2.3-alpha.4 相比 · Changes since 0.2.3-alpha.4

- The Cordis peer moves from ~4.2.0-alpha.3 to ~4.2.0-alpha.4, so this release is listed only from DSH 0.3.0-alpha.1, up to the next minor version.
- Only package.json changed (the version, the Cordis peer, schemastery ~3.20.0-alpha.4 and devDependencies); every other file is byte-identical.
