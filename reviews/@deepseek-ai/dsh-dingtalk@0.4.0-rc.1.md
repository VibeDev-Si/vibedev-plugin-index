# @deepseek-ai/dsh-dingtalk 0.4.0-rc.1

本地候选 · 2026-12-28 · 未发布

使用 RC.1 桌面打包目录中的真实插件管理器安装，并以相同的隔离配置重新启动。两次启动均观察到 ACTIVE。未使用业务账号。
并存保留历史版本。外部服务需单独验收。

DWS CLI may install or launch external commands. No DingTalk sign-in or access to tenant data.

Static inspection and isolated runtime evidence are stored in the adjacent JSON. The static scan skipped its built-in trial. The separate Desktop trial records the exact version and state under `compositionTest`.

## 一、包信息 · Package facts

| 项目 · Item | 值 · Value |
|---|---|
| 版本 · Version | 0.4.0-rc.1（发布 · published 2026-12-26 16:31 UTC；npm latest 0.4.0-rc.1；共 16 个版本，近 30 天 13 个 · versions, last 30 days） |
| integrity | `sha512-p669ivJU2zHnD4ukNSGUJnwGLrgjemS+VKLhkeYxdle0wsh1PnCNkxdksPuIWx/X1UnbmNTICook6xdRsG1t0Q==` |
| 弃用 · Deprecated | 否 · no |
| 许可证 · License | MIT（OSI ✅；包内文件 · files: LICENSE） |
| 构建来源 · Provenance | 无 · none |
| DSH 声明 · DSH requirements | engines.dsh —; peers dsh-cli-account 0.4.0-rc.1, dsh-skill 0.4.0-rc.1 |
| 兼容 0.4.0-rc.1 · Compatible | 发现页 · Discover ✅；安装检查 · install check ✅ |
| bundle | ✅ |
| 安装脚本 · Install scripts | 包 · package: 无 · none；依赖树 · tree: 无 · none |
| 体量 · Size | 解包 · unpacked 457 KiB，45 个文件 · files；tarball 145 KiB |
| 依赖 · Dependencies | @deepseek-ai/dsh-home-paths@0.4.0-rc.1, @deepseek-ai/dsh-skill-filesystem@0.4.0-rc.1, @deepseek-ai/dsh-timeout@0.4.0-rc.1, @deepseek-ai/dsh-util-values@0.4.0-rc.1, @deepseek-ai/schemastery@~3.21.0, fflate@^0.8.3, tar@^7.5.22, zod@4.6.6（解析后共 21 个包 · resolved packages；非 OSI 许可 · licenses outside the list: chownr@3.0.0 ("BlueOak-1.0.0"), minipass@7.1.3 ("BlueOak-1.0.0"), tar@7.5.24 ("BlueOak-1.0.0"), yallist@5.0.0 ("BlueOak-1.0.0")） |
| 其他 peer · Other peers | — |
| 仓库 · Repository | https://github.com/deepseek-ai/deepseek-harness |
| 问题反馈 · Issues | — |
| npm 维护者 · Maintainers | imccyu, deepseek-ai-harness-bot, tianyicui-deepseek |

## 二、代码线索（静态扫描，需读代码确认）· Code hints (static scan; confirm by reading the code)

| 类别 · Category | 匹配的文件 · Files |
|---|---|
| 子进程 · Child processes | — |
| 网络调用 · Network calls | `lib/index.js`, `src/release.ts` |
| 写文件 · File writes | `lib/index.js`, `src/release.ts` |
| 修改 DSH 配置或安装 · DSH config writes / installs | — |
| 读取 DSH 设置 · Settings reads | — |
| 凭据与密钥 · Credentials and keys | — |
| 环境变量 · Environment variables | — |
| 动态代码 · Dynamic code | — |
| 自我更新线索 · Self-update hints | — |
| 遥测线索 · Telemetry hints | — |

代码中出现的主机（链接也算，需判断是否真的会连接）· Hosts mentioned in code (links included; judge which are contacted):

| 主机 · Host | 出现位置 · Where |
|---|---|
| `gitee.com` | `lib/index.js`, `src/index.ts` |

环境变量名 · Environment variable names：—

查看某条线索的原文 · Read a hint in context：`npm run inspect -- @deepseek-ai/dsh-dingtalk@0.4.0-rc.1 --grep "<pattern>"`

## 三、与 0.3.0-rc.1 相比 · Changes since 0.3.0-rc.1

需要重点看的变化 · Changes to look at：**DSH 声明 · engines / peers**，**兼容 0.4.0-rc.1 · Compatible**，**直接依赖 · Dependencies**

| 项目 · Item | 0.3.0-rc.1 | 本版本 · this version | 变化 · Change |
|---|---|---|---|
| 许可证 · License | MIT (LICENSE) | MIT (LICENSE) | 无变化 · unchanged |
| 构建来源 · Provenance | — | — | 无变化 · unchanged |
| DSH 声明 · engines / peers | engines.dsh —; peers dsh-cli-account 0.3.0-rc.1, dsh-skill 0.3.0-rc.1 | engines.dsh —; peers dsh-cli-account 0.4.0-rc.1, dsh-skill 0.4.0-rc.1 | 有变化 · changed |
| 兼容 0.4.0-rc.1 · Compatible | 发现 ❌ 安装 ❌ | 发现 ✅ 安装 ✅ | 有变化 · changed |
| 安装脚本 · Install scripts | — | — | 无变化 · unchanged |
| 直接依赖 · Dependencies | `@deepseek-ai/dsh-home-paths@0.3.0-rc.1`, `@deepseek-ai/dsh-skill-filesystem@0.3.0-rc.1`, `@deepseek-ai/dsh-timeout@0.3.0-rc.1`, `@deepseek-ai/dsh-util-values@0.3.0-rc.1`, `@deepseek-ai/schemastery@~3.20.0`, `fflate@^0.8.3`, `tar@^7.5.22`, `zod@4.6.6` | `@deepseek-ai/dsh-home-paths@0.4.0-rc.1`, `@deepseek-ai/dsh-skill-filesystem@0.4.0-rc.1`, `@deepseek-ai/dsh-timeout@0.4.0-rc.1`, `@deepseek-ai/dsh-util-values@0.4.0-rc.1`, `@deepseek-ai/schemastery@~3.21.0`, `fflate@^0.8.3`, `tar@^7.5.22`, `zod@4.6.6` | + `@deepseek-ai/dsh-home-paths@0.4.0-rc.1`, `@deepseek-ai/dsh-skill-filesystem@0.4.0-rc.1`, `@deepseek-ai/dsh-timeout@0.4.0-rc.1`, `@deepseek-ai/dsh-util-values@0.4.0-rc.1`, `@deepseek-ai/schemastery@~3.21.0`；− `@deepseek-ai/dsh-home-paths@0.3.0-rc.1`, `@deepseek-ai/dsh-skill-filesystem@0.3.0-rc.1`, `@deepseek-ai/dsh-timeout@0.3.0-rc.1`, `@deepseek-ai/dsh-util-values@0.3.0-rc.1`, `@deepseek-ai/schemastery@~3.20.0` |
| 依赖树中有安装脚本的包 · Tree packages with install scripts | — | — | 无变化 · unchanged |
| 依赖树中非 OSI 许可 · Tree licenses outside the list | `chownr@3.0.0 ("BlueOak-1.0.0")`, `minipass@7.1.3 ("BlueOak-1.0.0")`, `tar@7.5.24 ("BlueOak-1.0.0")`, `yallist@5.0.0 ("BlueOak-1.0.0")` | `chownr@3.0.0 ("BlueOak-1.0.0")`, `minipass@7.1.3 ("BlueOak-1.0.0")`, `tar@7.5.24 ("BlueOak-1.0.0")`, `yallist@5.0.0 ("BlueOak-1.0.0")` | 无变化 · unchanged |
| 解包大小 · Unpacked size | 457 KiB, 45 files | 457 KiB, 45 files | +0.1%, +0 files |
| 代码中的主机 · Hosts in code | `gitee.com` | `gitee.com` | 无变化 · unchanged |
| 线索：子进程 · Child processes | — | — | 无变化 · unchanged |
| 线索：网络调用 · Network calls | `lib/index.js`, `src/release.ts` | `lib/index.js`, `src/release.ts` | 无变化 · unchanged |
| 线索：写文件 · File writes | `lib/index.js`, `src/release.ts` | `lib/index.js`, `src/release.ts` | 无变化 · unchanged |
| 线索：修改 DSH 配置或安装 · DSH config writes / installs | — | — | 无变化 · unchanged |
| 线索：读取 DSH 设置 · Settings reads | — | — | 无变化 · unchanged |
| 线索：凭据与密钥 · Credentials and keys | — | — | 无变化 · unchanged |
| 线索：环境变量 · Environment variables | — | — | 无变化 · unchanged |
| 线索：动态代码 · Dynamic code | — | — | 无变化 · unchanged |
| 线索：自我更新线索 · Self-update hints | — | — | 无变化 · unchanged |
| 线索：遥测线索 · Telemetry hints | — | — | 无变化 · unchanged |
| 环境变量名 · Environment variable names | — | — | 无变化 · unchanged |

包内文件 · Package files：新增 0、删除 0、修改 19、未变 26 · added, removed, changed, unchanged

|  | 文件 · File | 0.3.0-rc.1 | 本版本 · this version |
|---|---|---|---|
| ~ | `docs/preview.svg` | 151 KiB | 152 KiB |
| ~ | `docs/preview.zh.svg` | 85 KiB | 85 KiB |
| ~ | `lib/index.js` | 50 KiB | 50 KiB |
| ~ | `lib/types/account.d.ts.map` | 0 KiB | 0 KiB |
| ~ | `lib/types/account.js.map` | 4 KiB | 4 KiB |
| ~ | `lib/types/index.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/index.js.map` | 3 KiB | 2 KiB |
| ~ | `lib/types/locales.d.ts` | 8 KiB | 8 KiB |
| ~ | `lib/types/locales.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/locales.js.map` | 7 KiB | 7 KiB |
| ~ | `lib/types/presentation.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/presentation.js.map` | 5 KiB | 5 KiB |
| ~ | `lib/types/release.d.ts.map` | 2 KiB | 2 KiB |
| ~ | `lib/types/release.js.map` | 11 KiB | 11 KiB |
| ~ | `lib/types/types.d.ts.map` | 1 KiB | 1 KiB |
| ~ | `lib/types/types.js.map` | 0 KiB | 0 KiB |
| ~ | `locale/ru.json` | 0 KiB | 0 KiB |
| ~ | `package.json` | 2 KiB | 2 KiB |
| ~ | `src/locales.ts` | 25 KiB | 26 KiB |
