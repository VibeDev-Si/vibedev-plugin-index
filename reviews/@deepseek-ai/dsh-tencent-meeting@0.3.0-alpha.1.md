# 审核记录 · Review record：`@deepseek-ai/dsh-tencent-meeting@0.3.0-alpha.1`

> Official DeepSeek Harness connector, the release for DSH 0.3.0-alpha.1; reviewed by VibeDev and listed beside the 0.2.3 releases.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.3.0-alpha.1: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.4; not install-trialled.
- Package integrity: sha512-03z2WbrW0WvfCPD7Y4qQZrWgy4kbD+z87bzwmz62TmPHMM6QbPNT7OmC/1E9MCJZDTYIo+bt3B6w3sinhlB+ZQ==
- Unpacked: 436721 bytes; peers require DSH 0.3.0-alpha.1 (dsh-cli-account, dsh-upstream-skills).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and codeload.github.com for the tmeet skill of TencentCloud/tencentmeeting-cli tag v1.1.3 (commit fae35f6); no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: tmeet.
- Install scripts: none in the package itself; @tencentcloud/tmeet 1.1.3 has a postinstall that pnpm holds for approval; it now runs `tmeet event stop --force` instead of `tmeet auth logout`.
- Self-update: none.

## 与 0.2.3-alpha.4 相比 · Changes since 0.2.3-alpha.4

- DSH peers move to 0.3.0-alpha.1, so this release installs only on DSH 0.3.0-alpha.1; Cordis peer ~4.2.0-alpha.4.
- @tencentcloud/tmeet 1.0.18 → 1.1.3: the postinstall (`node scripts/cleanup.js`) now runs `tmeet event stop --force` instead of `tmeet auth logout`; the binaries still ship in the package; scripts/uninstall.js is new and not a lifecycle script.
- tmeet 1.1 adds `tmeet update check|get|set|run` and an `_notice.update` hint; the skill entry tells the agent not to run `tmeet update run` or `tmeet update set` and not to relay the hint.
- tmeet skill: tag v1.0.18 (e631b35) → tag v1.1.3 (fae35f6).
- Account check: `auth status` of tmeet 1.1.3 reads only the stored sign-in, so the unverified state is gone and the user name shows only when tmeet stored one; sign-out skips `auth logout` when already signed out.
