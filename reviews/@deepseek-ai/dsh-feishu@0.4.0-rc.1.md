# @deepseek-ai/dsh-feishu 0.4.0-rc.1

本地候选 · 2026-12-28 · 未发布

使用 RC.1 桌面打包目录中的真实插件管理器安装，并以相同的隔离配置重新启动。两次启动均观察到 ACTIVE。未使用业务账号。
并存保留历史版本。外部服务需单独验收。

Lark CLI 1.0.100 requires separate approval and fetches a platform binary. The local test allowed its pinned installer. No tenant sign-in or document access.

Static inspection and isolated runtime evidence are stored in the adjacent JSON. The static scan skipped its built-in trial. The separate Desktop trial records the exact version and state under `compositionTest`.

## 一、包信息 · Package facts

| 项目 · Item | 值 · Value |
|---|---|
| 版本 · Version | 0.4.0-rc.1（发布 · published 2026-12-26 16:31 UTC；npm latest 0.4.0-rc.1；共 16 个版本，近 30 天 13 个 · versions, last 30 days） |
| integrity | `sha512-hwvg1DPQIwS88y1knSayBdJipFWvMdSanCMOfk7CF/mdrTJ19XAguTjsGU3BSUMGJrOP4N6xD2iDHw57Gysoxg==` |
| 弃用 · Deprecated | 否 · no |
| 许可证 · License | MIT（OSI ✅；包内文件 · files: LICENSE） |
| 构建来源 · Provenance | 无 · none |
| DSH 声明 · DSH requirements | engines.dsh —; peers dsh-cli-account 0.4.0-rc.1, dsh-skill 0.4.0-rc.1, dsh-subprocess 0.4.0-rc.1 |
| 兼容 0.4.0-rc.1 · Compatible | 发现页 · Discover ✅；安装检查 · install check ✅ |
| bundle | ✅ |
| 安装脚本 · Install scripts | 包 · package: 无 · none；依赖树 · tree: @larksuite/cli@1.0.100 |
| 体量 · Size | 解包 · unpacked 480 KiB，49 个文件 · files；tarball 153 KiB |
| 依赖 · Dependencies | @deepseek-ai/dsh-brand@0.4.0-rc.1, @deepseek-ai/dsh-util-values@0.4.0-rc.1, @deepseek-ai/schemastery@~3.21.0, @larksuite/cli@1.0.100, yaml@^2.4.2, zod@4.6.6（解析后共 14 个包 · resolved packages；非 OSI 许可 · licenses outside the list: 无 · none） |
| 其他 peer · Other peers | — |
| 仓库 · Repository | https://github.com/deepseek-ai/deepseek-harness |
| 问题反馈 · Issues | — |
| npm 维护者 · Maintainers | imccyu, deepseek-ai-harness-bot, tianyicui-deepseek |

## 二、代码线索（静态扫描，需读代码确认）· Code hints (static scan; confirm by reading the code)

| 类别 · Category | 匹配的文件 · Files |
|---|---|
| 子进程 · Child processes | — |
| 网络调用 · Network calls | — |
| 写文件 · File writes | — |
| 修改 DSH 配置或安装 · DSH config writes / installs | — |
| 读取 DSH 设置 · Settings reads | — |
| 凭据与密钥 · Credentials and keys | — |
| 环境变量 · Environment variables | — |
| 动态代码 · Dynamic code | — |
| 自我更新线索 · Self-update hints | — |
| 遥测线索 · Telemetry hints | — |

代码中出现的主机（链接也算，需判断是否真的会连接）· Hosts mentioned in code (links included; judge which are contacted):

—

环境变量名 · Environment variable names：—

查看某条线索的原文 · Read a hint in context：`npm run inspect -- @deepseek-ai/dsh-feishu@0.4.0-rc.1 --grep "<pattern>"`

## 三、与 0.3.0-rc.1 相比 · Changes since 0.3.0-rc.1

需要重点看的变化 · Changes to look at：**DSH 声明 · engines / peers**，**兼容 0.4.0-rc.1 · Compatible**，**直接依赖 · Dependencies**

| 项目 · Item | 0.3.0-rc.1 | 本版本 · this version | 变化 · Change |
|---|---|---|---|
| 许可证 · License | MIT (LICENSE) | MIT (LICENSE) | 无变化 · unchanged |
| 构建来源 · Provenance | — | — | 无变化 · unchanged |
| DSH 声明 · engines / peers | engines.dsh —; peers dsh-cli-account 0.3.0-rc.1, dsh-skill 0.3.0-rc.1, dsh-subprocess 0.3.0-rc.1 | engines.dsh —; peers dsh-cli-account 0.4.0-rc.1, dsh-skill 0.4.0-rc.1, dsh-subprocess 0.4.0-rc.1 | 有变化 · changed |
| 兼容 0.4.0-rc.1 · Compatible | 发现 ❌ 安装 ❌ | 发现 ✅ 安装 ✅ | 有变化 · changed |
| 安装脚本 · Install scripts | — | — | 无变化 · unchanged |
| 直接依赖 · Dependencies | `@deepseek-ai/dsh-brand@0.3.0-rc.1`, `@deepseek-ai/dsh-util-values@0.3.0-rc.1`, `@deepseek-ai/schemastery@~3.20.0`, `@larksuite/cli@1.0.100`, `yaml@^2.4.2`, `zod@4.6.6` | `@deepseek-ai/dsh-brand@0.4.0-rc.1`, `@deepseek-ai/dsh-util-values@0.4.0-rc.1`, `@deepseek-ai/schemastery@~3.21.0`, `@larksuite/cli@1.0.100`, `yaml@^2.4.2`, `zod@4.6.6` | + `@deepseek-ai/dsh-brand@0.4.0-rc.1`, `@deepseek-ai/dsh-util-values@0.4.0-rc.1`, `@deepseek-ai/schemastery@~3.21.0`；− `@deepseek-ai/dsh-brand@0.3.0-rc.1`, `@deepseek-ai/dsh-util-values@0.3.0-rc.1`, `@deepseek-ai/schemastery@~3.20.0` |
| 依赖树中有安装脚本的包 · Tree packages with install scripts | `@larksuite/cli@1.0.100` | `@larksuite/cli@1.0.100` | 无变化 · unchanged |
| 依赖树中非 OSI 许可 · Tree licenses outside the list | — | — | 无变化 · unchanged |
| 解包大小 · Unpacked size | 479 KiB, 49 files | 480 KiB, 49 files | +0.1%, +0 files |
| 代码中的主机 · Hosts in code | — | — | 无变化 · unchanged |
| 线索：子进程 · Child processes | — | — | 无变化 · unchanged |
| 线索：网络调用 · Network calls | — | — | 无变化 · unchanged |
| 线索：写文件 · File writes | — | — | 无变化 · unchanged |
| 线索：修改 DSH 配置或安装 · DSH config writes / installs | — | — | 无变化 · unchanged |
| 线索：读取 DSH 设置 · Settings reads | — | — | 无变化 · unchanged |
| 线索：凭据与密钥 · Credentials and keys | — | — | 无变化 · unchanged |
| 线索：环境变量 · Environment variables | — | — | 无变化 · unchanged |
| 线索：动态代码 · Dynamic code | — | — | 无变化 · unchanged |
| 线索：自我更新线索 · Self-update hints | — | — | 无变化 · unchanged |
| 线索：遥测线索 · Telemetry hints | — | — | 无变化 · unchanged |
| 环境变量名 · Environment variable names | — | — | 无变化 · unchanged |

包内文件 · Package files：新增 0、删除 0、修改 21、未变 28 · added, removed, changed, unchanged

|  | 文件 · File | 0.3.0-rc.1 | 本版本 · this version |
|---|---|---|---|
| ~ | `docs/preview.svg` | 163 KiB | 163 KiB |
| ~ | `docs/preview.zh.svg` | 105 KiB | 105 KiB |
| ~ | `lib/index.js` | 50 KiB | 50 KiB |
| ~ | `lib/types/account.d.ts.map` | 0 KiB | 0 KiB |
| ~ | `lib/types/account.js.map` | 5 KiB | 5 KiB |
| ~ | `lib/types/cli.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/cli.js.map` | 3 KiB | 3 KiB |
| ~ | `lib/types/index.d.ts.map` | 1 KiB | 0 KiB |
| ~ | `lib/types/index.js.map` | 2 KiB | 2 KiB |
| ~ | `lib/types/locales.d.ts` | 10 KiB | 10 KiB |
| ~ | `lib/types/locales.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/locales.js.map` | 9 KiB | 9 KiB |
| ~ | `lib/types/presentation.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/presentation.js.map` | 6 KiB | 6 KiB |
| ~ | `lib/types/skills.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/skills.js.map` | 2 KiB | 2 KiB |
| ~ | `lib/types/types.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/types.js.map` | 0 KiB | 0 KiB |
| ~ | `locale/ru.json` | 0 KiB | 0 KiB |
| ~ | `package.json` | 2 KiB | 2 KiB |
| ~ | `src/locales.ts` | 30 KiB | 30 KiB |
