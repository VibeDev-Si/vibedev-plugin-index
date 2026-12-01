# 审核记录 · Review record：`@deepseek-ai/dsh-feishu@0.2.3-alpha.3`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.3; reviewed by VibeDev and listed beside 0.2.3-alpha.2.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-01, testedOn 0.2.3-alpha.3: the DSH this release targets, from the package manifest, the upstream source at tag dsh-v0.2.3-alpha.3 and the vendor documentation; not install-trialled.
- Package integrity: sha512-FD267rkBJw4ZnAnGlSpfe7iJRx4CSLTHWVvm9vV6Z/V8nsDLxbZYR+C0y92lZPASriXf4pHwyTYUUiXbMpvXNw==
- Unpacked: 490964 bytes; peers require DSH 0.2.3-alpha.3 (dsh-skill, dsh-subprocess, dsh-cli-account).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to; a missing lark-cli binary is downloaded from GitHub or registry.npmmirror.com and its SHA-256 checked; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: lark-cli; while it downloads a missing lark-cli: node (the package install script), curl, and tar or PowerShell.
- Install scripts: none in the package itself; @larksuite/cli 1.0.97 has a postinstall that pnpm holds for approval.
- Self-update: none.

## 与 0.2.3-alpha.2 相比 · Changes since 0.2.3-alpha.2

- DSH peers move to 0.2.3-alpha.3 and dsh-subprocess joins them, so this release installs only on DSH 0.2.3-alpha.3.
- When the @larksuite/cli postinstall did not run, the connector runs it on the first account check to download lark-cli (a cancellable step on the Plugins page).
- Display title 飞书 instead of 飞书插件.
