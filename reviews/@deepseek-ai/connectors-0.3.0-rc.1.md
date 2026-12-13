# 官方连接器 0.3.0-rc.1：共用审核证据 · Shared review evidence

2026-12-13 · VibeDev (agent review) · Windows x64 · Node.js 24.22.3。七个包各有一份结论和同名静态 JSON；这里说明共同的对照基线、验证方法和边界。

## 来源与依赖

- 对每个精确版本执行 `npm run review -- @deepseek-ai/dsh-<name>@0.3.0-rc.1 --previous 0.3.0-alpha.1 --no-trial`。JSON 的 `trial.skipped` 指该命令没有试装；下述独立 Loader 检查不是 `pluginManager.installBundle`。
- 从 `registry.npmjs.org` 取 RC 和 alpha.1，核对包名、版本、SHA-512 和已收录的 alpha.1 摘要。发布者为 `imccyu`，维护者为 `imccyu` 和 `tianyicui-deepseek`。按 `name@version:integrity` 用 [npm 公钥](https://registry.npmjs.org/-/npm/v1/keys) `SHA256:DhQ8wR5APBvFHLF/+Tc+AYvPOdTpcIDqOhxsBHRwC7U` 验证了这些版本的注册表 ECDSA 签名。这不是作者签名；未取得 npm 构建来源证明，也没有给索引签名。
- 七个包均在 DeepSeek Harness [官方连接器清单](https://github.com/deepseek-ai/deepseek-harness/blob/bb6cdc38265d7e445b9ae6e18ff025cc918a9b87/packages/util/official-bundles/src/bundles.ts)中。上游标签 `dsh-v0.3.0-rc.1` 指向 `bb6cdc38265d7e445b9ae6e18ff025cc918a9b87`，仓库未归档，2026-12-12 有推送，官方[反馈入口](https://github.com/deepseek-ai/deepseek-harness/discussions)为 Discussions。
- 按该提交的 Git blob 校验包中源码、补丁、文档、图标、语言资源、随附技能及仓库根 MIT LICENSE。将仓库清单的 `workspace:*` 换成 `0.3.0-rc.1`、`workspace:~` 换成对应的 Cordis `~4.2.0` 或 schemastery `~3.20.0` 后，清单与 npm 完全一致。未从源码重建 npm 产物。两个 npm 版本逐文件比较，每包只有 `package.json` 变化，包括编译产物在内的其他文件逐字节一致。
- 此次解析的生产及可选依赖共 36 个去重版本，无截断、未解析项或根 `binding.gyp`。逐包核对 npm SHA-512 和生命周期脚本。唯一的安装脚本在 `@larksuite/cli@1.0.100` 和 `@tencentcloud/tmeet@1.1.3`，均只阅读、未运行。各条目 `installScripts: []` 仅指连接器自身。依赖清单是此次解析快照，不是未来安装的锁文件。

## `testedOn` 的范围

在独立目录从官方 npm 准备精确 RC 包及运行所需的同级依赖，禁止安装脚本和 bin 链接。比对实际装入文件与已验摘要的归档。在临时用户目录及 `DSH_HOME`，分别使用官方 npm 和本次 VibeDev 构建的 `@deepseek-ai/dsh-app-boot`，`getDshRuntimeVersion()` 均为 `0.3.0-rc.1`。未设版本豁免。

1. 逐一运行 `evaluatePluginCompatibility`，并用 `initProfile`、`readProfilePatches` 加载七个包的原始 `cordis.patch.yml`。四个精确 peer 版本在 RC 上通过、在 alpha.1 上不通过；三个 MCP 包没有 DSH 声明，按索引的 `dshGuard` 另设下界。
2. 使用真实 `boot()` 和 Loader，替身仅记录 CLI 账号、技能、上游指南、MCP、账号页及提示词服务的注册。阻断子进程和外连，未执行厂商程序。两套 Host 均在首次启动和销毁后重建上下文时得到七个 `ACTIVE` 条目；使用 `disabled: true` 补丁启动时没有这些注册，随后释放上下文。
3. **未覆盖**：插件管理器或桌面 UI 安装、构建批准、真实授权、厂商业务请求、完整卸载与残留检查，以及 Linux/macOS 运行。Linux 文案仅指已核对的厂商 CLI 发行物，不代表桌面产品支持承诺。完整清单中的上述人工步骤仍需在经授权的隔离环境复验。

**Scope:** The RC packages ran under both real Loaders with service doubles. This is not an end-to-end install or a live account test. Registry signatures authenticate npm metadata, not an author or a reproducible build.
