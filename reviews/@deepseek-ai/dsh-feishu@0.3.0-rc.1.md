# 飞书 · `@deepseek-ai/dsh-feishu@0.3.0-rc.1`

**结论：建议收录**，保留旧版。2026-12-13 · [静态记录](./dsh-feishu@0.3.0-rc.1.json) · [来源、双 Loader 测试和未验项](./connectors-0.3.0-rc.1.md)。

- MIT；49 个文件，解包 490772 字节。相对 `0.3.0-alpha.1` 只有版本和依赖声明变化；`dsh-cli-account`、`dsh-skill`、`dsh-subprocess` 均精确要求 `0.3.0-rc.1`。两个 Host 都注册了 `lark-cli` 账号和 `feishu` 技能提供者，缺少二进制时观察到 `refresh()` 请求，替身没有执行下载。
- 14 个生产依赖。连接器无安装脚本，`@larksuite/cli@1.0.100` 仍有 `postinstall: node scripts/install.js`。`src/index.ts`、`src/cli.ts` 显示：如果没有可执行文件，加载时就会请求刷新，准备步骤可另行用 Node 运行安装脚本（设置 `LARK_CLI_RUN=true`），不以 pnpm 执行过该脚本为前提。
- 脚本使用 `curl`，默认 GitHub、可选 `npm_config_registry` 派生的 HTTPS 镜像及 `registry.npmmirror.com`，可跟随重定向；校验 SHA-256 后用 tar 或 PowerShell 解压到 CLI 包。包中 7 项校验值与 [v1.0.100 资产摘要](https://github.com/larksuite/cli/releases/tag/v1.0.100)一致，包括 Linux。没有运行脚本或原生程序。
- CLI 连接飞书/Lark，授权域 `feishu.cn`、`larksuite.com`，与终端共用本机应用配置和登录状态；关联或退出会影响终端。连接器未见改写 DSH 配置、动态执行代码、自更新或遥测逻辑；未核实原生 CLI 内部行为。

**Review:** RC Loader registration passed with service doubles. Loading can trigger the vendor installer even if package-manager scripts did not run. No live sign-in or install trial.
