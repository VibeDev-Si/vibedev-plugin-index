# 审核记录 · Review record：`@deepseek-ai/dsh-dingtalk@0.3.0-alpha.1`

> Official DeepSeek Harness connector, the release for DSH 0.3.0-alpha.1; reviewed by VibeDev and listed beside the 0.2.3 releases.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.3.0-alpha.1: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.4; not install-trialled.
- Package integrity: sha512-xwQYdALFOEdtrKDxprF3kozFS50jJBgMzmuzvGkhgihKPCGp9qOr62XvADTDf8xaJP6SEMNEXcNJaqD8uMZBDQ==
- Unpacked: 467809 bytes; peers require DSH 0.3.0-alpha.1 (dsh-skill, dsh-cli-account).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and GitHub (Gitee as fallback) for the pinned dws release 1.0.71 and its skills; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: dws.
- Install scripts: none in the package or its dependency tree.
- Self-update: none.

## 与 0.2.3-alpha.4 相比 · Changes since 0.2.3-alpha.4

- DSH peers move to 0.3.0-alpha.1, so this release installs only on DSH 0.3.0-alpha.1; Cordis peer ~4.2.0-alpha.4.
- Pinned dws release 1.0.64 → 1.0.71: the sizes and SHA-256 of the five platform archives and dws-skills.zip in src/release.ts and lib/index.js match the asset digests of GitHub release v1.0.71 (DingTalk-Real-AI/dingtalk-workspace-cli).
- The skill entry follows the 1.0.71 guides (AI card streaming, AI table SQL and natural-language queries, more event types).
- In the dependency tree DSH's dsh-fs-env is renamed dsh-fs-exec-host; no install scripts.
