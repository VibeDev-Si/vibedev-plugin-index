# 审核记录 · Review record：`@deepseek-ai/dsh-tencent-meeting@0.2.3-alpha.4`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.4; reviewed by VibeDev and listed beside 0.2.3-alpha.2 and 0.2.3-alpha.3.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.2.3-alpha.4: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.3; not install-trialled.
- Package integrity: sha512-J9fRrPnTxsOJlESKNnc7BhXpaGswS1xEJCrUezncP+qP7qg7sWju1YLftF8cVxgvK2M3IYtHYcGJRfcD6LhijA==
- Unpacked: 432712 bytes; peers require DSH 0.2.3-alpha.4 (dsh-cli-account, dsh-upstream-skills).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and codeload.github.com for the tmeet skill of TencentCloud/tencentmeeting-cli tag v1.0.18; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: tmeet.
- Install scripts: none in the package itself; @tencentcloud/tmeet 1.0.18 has a postinstall that pnpm holds for approval (it runs `tmeet auth logout`).
- Self-update: none.

## 与 0.2.3-alpha.3 相比 · Changes since 0.2.3-alpha.3

- DSH peers move to 0.2.3-alpha.4, so this release installs only on DSH 0.2.3-alpha.4.
- Only package.json changed: dsh-util-values 0.2.3-alpha.4, Cordis peer ~4.2.0-alpha.3, schemastery ~3.20.0-alpha.3; same @tencentcloud/tmeet 1.0.18 and tmeet skill (tag v1.0.18).
