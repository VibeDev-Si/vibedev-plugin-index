# 审核记录 · Review record：`@deepseek-ai/dsh-dingtalk@0.2.3-alpha.4`

> Official DeepSeek Harness connector, the release for DSH 0.2.3-alpha.4; reviewed by VibeDev and listed beside 0.2.3-alpha.2 and 0.2.3-alpha.3.

## 结论 · Verdict

- 收 · include. Reviewed 2026-12-12, testedOn 0.2.3-alpha.4: the DSH this release targets, from the package manifest and a file-by-file comparison of the npm tarballs with 0.2.3-alpha.3; not install-trialled.
- Package integrity: sha512-6TihV6n3XanhCcMkWDn1yEkFLeNqiHrFlfvvFfVmIgdryieX5dP/HqQdy0IfTQIFAlZ/3aSbrkwt4vfDw9YLjQ==
- Unpacked: 467520 bytes; peers require DSH 0.2.3-alpha.4 (dsh-skill, dsh-cli-account).

## 行为 · Behaviour

- Network: only the vendor service the user signs in to, and GitHub (Gitee as fallback) for the pinned dws release 1.0.64 and its skills; no telemetry.
- Files: writes its own account/config/cache files; no DSH profile config.
- Child processes: dws.
- Install scripts: none in the package or its dependency tree.
- Self-update: none.

## 与 0.2.3-alpha.3 相比 · Changes since 0.2.3-alpha.3

- DSH peers move to 0.2.3-alpha.4, so this release installs only on DSH 0.2.3-alpha.4.
- Only package.json changed: dsh-* dependencies 0.2.3-alpha.4, Cordis peer ~4.2.0-alpha.3, schemastery ~3.20.0-alpha.3; same dws release 1.0.64 and skills.
- dsh-skill-filesystem 0.2.3-alpha.4 brings DSH's own dsh-fs-env, dsh-fs-patch and dsh-util-file-operations into the dependency tree; no install scripts.
