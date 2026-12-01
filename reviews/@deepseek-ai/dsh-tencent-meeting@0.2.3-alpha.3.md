# 审核记录 · Review record：`@deepseek-ai/dsh-tencent-meeting@0.2.3-alpha.3`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.3; reviewed by VibeDev and listed beside 0.2.3-alpha.2.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-01, testedOn 0.2.3-alpha.3: the DSH this release targets, from the package manifest, the upstream source at tag dsh-v0.2.3-alpha.3 and the vendor documentation; not install-trialled.
- Package integrity: sha512-NWqwu9AbSzt0cumf0qIDlbsWpmJindDhpzfA6+h7DRaHPBGpARKfz3+g8yP3ouMp45QSAZ/VKn0v1fyuQu6fSw==
- Unpacked: 432648 bytes; peers require DSH 0.2.3-alpha.3 (dsh-cli-account, dsh-upstream-skills).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and codeload.github.com for the tmeet skill of TencentCloud/tencentmeeting-cli tag v1.0.18; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: tmeet.
- Install scripts: none in the package itself; @tencentcloud/tmeet 1.0.18 has a postinstall that pnpm holds for approval.
- Self-update: none.

## 与 0.2.3-alpha.2 相比 · Changes since 0.2.3-alpha.2

- DSH peers move to 0.2.3-alpha.3, so this release installs only on DSH 0.2.3-alpha.3.
- The skill download is a cancellable step of the account check.
- Display title 腾讯会议 instead of 腾讯会议插件.
