# 钉钉 · `@deepseek-ai/dsh-dingtalk@0.3.0-rc.1`

**结论：建议收录**，保留旧版。2026-12-13 · [静态记录](./dsh-dingtalk@0.3.0-rc.1.json) · [来源、双 Loader 测试和未验项](./connectors-0.3.0-rc.1.md)。

- MIT；45 个文件，解包 467740 字节。相对 `0.3.0-alpha.1` 只有版本和依赖声明变化；`dsh-cli-account`、`dsh-skill` 均精确要求 `0.3.0-rc.1`。两个 Host 都注册了 `dws` 账号和 `dingtalk` 技能提供者；替身记录了 `refresh()`，未开始实际下载或登录。
- 21 个生产依赖，无安装脚本。`tar`、`minipass`、`chownr`、`yallist` 的 `BlueOak-1.0.0` 不在本库插件许可证列表内，与基线相同；这是依赖提示，不是连接器自身的许可证。
- `src/index.ts`、`src/release.ts`：加载时准备 dws 1.0.71 和指南；默认从 GitHub Releases 或 Gitee 下载，也可配置 HTTPS 前缀。核对大小和 SHA-256 后写入 DSH 缓存，清理旧版本。五个平台的 CLI 归档（含 Linux）和 `dws-skills.zip` 共六项固定值与[厂商发布元数据](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli/releases/tag/v1.0.71)一致；没有运行 dws。
- CLI 连接钉钉，授权域 `login.dingtalk.com`，与终端共用 `~/.dws` 和系统钥匙串中的登录信息，退出会影响终端。连接器未见直接读取环境密钥、改写 DSH 配置、动态执行代码、自更新或遥测逻辑；未核实原生 CLI 内部行为。

**Review:** RC Loader registration passed with service doubles. The connector prepares a pinned CLI and skills on load. No live sign-in or install trial.
