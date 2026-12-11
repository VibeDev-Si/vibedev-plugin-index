# 审核记录 · Review record：`@deepseek-ai/dsh-feishu@0.3.0-alpha.1`

> Official DeepSeek Harness connector, the release for DSH 0.3.0-alpha.1; reviewed by VibeDev and listed beside the 0.2.3 releases.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.3.0-alpha.1: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.4; not install-trialled.
- Package integrity: sha512-i9gmklklBtAx0TpDiNbYsYPGf1o+C5uSH5cDqUdMfAr/cOFYYJtUcFCf4iS+Nkdz5pOhKhlnvO74YrhNGwg5AA==
- Unpacked: 490835 bytes; peers require DSH 0.3.0-alpha.1 (dsh-skill, dsh-subprocess, dsh-cli-account).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to; a missing lark-cli binary (1.0.100) is downloaded from GitHub or registry.npmmirror.com and its SHA-256 checked against the checksums.txt @larksuite/cli ships; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: lark-cli; while it downloads a missing lark-cli: node (the package install script), curl, and tar or PowerShell.
- Install scripts: none in the package itself; @larksuite/cli 1.0.100 has the same postinstall (scripts/install.js, unchanged since 1.0.97), which pnpm holds for approval.
- Self-update: none.

## 与 0.2.3-alpha.4 相比 · Changes since 0.2.3-alpha.4

- DSH peers move to 0.3.0-alpha.1, so this release installs only on DSH 0.3.0-alpha.1; Cordis peer ~4.2.0-alpha.4.
- @larksuite/cli 1.0.97 → 1.0.100: scripts/install.js and scripts/run.js are byte-identical; checksums.txt names the 1.0.100 binaries, which match the digests of GitHub release v1.0.100; the npm package carries provenance. Changelog: DPoP sign-in, manifest-based distribution updates, Miaoda app commands.
- The skill entry indexes the 25 guides of lark-cli 1.0.100 (lark-minutes, lark-vc and lark-vc-agent aliases removed) and still forbids installing another lark-cli or running lark-cli update; lib/ is byte-identical.
