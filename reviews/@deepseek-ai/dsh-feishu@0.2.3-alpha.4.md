# 审核记录 · Review record：`@deepseek-ai/dsh-feishu@0.2.3-alpha.4`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.4; reviewed by VibeDev and listed beside 0.2.3-alpha.2 and 0.2.3-alpha.3.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.2.3-alpha.4: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.3; not install-trialled.
- Package integrity: sha512-uAq5S+kLh8Ml3fzqSUgnH8P63RlvIABrx+Wsk1JWsVL4Foi/wvtJWYY2R55OE+VmKyhG29IJ3iL0kftjWm1Afw==
- Unpacked: 491028 bytes; peers require DSH 0.2.3-alpha.4 (dsh-skill, dsh-subprocess, dsh-cli-account).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to; a missing lark-cli binary is downloaded from GitHub or registry.npmmirror.com and its SHA-256 checked; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: lark-cli; while it downloads a missing lark-cli: node (the package install script), curl, and tar or PowerShell.
- Install scripts: none in the package itself; @larksuite/cli 1.0.97 has a postinstall that pnpm holds for approval.
- Self-update: none.

## 与 0.2.3-alpha.3 相比 · Changes since 0.2.3-alpha.3

- DSH peers move to 0.2.3-alpha.4, so this release installs only on DSH 0.2.3-alpha.4.
- Only package.json changed: dsh-brand and dsh-util-values 0.2.3-alpha.4, Cordis peer ~4.2.0-alpha.3, schemastery ~3.20.0-alpha.3; lib/ and skills/ are byte-identical, @larksuite/cli stays at 1.0.97.
