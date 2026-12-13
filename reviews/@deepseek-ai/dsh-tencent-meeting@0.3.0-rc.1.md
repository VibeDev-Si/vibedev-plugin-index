# 腾讯会议 · `@deepseek-ai/dsh-tencent-meeting@0.3.0-rc.1`

**结论：建议收录**，保留旧版。2026-12-13 · [静态记录](./dsh-tencent-meeting@0.3.0-rc.1.json) · [来源、双 Loader 测试和未验项](./connectors-0.3.0-rc.1.md)。

- MIT；49 个文件，解包 436661 字节。相对 `0.3.0-alpha.1` 只有版本和依赖声明变化；`dsh-cli-account`、`dsh-upstream-skills` 均精确要求 `0.3.0-rc.1`。两个 Host 都注册了 `tmeet` 账号和对应上游技能集。
- 5 个生产依赖。连接器无安装脚本，`@tencentcloud/tmeet@1.1.3`（归档内部版本 `v1.1.3`）仍含 `postinstall: node scripts/cleanup.js`。脚本对随包的本平台程序执行 `tmeet event stop --force`，可强制停止已有事件总线；本次未执行。`dist/` 中确有 Linux 二进制。CLI 连接腾讯会议，授权域 `meeting.tencent.com`，与终端共用登录状态。
- 按 `src/skills.ts` 和 `dsh-upstream-skills` 的算法检查 [TencentCloud/tencentmeeting-cli 固定提交](https://github.com/TencentCloud/tencentmeeting-cli/tree/fae35f62615d2b9edf2fa3683957bbaab872e00b)：保留 `skills/tmeet-skill/`（排除 `scripts/agent_init.py`）及 LICENSE，共 12 个文件、190307 字节；SHA-256 `67226c613c4e0ac4013b2dec9b5c1d11d445d0e067f8cee787de7bff95745caf` 与固定值一致。默认从 `codeload.github.com` 取回并缓存。
- 连接器未见直接读取环境密钥、改写 DSH 配置、动态执行代码、自更新或遥测逻辑；随附技能限制手动更新命令，未测试原生 CLI 内部行为。

**Review:** RC Loader registration passed with service doubles. The vendor postinstall can stop a running tmeet event bus. No live sign-in or install trial.
