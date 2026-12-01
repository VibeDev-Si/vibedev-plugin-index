# 审核记录 · Review record：`@deepseek-ai/dsh-linear@0.2.3-alpha.3`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.3; reviewed by VibeDev and listed beside 0.2.3-alpha.2.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-01, testedOn 0.2.3-alpha.3: the DSH this release targets, from the package manifest, the upstream source at tag dsh-v0.2.3-alpha.3 and the vendor documentation; not install-trialled.
- Package integrity: sha512-MpYC15wQGMqRdzlmGvNPFOLEMH0s22e22tv6VTkZsfMMxXH+iJXOQXA/wg9G1wJb8Po8bn5UJmqS5r1maRh8Pw==
- Unpacked: 339379 bytes; the package states no DSH requirement; it peers @deepseek-ai/cordis ~4.2.0-alpha.2, which DSH 0.2.3-alpha.3 ships, so the entry's dshGuard lists it from DSH 0.2.3-alpha.3.

## 行为 · Behaviour

- Network: the hosted MCP server https://mcp.linear.app/mcp, through the shared MCP manager, which owns the OAuth grant; no telemetry.
- Files: the MCP manager saves the OAuth grant locally; no DSH profile config.
- Child processes: none.
- Install scripts: none.
- Self-update: none.

## 与 0.2.3-alpha.2 相比 · Changes since 0.2.3-alpha.2

- The Cordis peer moves from ~4.2.0-alpha.1 to ~4.2.0-alpha.2, so this release is listed only from DSH 0.2.3-alpha.3.
- The source is unchanged; the display title is Linear instead of Linear 插件. The icon is redrawn.
