# 审核记录 · Review record：`@deepseek-ai/dsh-wecom@0.3.0-alpha.1`

> Official DeepSeek Harness connector, the release for DSH 0.3.0-alpha.1; reviewed by VibeDev and listed beside the 0.2.3 releases.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.3.0-alpha.1: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.4; not install-trialled.
- Package integrity: sha512-MTHT2XJuRB6EKZbwSPNRC2Dn+0SCQOmxqRh3kdLyWxsXniTOW+YVysCFzVgJtYfTGkGYtRy83shr1z34LXUmeA==
- Unpacked: 395371 bytes; peers require DSH 0.3.0-alpha.1 (dsh-cli-account, dsh-upstream-skills).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and codeload.github.com for the skills of WecomTeam/wecom-cli at commit 078e7e1; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: wecom-cli.
- Install scripts: none in the package itself; @wecom/cli 1.3.4 ships per-platform binaries as optional dependencies.
- Self-update: none.

## 与 0.2.3-alpha.4 相比 · Changes since 0.2.3-alpha.4

- DSH peers move to 0.3.0-alpha.1, so this release installs only on DSH 0.3.0-alpha.1; Cordis peer ~4.2.0-alpha.4.
- Skills: WecomTeam/wecom-cli commit 4c74ff2 → 078e7e1 (2026-11-16), with a new pinned size (2,021,517 bytes) and SHA-256 of the archive.
- The skill entry says wecomcli-sheet also reads and edits local Excel, CSV and TSV files; @wecom/cli stays at 1.3.4.
