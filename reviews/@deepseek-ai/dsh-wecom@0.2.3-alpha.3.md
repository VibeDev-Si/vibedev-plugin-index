# 审核记录 · Review record：`@deepseek-ai/dsh-wecom@0.2.3-alpha.3`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.3; reviewed by VibeDev and listed beside 0.2.3-alpha.2.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-01, testedOn 0.2.3-alpha.3: the DSH this release targets, from the package manifest, the upstream source at tag dsh-v0.2.3-alpha.3 and the vendor documentation; not install-trialled.
- Package integrity: sha512-9YM2hQgM0R7Q4LqEm1K9dRisx8gTafqn0SFdrAIASSnake5OLIqCsQ2ygPs6uFhwygHBWBNgqyI2S9d7ZGMKAA==
- Unpacked: 395157 bytes; peers require DSH 0.2.3-alpha.3 (dsh-cli-account, dsh-upstream-skills).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and codeload.github.com for the skills of WecomTeam/wecom-cli at commit 4c74ff2; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: wecom-cli.
- Install scripts: none in the package itself; @wecom/cli 1.3.4 ships per-platform binaries as optional dependencies.
- Self-update: none.

## 与 0.2.3-alpha.2 相比 · Changes since 0.2.3-alpha.2

- DSH peers move to 0.2.3-alpha.3, so this release installs only on DSH 0.2.3-alpha.3.
- The skills download is a cancellable step of the account check.
- Display title 企业微信 instead of 企业微信插件.
