# @wxg-prc-cpg/browser-skill-dsh-plugin 0.7.1

本地候选 · 2026-12-28 · 未发布

使用 RC.1 桌面打包目录中的真实插件管理器安装，并以相同的隔离配置重新启动。两次启动均观察到 ACTIVE。未使用业务账号。
并存保留历史版本。外部服务需单独验收。

Requires the external bsk executable and browser extension. The package contains a CLI installer. No signed-in browser was connected or controlled. Keep separate profiles and interactive confirmations.

Static inspection and isolated runtime evidence are stored in the adjacent JSON. The static scan skipped its built-in trial. The separate Desktop trial records the exact version and state under `compositionTest`.

## 一、包信息 · Package facts

| 项目 · Item | 值 · Value |
|---|---|
| 版本 · Version | 0.7.1（发布 · published 2026-12-21 06:22 UTC；npm latest 0.7.1；共 16 个版本，近 30 天 3 个 · versions, last 30 days） |
| integrity | `sha512-uPFYROn7P9JmHjxGQSCkl8pUbgQt/K1chwXps16kEosu6KU3wBhjtzvBkDPPcjueesIfQP3CxTb8gibMs7+gbQ==` |
| 弃用 · Deprecated | 否 · no |
| 许可证 · License | MIT（OSI ✅；包内文件 · files: LICENSE） |
| 构建来源 · Provenance | 无 · none |
| DSH 声明 · DSH requirements | engines.dsh —; peers — |
| 兼容 0.4.0-rc.1 · Compatible | 发现页 · Discover ✅；安装检查 · install check ✅；没有任何 DSH 声明 · no DSH declaration |
| bundle | ✅ |
| 安装脚本 · Install scripts | 包 · package: 无 · none；依赖树 · tree: 无 · none |
| 体量 · Size | 解包 · unpacked 199 KiB，34 个文件 · files；tarball 67 KiB |
| 依赖 · Dependencies | 无 · none（解析后共 0 个包 · resolved packages；非 OSI 许可 · licenses outside the list: 无 · none） |
| 其他 peer · Other peers | — |
| 仓库 · Repository | https://github.com/Tencent/BrowserSkill |
| 问题反馈 · Issues | https://github.com/Tencent/BrowserSkill/issues |
| npm 维护者 · Maintainers | wxg-prc-cpg |

## 二、代码线索（静态扫描，需读代码确认）· Code hints (static scan; confirm by reading the code)

| 类别 · Category | 匹配的文件 · Files |
|---|---|
| 子进程 · Child processes | `bin/install-bsk.mjs`, `lib/daemon.mjs`, `lib/version.mjs` |
| 网络调用 · Network calls | — |
| 写文件 · File writes | — |
| 修改 DSH 配置或安装 · DSH config writes / installs | — |
| 读取 DSH 设置 · Settings reads | — |
| 凭据与密钥 · Credentials and keys | — |
| 环境变量 · Environment variables | `bin/install-bsk.mjs`, `lib/daemon.mjs`, `lib/env.mjs`, `lib/version.mjs` |
| 动态代码 · Dynamic code | — |
| 自我更新线索 · Self-update hints | — |
| 遥测线索 · Telemetry hints | — |

代码中出现的主机（链接也算，需判断是否真的会连接）· Hosts mentioned in code (links included; judge which are contacted):

—

环境变量名 · Environment variable names：`BSK_INSTALL_DIR`, `BSK_VERSION`, `HOME`, `USERPROFILE`

查看某条线索的原文 · Read a hint in context：`npm run inspect -- @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.1 --grep "<pattern>"`

## 三、与 0.4.2 相比 · Changes since 0.4.2

需要重点看的变化 · Changes to look at：**DSH 声明 · engines / peers**，**兼容 0.4.0-rc.1 · Compatible**，**解包大小 · Unpacked size**，**线索：子进程 · Child processes**，**环境变量名 · Environment variable names**

| 项目 · Item | 0.4.2 | 本版本 · this version | 变化 · Change |
|---|---|---|---|
| 许可证 · License | MIT (LICENSE) | MIT (LICENSE) | 无变化 · unchanged |
| 构建来源 · Provenance | — | — | 无变化 · unchanged |
| DSH 声明 · engines / peers | engines.dsh —; peers dsh-attachment ^0.1.5-rc.3 \|\| ^0.2.0-rc.1, dsh-client-ui-primitives ^0.1.5-rc.3 \|\| ^0.2.0-rc.1, dsh-client-ui-tool ^0.1.5-rc.3 \|\| ^0.2.0-rc.1, dsh-llm ^0.1.5-rc.3 \|\| ^0.2.0-rc.1, dsh-tools ^0.1.5-rc.3 \|\| ^0.2.0-rc.1 | engines.dsh —; peers — | 有变化 · changed |
| 兼容 0.4.0-rc.1 · Compatible | 发现 ❌ 安装 ❌ | 发现 ✅ 安装 ✅ | 有变化 · changed |
| 安装脚本 · Install scripts | — | — | 无变化 · unchanged |
| 直接依赖 · Dependencies | — | — | 无变化 · unchanged |
| 依赖树中有安装脚本的包 · Tree packages with install scripts | — | — | 无变化 · unchanged |
| 依赖树中非 OSI 许可 · Tree licenses outside the list | — | — | 无变化 · unchanged |
| 解包大小 · Unpacked size | 528 KiB, 16 files | 199 KiB, 34 files | -62.4%, +18 files |
| 代码中的主机 · Hosts in code | — | — | 无变化 · unchanged |
| 线索：子进程 · Child processes | `lib/index.mjs` | `bin/install-bsk.mjs`, `lib/daemon.mjs`, `lib/version.mjs` | + `bin/install-bsk.mjs`, `lib/daemon.mjs`, `lib/version.mjs`；− `lib/index.mjs` |
| 线索：网络调用 · Network calls | `lib/client.cjs` | — | − `lib/client.cjs` |
| 线索：写文件 · File writes | `lib/index.mjs` | — | − `lib/index.mjs` |
| 线索：修改 DSH 配置或安装 · DSH config writes / installs | — | — | 无变化 · unchanged |
| 线索：读取 DSH 设置 · Settings reads | — | — | 无变化 · unchanged |
| 线索：凭据与密钥 · Credentials and keys | — | — | 无变化 · unchanged |
| 线索：环境变量 · Environment variables | `lib/index.mjs` | `bin/install-bsk.mjs`, `lib/daemon.mjs`, `lib/env.mjs`, `lib/version.mjs` | + `bin/install-bsk.mjs`, `lib/daemon.mjs`, `lib/env.mjs`, `lib/version.mjs`；− `lib/index.mjs` |
| 线索：动态代码 · Dynamic code | — | — | 无变化 · unchanged |
| 线索：自我更新线索 · Self-update hints | — | — | 无变化 · unchanged |
| 线索：遥测线索 · Telemetry hints | — | — | 无变化 · unchanged |
| 环境变量名 · Environment variable names | `BSK_HOME` | `BSK_INSTALL_DIR`, `BSK_VERSION`, `HOME`, `USERPROFILE` | + `BSK_INSTALL_DIR`, `BSK_VERSION`, `HOME`, `USERPROFILE`；− `BSK_HOME` |

包内文件 · Package files：新增 19、删除 1、修改 13、未变 2 · added, removed, changed, unchanged

|  | 文件 · File | 0.4.2 | 本版本 · this version |
|---|---|---|---|
| + | `AGENT_INSTALL.md` | — | 9 KiB |
| + | `bin/install-bsk.mjs` | — | 11 KiB |
| + | `install.ps1` | — | 11 KiB |
| + | `install.sh` | — | 6 KiB |
| + | `lib/daemon.d.mts` | — | 4 KiB |
| + | `lib/daemon.mjs` | — | 14 KiB |
| + | `lib/env.d.mts` | — | 1 KiB |
| + | `lib/env.mjs` | — | 6 KiB |
| + | `lib/skill-content.generated.d.mts` | — | 4 KiB |
| + | `lib/skill-content.generated.mjs` | — | 4 KiB |
| + | `lib/skill.d.mts` | — | 1 KiB |
| + | `lib/skill.mjs` | — | 5 KiB |
| + | `lib/version.d.mts` | — | 3 KiB |
| + | `lib/version.mjs` | — | 6 KiB |
| + | `skill/references/environment.md` | — | 8 KiB |
| + | `skill/references/extraction.md` | — | 5 KiB |
| + | `skill/references/files.md` | — | 1 KiB |
| + | `skill/references/recipes.md` | — | 3 KiB |
| + | `skill/references/step-and-cache.md` | — | 15 KiB |
| − | `lib/client.cjs` | 198 KiB | — |
| ~ | `README.md` | 21 KiB | 6 KiB |
| ~ | `lib/index.d.mts` | 20 KiB | 2 KiB |
| ~ | `lib/index.mjs` | 244 KiB | 5 KiB |
| ~ | `package.json` | 4 KiB | 2 KiB |
| ~ | `skill/SKILL.md` | 4 KiB | 3 KiB |
| ~ | `skill/references/cooperation.md` | 8 KiB | 11 KiB |
| ~ | `skill/references/debugging.md` | 7 KiB | 9 KiB |
| ~ | `skill/references/help-and-recovery.md` | 3 KiB | 6 KiB |
| ~ | `skill/references/interaction-details.md` | 6 KiB | 18 KiB |
| ~ | `skill/references/native-dialogs.md` | 2 KiB | 2 KiB |
| ~ | `skill/references/screenshots-and-canvas.md` | 1 KiB | 3 KiB |
| ~ | `skill/references/tabs-and-profiles.md` | 3 KiB | 7 KiB |
| ~ | `skill/references/video.md` | 5 KiB | 4 KiB |
