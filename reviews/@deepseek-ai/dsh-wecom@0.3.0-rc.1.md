# 企业微信 · `@deepseek-ai/dsh-wecom@0.3.0-rc.1`

**结论：建议收录**，保留旧版。2026-12-13 · [静态记录](./dsh-wecom@0.3.0-rc.1.json) · [来源、双 Loader 测试和未验项](./connectors-0.3.0-rc.1.md)。

- MIT；49 个文件，解包 395311 字节。相对 `0.3.0-alpha.1` 只有版本和依赖声明变化；`dsh-cli-account`、`dsh-upstream-skills` 均精确要求 `0.3.0-rc.1`。两个 Host 都注册了 `wecom-cli` 账号和对应上游技能集。
- 10 个生产及可选依赖，无安装脚本。`src/directory.ts` 从 `@wecom/cli@1.3.4` 的平台包解析可执行文件或使用 `binDir`；五个平台包含 Linux。CLI 连接企业微信，授权域 `work.weixin.qq.com`，与终端共用机器人凭据。技能包括本地表格文件操作。
- 按 `src/skills.ts` 和 `dsh-upstream-skills` 的路径、长度和内容摘要算法独立检查 [WecomTeam/wecom-cli 固定提交](https://github.com/WecomTeam/wecom-cli/tree/078e7e10c2c815734892d60b915f155d39e6687b)：保留的 `skills/` 和 LICENSE 共 195 个文件、2021517 字节，SHA-256 为 `213495df5c3a7285cd8f6e956bea9f9be8b325315acb189774438c371e017e67`，与固定值一致。默认从 `codeload.github.com` 取回并缓存。
- 连接器未见直接读取环境密钥、改写 DSH 配置、动态执行代码、自更新或遥测逻辑；未执行原生 CLI、指南脚本或绑定机器人。

**Review:** RC Loader registration passed with service doubles. The vendor CLI shares bot credentials with the terminal. No live account or install trial.
