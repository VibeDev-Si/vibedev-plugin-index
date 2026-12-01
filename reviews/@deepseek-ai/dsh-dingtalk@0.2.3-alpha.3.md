# 审核记录 · Review record：`@deepseek-ai/dsh-dingtalk@0.2.3-alpha.3`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.3; reviewed by VibeDev and listed beside 0.2.3-alpha.2.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-01, testedOn 0.2.3-alpha.3: the DSH this release targets, from the package manifest, the upstream source at tag dsh-v0.2.3-alpha.3 and the vendor documentation; not install-trialled.
- Package integrity: sha512-wApuFCayszB+9uB4vOQzkHhJxydPnD+aocMySlunh7wcPODMQiw1Bq7g2pwxiGQ4DqVY90BmhFdWxxtK/z4RWA==
- Unpacked: 467456 bytes; peers require DSH 0.2.3-alpha.3 (dsh-skill, dsh-cli-account).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and GitHub (Gitee as fallback) for the pinned dws release 1.0.64 and its skills; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: dws.
- Install scripts: none in the package or its dependency tree.
- Self-update: none.

## 与 0.2.3-alpha.2 相比 · Changes since 0.2.3-alpha.2

- DSH peers move to 0.2.3-alpha.3, so this release installs only on DSH 0.2.3-alpha.3.
- The dws and skills download is a cancellable step of the account check.
- Display title 钉钉 instead of 钉钉插件.
