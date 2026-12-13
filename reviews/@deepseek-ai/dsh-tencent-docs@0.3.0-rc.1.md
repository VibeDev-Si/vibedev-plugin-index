# 腾讯文档 · `@deepseek-ai/dsh-tencent-docs@0.3.0-rc.1`

**结论：建议收录**，保留旧版。2026-12-13 · [静态记录](./dsh-tencent-docs@0.3.0-rc.1.json) · [来源、双 Loader 测试和未验项](./connectors-0.3.0-rc.1.md)。

- MIT；28 个文件，解包 352547 字节。相对 `0.3.0-alpha.1` 仅 `package.json` 中的版本、依赖、peer 和开发依赖同步。生产依赖为 `@deepseek-ai/schemastery ~3.20.0`，连同传递依赖共 3 个，无安装脚本。
- 包内无 `engines.dsh` 或 DSH peer，要求 Cordis `~4.2.0`。沿用 `dshGuard`，按 RC 实测生成 `>=0.3.0-rc.1 <0.4.0-0`，不把新版本提供给仍使用 Cordis 预发布版的 alpha.1。
- 读过 `src/index.ts`；两个 Host 上均观察到腾讯文档账号、提示词段和 `streamable-http` 注册，默认 `https://docs.qq.com/openapi/mcp`、工具按需加载。URL 可配置，因此网络能力保留 `*`。共享 MCP 管理器负责 OAuth 及本机授权存储，键为 `mcp-client/tencent-docs`；授权可供同一 Host 的其他会话使用。
- 未见连接器直接启动程序、读环境密钥、改 DSH 配置、执行动态代码、自更新或遥测。未登录、调用远程工具或测试授权撤销。

**Review:** RC Loader registration passed with service doubles. The shared MCP manager owns OAuth. No live account or install trial.
