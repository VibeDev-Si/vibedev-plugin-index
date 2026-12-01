# VibeDev 精选插件索引 · VibeDev Curated Plugin Index

[中文](#中文) | [English](#english)

索引地址 / Index URL：**https://vibedev-si.github.io/vibedev-plugin-index/index.json**

---

## 中文

### 这是什么

这是 VibeDev 维护的社区插件索引：一个 [DSH 插件市场索引（format 1）](#索引格式) JSON 文件，由本仓库的 `plugins.yml` 生成，经 GitHub Actions 发布到 GitHub Pages。它只列出 **VibeDev 审核过的精确版本**：某个插件发布新版本时，新版本不会自动出现在索引里，必须有人按下面的清单审核，并在 `plugins.yml` 里记录版本号和 npm integrity 之后才会上架。

插件仍然是第三方代码。审核降低风险，但不是安全担保；索引本身也没有签名，所以只通过 https 发布。

### VibeDev 怎么使用它

VibeDev 使用上游 DeepSeek Harness 自带的插件市场：Host 端服务 `@deepseek-ai/dsh-plugin-market` 加上「插件」页的「发现」标签 `@deepseek-ai/dsh-client-ui-plugin-market`。

- **索引源**：市场服务读取 `plugin-market` 行的 `indexes` 配置（URL 列表，按 profile 保存；用户在「发现 → 管理索引源」里增删时写入 profile 的 `cordis.patch.yml`）。上游默认不配置任何源；VibeDev 计划把本索引设为默认源（尚未启用）。
- **读取规则**：Host 端用 `fetch` 读取，**拒绝重定向**（所以要配置最终 URL），超时 15 秒，正文上限 128 MiB，在独立 Worker 里按严格 UTF-8 + JSON + format 1 校验，成功结果缓存 10 分钟；任一字段违规则整个索引被拒绝，只影响这一个源。多个源分别浏览，不合并。
- **展示**：发现页的卡片显示图标、标题、标签、一行描述、默认版本、作者和发布日期；可按分类、标签筛选，支持中英文模糊搜索。默认版本是与当前 DSH 兼容的最高正式版。
- **安装**：卡片上的「安装」先显示来源和信任提示，再打开「插件」页自己的安装对话框，执行 `pluginManager.installBundle("<name>@<version>")`。安装前 DSH 会按包内 manifest 再检查一次兼容性（`engines.dsh`，没有时看 `@deepseek-ai/dsh-*` peer），pnpm 11 会拦下依赖的构建脚本并请用户批准。上游目前没有「升级」动作，升级要先卸载再安装。
- 在 VibeDev 正式内置之前，可以手动试用：插件 → 更多 → 实验性插件 → 打开「自定义插件市场」，再在「发现」里添加上面的索引地址。

### 收录标准

一个版本要同时满足以下条件，`npm run validate` 会自动检查其中能机器判断的部分：

1. **开源许可**：`package.json` 的 `license` 是 OSI 批准的 SPDX 许可证（见 `scripts/lib/manifest.mjs` 的列表），且与审核记录一致；包内应附带许可证文本（缺失会警告，需在记录中说明）。
2. **发布在 npm**：来自 registry.npmjs.org，并声明 `dsh.bundle`（可安装的 DSH bundle）。不收录 Git、tarball 或私有源。
3. **精确版本**：每个版本单独审核，记录版本号和 npm 的 `dist.integrity`（sha512）。不接受范围（`^1.0.0`）或标签（`latest`）。
4. **兼容当前 VibeDev 的 DSH 版本**（`plugins.yml` 的 `target.dsh`，现在是 `0.2.3-alpha.2`）：发现页的兼容判断和安装时的检查都必须通过。目标版本装不上的版本，只要能装在它审核记录 `testedOn` 列出的某个 DSH 版本上，也可以收录：这样同一个插件可以同时列出面向上一版和下一版 DSH 的版本（例如官方连接器把 dsh-* peer 精确固定在各自的 DSH 版本），发现页只在装得上的 DSH 上提供各个版本。完全没有 DSH 声明（无 `engines.dsh`、无 dsh peer）的包，必须由审核人在目标版本上实际运行过（`testedOn`）；也可以在条目上写 `dshGuard: true`，构建时给每个版本加上 `engines.dsh: ">=<testedOn 中最低的版本> <下一个次版本>-0"`，只在审核过的 DSH 版本起提供（例如 peer 了 `@deepseek-ai/cordis`、但不声明 DSH 要求的 MCP 连接器）。
5. **行为已声明**：网络（访问哪些主机；`*` 表示用户或 Agent 选择的网站，例如它驱动的浏览器）、文件（none/read/write）、DSH 配置（none/read/write）、子进程（启动哪些程序）都写进审核记录；构建时据此给条目加上「联网」「运行外部程序」「写入文件」「修改 DSH 配置」「安装脚本」标签。遥测必须写明，默认开启的第三方遥测要产品负责人批准。
6. **没有未经审核的安装脚本**：包自身的 `preinstall`/`install`/`postinstall` 和 `binding.gyp` 必须逐项记录在 `installScripts`，否则校验失败；依赖树里的安装脚本用 `npm run inspect -- <name>@<version> --deps` 检查。
7. **体量限制**：解包后不超过 20 MiB（`policy.maxUnpackedBytes`），超出时必须写 `sizeException` 说明理由；依赖越少越好。
8. **维护者可联系且有响应**：记录 issue 地址或邮箱；仓库未归档，最近 90 天有提交或 issue 回复。安全问题报告 7 天内无回应的，可以先下架。
9. **其他**：不自我更新、不修改其他插件或 VibeDev 内置插件、不在运行时下载并执行未审核的代码；不与 VibeDev 内置功能重复。

### 新增收录 / 更新版本

从申请到用户看到一共六步，不需要发布 VibeDev 桌面版。

1. **审核**：在本地运行一条命令。

   ```sh
   npm run review -- <name>@<version> --dsh <已构建的 DSH 检出>
   # 更新已收录的插件时，会自动与最新收录的版本对比；也可以用 --previous <版本> 指定
   ```

   它会依次完成：
   - 静态检查：tarball、provenance、依赖树、代码线索；
   - 安装试用：在临时 profile 里用 `installBundle` 安装并重启，记录子进程、外连、凭据读取和注册项；
   - 写出审核记录 `reviews/<name>@<version>.md`（中文在前）和对应的 `.json`。

   记录末尾是 `plugins.yml` 草稿：新插件给出整段条目；新版本给出一条 `versions` 记录，并沿用上一版本的审核判断。
2. **判断**：阅读记录（更新时主要看「与 X 相比」一节），填写 TODO：结论、风险提示和显示文字。把草稿粘进 `plugins.yml`，运行 `npm run validate`；只要还有 TODO，校验就不会通过。
3. **PR**：提交 `plugins.yml` 和 `reviews/` 下的记录，开 PR。`main` 受保护，只能通过 PR 合并，并且 Validate 检查必须通过。
4. **合并**：Pages 工作流会自动构建并发布 `index.json`，大约 1–2 分钟。
5. **镜像**：运行 `npm run mirror -- --ssh … --identity … --known-hosts … --apply`，同步到 `https://download.vibedev.studio/plugin-index/index.json`，详见下文「镜像到 VibeDev 下载服务器」。
6. **生效**：DSH 读取索引后会缓存 10 分钟，之后「发现」页就会显示新插件或新版本；点刷新按钮会立即重新读取。已安装旧版本的用户会看到「有更新」。前提是 VibeDev 已把本索引设为默认源（计划中），或者用户已手动添加。

下架只需第 3–6 步：在 `plugins.yml` 里删除对应版本或整个插件即可。

### 审核清单

审核人对每个版本逐项完成，并把结果写进 PR：

- [ ] 运行 `npm run review -- <name>@<version> --dsh <DSH 检出>`，把 `reviews/` 下生成的记录一起提交。记录包含许可证、兼容性、安装脚本、体量、依赖树、代码线索和安装试用结果。
- [ ] 许可证是 OSI 许可证，与仓库和包内 LICENSE 一致。
- [ ] `dsh.bundle` 存在；`engines.dsh`（或 dsh peers）允许 `target.dsh`，或者允许 `testedOn` 里的某个 DSH 版本。
- [ ] 包和依赖树都没有未审核的安装脚本。
- [ ] 体量与依赖数合理。
- [ ] 阅读代码（不只看扫描结果），确认网络主机、文件读写、DSH 配置写入、子进程、环境变量和凭据读取、`eval`/动态代码、遥测。
- [ ] 在 VibeDev（目标 DSH 版本）里实际安装、启用、使用主要功能、停用、卸载：无报错，不改动无关配置，卸载后无残留进程。
- [ ] 维护者联系方式可用，项目仍在维护。
- [ ] 在 `plugins.yml` 写完整审核记录：`reviewer`、`date`、`license`、`testedOn`、`capabilities`、`installScripts`、`notes`（必要时 `sizeException`）。
- [ ] `npm run validate` 通过，PR 的 Validate 检查通过后合并。目前只有一位维护者，所以不要求批准；有第二位维护者后，改为要求 1 个批准。

### 如何提交或申请更新

- **申请收录**：用 [收录申请](../../issues/new?template=plugin-request.yml) 表单，或直接提 PR（使用 PR 模板，按上面的清单填写）。
- **申请新版本**：用 [版本更新](../../issues/new?template=version-update.yml) 表单，或提 PR 在该插件的 `versions` 里加一条新记录。
- **报告问题 / 申请下架**：用 [问题报告](../../issues/new?template=problem-report.yml)；安全漏洞请走仓库的 Security → Report a vulnerability 私下报告。
- PR 上的 CI 会运行单元测试、校验正式清单、用真实 npm 数据跑一遍构建，并确认两个故意写错的清单会被拒绝。

### 上游发布新版本时

- **第三方插件默认不自动收录。** 索引只包含 `plugins.yml` 里的版本，发现页安装的永远是记录过的 `name@version`。例外是第一方插件和显式开启 `autoFollow` 的第三方插件，见下面两节。
- 每天（02:17 UTC）定时任务运行 `scripts/check-updates.mjs`，把收录插件比已审核版本更新的版本列成表（发布时间、`engines.dsh`、与目标 DSH 是否兼容、安装脚本、体量、许可证），新建或更新一个带 `upstream-release` 标签的 issue；没有待审版本时关闭它。
- 审核人运行 `npm run review -- <name>@<新版本>`，它会自动与最新收录的版本对比，通常只需要看「变化」一节。然后在 PR 里加上新版本（旧版本可以保留或删除），合并后 Pages 自动重新发布。已安装旧版本的用户会在发现页看到「有更新」。
- **紧急下架**：删除对应版本（或整个插件）并合并，Pages 几分钟内更新；客户端最多缓存 10 分钟。已经安装的副本不会被自动卸载，需要在 issue 和发布说明里通知用户。

### 第一方插件的自动跟随

VibeDev 自己的插件可以在 `plugins.yml` 里标 `autoPublish: true`（目前是 `@vibedev-si/dsh-remote`、`@vibedev-si/dsh-media-viewer`
和 `dsh-film`）。清单顶部的 `firstParty` 写明谁是第一方：VibeDev 发布用的 npm 账号（`npmPublishers`）
和源码仓库所属的 GitHub 组织（`repositoryOwner`）。新版本要由这些账号发布，或经 GitHub 可信发布（OIDC）发布——npm 会在版本上记下
`_npmUser.trustedPublisher`，而可信发布只有包维护者能配置；同时全部 npm 维护者都必须是这些账号，仓库必须属于该组织。

Auto-publish 有两个触发来源：下载服务器每 10 分钟对比 npm 与已发布的索引，发现新稳定版就立即触发一次（见「镜像到 VibeDev 下载服务器」），
新版本通常半小时内出现在发现页；GitHub 上的每小时定时运行作为兜底（GitHub 的定时触发常常晚几个小时，有时直接跳过）。
它运行 `node scripts/auto-publish.mjs --apply`，把通过自动收录规则的新稳定版写进 `plugins.yml`（只插入新条目，
文件其余部分逐字节不变）并生成审核记录，然后不需要人工就把它发布出去：

1. 推送 `auto/publish` 分支，开（或复用）它的 PR；
2. 等待这个 PR 自己的 Validate 运行，它报告分支保护要求的 `validate` 检查；机器人算首次贡献者，GitHub 会先暂停这次运行等待批准，任务会批准它；如果 GitHub 没有启动运行，就在该分支上手动触发 Validate，它在同一提交上报告同一个检查；
3. Validate 通过后合并这个提交；
4. 部署 Pages：用 `GITHUB_TOKEN` 合并不会触发 `push` 工作流，所以显式触发 `pages.yml`；
5. 下载服务器上的定时同步在 10 分钟内把新索引复制到 `download.vibedev.studio`（见「镜像到 VibeDev 下载服务器」），客户端最多再缓存 10 分钟。

开 PR 需要组织和仓库两级 Settings → Actions → General 里的 **Allow GitHub Actions to create and approve pull requests** 都已开启。

自动收录不是"免检"：新版本必须通过 `npm run validate` 的全部规则（npm integrity、bundle、OSI 许可证、安装脚本、体量、
DSH 兼容）。第一方插件取 npm 上 `latest` 指向的版本，并且：

- 必须由 `firstParty.npmPublishers` 里的账号发布，npm 上的全部维护者都在其中，`repository` 属于 `firstParty.repositoryOwner`；
- 会访问**新的主机**或启动**新的程序**时拒绝收录；
- 超过体量上限的包只能沿用最近一个人工审核版本的 `sizeException`，且解包体量不超过该版本的 125%。

被拒绝的版本不会挡住其他插件的新版本：任务照常发布通过的部分，把被拒的版本和原因写进唯一一个带 `auto-publish-refused`
标签的 issue（每次运行都更新，没有被拒版本时自动关闭），这些版本等人工审核。只有读不到 npm 或 tarball、或者清单本身校验失败时，任务才以失败结束。
代码审阅发生在插件仓库的 PR 里；行为声明沿用上一版，必要时人工更新 `capabilities`。

注意：公开仓库 60 天没有新提交时，GitHub 会停用定时工作流。下载服务器的触发器在触发前会把因此停用的 Auto-publish 重新启用；
被人手动停用的不会自动启用。

### 第三方插件的受控自动跟随

第三方插件可以在 `plugins.yml` 里写一个 `autoFollow` 块，让新版本在满足下面全部条件时自动收录，其余版本照常等人工审核：

- **更新范围**：与最近一次人工审核的版本相比，`updates: patch` 只收同一主、次版本号的补丁版本；`updates: minor` 收同一主版本号的版本。主版本号变化总要人工审核。
- **等待期**：在 npm 上发布满 `policy.autoFollowWaitHours` 小时（现在是 72，与 npm 允许作者撤回版本的时限相同）且没有弃用。等待期内的版本由之后的运行再看；如果作者发版比等待期还勤，取已满等待期的最高版本。
- **发布身份**：npm 上全部维护者都在 `autoFollow.npmMaintainers` 里；写了 `npmPublishers` 时，发布账号必须在其中；写了 `provenance` 时，版本必须带 npm provenance，并且来自声明的仓库和发布工作流。
- **行为不扩大**：与最近一次人工审核的版本相比，代码中没有新的主机、新的环境变量名、新的代码线索类别（子进程、凭据、动态代码、遥测等），没有新的直接依赖或依赖树中的新包，没有安装脚本，许可证不变。
- **全部机器检查**：与人工收录相同；体量规则与第一方相同。

自动收录的条目沿用人工审核版本的 `capabilities`、`installScripts`、`testedOn` 和风险提示，审核记录写明发布身份、等待期和对比的基线，并注明没有做安装试用。
人工审核并收录一个新版本后，之后的新版本就以它为对比基线。

静态检查看不出所有新能力：例如 BrowserSkill 0.4.0 新增了在网页中运行脚本、上传和下载文件，扫描结果却没有变化。所以开启前，
风险提示要写清插件在这些限制内可能做的事；新能力常随次版本出现的插件用 `updates: patch`。目前开启的：

| 插件 | 规则 | 理由 |
|---|---|---|
| `@wxg-prc-cpg/browser-skill-dsh-plugin` | `updates: patch`；维护者与发布账号 `wxg-prc-cpg` | 新能力随次版本出现（0.3 → 0.4）；没有 npm provenance |
| `dsh-context` | `updates: minor`；维护者 `bowenliang123`；provenance 来自 `github.com/bowenliang123/dsh-context` 的 `.github/workflows/release.yml` | 几乎每天发一个次版本；每个版本都由作者仓库的发布工作流构建 |

不再自动跟随时删除 `autoFollow` 块即可。

### 仓库结构与命令

```text
plugins.yml                 收录清单（唯一的数据来源）
CANDIDATES.md               候选插件与审核结论
reviews/                    每个审核过的版本一份记录：<name>@<version>.md（中文在前）和 .json
scripts/review.mjs          一条命令完成审核：静态检查、安装试用、记录与 plugins.yml 草稿
scripts/build.mjs           生成 dist/index.json、dist/icons/、dist/index.html
scripts/validate.mjs        校验清单、npm 事实与生成的索引
scripts/check-updates.mjs   每天的上游新版本报告
scripts/auto-publish.mjs    第一方插件与开启 autoFollow 的第三方插件的自动收录（每小时）
scripts/inspect.mjs         审核辅助：一个版本的事实与 plugins.yml 片段（--grep 查看代码出处）
scripts/mirror.mjs          把 dist/ 发布到 VibeDev 下载服务器（默认只演练）
scripts/lib/                共用模块（部分改编自 DSH 参考生成器，见 NOTICE.md）
server/                     下载服务器上的定时任务：镜像同步、新版本触发器及其 systemd 单元与测试
test/*.test.mjs             离线单元测试
test/fixtures/              e2e 测试清单与两个故意写错的清单
test/dsh-composition/       用 DSH 源码检出做真实组合测试：market-list.mjs（读索引）、install-trial.mjs（安装试用）
.github/                    CI、Pages 发布、每天的上游检查、每小时的第一方收录、issue 与 PR 模板
```

```sh
npm ci                                   # 依赖已锁定精确版本；.npmrc 禁止执行安装脚本
npm test                                 # 离线单元测试
npm run validate                         # 校验 plugins.yml（需要访问 npm）
npm run build                            # 生成 dist/
npm run review -- dsh-context@0.73.3 --dsh <已构建的 DSH 检出>   # 审核一个版本，见上文
npm run inspect -- dsh-context@0.73.2 --grep "user/balance"   # 查看某条代码线索的原文
npm run check-updates
node test/dsh-composition/market-list.mjs --dsh <已构建的 DSH 检出> --dist .cache/e2e-dist
node test/dsh-composition/install-trial.mjs --dsh <已构建的 DSH 检出> --pnpm <pnpm.mjs> --out report.json <name@version>...
```

`install-trial.mjs` 在临时 DSH_HOME、用户目录、APPDATA、TEMP 和 pnpm 仓库里启动 DSH 的 `web` profile，用 `pluginManager.installBundle` 安装精确版本（与「发现」页安装相同的路径），再重启一次。它记录以下内容：

- 每个条目的状态，以及注册的工具、技能和路由；
- 启动的子进程、`fetch` 调用和凭据读取；
- 经本地代理的每个外连：代理只放行 npm registry，其余一律拒绝并记录；
- 写入的文件，以及 profile 补丁中的行；
- 在 Windows 上，每隔几秒采样一次整个进程树的监听端口、绕过代理的直接外连和进程；最后一次停止后仍在运行的进程会被记录并结束。

`npm run review` 会把下面这些选项原样传给试用：

| 选项 | 作用 |
|---|---|
| `--call "METHOD /path"` | 安装后调用一次插件注册的路由。 |
| `--invoke <服务>.<方法>` | 安装后无参数调用一次插件提供的服务方法，例如界面第一次使用时会调用的启动动作。 |
| `--approve-builds <包名>` | 安装因依赖的构建脚本待批准而停止时，模拟用户在「插件」页点击「允许这些脚本并重试」。 |
| `--extra-start-env KEY=VALUE`、`--extra-start-reset <DSH_HOME 下的路径>` | 先删除指定文件，再带额外的环境变量启动第三次，例如删除遥测状态后带 `DO_NOT_TRACK=1` 启动，检查开关是否生效。 |

需要 Node.js 22.12 或更高版本。依赖只有 4 个，全部锁定精确版本：`@deepseek-ai/dsh-plugin-market-index`（与 DSH 自己使用的 format 1 校验器相同，版本与 `target.dsh` 一致）、`semver`、`yaml`、`resolve.exports`。

### 镜像到 VibeDev 下载服务器

GitHub Pages 是源站；VibeDev 桌面端的「发现」页读取 `https://download.vibedev.studio/plugin-index/index.json`（站点根目录 `/data/vibedev-download/public`）。

**定时同步（日常使用）**：下载服务器上的 systemd 定时器每 10 分钟运行一次 `server/plugin-index-sync.sh`。它从 GitHub Pages 取 `index.json` 与 `index.html`，确认 `index.json` 是至少列出一个插件、版本都是精确版本的 format 1 索引；与当前版本相同就结束，否则写入新的版本目录，按下文与 `mirror.mjs` 相同的方式切换、经本机 Web 服务器回读验证（失败即切回）、清理。同步不使用任何凭据，GitHub 也不保存服务器凭据。安装或更新：

```sh
install -m 755 server/plugin-index-sync.sh /usr/local/sbin/vibedev-plugin-index-sync
install -m 644 server/vibedev-plugin-index-sync.service server/vibedev-plugin-index-sync.timer /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now vibedev-plugin-index-sync.timer
DRY_RUN=1 /usr/local/sbin/vibedev-plugin-index-sync     # 只下载和检查，不改动
systemctl start vibedev-plugin-index-sync.service        # 立即同步一次
journalctl -u vibedev-plugin-index-sync.service -n 20    # 查看结果
```

**新版本触发**：GitHub 的定时触发不可靠，所以下载服务器上还有一个 systemd 定时器，每 10 分钟运行一次 `server/plugin_index_trigger.py`。它读取 GitHub Pages 上的索引和每个已收录包在 npm 上的 `latest`；`latest` 是比索引所列版本都新的稳定版时，触发一次 Auto-publish（已有 Auto-publish 在排队或运行时下一轮再看）。同一个版本 6 小时内只触发一次，6 小时后仍未收录（例如被规则暂时拒绝）就再触发一次。哪些版本能收录仍由 `scripts/auto-publish.mjs` 决定。触发器以 systemd 临时用户运行，令牌由 systemd 交给它，它只能写自己的状态目录。

它需要一个 fine-grained 令牌：资源所有者 VibeDev-Si，只选本仓库，只给 Actions 读写权限（Metadata 只读由 GitHub 自动附带）。令牌存在服务器的 `/etc/vibedev/plugin-index-token`，仅 root 可读。每次运行都会用令牌读一次 GitHub，所以令牌过期或被撤销时，服务会在 10 分钟内显示失败（`systemctl --failed`），这期间新版本仍由每小时的定时运行收录，只是更慢。距离到期不足 30 天时日志里会出现提醒；换令牌只需改写这个文件，不用重启服务。安装或更新：

```sh
install -m 755 server/plugin_index_trigger.py /usr/local/sbin/vibedev-plugin-index-trigger
install -m 644 server/vibedev-plugin-index-trigger.service server/vibedev-plugin-index-trigger.timer /etc/systemd/system/
install -d -m 700 /etc/vibedev
(umask 077; cat > /etc/vibedev/plugin-index-token)       # 粘贴令牌，按 Ctrl-D 结束
systemctl daemon-reload
systemctl enable --now vibedev-plugin-index-trigger.timer
journalctl -u vibedev-plugin-index-trigger.service -n 20 # 查看结果
```

**手动发布**：`scripts/mirror.mjs` 把本地构建的 `dist/` 直接发布到下载服务器。定时同步以 GitHub Pages 为准，下一次运行会把镜像改回 Pages 上的内容；紧急下架时请同时把改动合并到 main（Pages 随之重新发布），或者先运行 `systemctl stop vibedev-plugin-index-sync.timer` 暂停定时同步。

```sh
npm run build
# 默认只演练：列出文件、远端路径和每一条命令，不做任何改动
node scripts/mirror.mjs --ssh deploy@<server> --identity <私钥> --known-hosts <known_hosts 文件>
# 确认无误后真正发布
node scripts/mirror.mjs --ssh deploy@<server> --identity <私钥> --known-hosts <known_hosts 文件> --apply
```

- **连接**：ssh 固定使用 `BatchMode=yes`、`StrictHostKeyChecking=yes`、给定的 known_hosts 和 `IdentitiesOnly=yes`，不会自动信任新主机。
- **上传**：发布前先确认 `dist/index.json` 是合法的 format 1。`dist/` 以 tar 流经 ssh 上传到 `plugin-index.releases/<id>.staging`，然后在服务器上逐个文件核对 sha256。
- **切换**：把暂存目录改名为正式版本目录，再用一次原子重命名把符号链接 `plugin-index` 指向它。如果已有的 `plugin-index` 不是符号链接，脚本在改动任何东西之前就停止。
- **验证**：通过 HTTPS 取公开地址，不跟随重定向，要求 HTTP 200、`application/json`，且字节与 `dist/index.json` 完全一致。验证失败时自动切回上一个版本。
- **清理**：只在 `plugin-index.releases/` 里保留最近 `--keep` 个版本（默认 5），站点根目录下其他内容一概不碰。
- **服务器要求**：POSIX shell、GNU coreutils（`mv -T`、`ln -sfn`、`sha256sum`）和 tar。Web 服务器要能跟随该符号链接，并对这个 URL 直接返回 200：DSH 读取索引时拒绝重定向。

### 索引格式

输出完全遵循 DSH format 1，并在写出前用 `@deepseek-ai/dsh-plugin-market-index` 校验：根字段 `format`、`title`、`description`、`metadata.categories`、`metadata.labels`、`plugins`；每个插件有 `name`、`title`、`description`、`icon`、`author`、`homepage`、`repository`、`metadata`（`category`、`labels`、`keywords`）、`dist-tags.latest`、`versions`（`version`、`publishTimestamp`、`source: {type: npm}`、`engines.dsh`）。展示字段取自**最高的已审核版本**的 tarball，可在 `plugins.yml` 用 `display` 覆盖标题和描述。图标不超过 16 KiB 时内嵌为 `data:` URL，更大的发布在 `icons/` 并用相对路径引用，所以整个 `dist/` 可以原样放到镜像站。

### 许可

本仓库使用 [MIT](LICENSE) 许可。`scripts/lib/` 中改编自 DeepSeek Harness 参考生成器的代码保留其 MIT 版权声明，见 [NOTICE.md](NOTICE.md)。索引中转载的插件名称、描述和图标归各插件所有，按各自许可证使用。

---

## English

### What this is

The community plugin index maintained by VibeDev: one [DSH plugin market index (format 1)](#index-format) JSON file, generated from `plugins.yml` in this repository and published to GitHub Pages by GitHub Actions. It lists **only exact versions reviewed by VibeDev**. A plugin's new release never appears on its own; it is listed only after someone completes the review checklist below and records the version and its npm integrity in `plugins.yml`.

Plugins remain third-party code. Review lowers the risk but is not a security guarantee, and the index is unsigned, so it is served over https only.

### How VibeDev uses it

VibeDev uses the plugin market built into upstream DeepSeek Harness: the Host service `@deepseek-ai/dsh-plugin-market` and the Discover tab of the Plugins page, `@deepseek-ai/dsh-client-ui-plugin-market`.

- **Sources**: the service reads the `indexes` field of the `plugin-market` row, a per-profile list of URLs; editing sources in Discover writes the profile's `cordis.patch.yml`. Upstream configures no source; VibeDev plans to make this index its default source (not enabled yet).
- **Reading**: the Host fetches with redirects refused (configure the final URL), a 15 s deadline, and a 128 MiB body limit, then validates strict UTF-8, JSON, and format 1 in a Worker, and caches a good document for 10 minutes. Any violation rejects the whole index, affecting only that source. Several sources are browsed one at a time, never merged.
- **Display**: Discover cards show the icon, title, labels, a one-line description, the default version, author, and publish date, with category and label filters and fuzzy search in English and Chinese. The default version is the highest stable version compatible with the running DSH.
- **Install**: **Install** shows the source and a trust notice, then opens the Plugins install dialog, which runs `pluginManager.installBundle("<name>@<version>")`. DSH checks the installed manifest again (`engines.dsh`, else `@deepseek-ai/dsh-*` peers), and pnpm 11 blocks dependency build scripts until the user approves them. There is no upgrade action yet: uninstall, then install.
- Until VibeDev ships it as the default, try it by hand: Plugins → More → Experimental plugins → switch on **Custom plugin markets**, then add the index URL above in Discover.

### Inclusion criteria

A version must meet all of these; `npm run validate` checks the machine-checkable ones:

1. **Open-source license**: `package.json` `license` is an OSI-approved SPDX license (list in `scripts/lib/manifest.mjs`) and matches the review record; the package should ship its license text (a missing file is a warning to explain in the record).
2. **Published on npm** (registry.npmjs.org) and declares `dsh.bundle`. No Git, tarball, or private sources.
3. **Exact version**: each version is reviewed on its own and recorded with its npm `dist.integrity` (sha512). No ranges (`^1.0.0`) or tags (`latest`).
4. **Compatible with the DSH version VibeDev ships** (`target.dsh`, now `0.2.3-alpha.2`) in both the Discover check and the install-time check. A version the target refuses may still be listed when it installs on a DSH version its review lists in `testedOn`, so one plugin can carry releases for an older and a newer DSH side by side (the official connectors pin their dsh-* peers to one DSH version each); Discover offers each version only where it installs. A package with no DSH declaration at all must have been run on the target by the reviewer (`testedOn`), or its entry sets `dshGuard: true`: the build then lists each version with `engines.dsh: ">=<lowest testedOn version> <next minor>-0"`, so it is offered only from the DSH it was reviewed on (for example an MCP connector that peers `@deepseek-ai/cordis` without declaring a DSH requirement).
5. **Declared behavior**: network hosts (`*` for sites the user or the agent chooses, such as a browser it drives), file access (none/read/write), DSH configuration access (none/read/write), and programs started are recorded; the build turns them into the labels Uses the network, Runs programs, Writes files, Changes DSH settings, and Install scripts. Telemetry must be declared; third-party telemetry that is on by default needs the product owner's approval.
6. **No unreviewed install scripts**: `preinstall`/`install`/`postinstall` and `binding.gyp` must each be listed in `installScripts`, or validation fails; check the dependency tree with `npm run inspect -- <name>@<version> --deps`.
7. **Size**: at most 20 MiB unpacked (`policy.maxUnpackedBytes`) unless `sizeException` gives the reason; few dependencies.
8. **Responsive maintainer**: an issue tracker or e-mail is recorded; the repository is not archived and shows commits or issue replies within 90 days. A security report without an answer in 7 days can lead to removal.
9. **Other**: no self-updating, no changes to other or built-in plugins, no downloading and running unreviewed code at runtime, no duplicate of a VibeDev built-in feature.

### Adding a plugin or a new version

Six steps take a plugin from request to users; no VibeDev desktop release is needed.

1. **Review**: run one command, `npm run review -- <name>@<version> --dsh <built DSH checkout>`. A new version of a listed plugin is compared with the newest listed version automatically; `--previous <version>` picks another. The command:
   - runs the static inspection: tarball, provenance, dependency tree, and code hints;
   - runs an install trial: `installBundle` in a temporary profile, then a restart, recording child processes, outbound connections, credential reads, and registrations;
   - writes `reviews/<name>@<version>.md` (Chinese first) and `.json`.

   The record ends with a `plugins.yml` draft: a whole entry for a new plugin, or one `versions` item for a new version, which carries the previous version's reviewed capabilities forward.
2. **Decide**: read the record (for an update, mostly the "Changes since" section) and fill in the TODOs: verdict, risk notes, and display text. Paste the draft into `plugins.yml` and run `npm run validate`; it fails while any TODO remains.
3. **Pull request**: commit `plugins.yml` and the record under `reviews/`, and open a pull request. `main` is protected: changes land only through a pull request whose Validate check passed.
4. **Merge**: the Pages workflow builds and publishes `index.json` in about 1–2 minutes.
5. **Mirror**: run `npm run mirror -- --ssh … --identity … --known-hosts … --apply` to publish it at `https://download.vibedev.studio/plugin-index/index.json` (see Mirroring below).
6. **Live**: DSH caches an index for 10 minutes. After that, Discover shows the new plugin or version, and its refresh button rereads the index at once; users with an older version see **Update available**. This assumes VibeDev uses this index as its default source (planned) or the user has added it.

A removal needs only steps 3–6: delete the version or the whole plugin from `plugins.yml`.

### Review checklist

- [ ] Run `npm run review -- <name>@<version> --dsh <DSH checkout>` and commit the record it writes under `reviews/`. The record covers license, compatibility, install scripts, size, the dependency tree, code hints, and the install trial.
- [ ] License is OSI-approved and matches the repository and the packaged LICENSE.
- [ ] `dsh.bundle` exists; `engines.dsh` (or the dsh peers) admits `target.dsh`, or a DSH version in `testedOn`.
- [ ] No unreviewed install scripts in the package or its dependency tree.
- [ ] Size and dependency count are reasonable.
- [ ] Read the code, not only the scan: network hosts, file writes, DSH configuration writes, child processes, environment and credential reads, `eval`/dynamic code, telemetry.
- [ ] Install, enable, use, disable, and uninstall it in VibeDev on the target DSH: no errors, no unrelated configuration changes, no processes left behind.
- [ ] The maintainer contact works and the project is maintained.
- [ ] Write the complete review record in `plugins.yml`.
- [ ] `npm run validate` passes, and the PR's Validate check passes before merging. With a single maintainer no approval is required for now; once there is a second maintainer, require 1 approval.

### Submitting and requesting updates

- **New plugin**: the [plugin request](../../issues/new?template=plugin-request.yml) form, or a PR that follows the PR template.
- **New version**: the [version update](../../issues/new?template=version-update.yml) form, or a PR adding a `versions` record.
- **Problems and removal**: the [problem report](../../issues/new?template=problem-report.yml) form; report vulnerabilities privately through Security → Report a vulnerability.
- CI on a PR runs the unit tests, validates the production list, runs a full build against real npm data, and checks that two deliberately broken lists are rejected.

### When a listed plugin releases a new version

- **Third-party plugins are not taken automatically by default.** The index holds only the versions in `plugins.yml`; Discover installs exactly that `name@version`. First-party plugins and third-party plugins with an `autoFollow` block are covered in the next two sections.
- Every day (02:17 UTC) a scheduled workflow runs `scripts/check-updates.mjs`, lists versions newer than the newest reviewed one with their facts, and opens or updates one issue labelled `upstream-release`; it closes the issue when nothing is pending.
- A reviewer runs `npm run review -- <name>@<new version>`, which compares it with the newest listed version automatically, so usually only the "Changes since" section needs reading. The reviewer then adds the version in a PR, keeping or dropping older versions. Merging redeploys Pages, and users with an older version see **Update available**.
- **Emergency removal**: delete the version or plugin and merge; Pages updates within minutes and clients cache for at most 10 minutes. Installed copies stay installed, so announce the removal.

### First-party auto-follow

VibeDev's own plugins may set `autoPublish: true` in `plugins.yml` (currently `@vibedev-si/dsh-remote`,
`@vibedev-si/dsh-media-viewer` and `dsh-film`). The list's `firstParty` block says who first
party is: the npm accounts VibeDev publishes from (`npmPublishers`) and the GitHub owner of its source repositories
(`repositoryOwner`). A release must be published by one of those accounts or through GitHub trusted publishing (OIDC;
npm records `_npmUser.trustedPublisher` on the version, and only a package's maintainers can configure trusted
publishing), every npm maintainer must be one of those accounts, and the repository must be owned by that organization.

Auto-publish has two triggers: every 10 minutes the download server compares npm with the published index and dispatches
it as soon as a newer stable release appears (see Mirroring to the VibeDev download server), so a new version usually
reaches Discover within half an hour; the hourly schedule on GitHub is the fallback (GitHub often starts scheduled runs
hours late, and sometimes skips them). It runs `node scripts/auto-publish.mjs --apply`, which records each stable release
that passes the automatic rules as a review record and a `plugins.yml` entry (only the new entry is inserted; every other
byte of the file stays), and then publishes it without a person:

1. push the `auto/publish` branch and open (or reuse) its pull request;
2. wait for the pull request's own Validate run, which reports the required `validate` check; GitHub holds it for
   approval because the bot counts as a first-time contributor, and the job approves it. When GitHub starts no run,
   the job dispatches Validate on the branch, which reports the same check on the same commit;
3. merge that commit once Validate passed;
4. deploy Pages: a merge made with `GITHUB_TOKEN` starts no `push` workflow, so `pages.yml` is dispatched explicitly;
5. the download server's timer copies the new index to `download.vibedev.studio` within 10 minutes (see Mirroring to
   the VibeDev download server); clients cache it for at most 10 more minutes.

Opening the pull request needs **Allow GitHub Actions to create and approve pull requests** (Settings → Actions →
General) enabled for both the organization and the repository.

Auto-follow is not a waiver: the new version must pass every `npm run validate` rule (npm integrity, bundle, OSI
license, install scripts, size policy, DSH compatibility). For a first-party plugin the job takes the version npm's
`latest` points to, and:

- it must be published by an account in `firstParty.npmPublishers`, every npm maintainer must be one of those accounts,
  and its `repository` must be owned by `firstParty.repositoryOwner`;
- a release that would reach a **new host** or start a **new program** is refused;
- a package over the size limit may keep only the `sizeException` of the last human-reviewed version, and only while
  it unpacks to at most 125% of that version.

A refused release does not hold back the other plugins: the job publishes what passed and lists each refused release
with its reason in the one issue labelled `auto-publish-refused` (updated on every run and closed when nothing is
refused); refused releases wait for a human review. The run fails only when the registry or a tarball cannot be read or
the list itself fails its checks. Code review happens in the package's own pull request; behaviour declarations are
carried over from the previous version.

GitHub disables scheduled workflows in a public repository after 60 days without a commit. The download server's trigger
enables Auto-publish again before dispatching it; a workflow a person disabled stays disabled.

### Controlled auto-follow of third-party plugins

A third-party plugin may carry an `autoFollow` block in `plugins.yml`. A new release is then taken when every condition
below holds; every other release still waits for a review:

- **Update range**: compared with the last version reviewed by hand, `updates: patch` takes releases with the same major
  and minor version, `updates: minor` releases with the same major version. A new major version always needs a review.
- **Waiting period**: the release has been on npm for `policy.autoFollowWaitHours` hours (72 now, the time in which npm
  lets an author unpublish) and is not deprecated. A release still waiting is checked again by a later run; when an
  author publishes faster than the waiting period, the highest release past it is taken.
- **Identity**: every npm maintainer is in `autoFollow.npmMaintainers`; with `npmPublishers`, the publishing account
  must be one of them; with `provenance`, the release must carry npm provenance from the declared repository and
  release workflow.
- **No wider behavior**: compared with the last version reviewed by hand, the code names no new host, no new
  environment variable, and no new code-hint category (child processes, credentials, dynamic code, telemetry, and so
  on); there is no new direct dependency and no new package in the dependency tree, no install script, and the same
  license.
- **Every machine check**: the same as for a reviewed version; the size rule is the first-party one.

An automated entry carries over the capabilities, install scripts, testedOn and risk notes of the version reviewed by
hand; its record states the identity, the waiting period and the version it was compared with, and that it was not
trial-installed. Once a person reviews and lists a newer version, later releases are compared with that one.

Static checks cannot show every new capability: BrowserSkill 0.4.0 added running scripts in pages and uploading and
downloading files while its scan stayed the same. So before enabling `autoFollow`, the risk notes must cover what the
plugin may do within these limits, and a plugin whose new capabilities arrive with minor versions uses
`updates: patch`. Enabled now:

| Plugin | Rules | Why |
|---|---|---|
| `@wxg-prc-cpg/browser-skill-dsh-plugin` | `updates: patch`; maintainer and publisher `wxg-prc-cpg` | New capabilities arrive with minor versions (0.3 → 0.4); no npm provenance |
| `dsh-context` | `updates: minor`; maintainer `bowenliang123`; provenance from `github.com/bowenliang123/dsh-context`, `.github/workflows/release.yml` | Ships a minor version almost every day; every release is built by the author's release workflow |

To stop following a plugin, remove its `autoFollow` block.

### Layout and commands

See the [Chinese section](#仓库结构与命令) for the file tree and commands. Review records live in `reviews/` (one `.md` and `.json` per reviewed version); `npm run review` writes them, and validation warns when a listed version has none. `--pnpm` defaults to the pnpm bundled with VibeDev; `DSH_CHECKOUT` and `PNPM_MJS` can replace `--dsh` and `--pnpm`, and without a DSH checkout the record says the trial did not run.

The trial (`test/dsh-composition/install-trial.mjs`) runs in temporary DSH_HOME, user, APPDATA, TEMP, and pnpm store directories. Besides entry states, registrations, child processes, fetch calls, credential reads, and the connections through its npm-only proxy, it records the files written and the rows of the profile patch. On Windows it also samples, every few seconds, the listening sockets, direct (non-proxied) connections, and processes of the whole process tree, and it reports and kills processes still running after the last stop. `npm run review` passes these trial options through:

| Option | Effect |
|---|---|
| `--call "METHOD /path"` | Call a registered route once after installation. |
| `--invoke <service>.<method>` | Call a service method once without arguments, such as the action the plugin's UI runs on first use. |
| `--approve-builds <package>` | Answer the Plugins page's "Allow these scripts and retry" when an installation stops on pending dependency build scripts. |
| `--extra-start-env KEY=VALUE`, `--extra-start-reset <path under DSH_HOME>` | Delete the listed files, then start a third time with extra environment variables. For example, delete a telemetry state file and start with `DO_NOT_TRACK=1` to check that the switch works. | Node.js 22.12 or later. The four dependencies are pinned exactly: `@deepseek-ai/dsh-plugin-market-index` (the format-1 validator DSH itself uses, at the `target.dsh` version), `semver`, `yaml`, and `resolve.exports`; `.npmrc` disables install scripts.

### Mirroring to the VibeDev download server

GitHub Pages is the origin; the VibeDev desktop's Discover page reads `https://download.vibedev.studio/plugin-index/index.json` (site root `/data/vibedev-download/public`).

**Timer (normal operation)**: a systemd timer on the download server runs `server/plugin-index-sync.sh` every 10 minutes. It fetches `index.json` and `index.html` from GitHub Pages and checks that `index.json` is a format-1 index listing at least one plugin, with exact versions only. When both files equal the current release it stops; otherwise it writes a new release directory, then switches, verifies through the local web server (switching back on failure) and cleans up as `mirror.mjs` does below. The sync uses no credential, and GitHub stores no server credential. Install or update it with the commands in the [Chinese section](#镜像到-vibedev-下载服务器); `DRY_RUN=1` downloads and checks without changing anything.

**Release trigger**: GitHub's schedule is unreliable, so a second systemd timer on the download server runs `server/plugin_index_trigger.py` every 10 minutes. It reads the index on GitHub Pages and the npm `latest` of every listed package; when `latest` is a stable version newer than every listed version, it dispatches Auto-publish once (or checks again next time when an Auto-publish run is already queued or running). It dispatches the same version at most once per 6 hours, so a release still unlisted after that, for example one a rule refused for a while, is dispatched again. `scripts/auto-publish.mjs` still decides what is listed. The trigger runs as a systemd transient user, receives the token from systemd, and can write only its own state directory.

It needs a fine-grained token with resource owner VibeDev-Si, this repository only, and Actions read and write only (GitHub adds Metadata read-only). The token lives in `/etc/vibedev/plugin-index-token` on the server, readable by root only. Every run reads GitHub with it, so an expired or revoked token fails the service within 10 minutes (`systemctl --failed`); meanwhile the hourly schedule still lists new releases, more slowly. The log warns from 30 days before expiry; to rotate, rewrite that file, with no restart. Install or update it with the commands in the [Chinese section](#镜像到-vibedev-下载服务器).

**Manual publishing**: `scripts/mirror.mjs` publishes a locally built `dist/` directly. The timer treats GitHub Pages as the source, so its next run restores the Pages content; for an emergency removal, also merge the change to main (Pages then redeploys) or pause the timer with `systemctl stop vibedev-plugin-index-sync.timer`. `mirror.mjs` is a dry run by default: it lists the files, the remote paths, and every command, and changes nothing. Run it with `--ssh user@host --identity <key> --known-hosts <file>`, then add `--apply` to publish.

- **Connection**: ssh always runs with `BatchMode=yes`, `StrictHostKeyChecking=yes`, the given known_hosts file, and `IdentitiesOnly=yes`.
- **Upload**: the script first checks that `dist/index.json` is valid format 1. It then streams `dist/` over ssh as a tar archive into `plugin-index.releases/<id>.staging` and checks every file's sha256 on the server.
- **Switch**: it renames the staging directory to the release, then points the `plugin-index` symbolic link at it with one atomic rename. If an existing `plugin-index` is not a symbolic link, the run stops before anything changes.
- **Verify**: it fetches the public URL over HTTPS without following redirects and requires HTTP 200, `application/json`, and the exact bytes of `dist/index.json`. On failure it switches the link back to the previous release.
- **Cleanup**: it keeps the newest `--keep` releases (5 by default), only inside `plugin-index.releases/`; nothing else under the site root is touched.
- **Server requirements**: a POSIX shell, GNU coreutils (`mv -T`, `ln -sfn`, `sha256sum`), and tar. The web server must follow the link and answer this URL with 200 directly, because DSH refuses redirects when it reads an index.

### Index format

The output follows DSH format 1 and is checked with `@deepseek-ai/dsh-plugin-market-index` before it is written. Display fields come from the **highest reviewed version's** tarball, and `display` in `plugins.yml` can override the title and description. Icons up to 16 KiB are inlined as `data:` URLs; larger ones are published under `icons/` and referenced relatively, so `dist/` can be copied to a mirror unchanged.

### License

[MIT](LICENSE). Code in `scripts/lib/` adapted from the DeepSeek Harness reference generator keeps its MIT notice; see [NOTICE.md](NOTICE.md). Plugin names, descriptions, and icons republished in the index belong to their plugins and are used under their licenses.
