# dsh-context 0.101.2

本地候选 · 2026-12-28 · 未发布

使用 RC.1 桌面打包目录中的真实插件管理器安装，并以相同的隔离配置重新启动。两次启动均观察到 ACTIVE。未使用业务账号。
暂缓纳入默认索引，等待时限及行为复核。

Metadata requests and configuration reads need review. This candidate stays out of the default catalog pending policy review. No real account or balance query.

Static inspection and isolated runtime evidence are stored in the adjacent JSON. The static scan skipped its built-in trial. The separate Desktop trial records the exact version and state under `compositionTest`.

## 一、包信息 · Package facts

| 项目 · Item | 值 · Value |
|---|---|
| 版本 · Version | 0.101.2（发布 · published 2026-12-28 07:49 UTC；npm latest 0.101.2；共 194 个版本，近 30 天 23 个 · versions, last 30 days） |
| integrity | `sha512-cZPxPcK1G1pu0R48eflM6HoIXRLF1iPESX7mpLVxLk1dx92iXyxm8bMR4OR5yJXwRnKVjmGXZfUluDX9YxwSKg==` |
| 弃用 · Deprecated | 否 · no |
| 许可证 · License | Apache-2.0（OSI ✅；包内文件 · files: LICENSE） |
| 构建来源 · Provenance | https://github.com/bowenliang123/dsh-context refs/tags/v0.101.2，commit `f784e60ecfc0`（.github/workflows/release.yml） |
| DSH 声明 · DSH requirements | engines.dsh >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 \|\| >=0.2.2-rc.1 \|\| >=0.3.0-rc.5 \|\| >=0.4.0-rc.1; peers dsh-client-ui-primitives >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 \|\| >=0.2.2-rc.1 \|\| >=0.3.0-rc.5 \|\| >=0.4.0-rc.1, dsh-session >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 \|\| >=0.2.2-rc.1 \|\| >=0.3.0-rc.5 \|\| >=0.4.0-rc.1 |
| 兼容 0.4.0-rc.1 · Compatible | 发现页 · Discover ✅；安装检查 · install check ✅ |
| bundle | ✅ |
| 安装脚本 · Install scripts | 包 · package: 无 · none；依赖树 · tree: 无 · none |
| 体量 · Size | 解包 · unpacked 2.16 MiB，22 个文件 · files；tarball 588 KiB |
| 依赖 · Dependencies | zod@^4.6.6（解析后共 1 个包 · resolved packages；非 OSI 许可 · licenses outside the list: 无 · none） |
| 其他 peer · Other peers | react ^18.3.1 \|\| ^19.3.1, react-dom ^18.3.1 \|\| ^19.3.1 |
| 仓库 · Repository | https://github.com/bowenliang123/dsh-context |
| 问题反馈 · Issues | https://github.com/bowenliang123/dsh-context/issues |
| npm 维护者 · Maintainers | bowenliang123 |

## 二、代码线索（静态扫描，需读代码确认）· Code hints (static scan; confirm by reading the code)

| 类别 · Category | 匹配的文件 · Files |
|---|---|
| 子进程 · Child processes | — |
| 网络调用 · Network calls | `lib/client.js`, `lib/index.js` |
| 写文件 · File writes | `lib/client.js`, `lib/index.js` |
| 修改 DSH 配置或安装 · DSH config writes / installs | — |
| 读取 DSH 设置 · Settings reads | `lib/index.js` |
| 凭据与密钥 · Credentials and keys | `lib/index.js` |
| 环境变量 · Environment variables | `lib/index.js` |
| 动态代码 · Dynamic code | `lib/index.js` |
| 自我更新线索 · Self-update hints | `lib/client.js`, `lib/index.js` |
| 遥测线索 · Telemetry hints | — |

代码中出现的主机（链接也算，需判断是否真的会连接）· Hosts mentioned in code (links included; judge which are contacted):

| 主机 · Host | 出现位置 · Where |
|---|---|
| `api.deepseek.com` | `lib/index.js` |
| `cdn.jsdelivr.net` | `lib/index.js` |
| `cdn.simpleicons.org` | `lib/client.js`, `lib/index.js` |
| `models.dev` | `lib/client.js`, `lib/index.js` |
| `platform.deepseek.com` | `lib/client.js`, `lib/index.js` |
| `raw.githubusercontent.com` | `lib/client.js`, `lib/index.js` |
| `registry.npmjs.org` | `lib/index.js` |
| `registry.npmmirror.com` | `lib/index.js` |
| `www.deepseek.com` | `lib/client.js` |

环境变量名 · Environment variable names：—

查看某条线索的原文 · Read a hint in context：`npm run inspect -- dsh-context@0.101.2 --grep "<pattern>"`

## 三、与 0.78.1 相比 · Changes since 0.78.1

需要重点看的变化 · Changes to look at：**DSH 声明 · engines / peers**，**直接依赖 · Dependencies**，**解包大小 · Unpacked size**，**代码中的主机 · Hosts in code**，**线索：动态代码 · Dynamic code**，**线索：自我更新线索 · Self-update hints**

| 项目 · Item | 0.78.1 | 本版本 · this version | 变化 · Change |
|---|---|---|---|
| 许可证 · License | Apache-2.0 (LICENSE) | Apache-2.0 (LICENSE) | 无变化 · unchanged |
| 构建来源 · Provenance | bowenliang123/dsh-context refs/tags/v0.78.1 4e60c91 | bowenliang123/dsh-context refs/tags/v0.101.2 f784e60 | 新 tag/commit，仓库与工作流相同 · new tag/commit, same repository and workflow |
| DSH 声明 · engines / peers | engines.dsh >=0.2.0-rc.2 \|\| >=0.2.1-rc.2; peers dsh-client-ui-primitives >=0.2.0-rc.2 \|\| >=0.2.1-rc.2, dsh-session >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 | engines.dsh >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 \|\| >=0.2.2-rc.1 \|\| >=0.3.0-rc.5 \|\| >=0.4.0-rc.1; peers dsh-client-ui-primitives >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 \|\| >=0.2.2-rc.1 \|\| >=0.3.0-rc.5 \|\| >=0.4.0-rc.1, dsh-session >=0.2.0-rc.2 \|\| >=0.2.1-rc.2 \|\| >=0.2.2-rc.1 \|\| >=0.3.0-rc.5 \|\| >=0.4.0-rc.1 | 有变化 · changed |
| 兼容 0.4.0-rc.1 · Compatible | 发现 ✅ 安装 ✅ | 发现 ✅ 安装 ✅ | 无变化 · unchanged |
| 安装脚本 · Install scripts | — | — | 无变化 · unchanged |
| 直接依赖 · Dependencies | `zod@^4.6.7` | `zod@^4.6.6` | + `zod@^4.6.6`；− `zod@^4.6.7` |
| 依赖树中有安装脚本的包 · Tree packages with install scripts | — | — | 无变化 · unchanged |
| 依赖树中非 OSI 许可 · Tree licenses outside the list | — | — | 无变化 · unchanged |
| 解包大小 · Unpacked size | 755 KiB, 10 files | 2.16 MiB, 22 files | +192.9%, +12 files |
| 代码中的主机 · Hosts in code | `api.deepseek.com`, `models.dev`, `platform.deepseek.com`, `registry.npmjs.org`, `registry.npmmirror.com`, `www.deepseek.com` | `api.deepseek.com`, `cdn.jsdelivr.net`, `cdn.simpleicons.org`, `models.dev`, `platform.deepseek.com`, `raw.githubusercontent.com`, `registry.npmjs.org`, `registry.npmmirror.com`, … +1 | + `cdn.jsdelivr.net`, `cdn.simpleicons.org`, `raw.githubusercontent.com` |
| 线索：子进程 · Child processes | — | — | 无变化 · unchanged |
| 线索：网络调用 · Network calls | `lib/client.js`, `lib/index.js` | `lib/client.js`, `lib/index.js` | 无变化 · unchanged |
| 线索：写文件 · File writes | `lib/client.js`, `lib/index.js` | `lib/client.js`, `lib/index.js` | 无变化 · unchanged |
| 线索：修改 DSH 配置或安装 · DSH config writes / installs | — | — | 无变化 · unchanged |
| 线索：读取 DSH 设置 · Settings reads | `lib/index.js` | `lib/index.js` | 无变化 · unchanged |
| 线索：凭据与密钥 · Credentials and keys | `lib/index.js` | `lib/index.js` | 无变化 · unchanged |
| 线索：环境变量 · Environment variables | — | `lib/index.js` | + `lib/index.js` |
| 线索：动态代码 · Dynamic code | — | `lib/index.js` | + `lib/index.js` |
| 线索：自我更新线索 · Self-update hints | `lib/client.js` | `lib/client.js`, `lib/index.js` | + `lib/index.js` |
| 线索：遥测线索 · Telemetry hints | — | — | 无变化 · unchanged |
| 环境变量名 · Environment variable names | — | — | 无变化 · unchanged |

源码对比 · Source diff：https://github.com/bowenliang123/dsh-context/compare/4e60c910842c...f784e60ecfc0

包内文件 · Package files：新增 13、删除 1、修改 6、未变 3 · added, removed, changed, unchanged

|  | 文件 · File | 0.78.1 | 本版本 · this version |
|---|---|---|---|
| + | `README_de.md` | — | 46 KiB |
| + | `README_en.md` | — | 40 KiB |
| + | `README_es.md` | — | 47 KiB |
| + | `README_fr.md` | — | 49 KiB |
| + | `README_ja.md` | — | 50 KiB |
| + | `README_pt.md` | — | 46 KiB |
| + | `README_ru.md` | — | 63 KiB |
| + | `locale/de.json` | — | 0 KiB |
| + | `locale/es.json` | — | 1 KiB |
| + | `locale/fr.json` | — | 1 KiB |
| + | `locale/ja.json` | — | 1 KiB |
| + | `locale/pt.json` | — | 1 KiB |
| + | `locale/ru.json` | — | 1 KiB |
| − | `lib/index.d.ts` | 33 KiB | — |
| ~ | `README.md` | 22 KiB | 37 KiB |
| ~ | `lib/client.js` | 594 KiB | 1.52 MiB |
| ~ | `lib/index.js` | 87 KiB | 259 KiB |
| ~ | `locale/en.json` | 0 KiB | 0 KiB |
| ~ | `locale/zh.json` | 0 KiB | 0 KiB |
| ~ | `package.json` | 5 KiB | 5 KiB |
