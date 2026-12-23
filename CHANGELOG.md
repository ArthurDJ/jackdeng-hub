# Changelog — Jack Deng's Personal Hub (jackdeng.cc)

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> 1.10.0 – 1.13.1 是 2026-09-26 按合并日期回填的。从 #16 改走 PR 起，每次改动都没有同步
> 这份文件；这几个版本号是事后补编的，没有对应的 git tag。小节标题里的 #N 是 PR 号，
> 细节以 PR 描述为准。

---

## [1.61.0] — 2026-12-22

### Added — 新文章进发文脚本：数据中台从三个服务合成一个（#215）

`scripts/publish-drafts.ts` 的 POSTS 加一条，正文在 `$DRAFTS_DIR/16-service-cutover-{en,zh}.md`，不进仓库。

- `three-services-to-one`《三个旧服务并成一个，切换前把新旧接口逐个比了一遍》：为什么重做，切换前怎么比对新旧接口，
  7 天怎么切的，还有一次重复下单校验的漏判。分类 `backend`，标签 `rest-api`、`data-engineering`，都是已有的。
- `src/lib/projectPosts.ts` 把这篇和 `data-hub` 配对。文章发布后，项目页会列出它，文章页也会链回项目页；没发布时两边都不显示。
- 数字和数据中台项目页核对过，中英两稿的章节和数字用脚本比对一致。题图是为这篇画的，1600×900。

**本 PR 没有写库。** 写入（草稿）和发布等维护者确认。

---

## [1.60.0] — 2026-12-22

### Changed — 简历改用自己的一套文字，内容重写（#214）

网站上只改了「约 200 家客户」的说法，见下面最后一条。不需要迁移。

- 经历部分的要点不再从 About 的条目里挑，改成 `scripts/lib/resume.ts` 里的 `RESUME_BULLETS`，按公司名对应 `TIMELINE`，三段经历都有。
  公司、职位、地点、日期、学历和联系链接仍然读 `src/lib/profile.ts`。
- `TIMELINE` 里有工作没写简历要点，或者要点的公司名对不上任何一段工作，生成时直接报错。
- 技能改成五行，新增 AI 和 Algorithms；LeetCode 链接从联系方式挪到 Algorithms 那一行。简历的技能行不列 AWS 和 Azure，
  网站的技能列表没动。
- 工作项目的内容并进经历，项目部分只留两个开源 Claude skill 和 jackdeng.cc。
- 用 `npm run resume` 重新生成 `public/resume.pdf` 和 `/en`、`/zh` 两份副本，还是一页。
- Value Windows & Doors 那段经历（`TIMELINE`）的概括和第一条要点，中英文都从「约 200 家客户在用」改成「开放给约 200 家客户」：
  这个数字是已开通的账号数。首页、About 和打印页跟着变。

### Removed

- `TIMELINE` 的 `resumeBullets` 序号字段和对应的函数，已经没有用处。
- `src/scripts/seed-databricks-project.ts` 的项目描述更新，删掉一条不准确的内容（中英文），线上页面也没有这一条。这个 PR 不写库。

### Tests

- 简历测试改为核对每段经历印出的要点、缺要点和公司名对不上时报错、LeetCode 链接只出现一次；过时说法的清单也补了几条。

---

## [1.59.1] — 2026-12-22

### Fixed — 文章目录跳转后，小标题不再被顶栏挡住（#213）

- 点文章目录，或直接打开带 `#小标题` 的链接，标题会停在视口最顶端，正好被固定顶栏盖住。所有文章都这样，
  是发布 `clarify-first-skill-tests` 后在线上实测时发现的。
- `globals.css` 给 `.prose-ds` 里的标题加 `scroll-margin-top`，留白和首页分区（`.ds-section`）一样，
  按 `--nav-h` 算，读者放大字号时跟着变。
- Roadmap 里 #212 那篇文章的状态改成已发布。

只改样式和文档，未写库，不需要迁移。

---

## [1.59.0] — 2026-12-22

### Added — 新文章进发文脚本：clarify-first 这个 skill 的实测（#212）

`scripts/publish-drafts.ts` 的 POSTS 加一条，正文在 `$DRAFTS_DIR/15-clarify-first-{en,zh}.md`，不进仓库。

- `clarify-first-skill-tests`《催款邮件不该发给谁，我的 skill 一次都没问》：让 Claude 先问清楚再动手的 skill，从 v2 改到 v3.1 的对照测试。
  v2 在催款题上 0/3 次问到哪些客户不该发，v3 是 3/3，再测又漏；v3.1 把这一题写进提问模板，12 次都问了、11 次放在第一题。
  样本小、部分结果由 AI 判读，文中写明。分类 `backend`，标签 `ai`（和另外几篇 skill 文章一致）。
- 数字对照过测试记录；中英两稿的章节、表格、比例和链接用脚本逐节比对一致。
- 题图是为这篇画的图纸风格插图，1600×900，和前三篇同一套画法。英文标题在 60 字符以内，理由同 #167。
- skill 所在的仓库是私有的，文章不链接过去；没有对应的项目页，`projectPosts.ts` 不用加。

**本 PR 没有写库。** 只读预演见 PR 描述；写入（草稿）和发布等维护者确认。

---

## [1.58.2] — 2026-12-22

### Changed — 经历和简历去掉工时估算，数据平台的说法全站统一（#211）

只改文字，不需要迁移。

- Value Windows & Doors 那段经历（`TIMELINE`）去掉工时估算。概括的后半句改成搭建 NetSuite 集成层，集成那条要点到
  「提交前重复下单校验」为止，中英文都改了。首页、About、打印页和简历读的是同一份数据。
- 用 `npm run resume` 重新生成 `public/resume.pdf` 和 `/en`、`/zh` 两份副本，还是一页，只有集成那条要点变了。
- 数据平台项目页的草稿改成和首页、About 一样的说法：协助同事建平台，采购与供应链部分的模型是自己开发的。草稿不在仓库里，
  要用 `scripts/patch-projects.ts` 写进数据库；这个 PR 只给脚本加了一行注释，不写库。

---

## [1.58.1] — 2026-12-20

顶栏跟着读者的字号放大（#209）。#208 把文章页的标题、元信息改成了 rem，顶栏当时没动：它是固定 52px 高的一排，
直接换成 rem 会在 640–768px 溢出。这次连同折叠规则一起改。默认 16px 下顶栏每个元素的位置、宽高、字号都和线上一致
（320 / 375 / 640 / 700 / 768 / 1024 / 1280 宽、中英文逐项比对）。未写库，不需要迁移。

### Fixed — 顶栏不跟字号放大，放大后又会溢出

- `Navbar.tsx`、`ThemeToggle.tsx`、`SnowToggle.tsx` 和 `globals.css` 里顶栏相关的尺寸全部从 px 改成 rem：栏高（新变量
  `--nav-h: 3.25rem`）、链接和 logo 字号、内边距、图标、搜索按钮和键帽、语言 / 主题分段控件、飘雪按钮。分段控件
  （`.ds-seg`）在 Playground 的两个工具里也用，一起跟着字号走，16px 下尺寸不变。
- 什么宽度显示什么，从 Tailwind 的 `sm:` / `md:` 和 `640px–895.98px` 的媒体查询，改成组件里的 `.ds-nav-*` 类，每一级要同时满足两个条件：
  em 媒体查询（40em / 48em / 56em，16px 下正好是原来的 640 / 768 / 896px，读者调大浏览器默认字号时跟着后移），
  加上对顶栏的容器查询（38.75rem / 46.5rem / 54.5rem）。后者管的是只用 CSS 调大根字号的情况：媒体查询不认这种字号，
  rem 认。三个阈值是各级布局在 16px 下实际需要的宽度（含飘雪按钮，按英文算），都低于断点减去 17px 滚动条，所以 16px 下不起作用。
- 手机栏本身在 200% 下也会溢出（320px 宽装不下 logo 加四个按钮），再加两级容器查询：顶栏不到 19rem 时，语言和主题按钮挪进菜单；
  不到 14rem 时，搜索和飘雪按钮也挪进去，左右边距从 1.5rem 收到 1rem。菜单面板底部多出一行控件（搜索、飘雪、语言、主题），
  只在这两种情况下出现，16px 下的 320px 屏幕不会触发。
- 菜单面板限高 `100dvh - 栏高`，超出自己滚动；菜单按钮在展开时带 `aria-controls`。
- 跟着栏高走的地方改用 `--nav-h`：文章页右栏目录的吸顶位置和最大高度、首页左栏的吸顶位置、首页各节跳转时的留白
  （`calc(var(--nav-h) + 1.25rem)`，16px 下仍是 72px）。

### 验证

- 本地 `next build && next start`，根字号 100% 和 200%，320 / 375 / 640 / 700 / 768 / 1024 / 1280 宽，中英文：
  页面没有横向滚动，顶栏里没有元素出界、互相重叠或折行。200% 下栏高 104px，1280 以下都收成菜单按钮，1280 是紧凑的宽栏。
  200% 打开菜单：链接 30px 字号，面板可滚动，Tab 顺序是链接、搜索、飘雪、语言、主题，主题组的方向键照常，暗色模式正常。
- 浏览器默认字号（不是根字号）调大的情况没法在内置浏览器里设置，按 em 断点与 rem 尺寸同比放大推算，等价于 16px 下一半宽度的布局。

---

## [1.58.0] — 2026-12-20

一次 break-ui 压力测试（2026-12-19，320 / 375 / 640 / 768 / 2560 宽、根字号 200%、暗色、中英文）找出的 24 条，
连同所有者拍板的 8 条建议，一个 PR 修完（#208）。未写库；加 maxLength 不改表结构，不需要迁移。

### Fixed — 长文字撑破页面（Broken 8 条）

- 文章 h1、项目详情 h1 和简介、分类 / 标签页 h1 加 `overflow-wrap: anywhere`，项目详情的标题列加 `min-width: 0`。
  320px 下 `Benachrichtigungseinstellungen: …` 这种标题、`NetSuiteInventorySynchronizer` 这种名字原来会让整页横滚。
- 博客归档：内容列加 `min-width: 0`，标题可断行，中英混排的长 token 不再把页面撑开（线上注入同样的标题是 568px）。
- 博客列表、分类、标签、归档、文章页的两栏网格从 `1fr` 改成 `minmax(0, 1fr)`：窄屏是单列，侧栏和正文共用一条轨道，
  `1fr` 的最小值是侧栏的 min-content，200% 字号下侧栏里的长标签会把正文一起撑宽。侧栏标签外层加 `min-width: 0; max-width: 100%`。
- 标签页：删掉 h1 旁边重复的标签徽章（所有者决定），h1 写全名、必要时断行，长标签不再把徽章挤出屏幕。
- 项目卡片（首页、/projects、迷你卡片）：名字 `min-width: 0` + anywhere，年份 / 状态徽章不再被裁掉。
- 所有 `repeat(auto-fill, minmax(280px / 260px, 1fr))` 改成 `minmax(min(280px, 100%), 1fr)`（13 处）：About 页 320px 下多出的 8px、
  列表页 320px 下左右不对称都是它。
- 文章正文：行内 code 和 `.prose-ds` 里的标题、段落、列表、引用、图注加 `overflow-wrap: break-word`，200% 字号下不再把页面撑到 448px
  （线上同一篇文章实测 448px，本地修完 320px）。报告建议的是 anywhere，实测改用 break-word：anywhere 会改变 min-content，
  单元格里有行内 code 的表格会被挤成一列一列地断开标识符，不再横向滚动；break-word 在正文栏里同样会断，表格照旧滚动。
  报告没列的一处一起修了：h2「`current_date()` 按哪个时区」在 200% 时同样撑宽页面。
- 评论作者名可断行。

### Fixed — 难看但没坏（Ugly 9 条）

- 文章页的 h1、元信息行（日期、阅读时长、另一语言链接）、面包屑、摘要、题图 figcaption 从 px 改成 rem，跟着浏览器字号缩放；
  200% 时标题不再比正文小。分类 / 标签 / 博客列表 / 归档页的 h1、项目详情的面包屑一起改。其余 px 以后再说（所有者决定）。
  顶栏导航没改：它是固定 52px 高、5 个链接的横排，跟着放大到 200% 会在 640–768px 溢出，需要单独设计。
- 评论头像首字母改用 `Intl.Segmenter` 取字素，按 `/\s+/u` 分词（含全角空格），跳过 Jr / Sr / II / III / IV，取首尾两个词；
  原来 `name[0]` 会把 emoji 和 𠮷 切成半个显示 �，`Sam   Lee` 少一个字母。新文件 `src/lib/initials.ts`，带测试。
- 博客卡片：标题保留两行 clamp，加 anywhere，长 URL 不再丢掉第一行的后半段；日期和阅读时长合进一个不换行的 span，
  320px 下不再拆成两行。
- 博客归档改成 subgrid：日期列按最宽的日期自适应、不换行（`2026年12月28日` 的「日」原来在固定 90px 里折行），
  640px 以下阅读时长挪到日期下面（行模板 `auto 1fr`，标题再长阅读时长也紧贴日期），标题拿到整行剩下的宽度。
  样式在 `globals.css` 的 `.ds-postlist`。中文页 320px 下标题从每条 2–5 行降到 1–3 行。
- 项目归档的链接列显示 `Live ↗` / `GitHub ↗`（中文 `在线 ↗`），完整 URL 放 `title`，`aria-label` 写明项目名和去向；
  640px 下项目名不再折成 3–4 行。`linkLabel` 换成 `archiveLinks`。
- 标签胶囊单行、末尾省略号、最宽 16rem，`title` 是全名；标签页 h1 显示全名。博客卡片、侧栏、文章页的标签都用这一个组件。

### Fixed — 脆弱处（Fragile 7 条）

- 文章表格的滚动容器加 `tabIndex={0}`、`role="region"`、`aria-label`（`common.tableRegion`，中英文），能用 Tab 聚焦后方向键滚动；
  加了 focus-visible 样式。项目详情的长描述同样传了标签。
- 评论表单前端校验，规则和服务端同一份（`validateCommentFields`，`src/lib/commentSubmission.ts`），一次标出所有出错的字段，
  字段下显示错误，带 `aria-invalid` 和 `aria-describedby`，焦点移到第一个出错的字段；服务端仍是最终判断，
  服务端拒绝的字段也标到对应输入框上。字数计数改用 trim 后的长度，和服务端一样按 UTF-16 计。
- CMS 字段加 `maxLength`：文章标题 120、项目名 60、标签 / 分类名 40、技术 30、项目年份 20、「在哪做的」40（`src/lib/fieldLimits.ts`）。
  线上现有最长：标题 67、项目名 43（中文 20）、标签 19、分类 17、技术 22、年份 5、「在哪做的」8，`publish-drafts.ts`、
  `add-projects.ts`、`seed.ts` 里的值也都在限内。Postgres 适配器把 text 字段一律建成不带长度的 `varchar`
  （`@payloadcms/drizzle` 的 `traverseFields.js`，整个 drizzle / db-postgres 包里没有读 `maxLength` 的地方），所以只是校验，不改表。
- 首页项目卡片的技术栈超过 4 个时显示 `+N`，和 /projects 一样；迷你卡片超过 3 个同样显示。
- 站内日期统一按 `SITE_TIME_ZONE`（`America/Los_Angeles`）：文章页、博客卡片、归档、侧栏、评论的日期，归档和侧栏按月分组
  （新的 `yearMonthIn`），页脚版权年份。加州 12 月 31 日晚上发的文章原来按 UTC 显示成次日、归到下一年；加了测试。
- 分页的 `aria-label` 走 i18n（`blog.pagination.label`），中文页不再是 `Pagination`。

### 验证

- typecheck、lint、i18n 检查通过；测试 65 个文件 602 条 → 66 个文件 626 条。
- `next build && next start` 本地跑过 `scripts/smoke.py`；内置浏览器在本地服务上按报告逐条注入同样的最坏文字，
  320px / 根字号 200% / 中文下文档宽度等于视口宽度、徽章和元信息可见；真实数据在 320 / 375 / 768 / 桌面宽度、中英文、暗色下看过。

## [1.57.7] — 2026-12-18

一份只读安全体检（2026-12-18）里的五条，一个 PR 收掉（#206）。未写库，不需要迁移。

### Security — CSRF 来源白名单写死在配置里

- `src/payload.config.ts` 加 `csrf: ['https://www.jackdeng.cc', 'https://jackdeng.cc']`。原来没有这一项，白名单只靠 Payload
  把 `serverURL`（即 `NEXT_PUBLIC_SERVER_URL`）追加进去；这个变量缺了，列表就是空的。Payload 3.97 的 `extractJWT`
  （`node_modules/payload/dist/auth/extractJWT.js`）在列表为空时不查来源，任何站点带着管理员 cookie 发来的请求都算登录。
  列表非空时：`Origin` 不在列表里，cookie 不算数；没有 `Origin` 的请求要 `Sec-Fetch-Site` 是 same-origin / same-site / none。
- 生产的 `NEXT_PUBLIC_SERVER_URL` 是 `https://www.jackdeng.cc`，所以线上原本就有检查，这次只是不再依赖环境变量，
  并多放行 apex（apex 307 到 www）。Payload 仍会追加 `serverURL`（`dist/config/sanitize.js`），CI 构建用的
  `http://localhost:3000` 和本地设了这个值的 `next dev` 都靠它，没有在代码里写 localhost。
- `cors` 不设，保持 Payload 默认的空列表：`headersWithCors` 不发 `Access-Control-Allow-Origin`，别的站读不到 API 响应。
  站点和后台都从自己的域名调 API，不需要跨域。
- 本地 `next start` 验过：`Origin: https://evil.example` 用假账号 POST `/api/users/login` 得到 401，没有 `Set-Cookie`，
  也没有 `Access-Control-Allow-Origin`。直接调 Payload 的 `extractJWT`：新列表下 evil 来源、跨站无 Origin、curl 式无 Origin
  都拿不到 token，www 来源拿得到；空列表下 evil 来源拿得到（就是原来的漏洞形状）。

### Security — 后台登录有效期从 30 天改成 7 天

- `Users.ts` 的 `TOKEN_EXPIRATION` 从 2592000 改为 604800。页脚的后台入口标记 `jd-editor` 跟着登录走，同样变成 7 天。
  Payload 后台在快到期且最近有操作时会自动续期，正在用的时候不会被登出。`editorHint.test.ts` 的示例值跟着改，没有别的代码或文档依赖 30 天。

### Security — 依赖公告：ws、dompurify、semver

- ws 8.21.3 → 8.23.2（`payload` 的依赖，GHSA-37g9-w4hg-h9qr，high）；dompurify 3.4.17 → 3.5.1（`monaco-editor`，只进后台，
  GHSA-qm7q-q8h9-jg8q、GHSA-hrxw-jjj6-2g2j，high），override 下限从 `^3.4.17` 提到 `^3.5.1`，免得回落到有漏洞的 3.4.x；
  semver 6.3.1 → 6.3.2（eslint 和 babel 下的五份，只在开发依赖里，GHSA-rfgr-cjwv-66j6，moderate）。
- 照 CLAUDE.md 的做法从 main 的 lockfile 出发，只删这 7 个条目再 `npm install --before=2026-12-11`（只取发布满 7 天的版本，
  所以 ws 停在 8.23.2，没取 12-16 的 8.23.3 和 12-18 的 8.23.4）。一遍装回，`npm ls ws dompurify semver` 都在。
  32 个直接依赖的解析版本和 main 逐个相同。
- `npm audit`：13 条（1 critical / 5 high / 7 moderate）→ 9 条（1 critical / 3 high / 5 moderate）；`--omit=dev`：11 条（5 high / 6 moderate）→ 8 条（3 high / 5 moderate）。
  剩下的：happy-dom（经 `@lexical/headless`，修法是降到 `@payloadcms/richtext-lexical` 3.78.0，不做；#152 已记录本站不加载这条路径）、
  drizzle-kit / `@esbuild-kit/*` / esbuild（db-postgres 带的迁移工具，上游没有修复）、cross-spawn（eslint 带的，只在 Windows 上起作用，
  不在这次范围里，Dependabot 已开 #205 单独升）。
- 和 Dependabot 的 #203（dompurify 3.5.1）、#204（ws 8.23.4）重叠，这个 PR 合并后那两个可以关掉。

### Security — GitHub Actions 固定到 commit SHA，备份用的 postgres 镜像固定到 digest

- `ci.yml`、`smoke.yml`、`backup.yml` 的 action 写成 `@<完整 SHA> # vX.Y.Z`：checkout v7.0.1、setup-node v7.2.0、upload-artifact v7.0.2，
  都和原来的 `v7` 指向同一个提交，行为不变。tag 被挪走也换不了要跑的代码；Dependabot 的 github-actions 更新会一起改 SHA 和注释。
- `backup.yml` 的 `postgres:$major` 会拿到 `BACKUP_DATABASE_URI`，原来按标签拉。主版本要运行时才知道，所以改成按主版本列出
  固定 digest：17 → `postgres:17.12@sha256:aeac2e34…`（生产库现在是 17.6），18 → `postgres:18.7@sha256:d1c808ec…`，
  其他主版本直接失败并提示去加 digest，不回落到未固定的标签。digest 是官方镜像的多架构 index digest，2026-12-18 从 Docker Hub
  registry 查的。Dependabot 读不到 shell 里的镜像，刷新方法写在 workflow 注释里；`dependabot.yml` 也加了说明。
- CI 里一次性数据库的 `postgres:16` 服务镜像没固定：它不接触生产、不拿 secret。
- 本机没有 actionlint 和 docker：用 js-yaml 解析了四个 YAML 文件，`bash -n` 检查了 backup 的每个 `run`，并模拟了 17 / 18 / 16 三个主版本的选择分支。

### Fixed — 过时注释

- `payload.config.ts` 的邮件适配器注释还写着「admin uses Google OAuth only」，后台其实是 Payload 自带的邮箱密码登录，改正。

---

## [1.57.6] — 2026-12-18

### Changed — 现职去掉括号里的正式职称（#202）

所有者决定。未写库，不需要迁移。

- `TIMELINE` 里 Value Windows & Doors 的职位去掉 #201 加的括号：`Software Engineer, Backend (official title: ERP Specialist)` 改为
  `Software Engineer, Backend`，中文 `后端软件工程师（正式职称：ERP 专员）` 改为 `后端软件工程师`。首页、About、打印页和简历都读这一处，
  仓库里没有别的代码、注释或测试写着这个职称。
- `npm run resume` 重新生成 `public/resume.pdf` 和 `/en`、`/zh` 两份副本，仍然一页，没有电话号码。

---

## [1.57.5] — 2026-12-18

### Fixed — LinkedIn 地址、定位语、现职职称（#201）

所有者定的个人信息修正。未写库，不需要迁移。

- LinkedIn 旧地址 `linkedin.com/in/jie-deng-linkdin` 已经 404，`PROFILE_LINKS` 改成 `https://www.linkedin.com/in/jie-jack-deng`。
  首页和 About 的按钮、Person JSON-LD 的 `sameAs`、打印页联系方式、简历联系行都读这一处，仓库里没有别的地方写这个地址。
- 定位语「Full-Stack Engineer · Backend & Data」/「全栈工程师 · 专注后端与数据」改为「Software Engineer · Backend & Data」/
  「软件工程师 · 专注后端与数据」（`home.title`、`about.subtitle`）。首页 hero 和 `<title>`、About 副标题、OG / Twitter 卡片、
  layout 的兜底分享卡、Person JSON-LD 的 `description` 都跟着变；首页 meta description 里的「full-stack engineer」/「全栈工程师」一起改。
  JSON-LD 仍然不写 `jobTitle`，理由见 `personJsonLd` 的注释。
- Value Windows & Doors 的职位先写实际职能，括号里注明人事上的正式职称：`Software Engineer, Backend (official title: ERP Specialist)`，
  中文 `后端软件工程师（正式职称：ERP 专员）`。

### Changed — 经历改写，简历只印部分要点（#201）

- Value Windows & Doors 的 summary 和要点按所有者批准的稿子重写，中英文逐字照稿：每条先写工程动作和技术对象（架构、集成层、部署流水线、
  认证与安全、测试），业务结果放在句尾；数字是所有者给的（30 余名员工、约 200 家客户、每月约 150 小时、约 30 万条）和年度总结里的。
  要点从 5 条变成 8 条；Databricks + dbt 平台和 CRM 系统写成「协助同事」，不再写参与设计。
- 首页简介（`home.intro`）和 About 第二段（`about.bio2`）原来说参与设计了 Databricks + dbt 平台、搭了其中一部分。所有者确认平台是同事搭的，
  他协助并开发了采购与供应链的模型，两处中英文都按这个改，另外写明三个 .NET 应用是他独立开发的。
- APEXUS-TECH 三条要点和 Northeastern 助教一条改成同样的书面写法，事实不变；APEXUS 的 summary 跟着改，40% 用和要点相同的说法。
- 简历放不下 8 条：`TIMELINE` 的职位可以带 `resumeBullets`（`bullets` 的下标），简历只印选中的几条，没有这个字段的职位照旧印全部。
  Value Windows & Doors 选前 4 条，网站仍显示全部 8 条，选中的这几条和网站逐字相同。选取逻辑是 `scripts/lib/resume.ts` 的 `resumeBullets()`，
  下标越界直接报错；`resume.test.ts` 加了 5 个用例，核对 HTML 里恰好是选中的要点。
- `npm run resume` 重新生成 `public/resume.pdf` 和 `/en`、`/zh` 两份副本（Windows 上的 Chrome），仍然一页，没有电话号码。
- 博客分类 `full-stack`（「全栈」）没有动，它是内容分类，不是职称。学历日期也没动，等所有者确认。

---

## [1.57.4] — 2026-12-18

### Changed — 飘雪（和鼠标拖尾）改成最多约 60 帧（#200）

原来飘雪限在约 30 帧，拖尾跟它同一个循环，也是 30 帧。现在改成最多约 60 帧，速度不变（运动按 dt 算）。

- 节流的判断抽成 `snowFrameDue`（`src/lib/snowSeason.ts`）：距上次绘制满 `1000/60 − 2` ≈ 14.7ms 才画。
  低 2ms 是为了容忍时间戳略早的帧，也让循环固定落在每 1、2 或 3 个刷新帧画一次：60、120、240Hz 画 60 帧，
  100Hz 50 帧，144Hz 48 帧，165Hz 55 帧，75Hz 37.5 帧。没用「下一次到期时间」累加的写法：那样各种屏幕都平均 60，
  但间隔会交替（100Hz 上 10/20ms），慢慢飘的雪看着会一顿一顿。原来 30 帧的写法在 100Hz 上只有 25 帧，在 75Hz 上也是 25。
- 每帧的 dt 仍限在 0.1 秒以内：只在卡顿后起作用，防止雪花一下跳一大段。页面隐藏时停、减少动效、懒加载都没动。
- 测试按 60、75、90、100、120、144、165、240Hz 模拟，检查帧数、快屏不超过 60、间隔只有一种，以及时间戳前后差 0.75ms 时 60Hz 仍画满 60 帧。
- 实测（544×962 的视口、19 片雪，用合成的时间戳驱动循环；预览窗格在后台，真实 rAF 只有每秒几次）：
  线上 60/100/144Hz 每秒画 30/25/28.9 帧，改后 60/50/48.1 帧；循环的 JS 时间每秒约 0.1–0.5ms，改后约 0.2–0.9ms。
  GPU 合成的开销没有测。

---

## [1.57.3] — 2026-12-18

### Security — next 16.5.3，Payload 全家桶锁步升到 3.97.0（#199）

`next` 从 16.5.1 升到 16.5.3（`package.json` 写 `^16.5.2`），`eslint-config-next` 跟到 16.5.3。16.5.2 修了 5 条 high、3 条 moderate 公告，
和本站有关的是：图片优化接口的两条拒绝服务（本站用 `next/image`）、Server Action 重定向链泄露平台凭据、流式 Route Handler 的
自动 HEAD 拒绝服务、跨域链接预取的 XSS、proxy（middleware）可被重复查询参数绕过（本站用 next-intl 的 proxy）。16.5.3 只是 backport 修复。

`payload` 和 6 个 `@payloadcms/*` 一起从 3.94.2 升到 3.97.0。3.97.0 是一组 critical 安全修复：恢复集合版本要有读版本的权限、
sessions 字段的访问要求有用户 ID、内置的 server function 要求后台权限、任务队列全局默认不可读写，drizzle 的 where 里 and / or
同时生效、join 查询走校验过的路径。唯一标成 breaking 的是 db-mongodb 换 mongoose 9，本站用 Postgres，不受影响。

- 不需要迁移。`@payloadcms/db-postgres` 的 dist 和 3.94.2 逐文件相同，`@payloadcms/drizzle` 的改动都在查询、事务和读取路径，
  建表代码（`dist/schema`）没动；payload 本体里会影响表结构的 base fields 只改了访问函数和 ID 生成方式（`bson-objectid` 换成内置函数），
  drizzle-orm 0.45.2、drizzle-kit 0.31.7 不变。CI 的 schema-drift 检查会再核一次。`importMap`、`payload-types.ts` 没有变化。
- 锁文件只动了 next、`@next/*`、payload 这组包。npm 在旧锁上照样解不开互相精确锁定的 peer 依赖（ERESOLVE，同 #157），
  做法还是先从锁文件删掉这些条目再装，没有用 `--force` / `--legacy-peer-deps`。
- payload 3.97.0 的 `engines.node` 是 `>=26.13.1`；Vercel 和 CI 按 `26.x` 取最新版，不受影响，本机 26.13.0 只出 EBADENGINE 警告。
- `npm audit --omit=dev` 前后都是 11 条（5 high / 6 moderate / 0 critical），都在 drizzle-kit、esbuild、lexical、dompurify、happy-dom、monaco 这些
  已记录的包上；npm 的公告库目前还没把这几条 next / payload 公告算到 16.5.1 / 3.94.2 头上，所以数字没变。
- 本地 `next build`、`next start` 后 `scripts/smoke.py` 全部 ok，`/admin/login`、`/api/blogs` 200，本站 Blob 仓库的图经 `/_next/image` 200。

### Changed — 补记三个没写 CHANGELOG 的依赖 PR

- #179：`payload` 和 `@payloadcms/*` 从 3.92.1 升到 3.94.2，锁文件里的 next 随之到 16.5.1（Dependabot）。
- #197：next-intl 4.14.9 → 4.17.2，eslint-config-next → 16.5.1（Dependabot）。
- #198：九个小版本 / 补丁升级：@tailwindcss/postcss 和 tailwindcss 4.3.5、@vercel/speed-insights 2.1.1、geist 1.10.0、graphql 16.15.0、
  postcss 8.5.34、shiki 4.6.1、typescript-eslint 8.75.0、vitest 5.1.2（Dependabot）。

---

## [1.57.2] — 2026-12-17

两份体检（代码、线上，2026-12-13）里的七条小问题，一个 PR 收掉（#196）。未写库，不需要迁移。

### Security — 图片优化只放行本站的 Blob 仓库

- `next.config.mjs` 的 `images.remotePatterns` 原来写的是 `**.public.blob.vercel-storage.com`，任何 Vercel 用户的 Blob 仓库都匹配，
  别人可以拿 `/_next/image?url=…` 用本站的图片优化额度处理自己的图。改成本站仓库的子域名 `ijgzyr8aigbc9ff3.public.blob.vercel-storage.com`，
  CSP 的 `img-src` 同步收窄，两处共用一个 `BLOB_HOST` 常量。2026-12-17 爬了 sitemap 里全部 110 个页面，图片只来自这一个仓库。
  本地 `next start` 实测：本站仓库的图 200，别的仓库 400。以后换 Blob 仓库要改这个常量。

### Fixed

- 后台改 Media（替代文本、caption 署名、换图、删除）不会让缓存失效，页面最长一小时后才更新。`Media` 集合补上和其他集合一样的
  `revalidateAfterChange()` / `revalidateAfterDelete()`。新测试 `src/collections/revalidateHooks.test.ts` 核对所有对外可见的集合都挂了这两个钩子，
  并实际调一次 Media 的钩子。
- 博客、归档、项目、工具四个列表页（中英共 8 页）的 HTML 里有两个 `<main id="main">`：`loading.tsx` 的骨架和真实页面同在一份文档里，
  真实页面先隐藏、再替换骨架。骨架（`PageSkeleton`）改成普通的 `div`，每页只剩页面自己的 `main`，跳转链接 `#main` 仍然指向它。
  本地 build 后查了 14 个页面，每页 `<main>` 和 `id="main"` 各一个。
- 文章页的分享元数据补齐：`og:type=article`、`og:site_name`、`og:locale` 和 `og:locale:alternate`、`og:image:alt`、
  `article:published_time` / `modified_time`（和 JSON-LD 用同样的日期）、`article:section`、`article:tag`，Twitter 卡片也带上标题、描述和图片 alt。
  页面设了 `openGraph` 会整块替换 layout 的，所以这些都在 `src/lib/articleMeta.ts` 里一起给出，有测试。草稿仍然只按 `status: published` 查，
  脚本里所有未发布的 slug 本地都是 404、没有文章元数据。

### Changed — 标签页不进索引

- 所有标签页（含分页）改为 `noindex, follow`，sitemap 不再列标签页，也不再查标签表。十篇文章、18 个标签，多数标签只有一篇，
  标签页只是把一张已经在 sitemap 里的卡片再列一遍。没有按「少于 2 篇」划线：那样页面和 sitemap 要共用同一个阈值，
  文章一发布页面就会在索引里进进出出。分类页不变。

### Added — 评论反垃圾钩子的测试

- `src/collections/Comments.test.ts`：只改创建、不管更新；登录用户原样放行；蜜罐有内容时抛 `bot_detected`（只有空格不算）；
  按 IP 查最近一小时、`overrideAccess`；第 5 条放行、第 6 条 `rate_limited`；客户端传的 `status` 被改回 pending、honeypot 去掉；
  没有 `clientIp` 时落到 `unknown`；不读提交数据里的 `ip`。不连库。Turnstile 和长度限制不在这个钩子里（分别在提交路由和字段校验），没有重复测。

### Changed — 文档

- `AI_DEPLOY.md`、`.env.example` 里的 `.env.local` 改成 `.env`，补一句为什么只留一个文件；写库脚本守卫的说法改成 #159 之后的「不是本机就算生产」。

---

## [1.57.1] — 2026-12-17

### Changed — 鼠标拖尾的雪花改成六角形（#195）

#193 的拖尾雪花原来是圆点，现在画成六个角的小雪花，落下时慢慢转。背景飘雪还是圆点，没动。

- 每片是三条过中心的线（相对的两个角连起来），臂长 3–5px，线宽 1px、圆头。原来 0.7–1.8px 的半径画六角形看不出来，所以放大了。
  试过每条臂再加一个小 V 形分叉，臂长只有 3–5px 时糊成一团，去掉了。
- 每片带一个初始角度（0–60°，六重对称，这个范围就够了）和转速 60–120°/s，方向随机。
- 下落、摆动、淡入淡出的时间，生成间距（24px）、上限（24 片）、每次最多 3 片都没变；24px 间距在 1.25 倍屏上看不挤，没改。
  颜色和透明度同原来（`p.max * trailAlpha`，深色白、浅色 slate），用 `strokeStyle`。
- 几何在 `src/lib/snowTrail.ts`：`flakeArms` 给出六个臂端点（相隔 60°、长度 r、从旋转角起），`flakeSegments` 给出三条线；有测试。
  每片一条 path、一次 stroke，最多 24 片 × 3 段。

## [1.57.0] — 2026-12-17

### Added — 项目和文章互相链接（#194）

项目页下面列出写这个项目的文章，文章页下面列出它讲的项目。

- 对应关系放在 `src/lib/projectPosts.ts`，一张「项目 slug → 文章 slug」的表，不加关系字段，所以不需要迁移。目前四组：
  rental-search → 租房那篇；flight-trip-planning → 两篇机票；jackdeng-hub → one-app-one-deploy、the-redirect-i-explained-away、
  each-layer-assumes-the-last-failed；enterprise-manufacturing-analytics → from-sql-server-to-databricks。七篇都已核对中英文都已发布。
- 项目页在「其他项目」上面加「相关文章 / Related Posts」，用博客的 `BlogCard`；文章页在「相关文章」上面加「相关项目 / Related Project(s)」，
  用项目页「其他项目」的小卡片（抽成 `ProjectMiniCard`，两处共用）。两个查询都包 `orEmpty`、带 `locale`，查不到就不出标题。
- 文章只按 `status: published` 查：表里写了草稿的 slug 也不会显示，标题不会泄露。发布任何文章都会让整站缓存失效（`src/lib/revalidate.ts`），
  所以文章一发布就会出现在项目页上。
- 测试：slug 格式、每组不重复、双向查找、未配对的 slug 返回空。

### Changed — 首页精选项目工作和个人混排

- 精选由项目的 `isPinned` 决定（首页最多 4 个）。`scripts/patch-projects.ts` 里订单查询门户改为 `isPinned: false`（仍在 /projects），
  jackdeng-hub 改为 `isPinned: true`。预演只有订单查询门户一项变化（jackdeng-hub 库里已经是 true）；未写库，合并后由所有者决定是否 `--apply`。
- 首页项目卡片有 GitHub 链接时，在「查看项目」旁加一行「源码在 GitHub 上」。是文字不是链接：整张卡片是一个链接，里面再嵌链接键盘到不了，
  GitHub 按钮在项目详情页。

### Fixed — 首页项目卡片撑出栏宽

- 数据分析平台卡片的小示意图比一栏宽，卡片跟着变宽，压到旁边那张下面（桌面两栏时）。网格项和卡片加 `min-width: 0`，示意图在卡片里截断。

---

## [1.56.0] — 2026-12-17

### Added — 鼠标移动时留下一串小雪花（#193）

飘雪期间（#184 的同一套开关），用鼠标的访客移动指针时，指针后面会掉下几片小雪花，落一小段就淡掉。系统光标不变。

- 画在飘雪已有的那张画布上，用同一个动画循环：不加第二张全屏画布，也不加第二个循环；代码随 `Snowfall` 一起懒加载。
  所以飘雪关掉、不在季节内、`?snow=0`、减少动效、`/admin` 时都没有拖尾；标签页隐藏时跟着飘雪一起停。
- 纯逻辑在 `src/lib/snowTrail.ts`，有测试：按移动距离生成，每走 24px 一片（距离跨事件累计，慢慢移和快速甩每像素一样多），
  一次 pointermove 最多 3 片（跳跃不会画出一条线），同时最多 24 片、满了就先不生成新的（不删老的，否则快速甩动时最老的那几片才淡到七成就被直接掐掉，尾巴会闪一下）；每片活 0.8–1.4 秒，
  半径 0.7–1.8px（比飘雪的 0.8–2.4 略小），下落 18–34px/s、带一点横向摆动，0.08 秒淡入后线性淡出。指针不动就不生成。
  颜色和透明度上限同飘雪（深色白、浅色 slate）。
- 只给真鼠标：`(hover: hover) and (pointer: fine)` 匹配时才在 window 上挂 passive 的 `pointermove`，并且只认
  `pointerType === 'mouse'`；媒体查询变化时重新判断（实测切到手机模拟后不再生成，切回后恢复）。这条过滤抽成了 `trailsFor(pointerType, 是否在别的画布上)`，有测试。触屏和笔不生成。
- 不碍输入：画布仍是 `pointer-events: none`，不改任何 cursor 样式，监听器都是 passive、不 `preventDefault`。
  指针在别的 `<canvas>` 上时（Playground 的水晶球、落沙、文字漩涡）不生成：那些画布自己在画粒子、接拖拽，
  再叠一层雪花会乱；水晶球拖动时用了 pointer capture，整段拖动的 target 都是它的画布。指针移出窗口再回来时重新起算，
  不会沿着跳跃的那段补雪花。

## [1.55.0] — 2026-12-16

### Changed — 工作项目页、经历和简历按 2026 年度总结更新（#192）

依据是维护者的 2026 年度工作总结；计划和取舍在仓库外的 `plans/projects-update-2026-12.md`，维护者按默认做法批准。

- 项目文字（库里的 Projects，**本 PR 没有写库**）：data-hub、b2b-customer-portal、order-tracking-portal、
  enterprise-manufacturing-analytics 四个的草稿在 `$DRAFTS_DIR/projects/`。前三个的草稿本机已经没有了，这次用只读事务从生产库导出，
  转回 markdown 后再转成 Lexical 与库里逐个比对完全一致，再在上面改，所以加粗、行内代码、链接都原样保留。
  - 四个项目都加了「成果」一节（EMA 是「采购与供应链」一节）：DataHub 六个部门在用、7 天切换、66 个页面 / 65 个 API 模块、
    542 个版本 / 606 个 PR / 7,963 个测试；B2B 门户和订单门户都已对客户开放，B2B 上线以来 127 个版本，订单门户头两个月 36 个版本
    （删掉「头两周 32 个」）；EMA 2026 年起负责 NetSuite 采购和供应链，60 多个 dbt 模型，并链到 from-sql-server-to-databricks 那篇文章。
  - B2B 门户卡片去掉 "not yet open to customers"。
  - 按站点审计概括掉生产系统的网络暴露：DataHub 去掉「开放到公网」、只信任一层反向代理、连错锁号、生产机器上的自托管 runner、
    SFTP 和 30 分钟报警阈值；B2B 门户删掉「网络」一节（只监听回环、代理上 404、讨论过开数据库端口），HTTPS 那条挪到「账号」。
  - 不写上线月份（同 #151），不写业务量、估算和工时金额；B2B / 订单门户的测试数沿用站上原来的数。
  - `jackdeng-hub` 的本机草稿比库里旧，同样从库里导出覆盖，预演显示 nothing to change，免得写库时把本站项目页改回旧稿。
- `scripts/add-projects.ts`：新项目 `erp-migration`（ERP Migration to NetSuite / ERP 迁移到 NetSuite，VWD，2026，completed），
  技术栈 C#、Python、NetSuite、NetSuite SuiteQL、SQL Server（后两项维护者确认）。
- `scripts/patch-projects.ts`：四条补丁本来就是 `fromDraft`，只补了说明这次改了什么的注释。
- 架构示意图：data-hub 供应商那格去掉 "SFTP"；b2b-customer-portal 删掉「反向代理」那格；新增 erp-migration 的三格图
  （旧 ERP → 迁移脚本 → 新 ERP）。`projectDiagrams.test.ts` 里 `card: false` 的测试原来拿 proxy 举例，改用测试里自造的 stage。
- 经历（`profile.ts`）：5 条，去掉 Power BI 那条（没有数字）和「每天数万条记录」（没有依据）；加上六个部门、7 天切换、
  核心单据四个月迁到 NetSuite、60 多个 dbt 模型、组件库三个产品共用、IT 的 AI 插件 25 个 skill。`tech` 加 NetSuite、去掉 Power BI。
  首页简介和 About 的 bio2 不再说三个都是内部应用。
- 简历：DataHub 第 2 条去掉 "over SFTP"，订单门户改成头两个月 36 个版本；三份 PDF 重新生成，仍是一页（Windows 上的 Chrome 打印）。
- Review 后补（同一 PR）：简历 DataHub 第 2 条去掉「30 min」报警阈值，和项目页一致；经历迁移那条中英列的单据对齐（中文去掉「发货」，英文加上会折行、简历变两页）；`erp-migration` 技术栈加上维护者确认的 NetSuite SuiteQL 和 SQL Server。
- 技能（同一 PR，维护者确认）：站上（About、Person JSON-LD 的 `knowsAbout`、Playground 的技能掉落）用完整列表，分六组：
  后端（Python、C#、ASP.NET Core、TypeScript、Node.js、SQL、REST APIs）、数据（SQL Server、PostgreSQL、MySQL、EF Core、Databricks、dbt、ETL、Power BI）、
  Web 前端（React、Vue、Next.js、Tailwind CSS、Payload CMS）、系统集成（NetSuite / SuiteQL、Boomi、EDI / SFTP、Webhooks、OAuth 2.0）、
  新增的「云」（AWS、Azure、Vercel）、工具链（Linux、PowerShell、Git、GitHub、GitHub Actions、Docker、Playwright）。
  简历不再读 `SKILLS`，改读 `scripts/lib/resume.ts` 里更短的 `RESUME_SKILLS`（每组 3–5 项，最后一组叫 Cloud & tools），仍是一页。
  技能掉落加第六种组色（`skillDrop.ts`，加测试确认每组颜色不重复）；胶囊从 27 个变 35 个，375px 下 300px 高的盒子堆出了上沿，
  盒子高度改成 `clamp(440px, 42vw, 460px)`，手机和桌面都看过，35 个都在盒子里。

**本 PR 没有写库。** 合并部署后，先跑 `scripts/snapshot-projects.ts` 留快照，再对 `patch-projects.ts`、`add-projects.ts` 带 `--apply`，要维护者确认。
只读预演见 PR 描述。

## [1.54.1] — 2026-12-15

### Added — 12 月三篇文章的题图（#191）

#189 加进 `publish-drafts.ts` 的三篇当时还没有题图。现在三张都是为这几篇画的示意图（1600×900 JPG），画法和 `hero-one-app` 一样，
文件放在 `DRAFTS_DIR`，源文件不进仓库。

- `history-rewrite-preview-builds`：`hero-history-rewrite.jpg`，一张轨道平面图：主线上分出八条支线，每条都有信号灯，只有两条红色虚线的旧支线没有，
  上面停着车厢；所有支线都止于一道写着 only build production 的闸门。
- `rls-enabled-no-policy`：`hero-rls-vault.jpg`，一座有 21 个上锁隔间的库房，给 Data API 的正门封着，表的所有者 `postgres` 从侧门进。
- `getting-the-education-line-right`：`hero-education-line.jpg`，`profile.ts` 分别连到 About、JSON-LD 和一页 Letter 简历；简历上折成两行的学历
  用红框标出，上边距标着 0.42 in。
- 三条都加了 `hero`、`heroAlt`（英文，描述图上画了什么）、`heroCredit`（`Illustration drawn for this post`，同 `hero-one-app`），
  删掉「还没选题图」的注释。Media 的 `alt` / `caption` 是不限长的 text 字段。
- 只读预演：三篇都还没写进库，`--cover-only` 只会报「no such post」；不带它的预演三张都找到了文件、会上传（106 KB、124 KB、103 KB），
  库里没有同名 media。所以写入时直接 `--only <slug> --apply` 就会连题图一起建，不用再跑 `--cover-only`。

**本 PR 没有写库。**

## [1.54.0] — 2026-12-13

### Added — 三篇新文章进发文脚本：强推历史后的 Preview 构建、Supabase 的 RLS 提示、学历那一行（#189）

`scripts/publish-drafts.ts` 的 POSTS 加三条，正文在 `$DRAFTS_DIR/1{2,3,4}-*-{en,zh}.md`，不进仓库。中英两稿分别写，
中文过了 humanizer-chinese，英文过了 humanizer。数字、日期和提交号都对照过 CHANGELOG、代码和 git 记录。

- `history-rewrite-preview-builds`《改写 git 历史以后，Vercel 拿 9 月的分支连着生产库构建了一遍》：2026-12-14 03:19 UTC 改写历史、
  强推所有分支后，`feat/revalidate-on-change`（`c3b3aa6`）和 `fix/hide-empty-taxonomy`（`bb6e3b0`）的 `vercel.json` 早于 #80、
  没有 `ignoreCommand`，按 Preview 构建，连上生产库，在 #86 删掉的 `tools.tool_type` 上失败，没有写入。当晚的修法都在仓库外面：
  Ignored Build Step 设为「Only build production」（提交里没写 `ignoreCommand` 时的默认值，按 Vercel 文档 `vercel.json` 优先）、
  四个变量限 Production、重新部署并核对，以及 #188 的 CLAUDE.md 规则。分类 `full-stack`，标签 `security`、`vercel`。
- `rls-enabled-no-policy`《Supabase 报了 21 条「RLS Enabled No Policy」，我一条都没改》：Security Advisor 0 error、0 warning、
  21 条 INFO。站不走 Data API，Payload 以表的所有者 `postgres`（带 `BYPASSRLS`）经连接池连接；#82 关掉 `anon` / `authenticated`、
  开 RLS 不加策略是故意的，#161 在 CI 里查。21 = #82 时的 22 张表减去 #86 删掉的 `tool_runs`。什么时候才需要写策略。
  分类 `full-stack`，标签 `security`、`postgresql`、`payload-cms`。
- `getting-the-education-line-right`《把学历那一行写准，再让简历留在一页上》：#186 去掉「(UK)」、两校并列，`alumniOf` 改用
  `institutions`（原来去括号的办法会造出一个不存在的校名），简历上下边距 0.45in → 0.42in 保住一页（Mac 上的 Helvetica Neue
  未验证），三份 PDF、375px 下的样子；站上、简历和各资料页写法要一致。分类 `full-stack`，标签 `nextjs`、`typescript`。
- 标签都是库里已有的（`vercel` 也已存在，预演显示 exists），`NEW_TAGS` 不用加。英文标题都在 60 字符以内，理由同 #167。
- 三篇都还没选题图：POSTS 条目不写 `hero`，脚本照原样建成没有封面的草稿；题图定了再补字段，用 `--cover-only` 挂上。
- 指向纵深防御那篇的链接写成按语言的绝对地址，理由同 #143。

**本 PR 没有写库。** 只读预演见 PR 描述；写入（草稿）、题图和发布等维护者确认。

### Changed — 四个密钥已只给 Production；第 12 篇不写删掉的是什么文件（#189）

- 所有者 2026-12-13 在 Vercel 上把 `DATABASE_URI`、`PAYLOAD_SECRET`、`BLOB_READ_WRITE_TOKEN`（经 Blob store 的连接设置）、`CRON_SECRET`
  改成只给 Production，重新部署了生产并核对过。CLAUDE.md「CI 与部署」原来写「目前还没限定……在那之前上面两层一层都不能撤」，
  改为：这四个变量从 2026-12-13 起只给 Production，保持这样；Preview 构建仍由 `ignoreCommand` 和项目设置两层拦着。
  顺带写明 `CRON_SECRET` 已没有代码读取（`git grep` 只在文档里找到它，#83 删了 callback）。
- `src/payload.config.ts` 里 schema 推送那段注释的 `.env.local` 改成 `.env`，同 #188。只改注释。
- 第 12 篇正文不再说删掉的是简历 PDF，改成「几个不想留在公开历史里的文件」。正文在 `DRAFTS_DIR`，不进仓库。

## [1.53.2] — 2026-12-13

### Security — CLAUDE.md 改正两处：Preview 环境有生产密钥；本地环境文件是 `.env`（#188）

只改文档，代码和 Vercel 设置都没动。

- 「CI 与部署」原来写「Preview 环境里也没有密钥」，不对。2026-12-13 在 Vercel 上核对：`DATABASE_URI`、`PAYLOAD_SECRET`、
  `BLOB_READ_WRITE_TOKEN`、`CRON_SECRET` 是 All Environments，只有 `REVALIDATE_SECRET` 和两个 Turnstile 变量限 Production。
  2026-12-14 03:19 UTC 改写 main 历史、强推后，两个 9 月的分支因为 `vercel.json` 早于 #80 而按 Preview 构建，连上生产库，
  在已删的 `tools.tool_type` 上失败，没有写入。现在写明：Vercel 项目的 Ignored Build Step 已设为「Only build production」
  （2026-12-13）；四个变量改成只给 Production 还要所有者本人操作，记为待办；强推所有分支前要预期 Vercel 和 CI 把每个分支当新推送。
- 原来处处写 `.env.local`，本机实际只有 `.env`。查了加载顺序：脚本的 `loadEnv()` 先读 `.env` 再读 `.env.local`，
  dotenv 不覆盖已有值，同名时 `.env` 为准；Next 和 `payload migrate` 用 `@next/env`，`.env.local` 为准。
  标题、正文和 `REVALIDATE_SECRET` 那一行改成 `.env`，并写明两边的优先级。
- `scripts/lib/refreshSite.ts` 的注释和两条提示（没配 `REVALIDATE_SECRET`、密钥对不上）里的 `.env.local` 改成 `.env`；
  `scripts/schema-drift.ts` 的注释改成「不读任何 env 文件」。行为不变。

## [1.53.1] — 2026-12-13

### Fixed — 页脚的部署日期按加州时间显示（#187）

12 月 13 日晚上在加州部署，页脚却写「Deployed Dec 14, 2026」。`Footer.tsx` 调 `formatDate(build.time, locale)` 时没传时区，
日期按渲染它的运行时的时区算，Vercel 上是 UTC，加州傍晚以后的部署就成了第二天。

- `src/lib/profile.ts` 加 `SITE_TIME_ZONE = 'America/Los_Angeles'`，页脚把它作为 `formatDate` 的第三个参数传入。
  只改页脚这一处：文章、评论、侧栏的日期和 `formatDate` 的默认行为都不变。
- `BUILD_TIME` 由 `next.config.mjs` 在构建时写成 `toISOString()`（带 Z 的 UTC 时刻）。页脚在 `[locale]` layout 里，
  随页面在构建时或 ISR 重新生成时渲染，两种情况在 Vercel 上都是 UTC，所以必须显式指定时区。
- `formatDate.test.ts` 加一条：`2026-12-14T03:48Z` 不指定时区是 Dec 14，用 `SITE_TIME_ZONE` 是「Dec 13, 2026」/「2026年12月13日」。

## [1.53.0] — 2026-12-13

### Added — Playground：限时上线的雪花水晶球（#185）

圣诞节期间的一个小玩具（`snow-globe`）。雪从上往下落，积在地上、积在一行字上（默认中文「圣诞快乐」、英文
「Merry Christmas」，可以自己改，最多 24 个字符），也积在访客画的线上。「扫雪」模式下在雪堆里拖动，雪会顺着拖动方向扬起来，
画的线也一并擦掉；点「摇一摇」，地上的雪全部飞起来，再慢慢落回去。手机上可以直接摇手机。

- **物理**在 `src/lib/snowGlobe.ts`，纯函数，33 条测试。格子 300×180，一个格子要么是积雪，要么是实心（画的线或字）；空中的雪是
  另一组带速度的雪花。雪花撞到下面有东西的位置就变成积雪，侧面撞墙会弹开继续落，不会粘在半空。积雪落在字和线上不滑（这样细笔画上
  也能顶一层雪），落在雪上会按约 45° 慢慢塌下来。雪的总量从头到尾不变，测试里核对摇、扫、画、改字之后总量都对得上。
- **界面**是 `src/components/tools/SnowGlobe.tsx`，按 slug 注册、按需加载，和落沙一样把格子画成放大的位图，空中的雪花按真实分辨率画成小圆点。
  水晶球自己画天空：深色主题是夜空，浅色主题是阴天的灰蓝（白雪在浅色面板上看不见），主题切换时跟着变。devicePixelRatio 最高按 2，
  固定 60 Hz 步进，滚出视野或标签页切到后台时停止绘制，卸载时清理掉所有监听。没有新依赖，CSP 不用改。
- **摇手机**：浏览器直接给 devicemotion 的（Android Chrome）自动接上；iOS 要先授权，所以只在触屏设备上显示「用手机摇」按钮，
  点了才申请，被拒绝时提示改用「摇一摇」。摇的力度按两次读数的加速度差算（`shakeFromMotion`），走路、翻转手机不会触发。
- **减少动效**：开了「减少动态效果」时，水晶球一开始雪已经全部落定、什么都不动，点「下雪」才开始；「摇一摇」是访客自己的操作，
  也会让它动起来。暂停时（包括减少动效的静止开场）改字、画线、扫雪、清掉线条，被扬起或失去支撑的雪会在下一帧落定（`landAll`，每帧最多跑一次，松开指针时再跑一次），
  不会停在半空；网页字体加载完后重画字也走这一步。
- **限时**：工具描述和工具里都写明「限时 · 节日期间上线」。过完节在 `/admin` 把这条工具记录的 `status` 改成 `offline` 即可下架：
  详情页变 404，`/tools`、sitemap、搜索和日志里都不再出现。不要删记录，删了之后 `add-playground-tools.ts` 会把它重新建成 online。
  组件留着，明年改回 `online` 就能再用。
- 工具记录加进 `scripts/lib/playgroundTools.ts`（中英文名称和描述，图标 ❄️），日志加一条 `launch`。
- 顺手修了 `adminCsp.test.ts` 在 Windows 上必挂的问题：`require.resolve` 返回反斜杠路径，原来的正则只认 `/`。CI 跑在 Linux 上，不受影响。

**验证。** 生产库里还没有这条记录，本机也没有 Docker 或 Postgres，所以没法照 CI 那样建一次性库。改用一个不提交的临时页面，照详情页的
排版渲染这个组件，`next build && next start` 后在浏览器里走了一遍：中英文、375px 和 1280px、深浅两种主题、画线、扫雪、摇一摇、改字、
暂停 / 继续；用覆盖 `matchMedia` 再客户端跳转的办法看了减少动效的初始画面；iOS 授权在模拟器里走的是拒绝分支。控制台除了本地没有的
Vercel Analytics 脚本 404 之外没有报错，375px 下 `scrollWidth` 等于视口宽度。没验证的：真实手机摇动、后台标签页暂停（浏览器面板在后台，
rAF 本来就被节流，测不出区别），以及真正的 `/tools/snow-globe` 页面（要等记录写进库）。

**上线步骤。** 合并部署后先不写库。12 月 20 日和全站飘雪一起上线：当天先问过维护者，再写工具记录，`npx tsx scripts/add-playground-tools.ts` 看计划，确认后再带 `--apply`。在那之前这个工具不出现在 `/tools`，Playground 日志里这一条（日期定为 2026-12-20）也不显示。

## [1.52.1] — 2026-12-13

### Fixed — 人工智能硕士写明在浙江工商大学萨塞克斯人工智能学院就读（#186）

学历里原来写「M.S. AI & Adaptive Systems — University of Sussex (UK)」。这个学位是在杭州读的：浙江工商大学萨塞克斯人工智能学院是教育部批准的
中外合作办学机构，学生拿萨塞克斯大学的完整学位，学位证上两所学校的名字都有。「(UK)」让人以为在英国就读，背景调查时对不上。

- `src/lib/profile.ts` 的 `EDUCATION`：学位英文改为 `M.S. Artificial Intelligence & Adaptive Systems`（中文仍是「人工智能与自适应系统硕士」），
  学校改为 `University of Sussex · Sussex AI Institute, Zhejiang Gongshang University (China)`，年份不变。关于页、打印版、简历和
  结构化数据都从这里取。
- 学历条目加了可选的 `institutions`。Person 结构化数据的 `alumniOf` 原来是把 `school` 末尾的「(…)」去掉当校名，新字符串会变成一个
  不存在的机构名；有 `institutions` 时改用它，这一条给出 University of Sussex 和 Zhejiang Gongshang University 两所，其他条目照旧。
  `jsonLd.test.ts` 的期望值随之更新。
- 简历 PDF 重新生成。新的学校名在简历上折成两行，把最后一行学历挤到了第二页，所以 `scripts/lib/resume.ts` 的页面上下边距从 0.45in
  改为 0.42in（左右仍是 0.55in），内容一字没删。这是在 Windows 的 Chrome（Arial）上验的一页；Mac 上用 Helvetica Neue 渲染时要再看一次。

## [1.52.0] — 2026-12-13

### Added — 12 月 20 日到 1 月 1 日全站飘雪，顶栏可以关掉（#184）

圣诞到元旦期间，公开页面上落一点稀疏的雪。作品集网站，只想要一点安静的节日感，不做装饰。

- 时间窗口在 `src/lib/snowSeason.ts` 的 `SNOW_SEASON`（月/日，每年复用，两端都含），按**访客本地时间**在浏览器里挂载后判断。
  不在服务端判断：页面是 ISR 缓存的，服务端的日期会和缓存一样旧，季节开始或结束那天还会和客户端对不上、引起 hydration 不一致。
  服务端和客户端首次渲染都什么也不画。边界有测试：12-19 23:59 关、12-20 00:00 开、1-1 23:59 开、1-2 关。
- `?snow=1` 强制打开、`?snow=0` 强制关闭，不看日期，供季节外测试用；不存储，整页刷新后失效（站内跳转时保留，因为 layout 不重新挂载）。
  季节外只靠 `?snow=1` 打开时，按钮的开关只记在内存里、不写 localStorage：否则 12 月 13 日测试时关掉，会写进和真正季节同一个键，20 日就不下雪了。
- 标签页重新可见（`visibilitychange`）和从 bfcache 恢复（`pageshow`）时重新判断一次，开着跨过 12-19→20 或 1-1→2 的页面也会跟着变；
  `?snow=` 仍取挂载时的值。另一个标签页开关时，通过 `storage` 事件同步。
- 加载方式：`SnowHost`（在 `[locale]` layout 里，很小）挂载后判断，季节内且没被关掉时，等 `requestIdleCallback`（无此 API 时 `setTimeout`）
  再用 `next/dynamic`（`ssr: false`）加载 `Snowfall`。画布和动画单独一个 chunk（约 2.3 KB，gzip 1.3 KB），季节外、关掉时、减少动效时都不会请求。
  不用第三方库，不改 CSP。
- 画法：一张 fixed 全屏 `<canvas>`，`pointer-events: none`、`aria-hidden`，打印时隐藏。雪花数按视口面积算（每 28000 px² 一片，8 到 48 片：
  375×812 的手机 11 片，1440×900 起 48 片），devicePixelRatio 最多取 2，约 30 fps，页面隐藏时停掉动画循环，窗口变化时重算尺寸和片数，卸载时全部清理。
  深色主题是白色、浅色主题是灰蓝（slate），透明度都压得很低；切换主题时跟着变（观察 `<html>` 的 class）。
- 层级 `z-index: 45`：在页面内容（最高到 2）之上，在顶栏（50）、跳转链接（100）、搜索面板（200）、阅读进度条和 toast 之下。
- `prefers-reduced-motion: reduce` 时完全不出现，连按钮也不显示；媒体查询变化时跟着变。`/admin` 用的是 Payload 自己的 layout，没有它。
- 顶栏加一个雪花按钮（`SnowToggle`），样式同手机上的主题按钮（30×30），`aria-pressed`，中英文案在 `nav.snow*`。只在季节内（或 `?snow=1`）显示，默认开。
  关掉后在 localStorage 记 `jd-snow-off-<季节开始的年份>`（1 月 1 日算上一年的季节），本季不再出现，下一年默认又是开的。
- 按钮在挂载后才出现，为了不挤动顶栏，它放在右侧按钮组左边、脱离文档流（绝对定位），实测加载前后 layout-shift 记录为空。

### Changed — 640–895px 的顶栏改紧凑（#184）

这个宽度区间里顶栏原来就是满的：640px 时溢出约 15px，到 860px 左右都放不下雪花按钮，按钮会压住最后一个导航链接。
现在这一段导航链接左右内边距从 10px 改为 5px（链接内边距挪进 `.ds-nav-link`），搜索按钮只显示放大镜图标、不显示「搜索」和快捷键，
样式同手机上的搜索按钮（aria-label 仍带快捷键）。896px 起和原来一样。顶栏不再溢出，所有宽度上雪花按钮都在、不压链接。
实测按钮左边缘到最后一个链接的距离（en / zh）：640px 10 / 55，700px 40 / 85，768px 31 / 77，840px 67 / 113，895px 95 / 140，896px 19 / 72，375px 离 logo 82 / 89。

## [1.51.0] — 2026-11-07

### Added — 新文章《租房网站告诉你有哪些房，没告诉你先联系哪一套》（#175）

介绍 [rental-search](https://github.com/ArthurDJ/rental-search) 1.0.0：在用户自己的浏览器里搜租房网站，逐套打开，实测车程，
算每月实际花费，核对有没有下架、像不像诈骗；给房东的消息只起草、不发送。正文的例子来自 2026-11-06 在 Kelowna 的完整测试：
六个网站和跳过的 Castanet（人机验证）、车程拿 Google Maps 区间的慢端和上限比、一份旧清单重新打开后 5 套已下架、一套疑似诈骗
怎么排除；评测数字出自 skill 仓库的 `evals/README.md` 和三轮评测记录（最后一轮 62/62 对 55/62，大城市租房规定的用例分不出高下，
触发查询没跑）。中英两稿都过了 humanizer / humanizer-chinese。

- `scripts/publish-drafts.ts` 加入这篇（slug `which-rental-to-contact-first`），分类 `backend`、标签 `ai`，和两篇机票文章一致。
  正文在 `$DRAFTS_DIR/11-rental-search-{en,zh}.md`，不进仓库；编号用 11，因为 09、10 已经被别的文章占了。
- 正文不写房源地址、房东和任何个人信息。Kelowna 写成 skill 完整测过的城市，20 分钟写成测试设定的车程上限；Facebook 上
  「再次发消息」只按 `sites.md` 里的规则写。
- 题图：Walker Evans 1938 年 8 月在纽约 61 街拍的出租公寓招牌（美国国会图书馆 FSA/OWI，digital ID `fsa.8a19114`，公有领域）。
  用的是 Wikimedia Commons 上同一张 LOC 扫描（4110×2734），裁成 1600×1000，和之前的题图一样。
- 指向第一篇机票文章的链接写成按语言的绝对地址，理由同 #143。

**本 PR 没有写库。** 只读预演见 PR 描述；写入（草稿）、上传题图和发布等维护者确认。

## [1.50.0] — 2026-11-07

### Added — 项目页加上两个 Claude skill：rental-search 和 flight-trip-planning；项目可以手动排序（#174）

两个 skill 都在 GitHub 上公开，MIT 许可，所以项目页可以放仓库链接。Jack 要它们排在工作项目后面。

- `scripts/add-projects.ts` 加两条，「做于」和 jackdeng-hub 一样写「Personal / 个人项目」，年份 `2026–`，进行中，不置顶，排序 10：
  - `rental-search`（Rental Search Skill for Claude / 租房搜索 Claude skill）：在用户自己的浏览器里搜租房网站，
    实测早高峰通勤，算实际月花费，核对房源是否还在、是不是诈骗，输出 Excel、CSV 和网页；不联系房东、不付款。1.0.0。
  - `flight-trip-planning`（Flight Planning Skill for Claude / 机票规划 Claude skill）：决定订哪张机票，在航司官网核实价格，
    用盈亏平衡判断给可退、可改、基础票定价。3.0.0。长描述链到本站写它的两篇文章。
- 条目可以带 `githubLink` 和 `sortOrder`，写库时一起写进去，预演会打印出来。不写时 `githubLink` 留空、`sortOrder` 为 0。
- 正文是 `$DRAFTS_DIR/projects/<slug>.<locale>.md` 里的四份草稿，不进仓库。内容取自两个仓库的 README 和 CHANGELOG，
  不含任何人的个人信息；中英两稿分别过了 humanizer / humanizer-chinese。
- 两个项目没有架构示意图（`src/lib/projectDiagrams.ts`），详情页和卡片照常不显示图。

### Added — 项目的 `sortOrder` 字段（#174）

项目列表原来只按创建时间倒序，新建的记录总排第一，两个 skill 会压在工作项目上面。

- `Projects` 加数字字段 `sortOrder`（后台侧栏「排序」），默认 0，小的在前，相同时新建的在前。
  `/projects`、详情页的「其他项目」、首页的置顶项目、搜索索引都改用 `src/lib/projectOrder.ts` 的同一个排序；
  `/projects/archive` 仍按年份分组，同一年里先按 `sortOrder` 再按新旧（`sortArchive`，加了测试）。
- 没有沿用已有字段：`isPinned` 管首页精选，拿它排序的话，以后改首页置顶会顺带改项目页的顺序；`madeAt` 是分语言的自由文本，
  拿「Personal」做判断太脆。改 `createdAt` 这种回填，下次再加工作项目又会排到 skill 前面去。
- 迁移 `20261107_000001_projects_sort_order` 手写，只加一列 `projects.sort_order numeric DEFAULT 0`。已有的 5 个项目由默认值
  填成 0，生产库不用另外写值，顺序和现在一样。
- `add-projects.ts` 第二个问题顺带修了：记录先写英文、再写中文，两次调用。中文那次失败的话，重跑原来会当成「已存在」跳过。
  现在重跑会查中文名称和短描述（不回退到别的语言），缺了就报出来，带 `--apply` 时补写中文那一半。读库只取 slug、名称和短描述，
  所以迁移跑之前演练也能跑。

### 合并后

顺序不能反（每一步先看演练，要 Jack 确认）：

1. 对生产执行 `npm run migrate`。必须在这个 PR 部署之前：新代码排序时会读 `sort_order`，库里没有这列时项目页会报错。
2. `DRAFTS_DIR=… npx tsx scripts/add-projects.ts --apply`，建两个 skill 项目。迁移之前跑会在建记录时失败。
3. 合并，部署后在线上看 `/en/projects`、`/zh/projects` 和归档页的顺序。

只读预演对生产库跑过（迁移之前）：已有的三个项目跳过，要新建的正好是这两个。

## [1.49.2] — 2026-11-03

### Changed — 联系邮箱定为 Gmail（#173）

- 网站和简历上的联系邮箱继续用 Gmail，这是 Jack 定下的，不再计划改成 `hello@jackdeng.cc`。`src/lib/profile.ts` 里 `CONTACT_EMAIL`
  的注释原来写着「转发配好以后再换」，像一条待办，现在写明是有意的选择：域名没有 MX 记录，`@jackdeng.cc` 的地址会退信，没配好转发前不要用。
  页面和简历不变。

## [1.49.1] — 2026-11-02

### Added — 纵深防御那篇文章；两篇机票文章补题图（#172）

- `publish-drafts.ts` 加入新文章「每一层都假设前面那层已经失守」/ *Each layer assumes the one in front has failed*（`each-layer-assumes-the-last-failed`，
  全栈分类，标签 security、nextjs、payload-cms、postgresql）。按层讲这两个月查出来的六处：Supabase 的 anon/authenticated 权限（#82、#161）、
  REST 访问规则和 `PAYLOAD_SECRET`（#74）、评论的人机验证（#36、#156、#160）、草稿标题随 404 泄露（#89）、后台 CSP（#103、#162）、
  写库守卫（#159）。文中的数字和日期都对过 PR 描述：22 张表、0 条已批准评论、7 个测试、5 秒超时、9 月 26 日和 28 日。中英两稿都过了
  humanizer / humanizer-chinese。
- 题图：Neuf-Brisach 要塞平面图，1705 年，法国国家图书馆藏，公有领域；层层城墙和护城河对应文章的意思。
- 两篇机票文章原来没有题图，博客列表里是占位图。现在用 Jack Delano 1941 年 7 月在华盛顿国家机场拍的两张照片（美国国会图书馆，公有领域）：
  候机厅落地窗前看飞机的人（*The cheapest flight isn't always the one to book*），主候机厅里指路的老人（*Flight skill 3.0*）。
  这两篇的 markdown 不在这台机器上，正文也不该重写，所以 `publish-drafts.ts` 加了 `--cover-only`：只给已存在、还没有封面的文章挂上
  条目里的题图，不读 markdown、不动正文，演练照样只读。
- 合并前 `/code-review`（high）找出 3 条，修了 2 条：第一篇机票文章条目上的注释还说「下次运行会挂上」，其实那条路要读 markdown，
  改成指向 `--cover-only`；`--cover-only` 和 `--meta` 一起用时 `--meta` 会被悄悄忽略，现在直接报错退出。没改的一条：slug
  `each-layer-assumes-the-last-failed` 和标题措辞不同，意思一样，留着。
- 题图都裁成 1600×1000，和之前的题图一样；署名写在 media 的 caption 里，文章页题图下面显示（#165）。

### 合并后

写库（先看演练，再写，要 Jack 确认）：`--only each-layer-assumes-the-last-failed --apply`（建为草稿，再发布），
`--only when-the-cheapest-flight-is-wrong --cover-only --apply`、`--only flight-skill-v3 --cover-only --apply`（挂题图）。

## [1.49.0] — 2026-11-02

### Changed — 首页和关于页分工（#171）

技能和学历在首页、关于页各完整列了一遍，用的是同一份数据；最详细的自我介绍（首页「详细」那四段）反而只在首页，关于页的三段更单薄。
首页当初（#47、#63）要兼当简历，所以什么都放。#114 之后简历 PDF 从站点数据生成，首页顶部就能下载，首页不用再兼这个职。

- **首页**只讲是谁、在做什么、做过什么：简介只留短版，去掉「简短 / 详细」切换（`IntroSwitch` 删掉，首页少一个客户端组件）；
  删掉技能、学历两节，经历列表下面加一行「技能、学历和每份工作的完整要点都在关于页 →」；经历标题旁原来的「完整经历 →」去掉，免得同一节两个链接。
  左侧目录随之变成：关于、经历、精选项目、最新文章。
- **关于页**的简介换成原来首页的四段长版，删掉原来的三段（含「下班后通常在调某个流程……ETL 比昨天慢了 3 秒」那段）。
  经历、技能、学历、链接、联系卡片不变，打印仍是完整简历。
- 首页打印不再有技能和学历；完整简历看 PDF 或关于页。
- 文案：`home.introLong1–4` 挪成 `about.bio1–4`，删掉 `home.bioGroup/bioShort/bioLong/educationHeading/skillsHeading/experienceMore`，
  新增 `home.backgroundNote`（中英各一句，过了 humanizer）。没有新事实。

合并前 `/code-review`（high）找出 4 条，都修了：原来关于页第一段是唯一写所在地（加州）的地方，换掉后关于页和它的打印版都不写在哪，
现在名字下面加一行，用首页那句「现居加州」；`.ds-fade`、`.ds-chip` 只给删掉的切换和技能标签用，CSS 一起删掉；两条注释改成写现在的样子。

**验证。** `next build && next start`（读生产库）：中英首页只剩关于、经历、项目、文章四节，链接指向 `/en/about`、`/zh/about`；
中文关于页是四段长版；375px 无横向滚动；`scripts/smoke.py` 全过。

## [1.48.0] — 2026-11-02

### Added — 项目架构示意图（#170）

项目页原来只有文字，卡片封面是同一块点阵，五张看起来一样。工作项目不能放截图，现在每个项目有一张不含敏感信息的架构示意图。

- **详情页**：标题下面一张完整的图，从左到右，虚线框是分组，高亮的是这个项目本身，其余是上下游。下面一行说明「架构示意，做了简化」。
  640px 以下竖排，箭头朝下。
- **卡片**：首页和项目列表的卡片顶部换成一行小图。分组只显示名字（数据平台的四层除外，够短），反向代理不上卡片，
  箭头先缩、方框不缩，375px 下没有文字被截断。项目列表的卡片原来没有封面，首页卡片原来是点阵；没有图的项目照旧用点阵。
- 用 HTML/CSS 画，不是图片：文字走 `messages`（`projectDiagrams.<slug>`），中英文都能切换，颜色跟主题走，深色模式不用另画。
  结构在 `src/lib/projectDiagrams.ts`，按 slug 登记；组件是 `src/components/ProjectDiagram.tsx`。
- 内容都取自现有项目页：只写「ERP」「供应商」，不写厂商、供应商名字和数据量。
- 5 条新测试。`i18n:check` 只比对两份 json 的键，查不出图里用了 json 里没有的键（页面上会显示原始键名），所以测试对每个语言核对
  「图用到的键」和「json 里有的键」完全一致；删掉一个键，测试会失败（验过）。另外每张图恰好一个高亮、`card: false` 只影响卡片。

合并前 `/code-review`（high）找出 7 条，修了 6 条：图加上列表语义，读屏能听出步骤顺序和分组；文案的命名空间改成 camelCase（`b2bCustomerPortal`），
和 `en.json` 开头的命名规则一致；卡片封面直接用 `.ds-dot-cover`，悬停时点阵照旧漂移，点阵样式也不再写两份；项目列表里没有图的项目
退回点阵封面，和首页一致；手机上分组里的方框改成竖排，Bronze → Silver → Gold → Mart 的顺序不再被折成两行。没修的一条：图按 slug 登记，
在后台改了 slug，图就退回点阵，单元测试连不到数据库，查不出来，已在代码里注明。

**验证。** `next build && next start`（读生产库）：中英文 5 个详情页都是 200、都有图、没有原始键名；首页和项目列表的卡片有封面；
375px 和深色模式看过；`scripts/smoke.py` 全过。参考图来自 Lazyweb（Hightouch 的流程图、s2 的分组框）。

## [1.47.1] — 2026-11-02

### Changed — 今天的文案补跑 humanizer（#169）

#147 之后写的文案只有 #168 正式跑过 humanizer / humanizer-chinese，其余是自己对着清单查的。这次把简历项目条目、首页 meta description、
分类描述、三篇英文标题、项目短描述都过了一遍，大部分没问题，改了 6 处，事实和数字不变：

- 简历：EDI 那条从三个名词短语改成三个完整分句；ERP 写入那条补上谓语；两处弯引号换成直引号。简历重新生成，中英都还是一页。
- 分类描述（中文）：「后端」的「以及」改「还有」，和「数据」那条不再是同一个句式；「全栈」的「从前到后怎么做」改成「是怎么做出来的」。
- 项目短描述（草稿，写库走 `patch-projects --only`）：数据中台英文的残句 "In production and released by tag." 补成完整句；
  订单查询门户中文去掉多余的「它的」。

### 合并后

写库（先看演练，再写）：`npx tsx scripts/patch-copy.ts --apply`；
`DRAFTS_DIR=~/Projects/blog-drafts npx tsx scripts/patch-projects.ts --only data-hub --apply` 和 `--only order-tracking-portal --apply`。

## [1.47.0] — 2026-11-02

### Changed — 经历写进三个 .NET 应用；项目标签显示起始年份（#168）

**经历落后了半年。** 首页、关于页和简历里，Value Windows & Doors 那段只写了数据平台、Power BI 看板和「用 React 做内部门户」，
这半年最主要的工作，三个接公司 ERP 的内部 .NET 10 应用（数据中台、B2B 下单门户、给客户查订单的只读门户）一个字都没有。

- `TIMELINE`（首页、关于页、简历共用）：新增第一条写这三个应用；看板那条去掉「React 内部门户」，免得和第一条重复；技术标签加上
  .NET、ASP.NET Core、Vue。首页一句话摘要同步改。
- 首页简介（短版 `intro` 和长版 `introLong2`）也写进这三个应用，中英两份。
- 不写供应商、ERP 厂商和上线月份，和简历上的约定一致。简历重新生成，仍是一页：为此英文的数据管道那条压成一行
  （去掉 "across departments"），中文不变。

**项目标签。** 五个项目原来都标「进行中」，对访客没有信息量。现在进行中的项目显示起始年份（`year` 字段的「2026–」显示为
「2026 – 至今」/「2026–present」，中性灰色），已完成和暂停的照旧显示状态色。逻辑在 `src/lib/projectBadge.ts`，首页卡片、项目列表、
项目详情（含「其他项目」）共用；原来四处各写一份标签映射。4 条新测试。

**验证。** `next build && next start`（读生产库）：中英首页、项目列表、项目详情显示年份标签，页面上不再出现「进行中」；新经历和新简介在
首页、关于页都显示；375px 下无横向滚动；smoke 全过。

合并前 `/code-review`（high）找出 1 条：标签对象在三处重复构建，已收进 `badgeLabels()`。

新增和改动的文案都跑过 humanizer（英文 `humanizer`、中文 `humanizer-chinese`）：英文简介和摘要去掉重复的 company 和叠在一起的 and；中文简介去掉重复的「公司」，三个应用不再写成「一个……一个……一个……」的三连。

---

## [1.46.4] — 2026-11-02

### Changed — 分类描述和三篇英文标题（#167）

- **分类描述**：「后端」还写着 GraphQL（#74 就关了），改为「服务端的活：API、系统集成，以及接进系统里的 AI 工具」；「全栈」「数据」原来没有描述，
  分类页的描述退回到「全栈 分类下的文章」这种模板句，现在补上。中英各一份。
- **三篇英文标题超过 60 字符**，搜索结果里会被截断（#153 只能去掉「 — Jack Deng」后缀，标题本身还是超长）：
  - LCP 那篇 61 → 55：`The redirect I explained away: mobile LCP 3.8 s → 2.2 s`
  - 「大肥鱼」62 → 43：`My DeepSeek "fat fish" bot only talks to me`
  - SQL Server 迁移 63 → 59：`Migration notes said "off by at most one." It was two days.`
  中文标题不变，slug 不变，链接不受影响。
- 新脚本 `scripts/patch-copy.ts`：默认只打印旧 → 新，`--apply` 才写，已是目标值的跳过。`publish-drafts.ts` 里这三篇的 `title` 同步改，
  免得以后跑 `--meta` 把旧标题写回去。

### 合并后

写库已确认过（先看演练，再写）：`npx tsx scripts/patch-copy.ts --apply`

---

## [1.46.3] — 2026-11-02

### Fixed — 文章页「相关文章」的标题层级（#166）

线上 Lighthouse 无障碍检查里，《我也养了一条“大肥鱼”》中文版是 98，扣分项 `heading-order`：文章标题是 h1，正文没有 `##` 小节，
下一个标题就是「相关文章」的 h3，跳过了一级。有小节的文章中间隔着 h2，所以只有部分文章出问题。

- 「相关文章」改成 h2，和下面的评论区标题同级。
- `BlogCard` 加可选的 `heading`（`'h2' | 'h3'`，默认 h2）：列表页的卡片紧跟页面 h1，用 h2；放在自带 h2 的区块里时用 h3，
  即文章页的相关文章和首页的「最近文章」。两条新测试。

**验证。** `next build && next start`（读生产库），Lighthouse 无障碍：「大肥鱼」中英文、LCP 那篇、首页中英文、博客列表都是 100。
「大肥鱼」中文版的标题顺序变成 h1 → h2（相关文章）→ h3、h3（卡片）→ h2（评论）。smoke 全过。

---

## [1.46.2] — 2026-11-02

### Fixed — 文章题图下显示署名（#165）

题图的署名一直存在媒体记录的 `caption` 字段里（`publish-drafts.ts` 上传时写入），但文章页从来不显示。大部分题图是公有领域或
「no known restrictions」，不署名没问题；有两张不是：《The last mile is not the model》的服务器照片是 CC BY-SA 3.0，
《我也养了一条“大肥鱼”》的题图是 CC BY-NC-SA 4.0，这两种许可都要求注明作者。

- 文章页的题图改成 `<figure>`，下面用 `<figcaption>` 显示 `caption`（12px、次要文字色）；没有 caption 或没有题图时不显示。
- 只读查过生产库：已发布的 8 篇里 6 篇有题图，6 张都有署名，所以不用补数据。

**验证。** `next build && next start`（读生产库）：四篇文章（中英各两篇，含没有题图的一篇）署名显示正确，没有题图的不多出空行；
375px 下无横向滚动，深色主题署名对比度约 6:1；Lighthouse 无障碍：英文那篇 100。中文「大肥鱼」那篇 98，扣分项 `heading-order`
（侧栏的 h3 紧跟标题 h1）线上本来就有，和这次改动无关，另外处理。smoke 全过。

---

## [1.46.1] — 2026-11-02

### Added — LCP 文章的题图（#164）

《一个被我解释掉的 307》配上题图：1905 年《American Telephone Practice》（Kempster B. Miller）里的一张接线室照片，拱窗下一长排话务员在插线转接。
图来自 Internet Archive 扫描、经 Wikimedia Commons 发布，标注「no known copyright restrictions」，和之前几篇的题图同一类来源。
原图 3152×2100，裁掉扫描边、按其他题图的比例裁成 16:10，缩到 1600×1000，放在 `DRAFTS_DIR/hero-switchboard.jpg`。
`publish-drafts.ts` 的条目补上 `hero` / `heroAlt` / `heroCredit`；文章已经建好、还没有题图，重跑 `--only` 时 `uploadHero` 会把它挂上。

---

## [1.46.0] — 2026-11-02

### Added — 新文章《一个被我解释掉的 307：手机上的 LCP 从 3.8 秒降到 2.2 秒》（#163）

写手机 LCP 的两轮优化（#106、#154）：第一轮的四项改动和没采用的 `inlineCss`；当时把每页前面的 307 解释成 Early Hints、写下「真实访客
不受影响」；11 月发现是 `withPayload` 加的 `Critical-CH` 让 Chrome 每个页面请求两次；博客列表的第一张图其实在第二张卡片上；剩下约 2 秒
是 Lighthouse 把约 200KB 的 JS 按慢速 4G 算进 LCP。数字都出自 CHANGELOG 和 11 月 2 日的线上实测。

- `scripts/publish-drafts.ts` 加一条（`the-redirect-i-explained-away`，分类「全栈」，标签 nextjs、payload-cms，以及新标签 `performance`，
  第一次写入时创建）。暂无题图。
- #106 的条目里那段「Early Hints、真实访客不受影响」原样保留，后面加了一条更正，指向 #154。文章结尾提到了这条更正。
- 正文中英两版都过了 humanizer（humanizer-chinese / humanizer）。

### 合并后

写库要先确认。先演练再写，文章建为草稿，发布在 /admin 里点：

```
DRAFTS_DIR=~/Projects/blog-drafts npx tsx scripts/publish-drafts.ts --only the-redirect-i-explained-away
DRAFTS_DIR=~/Projects/blog-drafts npx tsx scripts/publish-drafts.ts --only the-redirect-i-explained-away --apply
```

---

## [1.45.14] — 2026-11-02

### Security — 后台也强制执行内容安全策略（#162）

站点从 #103 起强制执行 CSP，`/admin` 一直只开着 report-only：只记录、不拦截，因为后台加载 Payload 自己的编辑器代码，从没对照过这套策略。
违规只会写进 Vercel 的函数日志，而这个账号的日志只留约一小时，所以没法靠日志判断后台有没有违规。

**做法：在本地实测。** 用一次性的 Postgres 跑完迁移、灌入示例数据，建了一个只存在于这个库里的测试管理员，`next build && next start` 后登录，
逐个打开仪表板、文章/媒体/评论列表、项目和工具的编辑页、账号页，并在文章编辑器里插入一个代码块。Chrome 报出两类违规：

- **Gravatar 头像**：Payload 默认从 `www.gravatar.com` 加载头像（会把编辑者邮箱的哈希发给第三方）。改为 `admin.avatar: 'default'`，用 Payload 自带的头像，不再请求外部。
- **Monaco 代码编辑器**：代码块的编辑器由 `@monaco-editor/loader` 从 jsDelivr 加载（十几个脚本、样式表、图标字体、worker）。
  后台单独的策略只放行这一个版本的路径 `https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/`，不放行整个 CDN；前台策略不变。

然后 `/admin` 改为强制执行这套后台策略。重新构建后同样走一遍：代码编辑器正常加载，页面上没有 Gravatar 图片，没有因 CSP 被拒的请求。

- `src/lib/adminCsp.test.ts`：读 `@monaco-editor/loader` 实际加载的地址，和策略里放行的路径比对。依赖升级把 Monaco 换了版本时，这条会先失败
  （把版本改成 0.54.0 试过，确实失败），否则后台代码编辑器会悄悄变成空白。
- `scripts/smoke.py` 第 4 项改为：站点和后台都强制执行，只有后台带 Monaco 的路径。
- `next.config.mjs` 里两套策略由同一个 `policy()` 生成；CSP 报告接口的注释和 `AI_DEPLOY.md` 同步改掉。

---

## [1.45.13] — 2026-11-02

### Added — CI 检查每张表都开了 RLS（#161）

#82 给当时的 21 张表开了 RLS，并收回了 `anon` / `authenticated`（Supabase Data API 用的两个角色）的权限。之后新建的表不会自动开 RLS，
也没有任何东西会发现：Data API 关着时没事，哪天被打开，这张表就会对持有公开 anon key 的人开放。

- 新增 `scripts/check-rls.ts`（只读）：`public` 下每张表都要开 RLS；这两个角色存在时，它们对任何表和序列都不能有权限。
- CI 的 `typecheck` job 在跑完迁移后执行它，查的是迁移建出来的库，所以哪条迁移建了表却没 `ENABLE ROW LEVEL SECURITY` 会在合并前失败。
  CI 的 Postgres 没有这两个角色，权限那一半只在有角色的库上查。
- 本地验证：迁移建出的库通过（21 张表全开）；手工加一张没开 RLS 的表、给 `anon` 一个 `SELECT`，两处都报出来并失败。
- 对生产跑了一遍（只读）：21 张表全开 RLS，两个角色在表和序列上都没有权限。
- CLAUDE.md 迁移一节写明新表要开 RLS、CI 会查。

合并前 `/code-review`（high）找出 1 条：原来只查表的权限，没查序列，已在本 PR 里补上。

---

## [1.45.12] — 2026-11-02

### Added — 评论提交接口、sitemap、RSS 补上测试；「哪些工具对外可见」只写一处（#160）

体检指出这几处有逻辑、没测试，`smoke.py` 只确认页面能打开：

- **`POST /api/comments/submit`**（7 条）：正常写入时状态是 pending、带上限流用的客户端地址、不把 Turnstile token 写进库；请求体不合法时
  不问 Cloudflare；人机验证失败不写库；生产环境没配 Turnstile 时拒绝（503），开发环境放行；防垃圾钩子的 `rate_limited` / `bot_detected`
  原样返回；其他错误一律 `unavailable`，不外泄错误信息。
- **sitemap**（5 条）：只查已发布文章和对外可见的工具；没文章用的分类、标签和没有 slug 的项目不列；日期取内容的修改时间，没日期的页面不写；
  每条都有中英和 x-default。
- **RSS**（5 条）：按请求的语言查询（不传 locale 会回落到中文，CLAUDE.md 记过这个坑），未知语言当英文；链接指向对应语言；
  标题和摘要转义；频道日期取最新修改；返回 XML、不走共享缓存。
- **修了一处**：文章没有发布时间时，`pubDate` 原来用「现在」，同一篇文章每次抓取日期都变，阅读器可能当成新文章；现在不写 `pubDate`（RSS 里它是可选的）。

**「哪些工具对外可见」只写一处。** 「在线且公开」这两个条件原来在集合的读取权限、`/tools` 列表、`/uses`、sitemap、搜索索引里各写一遍，
注释说它们一致，但没有东西保证。现在都调 `listedTools()`（`src/lib/listedTools.ts`）；工具详情页另外也显示维护中的工具，是有意的，不改。
`/tools` 列表原来最多 50 个，和 sitemap、搜索（已不设上限）对不上，改为全部。

**验证。** `next build && next start`（读生产库）：`/tools` 中英各 9 个，`/uses`「我自己做的」3 个，sitemap 9 个工具，搜索能搜到，
公开 API 返回 9 个；中文 RSS 7 篇都有 `pubDate`；smoke 全过；375px 下 `/zh/tools`、`/en/uses` 无横向滚动。测试 446 → 457 条。

合并前 `/code-review`（high）找出 3 条：共享的筛选对象可能被就地修改（改成每次返回新对象的函数）、`/tools` 的 50 个上限、过时的注释路径，都在本 PR 里改掉。

---

## [1.45.11] — 2026-11-02

### Security — 写库脚本的守卫改为「不是本机就算生产」（#159）

`requireApply()`（`scripts/lib/env.ts`）原来只把 `*.supabase.co` / `*.supabase.com` 当生产，其余一律放行：数据库换到别的主机、
`DATABASE_URI` 没设或写错，写库脚本都会不带 `--apply` 直接写。现在反过来，只有本机数据库（`localhost` / `127.0.0.1`，
不带查询参数）不需要 `--apply`，判断复用 schema 推送那条（`src/lib/localDatabase.ts`），其余都按生产处理。

- CI 的 seed 连的是 `localhost:5432`，不受影响；本地对生产库的只读演练也不受影响（只有 `--apply` 才走到守卫）。
- 拒绝时的提示加了一句「不是 localhost 的都算」；`describeTarget()` 和 `requireApply()` 可以传入参数，便于测试。
- 新增 `scripts/lib/env.test.ts`（6 条），其中 5 条在旧代码上失败。用一个假的远程地址跑 `seed.ts`，确认被拒。
- CLAUDE.md 里对守卫的描述同步改掉。

---

## [1.45.10] — 2026-11-02

### Fixed — 补做 review：今天已合并的 PR 里的 3 个问题（#158）

CLAUDE.md 要求合并前对每个 PR 跑 `/code-review`（high）。#149–#153 和 #133 合并时都没跑，这里补上，对它们合起来的代码改动
（不含 CHANGELOG、路线图、PDF、锁文件）做了一遍，找出 3 条：

- **`patch-projects.ts --only` 后面忘了写 slug**：原来 `only` 是 undefined，脚本就当没写，跑**全部**补丁；和 `--apply` 一起时会把所有补丁写进生产库。
  现在直接报错退出。
- **`fitDescription` 漏掉正好在上限处结束的句子**：句号要求后面跟空格，而检查只看前 160 个字符，句号在第 160 个字符时后面的空格看不到，
  就退到逗号处截断加「…」。现在多看一个字符。
- **缩写被当成句末**：「e.g.」「vs.」「U.S.」这类后面跟空格的点会被当作句号，描述可能截成「…e.g.」。现在排除常见缩写。

两条新测试在旧代码上都失败、新代码上通过。测试 434 → 436 条（与 #154、#156 合并后会更多）。

---

## [1.45.9] — 2026-11-02

### Changed — Payload 全家桶锁步升到 3.92.1（#157）

`payload` 和 6 个 `@payloadcms/*` 一起从 3.92.0 升到 3.92.1（10 月 27 日发布，已过 7 天冷却期）。这一版全是 bug 修复，没有表结构变化，
其中三条修的正是本站在用的 `storage-vercel-blob`：带随机后缀时保留回执键、各尺寸图的文件名分开、处理后的客户端上传从临时文件读。
另有「重置密码时也校验密码字段」。

- 锁文件只动了这 10 个包（含随包的 `drizzle`、`graphql`、`plugin-cloud-storage`）。npm 在旧锁上解不开这组互相精确锁定的 peer 依赖
  （ERESOLVE），做法是先从锁文件删掉 `payload` 和 `@payloadcms/*` 的条目再装，没有用 `--force` / `--legacy-peer-deps`。
- 同期可升的 next 16.4.4、vitest 5.1.0、shiki 4.6.0 都是 11 月 2 日当天发布的，等冷却期过了再升。

---

## [1.45.8] — 2026-11-02

### Fixed — 体检里的几处代码小问题（#156）

11 月 2 日代码体检找出的几项，各自都小，一起修：

- **评论列表少查很多数据**（`CommentList.tsx`）：没写 `depth`，按默认的 2 层，每条评论都把整篇文章（正文、分类、标签）带出来，
  一页最多 100 次；加上 `overrideAccess`，评论人的邮箱和 IP 也读了出来（没有输出到页面）。现在 `depth: 0`，只选列表要显示的三个字段。原来最多显示 100 条，标题却按全部计数，超出的最新评论看不到；现在全部显示，数量按列表本身算。
- **人机验证请求有超时**（`turnstile.ts`）：Cloudflare 卡住时，评论请求会一直挂到函数自己的时限。现在 5 秒超时，超时按失败处理（照旧不放行），加了一条测试。
- **第 1 页的跳转走 i18n 路由**：博客、分类、标签的 `/page/1` 原来手写 `/${locale}/…` 跳转，违反 CLAUDE.md 的约定。`@/i18n/navigation`
  导出 `permanentRedirect`，三处改用它；跳转结果不变（308 到不带 `/page/1` 的地址）。
- **首页项目卡片去掉「Live」链接**：整张卡片是一个链接，里面又套了一个 `span role="link"` + `onClick`，键盘到不了，文字「Live」也是写死的英文；
  这是这个文件需要 `'use client'` 的唯一原因。现在没有任何项目填了这个链接，项目详情页和归档页都有外链，所以卡片里不再放，组件改为服务端组件。
- **删掉没人用的 `ConfirmDialog`**（229 行）和它的样式；`.ds-input` 还在用，留着。
- **「查全部」的查询不再各写一个上限**：侧栏计数只看最新 200 篇、sitemap 200 篇、归档 1000 篇、分类 50/100/200 个，到了上限会悄悄少算。
  侧栏、归档、sitemap、搜索索引里这些查询都改成 `pagination: false`（取全部，也省掉一次计数查询）。

**验证。** `next build && next start`（读生产库）：三种 `/page/1` 都 308 到对应列表；sitemap 47 个地址不变；首页项目卡片和线上一致；
文章页评论区正常；归档 7 篇；smoke 全过。测试 434 → 435 条。

合并前 `/code-review`（high）找出 3 条：评论仍有 100 条上限、搜索索引的容量说明还在讲已删掉的上限、超时测试没钉住 5 秒，都在本 PR 里改掉。

---

## [1.45.7] — 2026-11-02

### Fixed — 分享卡片图走 CDN 缓存；工具页面包屑的可访问性（#155）

接着 11 月 2 日的线上体检：

- **`/og` 分享卡片**：原来 `max-age=0`，每次都 MISS，每个抓取分享卡片的爬虫都要现场渲染一次（130–170 ms，36 KB PNG）。卡片完全由
  查询参数决定，现在 `s-maxage=31536000`、浏览器缓存一天。Vercel 每次部署都会清掉 CDN 缓存，改了卡片设计照样立刻生效。
- **工具页面包屑**：链接放在一行灰色文字里，和周围文字对比度只有 1.46:1，又没有下划线，Lighthouse 判 `link-in-text-block`
  不通过（可访问性 96，全站唯一一处）。改成和项目页、文章页一样的 flex 布局，分隔符 `aria-hidden`。falling-sand、cron-explainer
  两页可访问性 100。

体检里另外三条看过后不改：

- **`/feed.xml` 不走 CDN 缓存**：它靠数据缓存加 `/api/revalidate` 做到发文即更新（#117）；加了 CDN 缓存，发文后最长要等缓存过期。4 KB、100 ms，不值得。
- **x-default 指向会跳转的地址**：是有意的。不带语言前缀的地址按读者的语言跳转，正是搜索引擎为 x-default 定义的用法（`src/lib/alternates.ts`）。
- **`/en/blog?page=2` 最后是 404**：7 篇文章、每页 12 篇，第 2 页本来就不存在。

---

## [1.45.6] — 2026-11-02

### Fixed — 每个页面打开前不再被 Chrome 重新请求一遍；博客列表首张图优先加载（#154）

线上 Lighthouse（移动端）每个页面都有一个 307，`redirects` 一项算作约 790 ms。#106 时把它当成 Vercel 的 103 Early Hints，
这个判断不对：它是 Chrome 的内部重试。`withPayload` 给所有路径加了 `Accept-CH` / `Critical-CH: Sec-CH-Prefers-Color-Scheme`
（还有对它的 `Vary`），只为让后台首次渲染就跟随系统主题；Chrome 收到 `Critical-CH` 后丢掉第一次响应，带上这个提示再请求一次。
站点的主题在客户端选，从来不读这个提示。

- `next.config.mjs` 把 Payload 的这条规则从 `/:path*` 收窄到 `/admin/:path*`，后台照旧。按规则的形状匹配：Payload 哪天改了写法，
  这里匹配不到，头就原样留着，不会坏；`scripts/smoke.py` 新增第 5 项检查，站点页面带 `Critical-CH` 或后台不带都会失败。
  静态资源上多余的 `Vary: Sec-CH-Prefers-Color-Scheme` 也一起没了。
- 博客列表、分类页、标签页：第一张**有题图**的卡片改为预加载、高优先级（`BlogCard` 的 `eager`）。最新一篇没有题图，
  所以第一张图在第二张卡片上，按下标 0 判断会落空，第一次就是这么没生效的。

**实测**（本地 `next build && next start`，读生产库，Lighthouse 12 移动端，各 3 次取中位数）：

| 页面 | `redirects` | LCP | 性能分 | `lcp-lazy-loaded` |
|---|---|---|---|---|
| /en | 603 → 0 ms | 3.22 → 3.07 s | 93 → 94 | — |
| /zh | — → 0 ms | 3.07 s | 94 | — |
| /en/blog | 604 → 0 ms | 3.29 → 3.37 s（噪声内） | 92 → 92 | 不通过 → 通过 |

合并前 `/code-review`（high）找出 5 条：插件配置没有 `headers()` 时构建会失败、选「第一张有题图的卡片」的判断和卡片实际显示的图不一致、三处重复、注释格式和文档说法，都在本 PR 里改掉，`firstCoverIndex` 加了测试。

LCP 降得比 `redirects` 少：不限速时首页的 LCP 和首次绘制同在 68 ms，模拟出来剩下的约 2.6 s「渲染延迟」主要是 Lighthouse
把 LCP 之前开始下载的约 200 KB JS 按慢速 4G 算进去了。再往下要减 JS，另做。线上的数字等部署后再量。

---

## [1.45.5] — 2026-11-02

### Removed — 失效的 Cloudflare 快速隧道开发来源（#133）

`next.config.mjs` 的 `allowedDevOrigins` 里只有一个 `*.trycloudflare.com` 快速隧道域名。本地隧道在 0.6.1 改用 Vercel 时就拆了，
这种域名是临时的，早已不指向这里，留着只是让 `next dev` 多信任一个来源。整个键删掉，回到 Next 的默认值：只信任 localhost。
`AI_DEPLOY.md` 排错一节里「把隧道域名加进 `allowedDevOrigins`」那条改成临时加、用完删。只影响 `next dev`，生产不受影响。

---

## [1.45.4] — 2026-11-02

### Fixed — 搜索结果里的标题和描述不再被截在半个词上（#153）

对线上 94 个页面（sitemap 的 47 个英文页，加上对应的中文页）量了标题和 meta description 的长度。搜索结果大约在
标题 60 字符、描述 160 字符处截断（中文大约减半），超出的部分会断在半个词上：

- 6 个英文页的描述 162–197 字符：首页，订单查询门户、jackdeng-hub、数据平台三个项目页，元数据清除、时间戳转换、程序员模拟器三个工具页。
- 4 篇中文文章的描述 82–101 字；5 篇英文、3 篇中文文章的标题加上「 — Jack Deng」后超长。

这些文字大多来自数据库（项目短描述、文章摘要、工具描述），是为页面写的，不是为搜索结果写的，逐条手改下次写文案还会再犯。
所以在生成元数据时统一处理（`src/lib/metaText.ts`）：

- `fitDescription`：超长时截到限度内最后一个完整句子；没有句号可截时退到最后一个逗号、分号，再不行退到最后一个空格，末尾加「…」。
  截断点不会落在前一半，不会把一句长句砍成几个词。`Next.js 16` 里的点不算句号。
- `pageTitle`：标题加上后缀会超长时，用 `title.absolute` 去掉「 — Jack Deng」。名字在网址和分享卡片上都有，标题的后半截别处没有。
- 用在文章、项目、工具三个详情页。分享卡片（`og:description`）照旧给全文，LinkedIn 等能显示得更长。
- 首页描述是文案，直接改短：168 → 155 字符，意思不变。

**验证。** `next build && next start`（读生产库，只读），再量一遍 94 个页面：描述全部在限度内；标题只剩两篇英文文章本身就超过
60 字符（要改标题文案），和两个英文名的中文标签页（34、37 字）。中文文章页的描述截在第二句的句号上，不存在的文章仍返回 404。
`metaText.test.ts` 9 条，测试 425 → 434 条。

---

## [1.45.3] — 2026-11-02

### Security — vite 8.3.5，happy-dom 20.14.6（#152）

`npm audit` 原来报 2 条高危：vite（开发依赖）和 happy-dom。`npm audit fix`（不带 `--force`）只动了锁文件：
vite 8.3.2 → 8.3.5、rolldown、eslint-config-next 和 `@next/eslint-plugin-next` 16.4.3 → 16.4.4、typescript-eslint
8.72.0 → 8.72.1、happy-dom 20.14.5 → 20.14.6。`next`、`payload` 和 `@payloadcms/*` 都没变。

**happy-dom 还剩一条高危，这次不处理。** 修复只在 21.0.4，而它是 `@lexical/headless` 带进来的（要求 `^20.9.0`），
要等 Payload 升级 Lexical。这条在本站碰不到：Lexical 只有 `@lexical/headless/dom` 这个子路径会加载 happy-dom，
Payload 只引用 `@lexical/headless` 主入口，站点代码和脚本都不引用它，vitest 跑在 node 环境。所以没有用 `overrides`
强行把一个没人加载的包抬到下一个大版本。

其余 21 条中危，npm 给的修复都是把 `@payloadcms/db-postgres`、eslint 等降到早得多的大版本（0.1.9、4.0.0），跟 10 月那次一样不采纳。

---

## [1.45.2] — 2026-11-02

### Changed — 简历的项目条目都带上数字；项目页去掉供应商品类和上线月份（#151）

**简历**（`RESUME_PROJECTS`）：每条项目亮点都用一个能在对应仓库里查到的数字佐证，写法偏工程术语，不用形容词。

| 项目 | 数字 | 出处 |
|---|---|---|
| DataHub | 3 个服务合成 1 个、345 个 API 接口、9 条导出路径、3 层只追加保护、30 分钟告警、130+ 个版本（9/25 起 136 个 tag，不到 6 周）、测试约 2,200 → 5,100+ | 仓库 origin/main 和 tag v1.14.30 上数 `[Http*]`、`[Fact]/[Theory]`、`it/test(`，设计文档 |
| B2B 门户 | 60+ 个版本（一个月 65 个 tag）、1,411 个 .NET 测试 + 393 个前端测试 | tag 列表；该仓库 CHANGELOG v0.38.0（150 + 680 + 581，0 失败） |
| 订单查询门户 | 头两周 32 个版本、424 个后端测试、47 个共用组件 | tag 列表；`docs/TESTING.md`；`frontend/shared/ui` |
| jackdeng.cc | 138 个已合并 PR、425 个测试 | `gh pr list --state merged`；`npm test` |

jackdeng.cc 那条写的是 CI「现在」跑什么：早期的 PR 没有这么多测试，smoke 是 #79 才加的。经历部分不动，那里只有原来就有的两个数字。仍是一页。

**项目页**（生产库，合并后写）：DataHub、B2B 门户、订单查询门户的短描述和长描述去掉「玻璃」和所有上线月份，发版数改说「不到六周」「头两周」。
`patch-projects.ts` 里 B2B 门户那条补丁原来写死了旧的短描述，现在交给草稿（`fromDraft`）；订单查询门户加一条 `fromDraft` 补丁，以后改它的文字也走这里。

### 合并后

```
DRAFTS_DIR=~/Projects/blog-drafts npx tsx scripts/patch-projects.ts --only <slug> --apply   # data-hub、b2b-customer-portal、order-tracking-portal
```

---

## [1.45.1] — 2026-11-02

### Changed — 简历的项目部分少写雇主的细节（#150）

简历 PDF 是公开的，项目部分在 #149 里写得比需要的细。现在只讲做法，不讲公司内部的情况：

- 去掉供应商的品类（「glass supplier」改成「a supplier over SFTP」）和 ERP 的厂商名（B2B 门户的技术栈从 NetSuite 改成
  ERP integration，正文改成「on top of the company ERP」）。
- 去掉各系统哪个月切换、上线，以及「内部在用」这类部署状态；131 个版本改说「不到六周」，不再给具体起止日期。
- 经历部分不动：雇主、职位、地点和时间是简历必须有的。技能栏里的 NetSuite 是技能，也保留。
- `RESUME_PROJECTS` 的注释写明这条规矩。项目页（数据库里的）不在这次范围内。
- `npm run resume` 重新生成，仍是一页。

---

## [1.45.0] — 2026-11-02

### Added — 简历和项目页补上 10 月的工作，新增「订单查询门户」（#149）

简历和项目页还停在 9 月底。这一版按四个仓库（数据中台、B2B 客户门户、新的订单查询门户及从它拆出的共用组件库）
的 git 记录、CHANGELOG 和文档补写，只写仓库里查得到的事实和数字。主机、端口、内部编号、客户和供应商名、人名、
已知的薄弱点一律不写；两个工作项目的名字、slug 和正文里仍不出现公司名，「做于」照旧写 VWD。

- **简历**（`scripts/lib/resume.ts` 的 `RESUME_PROJECTS`）：从 3 个项目变成 4 个。DataHub 加上和玻璃供应商交换文件、
  131 个带 tag 的版本；B2B 门户加上下单功能和测试数（1,411 个 .NET、393 个前端，取自该仓库 CHANGELOG 的 v0.38）；
  新增订单查询门户；jackdeng.cc 压成一行。`npm run resume` 重新生成，仍是一页。经历部分（`TIMELINE`）不动，那是 #148 的范围。
- **新项目 `order-tracking-portal`**：`scripts/add-projects.ts` 加一条，置顶。条目可以带 `isPinned`，不写时和原来一样不置顶。
- **三个项目的长描述按新草稿重写**（`patch-projects.ts` 的 `fromDraft`）：
  - DataHub 加「和玻璃供应商交换文件」一节，以及开放到公网后的登录加固；原来「只监听回环地址」那句已经不成立，删掉。
  - B2B 门户加「有什么」「账号」两节，以及 `ship` 标签发版和测试数。
  - jackdeng-hub 加上服务端代码高亮的对比度数字、Playground 小工具不发请求，CI 那句补上 ESLint。
  - 短描述都没变。
- **`patch-projects.ts --only <slug>`**：只处理一个项目，旧 slug 或新 slug 都认。数据平台那条补丁的草稿已经不在这台机器上，
  不带 `--only` 会在第一条就报 ENOENT；那条补丁早已写进生产，不需要重跑。
- 新写和改动的段落都过了一遍 humanizer（中文 humanizer-chinese，英文 humanizer）。

### 合并后

写库要先确认，三条命令都已经演练过（不带 `--apply`）：

```
DRAFTS_DIR=~/Projects/blog-drafts npx tsx scripts/add-projects.ts --apply
DRAFTS_DIR=~/Projects/blog-drafts npx tsx scripts/patch-projects.ts --only data-hub --apply      # 再对 b2b-customer-portal、jackdeng-hub 各跑一次
```

---

## [1.44.4] — 2026-11-01

### Changed — 经历条目去 AI 味，简历 PDF 重新生成（#148）

`src/lib/profile.ts` 里 `TIMELINE` 的 7 条经历（中英各一份）重写了措辞，接着 #147：去掉 Engineered / Delivered / 交付 / 支撑 / 持久化这类说法、
「analytics-ready」「self-serve access」这类空泛的修饰，以及句尾挂一个影响的写法。事实、数字、工具和指标不变（40%、数万条记录、ALY6030、
Bronze→Silver→Gold→Mart 都原样保留），没有新增说法。这些条目显示在 About 上，英文版也是简历 PDF 的内容。

- APEXUS 第一条的「improving decision-making speed」/「提升决策效率」保留了意思，改成平白的「so decisions came faster」/「决策也更快」。
- 职位沿用 #147 的决定：VWD 是 Full-Stack Engineer (Backend & Data)，实习那条不改。
- `public/resume.pdf`（以及 `/en`、`/zh` 两份副本）用 `npm run resume` 重新生成，仍是一页；它不读数据库。
  #147 合并后 PDF 上的职位还是旧的「Software Engineer (Backend & Data)」，这次一并更新。

---

## [1.44.3] — 2026-11-01

### Changed — 站点文案去 AI 味，中英两份（#147）

文章之外的站点文案重写了一遍，只改措辞、句式和节奏，事实不变：没有新增或删去任何雇主、日期、数字、技能和经历。

- **About**：开头那段「robust backend architectures… bridge business operations」式的套话改成平实的第一人称；
  `bio2` 不再和首页详细版简介逐字重复；「下班后」那段拆掉三连排比。CTA 按钮从 Get in touch / 联系我 改成 Email me / 发邮件给我
  （它本来就是 mailto 链接）；「…writing lately →.」箭头后多出的句号去掉（中文同）。
- **首页**：简短版和详细版简介调整句式；`introLong4` 不再和 About 用同一句「public workspace」；没有项目时的占位文案去掉
  「Currently working on something great」这类宣传腔。
- **经历摘要**（`TIMELINE.summary`）：VWD 和东北大学两条改写，中文去掉「支撑」「辅导…」这类说法；APEXUS 英文原样（改写后超出 140 字符上限）。
  条目（bullets）没动：它们同时是一页简历 PDF 的内容，改了要重新生成 PDF 并核对仍是一页，留给维护者决定。
- **项目页副标题**：「case studies, side projects, and open-source tools」与实际不符（4 个项目是 3 个工作系统加这个网站），
  改成「Systems I've built at work, and this site.」/「我在工作中做的系统，还有这个网站。」它同时是 `/projects` 的 meta description。
- `/uses` 副标题、博客副标题、错误页（去掉破折号）、工具页「敬请期待」一并改写。

### Changed — 职位统一为 Full-Stack Engineer（#147）

- 首页 / About 副标题、分享卡片和 Person 结构化数据写的是「Full-Stack Engineer · Backend & Data」/「全栈工程师 · 专注后端与数据」，
  About 正文和经历第一条（`TIMELINE[0].role`）却写「Software Engineer」/「软件工程师」。维护者定为全栈：About 正文改成 full-stack engineer / 全栈工程师，
  `TIMELINE[0].role` 改成「Full-Stack Engineer (Backend & Data)」/「全栈工程师 (后端与数据)」。
- 实习那条「Software Engineer Intern」/「软件开发实习生」是另一份工作，不改。
- `public/resume.pdf` 由 `npm run resume` 从 `TIMELINE` 生成，本 PR 没有重新生成，PDF 上仍是旧职位，下次生成简历时更新。

### Fixed — About 的 meta description 只是重复标题；中文页的默认描述是英文（#147）

- About 的 description 原来是 `${subtitle} — ${title}`，即「Full-Stack Engineer · Backend & Data — Jack Deng」。
  新增 `about.metaDescription`（中英），OG 描述同用它。
- `[locale]/layout.tsx` 的默认 description 是一句写死的英文，所有没有自己描述的 `/zh` 页面都拿到英文。改为取 `home.metaDescription`。

### 合并后

- **项目描述**：`enterprise-manufacturing-analytics` 的中英描述已改写成草稿（`DRAFTS_DIR/projects/`），`scripts/patch-projects.ts` 这一条加了
  `fromDraft: true`，只读预演显示 4 个字段会变，其余 3 个项目不变。草稿已获维护者认可，本 PR 未写库，合并后由维护者带 `--apply` 执行。

---

## [1.44.2] — 2026-11-01

### Added — PR 模板和 issue 表单（#146）

- **`.github/pull_request_template.md`**：What / How verified 两节，加一份从 `CLAUDE.md`「每个 PR 都要做的事」抄来的清单：
  CHANGELOG（带 PR 号）、Roadmap 和「最后更新」、四项本地检查、`/code-review`（high）且确认的问题在本 PR 修掉、
  浏览器里中英 + 375px（改了渲染路径用 `next build && next start`）、部署后到 jackdeng.cc 走一遍、迁移（手写、经确认后对生产执行）、
  生产库写入（经确认、带 `--apply`）。不适用的项划掉并写原因。PR 描述一直是英文，模板也用英文，引用的中文小节名保留原文。
- **`.github/ISSUE_TEMPLATE/`**：两个 issue 表单，标签和说明中英双语。问题反馈必填页面地址、语言（en / zh）、设备和宽度、
  主题（浅色 / 深色）、复现步骤、期望和实际，截图选填；这几项对应过去的回归各自只在一种语言（#27、#39、#40）、
  手机宽度（#128）或一种主题（#56）下出现。内容或功能建议分勘误、新文章、实验室小工具、网站改动四类。
  `config.yml` 关掉空白 issue（有写权限的人仍能看到标为 Maintainers only 的空白选项）；没有 contact link，
  因为本仓库没开私密漏洞报告，注释里写了开了以后该加的链接。

### Changed — workflow 权限和超时，Dependabot 冷却期（#146）

- **`ci.yml`、`smoke.yml` 声明 `permissions: contents: read`**（`backup.yml` 原来就有）。逐步核过：CI 只有 checkout 用到 token，
  setup-node 的 npm 缓存走 runner 自己的 token；smoke 由 `deployment_status` 触发时只读事件载荷里的状态和环境名，
  不调 API、不写 commit status、不评论、不传 artifact。仓库默认的 workflow 权限本来就是 read，但那是所有 scope 都可读，
  显式声明后没列出的 scope 都是 none，也不随设置改动变成可写。
- **加 `timeout-minutes`**：`typecheck` 20 分钟（正常 2–3 分钟），`smoke` 10 分钟（正常约 1 分钟，每个站内链接 30 秒超时），
  免得卡住的步骤占满默认的 6 小时。job 名不变，分支保护要求的仍是 `typecheck`。
- **Dependabot 加 `cooldown: default-days: 7`**（npm 和 github-actions 两处）：新版本发布满 7 天才开版本更新 PR，
  把 #139 手动执行的「只取发布满 7 天的版本」写进配置。按 GitHub 文档
  （[Dependabot options reference: cooldown](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#cooldown-)），
  cooldown 只作用于版本更新，**不影响安全更新**；不配时默认 3 天；天数取 1–90；不写 include / exclude 就作用于全部依赖；
  github-actions 只支持 `default-days`。npm 的大版本本来就被 ignore，所以没有设 `semver-major-days`。原有分组和注释不动。

## [1.44.1] — 2026-11-01

### Fixed — 文章页：目录不再压住侧栏，题图移到标题之后（#145）

- **目录压字**：文章页右栏是一列，「本页目录」和侧栏（分类、标签、最新文章、归档）上下排，这一列和正文一样高。
  目录是 `position: sticky; top: 80px` 的透明 `nav`，往下滚时它停在原地，侧栏照常往上走，从它底下穿过去，
  1024 / 1440 宽、浅色深色都是字压字。现在目录的样式挪到 `globals.css` 的 `.post-toc`：1024px 以上贴在 52px 顶栏下面
  （`top: 52px`），铺页面底色（`var(--bg-base)`）、`z-index: 1`，侧栏从它下面滑过去；`padding-top: 28px` 让文字还在
  原来的 80px，`margin-top: -28px` 让它滚动前和面包屑对齐。目录比视口高时在自己的框里滚（`max-height: calc(100vh - 52px)`），
  当前高亮的条目会被滚进框里可见。1024px 以下右栏落到正文后面，目录不再吸顶（以前在手机上同样压住侧栏）。
- **题图挡住首屏**：题图以前在正文容器外通栏显示，21:9、最高 480px，1440×900 下标题被挤到 615px；手机上
  16:9 的题图被裁成 21:9，from-sql-server-to-databricks 的爱迪生头被裁掉。现在题图放进正文栏、在标题和标签之后，
  按题图自己的 16:9 显示（Media 的 hero 尺寸就是 1600×900），任何宽度都不裁；圆角 8px、细边框，去掉原来的底部暗色渐变。
  1440×900 下标题在 175px。有题图时它代替标题下面那条分隔线，没有题图的文章不变。`sizes` 改为
  `(min-width: 1024px) 668px, 100vw`。
- 文章页 `<main>` 的上下内边距改成行内样式（2.5rem / 4rem，和项目详情页一样）：`.ds-container` 的
  `padding: 0 24px` 写在 utilities 层里、排在 Tailwind 的 `py-10` 后面，`py-10` 一直没生效，以前面包屑直接贴着题图。
  博客列表、分类、标签页的 `py-10` 也是同样情况，本 PR 没动。

## [1.44.0] — 2026-11-01

### Changed — 7 篇已发布文章重写，标题和摘要同步（#144）

线上 7 篇已发布文章（the-last-mile-is-not-the-model、three-ideas-from-systems-engineering、from-sql-server-to-databricks、
one-app-one-deploy、when-the-cheapest-flight-is-wrong、astrbot-deepseek-wechat、flight-skill-v3）的中英正文都重写了一遍，
去掉读起来像 AI 的句式。正文在 `DRAFTS_DIR`，和以前一样不进仓库；线上版本另存了一份 JSON 备份，也不进仓库。

标题和摘要由维护者逐条挑过，`scripts/publish-drafts.ts` 的 POSTS 条目改成挑定的值：

- **标题保留原样**：the-last-mile-is-not-the-model、from-sql-server-to-databricks、one-app-one-deploy（中英），
  astrbot-deepseek-wechat（中文）。原标题有画面感、和 slug 对得上。
- **标题换新**：three-ideas-from-systems-engineering（原英文标题只对得上三个想法里的第三个）、when-the-cheapest-flight-is-wrong、
  flight-skill-v3（中英），astrbot-deepseek-wechat（英文）。
- **摘要换新**：只有 astrbot-deepseek-wechat 的英文摘要不变（新写法超过 150 字符）。the-last-mile-is-not-the-model（156）和
  three-ideas-from-systems-engineering（165）新写的英文摘要也超过 `Blogs.excerpt` 的 150 字符上限，脚本的长度检查不让过，
  改用维护者确认的缩短版（149、148 字符）。

### Added — 发文脚本 `--meta`：已有文章也能改标题和摘要（#144）

- 以前对已存在的 slug 只重写正文：英文那一支只写 `content`，`writeZh` 只在中文槽为空时才带标题和摘要，
  为的是不覆盖在 `/admin` 里改过的标题。改标题只能去后台两种语言各改一次。
- 新增 `--meta`（只在显式传入时生效）：和 `--apply` 一起用时，已有文章的标题和摘要按 POSTS 条目写入中英两种语言，
  **只写和库里不同的字段**，日志逐条打印。不带 `--apply` 时是只读预演，每篇按语言打印「旧 → 新」；
  已经一致的打印 `title and excerpt already match`；`seo.metaTitle` / `seo.metaDescription` 有值时提示它们会盖过新标题和摘要
  （文章页的 metadata 先取它们）。不带 `--meta` 时写入行为不变，预演里多一行提示有几个字段和脚本不一致、已保留。
- 比较逻辑是纯函数 `scripts/lib/postMeta.ts`（`metaChanges` / `metaData` / `describeMetaChange`），有单测；
  读库时 `fallbackLocale: false`，空的语言槽读作空，而不是另一种语言的值。

### Fixed — 重跑时 WebP 插图被当成「同名但文件不同」（#144）

- 预演时发现 astrbot-deepseek-wechat 的 4 张正文图都不能复用：media 54–57 存的是 Payload 转码后的文件（尺寸相同、小约 4%，
  比如 whale-girl 库里 98394 字节、本地 102472 字节），`scripts/lib/mediaReuse.ts`（#140）按文件大小判成冲突，
  带 `--apply` 重写这一篇会把 4 张图从正文里去掉。JPEG 题图是原样存的（206025 字节，和本地一致）。
- 原因查了 payload 3.92 的 `uploads/generateFileData.js`：Media 的 `upload` 上没有 `resizeOptions` / `formatOptions` /
  `trimOptions` / `constructorOptions`（`formatOptions` 只在派生尺寸上），这时原图只在 `isAnimatedImage(mimeType)` 为真时过 sharp，
  而它只看 MIME：**所有 GIF、TIFF、WebP，动不动都一样**，都会重新编码（`rotate()` 后 `toBuffer()`，元数据去掉）；
  JPEG、PNG、AVIF 原样保存。原注释「只有动图会转码」不对。
- `decideMedia` 现在按格式分两种比法，仍是纯函数，尺寸和类型由调用方传入：原样保存的格式照旧比文件大小；GIF / TIFF / WebP
  比像素宽高（本地用 sharp 读，按 EXIF 方向和帧数折算成 Payload 记录的值），宽高相同就复用，不同就是冲突，提示里写出两边的宽高。
  任何一边缺宽高或大小时照旧复用，但附一句说明没比，预演和 `--apply` 都会打印出来。单测补了 WebP 同宽高复用、不同宽高冲突、
  JPEG 大小不同冲突、行上没有宽高时带说明复用等情形。

只读预演（每篇 `--only <slug> --meta`，不带 `--apply`）对生产库跑过：7 篇都是「已存在、会重写正文并更新标题 / 摘要」，
旧 → 新和上面挑定的值一致；有题图的 5 篇都复用已有的 media（48、49、52、53、58），两篇机票文章没有题图；
astrbot 的 4 张正文图复用 media 54、55、56、57。

**本 PR 没有写库。**

## [1.43.0] — 2026-11-01

### Added — 新文章《第二版自己的算例算错了：机票 skill 3.0》（#143）

《最便宜的那张机票，不一定是该订的那张》（#130）的续篇，写 [flight-trip-planning](https://github.com/ArthurDJ/flight-trip-planning)
的 [v3.0.0](https://github.com/ArthurDJ/flight-trip-planning/tree/v3.0.0)（只有 tag，没有 GitHub Release 页，所以链 tag 的目录）。
主线是 v2 skill 自己的算例错了：可退票取消时多付的 156 美元也一起退回，门槛应是 156 ÷ 657 ≈ 23.7%，v2 写的是
156 ÷ 501 = 31%；取消概率 25% 时 v2 推荐错票（492.75 对 501 美元），评测用例里 v2 也确实选错。上一篇正文发文前已改成
23.7%，续篇写明出错的是当时的 skill 文件，不是那篇文章。其余几节：Quick 模式的篇幅预算（第一次评测 509 词、3 个问题，
没过，加预算后重跑 270 / 338 词）、没有工具时的退路、对照官方来源重查的规则（BC 固定 UTC-7、经美国转机去加拿大的
行李、多伦多预检转机）、中英文对账脚本 `check_parity.py`、评测（8 个用例 6 个分不出高下；触发测试是模拟的，因为测试机
没有 `claude` CLI）、从 v1 升级的注意事项。数字都出自 skill 仓库的 CHANGELOG、`evals/README.md`、PR #1 和提交记录。

- `scripts/publish-drafts.ts` 加入这篇（slug `flight-skill-v3`），分类 `backend`、标签 `ai`，和上一篇一致，没有题图。
  正文在 `$DRAFTS_DIR/08-flight-skill-v3-{en,zh}.md`，不进仓库。
- 指向上一篇的链接写成按语言的绝对地址（`https://jackdeng.cc/zh/blog/…`、`/en/blog/…`）：正文链接是新标签页打开的
  custom 链接，相对的 `/blog/…` 没有语言前缀，冒烟检查会把它当成站内链接报错。上一篇现在还是草稿（404），
  **这篇要在上一篇发布之后再发布**。
- 评测合计按仓库 `evals/README.md` 的逐项表格算是 v2 33/38；skill 仓库一条提交说明写的 34/38 和表格对不上，正文用 33。

**本 PR 没有写库。** 只读预演见 PR 描述；写入（草稿）和发布等维护者确认。

## [1.42.0] — 2026-11-01

### Added — 新文章《我也养了一条“大肥鱼”，可它只回我一个人》（#137）

B 站评论区的 DeepSeek「大肥鱼」刷屏之后，作者用 AstrBot + DeepSeek 接了一次微信。短文，不写步骤：链路能通，但
AstrBot 接个人微信要走微信官方的 ClawBot 插件，作者实际用下来，机器人只是插件里的一个 1 对 1 窗口，只有自己能
发消息，拉不进群，朋友没法一起聊，这是文章的落点。「只能私聊」写成作者的观察，没有给出找不到出处的技术原因。
安装配置一律链出去：凤凰网科技对大肥鱼的报道、DeepSeek 官方的 AstrBot 接入指南（`api-docs.deepseek.com` 那页已经
跳转到 GitHub 上的 `deepseek-ai/awesome-deepseek-agent`，文中直接链 GitHub）、AstrBot 文档和它的「接入个人微信」页、
联合新闻网对 ClawBot 上线的报道、菜鸟教程的 OpenClaw 接微信教程。

- `scripts/publish-drafts.ts` 加入这篇（slug `astrbot-deepseek-wechat`），分类 `backend`，标签 `ai` 加三个新标签
  `astrbot`、`deepseek`、`wechat`（写进 `NEW_TAGS`，带 `--apply` 时才创建）。正文在
  `$DRAFTS_DIR/07-astrbot-deepseek-{en,zh}.md`，和其他文章一样不进仓库。
- **配图。** 题图 `hero-astrbot-fish.jpg`（1600×900）裁自 Small-tailqwq/dsh-deep-whale 里 maid-atelier 皮肤的预览图，
  去掉了左侧带别人项目名的侧栏；`heroAlt` 写英文、`heroCredit` 带 CC BY-NC-SA 4.0 署名链（Media 的 alt / caption 不分语言）。
  正文开头放一张标准女仆鲸鱼娘立绘，再加一句链到蓝色大肥鱼档案馆（EDMOK/blue-fish-archive、fisharchive.cc）和三张
  随机挑的同人表情，都铺白底转成 webp（暗色主题下透明图的深色线条会看不见），文件名带 `astrbot-` 前缀以免撞上
  媒体库里的同名文件（脚本按文件名复用媒体行），放在 `DRAFTS_DIR`，不进仓库。文末一段署名：鲸鱼娘原作上善无形，加 DeepSeek 元素的
  女仆二次设计 ZipZipPipe，CC BY-NC-SA 4.0；题图来源；立绘和表情来自档案馆，版权归各自作者。
- 正文图片用 #140 的写法（`![alt](file.webp "caption")` 独占一行），#140 已合并，本 PR 已合入 main，写入时会按
  #140 的流程上传或复用媒体行；alt 和图注按语言写在节点上。

只读预演（`--only astrbot-deepseek-wechat`，不带 `--apply`，合入 #140 之后）对生产库跑过：中英两份都解析成 9 段 + 4 张图；
4 张正文图（100 / 25 / 35 / 20 KB）和题图（201 KB）都显示「would upload」，没有同名媒体行；`backend`、`ai` 已存在，
三个新标签会创建；slug 未被占用，会以草稿新建。
**本 PR 没有写库。** 写入（草稿）和发布都等维护者确认后再做。

## [1.41.0] — 2026-11-01

### Added — 文章正文支持插图（#140）

- 草稿 markdown 里单独一行的 `![alt](file.png "可选图注")` 变成正文插图。`scripts/lib/markdown.ts` 是纯函数，先产出占位节点；
  `scripts/publish-drafts.ts` 按文件名复用已有的 media 行，没有就从 `DRAFTS_DIR` 上传（和题图同一条路径、同一个
  `BLOB_READ_WRITE_TOKEN` 守卫），再换成 Payload 的 upload 节点。中英两份正文引用同一个文件只对应一行 media。
  文件缺失或没有 token 时这张图跳过并警告，不中断；dry run 逐张打印大小和「会上传 / 会复用 media N / 缺失」。
  句子中间的 `![…](…)` 保持原文，不再被当成指向文件名的链接；路径或 URL 直接报错。
  按文件名复用之前先比文件大小（`scripts/lib/mediaReuse.ts`）：同名的 media 行存的是另一个文件时不复用，dry run 和 `--apply`
  都提示「media N 同名但文件不同，请改名」，这张图不放；题图走同一个检查。
- alt 和图注按语言存在节点上：正文是本地化字段，`Media.alt` 不是。编辑器的 UploadFeature 给 media 加了 `alt`、`caption`
  两个字段，后台也能改。富文本整列是 jsonb，这两个字段不改 schema。
- `LexicalRenderer` 把 upload 节点渲染成 `<figure>`：next/image 用原图（命名尺寸都裁成 16:9）、按文件宽高定比例、懒加载，
  `sizes` 按文章栏宽；有图注才有 `<figcaption>`。alt 先取节点、再退回 `Media.alt`。图片域名已在 `remotePatterns` 和 CSP 里。
  图片底下垫一层浅灰（两种主题相同），透明背景、深色线条的示意图在深色主题下也看得清。
- CI：seed 给第一篇文章加一张插图（只写 media 行，不传文件），冒烟检查断言中英文页都渲染出 figure、alt 是各自语言的。

## [1.40.3] — 2026-11-01

### Changed — Node 锁到 26 LTS，CI 和 Vercel 读同一个字段（#142）

`package.json` 原来是 `"engines": { "node": ">=24" }`，CI 写死 `node-version: '24'`。两边其实早就不一样：Vercel
构建日志说 `engines` 覆盖了项目设置里的 24.x，**生产跑的是 26.x**，并提示 `>=24` 每出一个新 major 都会自动跟上。
Node 27 预计 2027 年 4 月以 Current（非 LTS）发布，不改的话生产会悄悄换到非 LTS 版本，而 CI 一直在测 24。

- **`engines.node` 改为 `26.x`**。按 Vercel 文档（[Supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)），
  26.x 是可选版本之一（也是默认值），`engines#node` 会覆盖项目设置，`26.x` 对应「latest 26.x」。生产的 major
  不变，只是不再自动跳。v26.13.0 起 26 是 LTS「Lithium」；Payload 3.92 要求 `^22.23.4 || >=24.22.1`，满足。
- **CI 改用 `node-version-file: package.json`**。setup-node 的
  [advanced usage](https://github.com/actions/setup-node/blob/main/docs/advanced-usage.md) 文档列明支持
  `package.json`，依次读 `volta.node`、`devEngines.runtime`、`engines.node`；本仓库只有 `engines.node`，所以不需要
  `.nvmrc`。`smoke.yml` 只跑 python，`backup.yml` 的 pg_dump 走 postgres 镜像，都不用 Node。
- `package-lock.json` 只有根包的 `engines` 同步改了一行，没有重新解析依赖。
- README 的「Node.js 18.x or newer」改为 26.x；`CLAUDE.md` 记下 Node 版本只在 `engines.node` 里定，
  以及 #139 的教训：删 lockfile 条目重装后，提交前对删掉的包跑 `npm ls`。
- `@types/node` 不是直接依赖（传递来的 22.20.2），没动。
- Vercel 项目设置里的 Node 版本仍是 24.x（被 `engines` 覆盖、不生效），合并后由维护者改成 26.x。

## [1.40.2] — 2026-11-01

### Security — next 16.4.3、Payload 全家桶锁步 3.92.0、react 19.3.1，清掉 3 条 critical（#139）

一个 PR 代替排队的四个 Dependabot PR（#124 react、#125 next、#131 payload、#132 other）。main（03c6dda）上
`npm audit --omit=dev` 是 **20 条：3 critical / 2 high / 7 moderate / 8 low**，升级后 **15 条：0 critical / 1 high /
5 moderate / 9 low**（low 多一条是因为 `payload` 去掉 undici 之后从 moderate 降成了 low，不是新公告）。

- **next 16.3.8 → 16.4.3**（`eslint-config-next` 同步）：GHSA-2464-fhr4-w9xw（critical，**图片优化接口处理 SVG 时
  未鉴权 RCE**，影响 `>=16.0.0 <=16.4.0`，本站用 `next/image`）、GHSA-673q-mjm6-r5xr（critical，`use cache` 函数返回
  typed array 时未鉴权 RCE）、GHSA-p3m5-59mp-jv5r（high，Server Actions 的 DoS）。三条都修于 16.4.1；取 16.4.3 是
  16.4 线最新的补丁版本。
- **dompurify 3.4.16 → 3.4.17**（override 从 `^3.4.15` 提到 `^3.4.17`）：GHSA-cg2g-xh64-v4q7（critical，
  SAFE_FOR_TEMPLATES 绕过）、GHSA-mrv2-3pqr-j5jr（high）、GHSA-c6gr-qvv4-5v3f（low）。链路是
  `@payloadcms/ui → @monaco-editor/react → monaco-editor`，只进后台。
- **Payload 3.91.0 → 3.92.0**，`payload` 与六个 `@payloadcms/*` 锁步：3.92 把 undici 升到 7.30.1，清掉 undici 的
  8 个公告（GHSA-4qv8-2p9j-2685、GHSA-f72v-6w45-q472、GHSA-xjj6-f33q-929c、GHSA-4w7w-5xrc-9h26、
  GHSA-2m5v-pch6-74hx、GHSA-qrxm-fqhp-jwvm、GHSA-9fm3-97px-rjf6、GHSA-55wc-3pg8-jfw6，含 TLS 证书校验绕过和
  跨源重定向导致的缓存投毒）。`@vercel/blob` 那份 undici 同时从 6.28.1 到 6.29.1。
- **fast-uri 3.1.8 → 3.1.9**（`payload → ajv`）：GHSA-w74x-v6f9-j3xg、GHSA-wjr9-j795-jxcr（moderate）、
  GHSA-xhq7-xmqj-769h、GHSA-333x-w4r6-6crp（low）。

### Changed — 其余依赖跟到 Dependabot PR 的版本（#139）

react / react-dom 19.3.0 → 19.3.1，geist 1.7.2 → 1.8.2，postcss 8.5.28 → 8.5.31，typescript-eslint 8.71.2 → 8.72.0，
vitest 5.0.3 → 5.0.5。都不是安全升级，和上面的改动抢同一份 lockfile，所以一起做。

- **版本取法**：不低于 Dependabot PR 的版本，同一 minor 下取最新补丁，但只取发布满 7 天的（`npm install
  --before=2026-10-25`）。因此 payload 停在 3.92.0（3.92.1 是 10-27 发布的，修的是 vercel-blob 客户端上传等，不是
  安全修复），postcss 停在 8.5.31（8.5.32 是 10-26），typescript-eslint 停在 8.72.0（8.72.1 是 10-26）。
- **lockfile 从 main 出发**，只删被升级的包的条目（payload / `@payloadcms/*`、next / `@next/*`、eslint-config-next、
  react / react-dom、geist、根上的 postcss、typescript-eslint / `@typescript-eslint/*`、vitest / `@vitest/*`、dompurify、
  fast-uri、undici），再 `npm install`。32 个直接依赖里变了 15 个（就是上面列的），其余 17 个的解析版本与 main 相同。
  传递依赖里另有 chai、obug（2 → 3）、std-env、tinybench、tinyexec、magic-string 是 vitest 5.0.5 自己抬高了下限，
  nanoid 是 postcss 8.5.31 抬的。
- **一次 `npm install` 不够**：第一遍之后 lockfile 里 dompurify 和 fast-uri 两个条目**直接没了**，`npm ls` 显示为空，
  npm 没有给保留下来的父包（monaco-editor、ajv）补回被删掉的子依赖。第二遍 `npm install` 才补上；最后删掉
  `node_modules` 跑一次干净的 `npm ci` 核对过。以后照 CLAUDE.md 的做法删条目时，装完先 `npm ls <被删的包>`。
- **不需要迁移**：Payload 3.92.0 的发布说明里没有 schema 变化（字段访问控制多传文档 id、`locale: 'all'` 写入逐个
  语言校验等都是运行期修复，本站的字段访问函数不读 id，也没有 `locale: 'all'` 写入），CI 的 schema-drift 检查通过。
- **Node 版本**：Payload 3.92.0 的 `engines` 要求 `^22.23.4 || >=24.22.1`（发布说明里列为 breaking change）。CI 的
  `node-version: '24'` 取最新 24.x，满足；Vercel 的 Node 24 运行时版本需要确认不低于 24.22.1。没有运行期检查，
  版本不够时 npm 只报 EBADENGINE 警告。`package.json` 的 `engines` 没改。
- next 16.4 默认开启严格路由匹配、拦截路由要求有对应的普通路由：本站没有平行路由（`@slot`）也没有拦截路由，不受影响。
  React 19.3 是 minor，发布说明里没有破坏性变更。

**剩下的 15 条**都是上游没有修复、或不进生产请求路径：happy-dom GHSA-834v-8h66-3h79 等 3 个公告（high，修复在
21.0.4，但 `@lexical/headless@0.50.0` 要求 `^20.9.0`，Payload 3.92 精确依赖这个版本，override 要跨 major，没做）；
deepmerge GHSA-gcqx-w48m-w2h4（low，`<=4.3.1` 全部受影响，没有修复版本，Payload 精确依赖 4.3.1）；esbuild
GHSA-67mh-4wv8-2f99（moderate，`drizzle-kit → @esbuild-kit/*` 那份旧 esbuild 的 dev server 问题，同 #122 的说明）。
其余条目是这三个公告沿 Payload 子包被重复计数。

## [1.40.1] — 2026-11-01

### Fixed — 博客卡片：每张一个可访问的链接，没有题图时不再是空链接（#138）

`BlogCard` 有两个指向同一篇文章的链接：封面和标题。没有题图时，封面链接里只有一个没有名字的占位 SVG，读屏软件读出
「链接」，没有任何名字；有题图时则是同一篇文章的两个 Tab 停留点。#130 让题图变成可选，没有题图的文章马上要上线。

- 封面链接改为 `tabIndex={-1}` + `aria-hidden="true"`：鼠标点封面照样进文章，键盘和读屏只剩标题链接，名字就是文章标题。
  占位 SVG 加 `aria-hidden`，题图在卡片里是装饰，`alt=""`。外观不变。博客列表、分类、标签、文章页「相关文章」、首页
  「最新文章」用的都是这一个组件。
- 「Featured」角标原来写死英文、又在封面链接里（隐藏后读屏就听不到了）：移到链接外面、`pointer-events: none`
  让点击落到下面的链接，文案改用已有的 `blog.featured`（中文「精选」）。
- 标题链接加 `display: block`，焦点框框住整行标题。
- 新增 `src/components/BlogCard.test.tsx`：在 Node 里直接调用这个异步服务端组件，用 `renderToStaticMarkup` 渲染，
  有图、无图两种情况都断言只有一个对读屏可见的链接、名字是标题，SVG 都有 `aria-hidden`。没有引入 jsdom 或
  Testing Library；`vitest.config.ts` 只加了 `@/` 别名。旧代码上 4 条全红。

## [1.40.0] — 2026-10-31

### Added — 新文章《最便宜的那张机票，不一定是该订的那张》（#130）

介绍 [flight-trip-planning](https://github.com/ArthurDJ/flight-trip-planning)：一个 Claude skill，不搜票、不预测价格、
不代订，而是架在搜索工具之上，回答「到底该订哪一张」。文章写它针对的四种情况（计划可能变、退款必须退现金、跨境、
替别人订票），可退票与可改票的盈亏平衡算法，用「汇率」代替固定优先级，第三方价格只当线索、到航司网站核实，从最稀缺
的航段倒推，以及它明确不做的事。文中的数字（156 / 501 美元与 31%、359 美元、均衡档的 100 / 50 / 40 美元、
「多 27 美元，13:17 而不是 19:38」）都出自 skill 仓库自己的示例，不是某一次真实行程，正文也是这么写的。

- `scripts/publish-drafts.ts` 加入这篇（slug `when-the-cheapest-flight-is-wrong`），分类 `backend`、标签 `ai`，和此前
  两篇 AI 文章一致，不新增分类和标签。正文在 `$DRAFTS_DIR/06-flight-skill-{en,zh}.md`，和其他文章一样不进仓库。
- **题图改为可选。** 这篇还没选题图，之前脚本要求每篇都有 `hero` / `heroAlt` / `heroCredit`，只能填占位字符串，而带
  `--apply` 跑会把占位字符串当成 alt 和说明文字写进 media 表。现在不写这三项就表示「还没配图」：`uploadHero` 跳过上传，
  文章照常写入，题图之后在后台挂，或者补上这三项、下次运行时补挂（脚本本来就会给还没有封面的文章补）。和缺
  `BLOB_READ_WRITE_TOKEN` 时的处理是同一条路。
- **题图文件不在 `DRAFTS_DIR` 时跳过并提示，不再中途抛错。** 之前 `payload.create` 会抛 ENOENT；不带 `--only` 的批量
  运行会停在这一篇，而排在前面的文章已经被改写，留下一半已执行的批次。媒体库里已有同名文件时照旧复用，不需要本地文件。
- 第一版是在 `--apply` 前检查 `heroAlt` / `heroCredit` 是否为 `TODO`，`/code-review` 指出了三个问题：没有 token、或同名
  媒体已存在时，这两项根本不会被写入，检查却照样拦下；任何一篇没配图都会拦住不带 `--only` 的整批运行（给所有旧文章应用
  解析器修复正是这么跑的）；而且它只查文字、不查文件。换成可选字段后，这道检查连同占位字符串一起删掉了。

只读预演（`--only when-the-cheapest-flight-is-wrong`，不带 `--apply`）对生产库跑过：中英两份都解析成 16 段、8 个标题、
1 个列表、2 个代码块、1 张表；`backend`、`ai` 都已存在；slug 未被占用，会以草稿新建；题图一项显示「none chosen yet」。
**本 PR 没有写库。** 写入（草稿）和发布都等维护者确认后再做；题图可以写入前补上，也可以之后在后台挂。

## [1.39.2] — 2026-10-31

### Changed — 后台仪表板：概览、紧凑卡片、分组顺序、主色对齐网站（#136）

`/admin` 原来是 Payload 默认的仪表板：每个分组一个大标题，下面一排只有集合名和「+」的大卡片，大半是空白，
没有任何信息。

- **顶部加概览**（`src/components/AdminOverview.tsx`，挂在 `admin.components.beforeDashboard`，是 Payload
  的稳定插槽；没用实验性的 `admin.dashboard.widgets`，也没替换整个仪表板视图）。服务端组件，五个计数并行
  查询：已发布文章、草稿、待审评论、项目总数、在线工具，每个都链到对应的已筛选列表
  （如 `/admin/collections/blogs?where[status][equals]=draft`），待审评论不为 0 时用警示色。下面是快捷操作
  （写文章、审核评论、上传媒体、新标签页打开网站）和最近编辑的 5 篇文章（标题、已发布/草稿标记、更新日期，
  链到编辑页）。标题是本地化字段，查询按后台语言传 `locale`。文案按 `i18n.language` 选中英文，写法照集合
  配置的 `{ en, zh }`，默认中文。
  - 更新日期按浏览者所在时区显示：概览在服务端渲染，服务器是 UTC，加州晚上改的文章会显示成第二天。日期交给
    客户端小组件 `AdminLocalDate`：服务端和水合时都按 UTC 格式化（两边一致，不会水合不匹配），水合后由
    `useSyncExternalStore` 切到浏览器时区重渲染。没用 `suppressHydrationWarning`：它只压掉警告，不会把
    服务端的文字换掉。为此 `formatDate` 多了一个可选的 `timeZone` 参数。
  - 五个计数在两列布局（≤768px）里排成 2+2+1 时，最后一个落单只占半行；现在落单的最后一格占满整行。
    五列时一行排下，三列时是 3+2。
- **修好左上角被裁掉一半的「JD」图标。** Payload 把 `graphics.Icon` 放进面包屑的首页链接 `.step-nav__home`，
  那是 18×18 的框（1024px 以下 16×16），Payload 自己的图标是宽高 100% 的 `<svg>`、正好填满它；我们的
  `AdminIcon` 却画了固定 28×28 的方块，右半边溢出被裁。改成和 Payload 一样：宽高 100% 的 `<svg>`，「JD」是
  28 单位 viewBox 里的 SVG 文字，随框缩放，渐变和圆角是 svg 自身的 CSS。没有放大 Payload 的框：那是全后台
  共用的面包屑位置，图标跟着它的尺寸走最省事，也和面包屑文字对齐。登录页的 `Logo` 没动。
- **查询失败不拖垮仪表板。** 概览是次要区块：每个查询都包在 `orNull()`（`src/lib/adminOverview.ts`）里，
  失败时记日志、对应数字显示「—」，最近文章显示一行说明，下面的集合卡片照常渲染。思路同 `orEmpty`，
  只是计数不是文档列表，套不进它的类型。
- **集合卡片压成一行**（`custom.css`）：分组大标题改成小号说明文字（和概览的小标题同一个样式），卡片去掉
  最小高度，名字在左、「+」在右；网格按宽度自动排列，手机上一行一张。
- **分组顺序：内容 → 作品 → 工具 → 系统。** 侧栏和仪表板按 `collections` 数组里每组第一次出现的顺序排，
  于是把数组改成 Blogs、Comments、Categories、Tags、Media、Projects、Tools、Users。改之前核对过：
  表、列、索引、枚举的名字都由集合 slug 决定，与数组顺序无关；`scripts/schema-drift.ts` 比的是按名字排序的
  列、约束定义、索引和枚举，不比列的物理顺序（现有迁移给 `payload_locked_documents_rels` 加列的顺序本来就和
  配置不同，检查一直通过）。会变的只有重新生成的 `src/payload-types.ts` 里接口和键的先后，类型结构不变，
  CI 也不比对这个文件；这次没有重新生成它。
- **主色对齐网站。** 后台主按钮从靛蓝换成网站的强调蓝，按主题取值：浅色 `#005cc5` / 悬停 `#004fa8`，
  深色 `#2563eb` / `#1d4ed8`（`html[data-theme]` 切换）。白字对比度：浅色 6.29:1 / 7.82:1，深色
  5.17:1 / 6.70:1，都过 WCAG AA 的 4.5:1。
- `importMap.js` 只多了 `AdminOverview` 一条：手工加入后，用 `payload generate:importmap`（只读配置，不连库）
  生成一份比对，除行尾外逐字相同。
- URL 拼接、语言选择、`orNull` 抽到 `src/lib/adminOverview.ts`，配了 vitest 测试。

**验证。** `npm run typecheck`、`npm run lint`、`npm test`、`npm run i18n:check` 通过，`next build` 成功。
第一版登录后台在浏览器里看过（浅色、深色，约 650px 和 375px）：计数、链接（草稿筛选正好列出 2 篇草稿）、
分组顺序、深色主题配色和手机布局都对；图标被裁、落单的计数格、日期按 UTC 三个问题就是那次发现的。这三处
修改之后还没有在浏览器里复看。

## [1.39.1] — 2026-10-31

### Changed — 首页经历精简，公司 / 学校单独一行（#135）

首页 Experience 每段经历原来是：左边一列日期（132px），右边「职位 @ 公司」接第一条成就全文，其余藏在
「Show 2 more」里。日期列占宽，正文被挤窄，公司名跟着职位折行，第一条成就就有四五行。

- 每段经历加一句首页专用的 `summary`（`src/lib/profile.ts`），从原有成就里压缩，不加新说法；About 页和
  PDF 简历照旧显示全部条目。首页卡片改成：职位和日期一行，公司单独一行，一句摘要，技术标签。
  「Show N more」去掉，完整内容在「Full background →」（About）里，相应的 CSS 和两条文案一并删除。
- 公司单独一行同样用在 About 的时间线和学历列表（首页、About 共用 `EducationList`）上，学校名不再跟着
  学位折行；About 时间线的日期也挪到职位同一行右侧，和首页一致。
- 首页可以直接打印成简历（#63）。打印时摘要隐藏，换成每段经历的全部条目，打出来的内容不比改之前少。
- 摘要只压缩原文，不加新说法：review 时发现初稿把 Tutor 写成了 TA、把「效率提升 40%」写成了「快 40%」，
  都已改回原文的说法。`profile.test.ts` 检查每段经历都有中英文摘要，英文不超过 140 字符、中文不超过 70 字。
- 英文的 "Résumé" 改成 "Resume"：美式英语的常见写法，求职网站也这么写。

**验证。** `next build && next start`，首页中英文、桌面和 375px 手机预设：职位与日期同行，公司 / 学校
各占一行，`scrollWidth` 等于视口宽度。About 时间线、学历同样检查过。

## [1.39.0] — 2026-10-31

### Added — 「在用」页和 Playground 的第一批实用小工具（#134）

参照 GitHub 上的两类做法：开发者个人站的 `/uses` 页（wesbos/awesome-uses 收录了上千个），
和浏览器里跑的开发者小工具合集（CorentinTh/it-tools）。前者照搬形式；后者挑了三个跟我的技术栈
（数据工程、Next.js）对得上、逻辑简单到可以自己写、不加依赖的。

- **`/uses`（我在用的）**：按「写代码 / 数据 / 这个网站 / AI / 浏览器插件 / Windows 小工具」分组，
  每项一句为什么用、一个外链。清单取自本机实际安装的程序和浏览器扩展，游戏、网盘、聊天、网络加速类
  一律不列。条目在 `src/lib/uses.ts`，文案在 messages 的 `uses.items`，`uses.test.ts` 核对两种语言
  都有、没有多余的键、链接都是 https。页面顶部「我自己做的」只列已上线的公开工具，和 `/tools` 同一个
  过滤条件，不会链到 404。导航栏、⌘K 面板、sitemap、冒烟检查都加了这一页。
- **时间戳转换（`epoch-converter`）**：秒、毫秒、微秒、纳秒按位数自动识别，也能手动指定；日期字符串
  也能读。输出各单位（BigInt，纳秒不丢精度）、ISO 8601，以及 UTC、本地、洛杉矶、纽约、上海的当地时间。
- **Cron 解读（`cron-explainer`）**：标准五字段 cron（GitHub Actions、Vercel、Kubernetes 用的那种），
  支持范围、步长、列表、月份和星期的英文缩写、7 当周日、`@daily` 一类宏。逐字段展开，列出接下来 10 次，
  UTC / 本地切换。「日」和「星期」同时限定时按「或」匹配，这是最容易误解的一条，测试里专门有。
  Databricks 用的 Quartz 语法（秒字段、`?`、`L`、`W`）明确报「不支持」，不会给出错的时间。
- **图片元数据清除（`meta-scrub`）**：读 JPEG 和 PNG 里画面以外的东西 —— EXIF 的相机、拍摄时间、软件、
  GPS 位置，XMP、IPTC、注释，PNG 的文本块（ComfyUI / Stable Diffusion 会把整套提示词和工作流写在这里），
  以及文件结尾之后的附加数据 —— 并给出去掉这些的副本。**不重新编码**：图像数据逐字节原样复制，
  色彩配置文件、Adobe 色彩变换标记保留；EXIF 里的旋转方向单独写回一个 34 字节、只含这一项的 EXIF 块，
  否则手机竖拍的照片会躺倒。文件只在浏览器里读，没有任何请求。
- Playground 的副标题从「在浏览器里跑的小实验」改成「在浏览器里跑的小实验和小工具」，`AI_DEPLOY.md`
  里「不是实用工具」的定位同步改掉。

**验证。** 纯逻辑在 `src/lib/{epoch,cron,metaScrub}.ts`，30 条新测试；`uses.test.ts` 另有 3 条。元数据清除另外用 Pillow 造了一张
带 iPhone 相机信息、GPS（洛杉矶）、旋转 6、Lightroom 和注释的 JPEG，以及带 ComfyUI `prompt` / `workflow`
文本块的 PNG：页面上全部识别出来；清除后的文件用 Pillow 打开，JPEG 只剩 `Orientation: 6`、像素与原图逐一
相同，PNG 没有任何文本块。三个工具在 375px 手机预设下 `scrollWidth` 等于视口宽度，深浅两种主题都看过。

**合并前 review（`/code-review` high）找出 10 条，全部在本 PR 里修掉。** 自测全过之后仍有这么多，
所以 `CLAUDE.md` 把「合并前跑 `/code-review`、上线后到线上实测」写成了每个 PR 的必做项。

- 元数据清除：PNG 原来只删已知的几种块，别的照抄，C2PA 的 `caBX`、厂商私有块都会漏过去；改成白名单，
  只留关键块和影响显示的块（色彩、透明、APNG 动画），其余一律删掉并列出来。JPEG 的 APP0 原来整段保留，
  JFIF 头里可以带一张缩略图（可能是裁剪前的原图），JFXX 段也是缩略图；现在 JFIF 头留下、缩略图尺寸
  置 0，JFXX 删掉。SOS 之前不带长度的标记（TEM、RST）原来会被当成坏文件。PNG 的 eXIf 删掉后同样把
  旋转方向写回（带正确的 CRC）。连续选两个文件时，先选的大文件后读完会盖掉后选的结果；现在只认最后一次。
- Cron：日字段写成 `*/2` 这类以 `*` 开头的形式时，Vixie cron 和 Kubernetes 用的 robfig/cron 都按
  「日和星期同时满足」算，这里原来按「任一满足」，`0 0 */2 * 1` 列出的时间是错的。本地时区在夏令时
  回拨那一小时里，可能列出早于当前的时间。
- 时间戳转换：粘贴的微秒、纳秒原来经过 Date，只剩毫秒精度，纳秒那一行会变成后六位全 0；整数输入
  现在按 BigInt 精确换算。
- `/uses` 的工具查询失败时原来整页报错，改用 `orEmpty`，只空掉「我自己做的」一节。About 和 Uses 的
  小节标题合成一个 `SectionLabel` 组件；四个 Playground 工具重复定义的卡片样式抽到 `toolStyles.ts`。
- 每条修复都有测试，其中 cron 的两条在旧逻辑上确认会失败。测试 364 → 374 条。

**上线步骤。** 工具记录要在部署之后建：`npx tsx scripts/add-playground-tools.ts` 看计划，再带 `--apply`。
在那之前三个工具不出现在 `/tools`，`/uses` 顶部的「我自己做的」也是空的（整节不显示）。

## [1.38.1] — 2026-10-18

### Fixed — 手机上的代码块：整页被撑宽、复制按钮看不见（#128）

两处都是验 #126 时在手机视口上发现的，线上早已如此，不是 #126 引入的。

- **长代码行把整页撑宽。** 文章页的 `.article-layout` 是 grid，`<article>` 是 grid item，`min-width`
  默认是 `auto`，于是被最长的一行代码撑开（375px 视口下 579px，而轨道只有 327px），手机的布局视口跟着
  变成 602px，整页缩小显示。`<pre>` 本身有 `overflow-x: auto`，但轮不到它滚动。给 `<article>` 加
  `min-width: 0`，代码块在自己的宽度里横向滚动。项目详情页的正文不在 grid 里，没有这个问题。
  桌面上其实也中招，只是不显眼：SQL 那篇最长的一行 687px，比正文轨道（668px）宽，线上的正文栏被撑到
  687px，目录栏整体右移 19px、出了容器；1024px 宽时还多出 9px 横向滚动。现在正文栏回到 668px。
- **复制按钮在触屏上一直透明。** 按钮靠 `group-hover:opacity-100` 显示，而 Tailwind v4 把 hover 变体包在
  `@media (hover: hover)` 里，触屏设备永远不满足。加一条 `@media (hover: none)` 下常显；桌面仍是悬停或
  键盘聚焦时出现。

**验证。** `next build && next start`，浏览器预览的手机预设（375×812，触屏）下两篇有代码的文章、中英两种
语言：`document.documentElement.scrollWidth` 都是 375，等于视口宽度（修之前线上是 602）；正文 327px，
8 段代码里 7 段比它宽，每段都能在自己的框里横向滚动。复制按钮 `opacity: 1`，和左边的语言标签隔开 246px，
底边在第一行代码上方 2–3px，不挡内容；文字对比度浅色约 7.2:1、深色 7.0:1；点击后复制的内容与显示的代码
逐字相同，标签变为「✓ Copied」（预览窗口禁止写剪贴板，这一步把 `writeText` 换成了记录函数）。桌面上
（`hover: hover`）按钮平时 `opacity: 0`，悬停代码块或用 Tab 聚焦时变为 1。1440px 下和线上对比：
`one-app-one-deploy` 的两栏（668px / 260px）和目录位置完全一样；SQL 那篇如上，正文栏从 687px 回到 668px。

## [1.38.0] — 2026-10-18

### Added — 代码块语法高亮，在服务端完成（#126）

对照 GitHub 上几个主流博客模板（tailwind-nextjs-starter-blog、astro-paper、Payload 官方 website
模板）时最明显的缺口：它们都有语法高亮，这里没有。#87 加了代码块，但一直按纯文本渲染，只有语言标签和
复制按钮。站上有代码的两篇都是技术文章（SQL 6 段、TypeScript 2 段）。

- 用 Shiki 4.5 在服务端高亮（`src/lib/highlight.ts`）。浏览器拿到的是已经上色的 HTML，没有高亮器；
  `CodeBlock.tsx` 带 `server-only`，客户端组件引用它会直接构建失败。用 JavaScript 正则引擎，不打包 WASM；
  `forgiving` 让个别翻译不了的正则匹配不到东西，而不是抛错 —— 最坏是少几种颜色，不会 500。
- 两套主题一次渲染成 CSS 变量（`defaultColor: false`），由 next-themes 加在 `<html>` 上的 `.dark`
  类切换，切主题只是 CSS 变化，不重新渲染，缓存的页面对所有人都一样。块的背景沿用站内的
  `--bg-elevated`，不用主题自带的背景。
- 编辑器的 Code block 存的是 Monaco 的语言 id（80 多种），有些 Shiki 叫法不同，有些根本没有语法。
  `src/lib/shikiLanguage.ts` 做映射：三种 SQL 方言并到 `sql`，`azcli` 当 shell，`restructuredtext`
  → `rst`；Shiki 不认识的一律退回纯文本，不报错。测试把编辑器的整份语言列表跑一遍，Payload 或 Shiki
  升级改了名字会在这里红，不会在已发布的文章上出事。

**主题按对比度挑，标准和全站一样是 WCAG AA（#56）。** 先用的 `github-light` / `github-dark` 在这个背景上
（#f5f5f5 / #171717）不达标：浅色有四种颜色在 3.2–4.4:1，深色的注释 3.7:1。这两套主题是按 GitHub 自己的
背景设计的。换成 GitHub 新版的 Primer 配色（`github-*-default`）后只剩一处：浅色注释 #6e7781，4.17:1，
用 Shiki 的 `colorReplacements` 换成 Primer 自己的次要文字灰 #59636e（5.61:1）。测法是把两篇文章的真实
代码加上六种常见语言的样例全部高亮，逐个量每一种实际出现的颜色；最差处浅色 4.63:1、深色 5.83:1。
`highlight.test.ts` 里有同样的检查，换主题或改背景色时会提示还达不达标。

**`LexicalRenderer` 改成服务端组件。** 它从第一个提交起就是 `'use client'`，没写原因，于是 Payload 整套
Lexical 转 JSX 的代码都发到浏览器，每篇文章在浏览器里再从 JSON 渲染一遍。Payload 的 `RichText` 没有 hook，
在服务端能直接跑；服务端渲染也是在服务端高亮的前提。复制按钮拆成单独的客户端组件 `CopyCodeButton`，
它是一个代码块唯一需要的 JS。

**验证。** `next build && next start`（改了渲染路径，`next dev` 看不出问题，见 #26），中英两种语言、
两篇有代码的文章：8 段代码全部高亮，每个 token 的实际颜色与对应主题的变量一致（0 处不符），
最差对比度如上；目录的 7 个锚点都在；复制按钮已水合，复制的内容与显示的代码逐字相同；剪贴板被拒时
按钮文字不变，也没有未处理的 rejection（原来会抛一个）。和线上同一篇文章比，每个文章页的 JS 从
736.0 KB 降到 724.2 KB（未压缩，16 个脚本不变）；HTML 在没有代码的文章上少约 5 KB（不再内嵌
Lexical JSON），在 TypeScript 那篇多约 5 KB（上色的 span）。

## [1.37.0] — 2026-10-18

### Added — ESLint，闸门是零警告（#120）

#18 建 CI 时留下一句「eslint，97 个既有文件从零加 lint 应是独立 PR」。那之后仓库长到
222 个文件，这件事一直没做。首轮扫出 40 条，21 个位置 —— 少到可以直接上
`--max-warnings=0`，不必先设一个容忍数，那种数字放一个月就没人看了。

- `eslint.config.mjs`（flat config）+ `eslint-config-next@16.3.8` 的三组规则
  （index / core-web-vitals / typescript）。`npm run lint` 是
  `eslint . --max-warnings=0`。
- 挂进 CI 的 `typecheck` job 当一个 step，不另起 job —— 分支保护认的 check 名字是
  `typecheck`，新 job 会跑但拦不住合并。和 i18n:check、schema-drift 同样的处理。
- 闸门按惯例端到端实测：绿 → 塞一个未使用变量变红 → 塞一条失效的 disable 指令
  （纯 warning，不是 error）也变红 → 删掉回绿。

**关掉两条规则，理由写在配置里：**

- `@typescript-eslint/no-explicit-any`：151 处，而 tsconfig 是 `strict: false`。编译器本来
  就放行隐式 any，lint 单骂显式的那批是没有闸门支撑的噪音。要开它，前提是先上 strict。
  真正要紧的 `as any` 已由 #40、#44、#45 清掉。
- `@next/next/no-html-link-for-pages`：这条是给 pages/ 目录设计的，本仓库没有该目录，
  而且它的建议和 `CLAUDE.md` 直接冲突 —— 站内链接用 `@/i18n/navigation` 的 `Link`，
  不用 `next/link`。它命中的两处 `<a>` 本来就是故意写成 `<a>` 的，各自上方都已有注释：
  `AdminLink.tsx` 指向 `/admin`，在 locale 路由之外、Payload 的 root layout 下；
  `not-found.tsx` 自带 `<html>`。照规则改是引入 bug。

**11 条 react-hooks v7 发现，逐行 suppress 并写明理由，没有一条是静默关规则。**
`eslint-config-next@16.3.8` 带进了 `eslint-plugin-react-hooks@7`（React Compiler 规则集），
首轮在 10 个文件报了 12 条；其中搜索面板「关闭时用 effect 清状态」那条已由 #121 从根上去掉
（关闭即卸载），剩 11 条。5 条是同一类：hydration 之后才能读到的客户端值 ——
`prefers-reduced-motion`（FallingSand、TextVortex）、localStorage 最佳分（DevDay）、
cookie（AdminLink）、next-themes 的 resolved theme（ThemeToggle）。服务端无从知道，
只能挂在 mount 后。另有搜索面板的防抖与延迟挂载（#60、#61 的注释已说明来龙去脉）、
FallingSkills 里自我调度的帧循环与 Matter.js 的就地改写、BlueprintType 一处依赖数组
（作者的注释已说明 `letters` 由 `word` 派生），以及工具详情页 `BuiltinTool` 的误报
（它来自 registry.tsx 的模块级常量，规则看不穿这层查表）。

`eslint-config-next` 加进 Dependabot 的 `next` 分组，跟 Next 同步升级 —— 版本不一致时
lint 用的规则和构建用的对不上。lockfile 只新增 eslint 相关的包；另有两个浏览器兼容数据包
（`caniuse-lite`、`baseline-browser-mapping`）因 `eslint-plugin-react-hooks` →
`@babel/core` → `browserslist@4.29.3` 要求更高的下限而被抬了小版本，属构建期数据。

### Fixed — 顺带清掉的死代码（#120）

都是 lint 抓出来的，不改行为：

- `[locale]/page.tsx` 与 `[locale]/about/page.tsx` 残留的 `Footer` import —— 页脚早已
  移进 `[locale]/layout.tsx`，这两处引用没清。
- `[locale]/layout.tsx` 没用到的 `getTranslations` import。
- 两条失效的 eslint disable 指令，以及 `i18n/types.ts` 里挂错行的那条
  （原来挂在 `type Messages` 上，真正报错的是下面的空接口）。

## [1.36.0] — 2026-10-17

### Security — Payload 全家桶锁步 3.91.0，清掉 undici 的 10 条公告（#122）

开工时拿到的说法是生产侧 27 条、2 条 critical（`next/og` 的 ImageResponse RCE、Payload 的 PBKDF2 迭代次数不足），还有 sharp 的 librsvg CVE。**这三条实际上 main 上早已修好**，那份数字量的是一棵落后 91 个提交的旧依赖树（next 16.3.5 / payload 3.89.0）。在 main（e21d0da）上干净 `npm ci` 后实测 `npm audit --omit=dev` 是 **23 条，0 critical / 11 high / 13 moderate**，三条都查不到。逐条对 npm advisory 的版本区间核过：

- **CVE-2026-94545 / GHSA-vcvr-r3jv-pc5j**（`next/og` ImageResponse RCE）影响 `>=16.2.0 <16.3.6`，本站 16.3.8 —— #64 升的。
- **CVE-2026-105804 / GHSA-q6mq-ch85-c8mm**（Payload PBKDF2）修于 3.90.0，本站 3.90.2 —— 同样 #64。GitHub 评级是 **moderate**，不是 critical。
- **CVE-2026-96889 / GHSA-wq5f-xc86-pv6w**（sharp → librsvg）影响 `<0.35.5`，本站 0.35.5。

`/og` 的暴露面当时是真的：`src/app/og/route.tsx` 把 `title` / `subtitle` 两个 query 参数直接喂给 `ImageResponse`，无鉴权，而 #69 把这个路由改成了 Node.js 运行时，正是该 CVE 适用的运行时（Edge 实现不受影响）。只是 #64 已经先一步把它关掉了。

本轮实际升级的是 Payload：`payload` 与六个 `@payloadcms/*` 从 3.90.2 锁步到 3.91.0，外加 `postcss-selector-parser` 的 override 到 `^7.1.6`。生产侧 **23 → 15 条（10 high / 5 moderate，仍 0 critical）**。

- **undici 10 条**（走 `payload → undici@7.29.0`，3.91.0 拉到 7.29.1+）：BalancedPool 丢连接参数导致的 **TLS 证书校验绕过**（GHSA-w293-vg96-wgc3）、共享缓存里 **Set-Cookie 跨用户泄露**（GHSA-2jfj-6hjv-fm6j）、WebSocket 与解压路径上的多条 DoS、retry interceptor 的 response splitting 等。
- **source-map-js**（GHSA-68fv-2mgg-jv7q）：source-map 分段偏移导致的事件循环 DoS。
- **postcss-selector-parser**（GHSA-rj75-hqrm-r3gf）：扁平选择器解析的二次复杂度 CPU 耗尽。`@tailwindcss/typography@0.5.20` 精确依赖 6.0.10 且上游无新版，只能用 override；npm 自己的建议是把 typography 降到 0.5.4，那是 semver major 的倒退，没采纳。

**剩下 15 条，归根到底只有两个公告**，其余是同一条沿不同链路被重复计数：

- **braces GHSA-vfj7-8cjw-p6xm**（high，占 10 条 high 里的 8 条），两条链 —— `@payloadcms/next → sass → chokidar → braces` 和 `storage-vercel-blob → plugin-cloud-storage → find-node-modules → findup-sync → micromatch → braces`。**没升是因为没得升**：影响区间 `<=3.0.3`，而 3.0.3 就是最新发布版，上游还没有修复版本。两条链上的 glob 都来自构建期文件匹配，访客输入进不去。
- **esbuild GHSA-67mh-4wv8-2f99**（moderate，占 5 条 moderate），链路 `db-postgres → drizzle-kit@0.31.7 → @esbuild-kit/*（已废弃，官方说并入 tsx）→ esbuild@0.18.20`。公告讲的是 esbuild **自带 dev server** 会应答任意网站的请求，本仓库没有任何地方跑 `esbuild serve`，drizzle-kit 也只在 `payload migrate` 时执行。drizzle-kit 自己用的是 esbuild 0.25.12。不做全局 override —— 会跨 `@esbuild-kit/core-utils` 声明的 `~0.18` 区间。

next 16.4.0 与 postcss 8.5.29 都已有 Dependabot PR（#118 / #119）排队，两者都不是安全升级，本轮没动，免得抢同一份 lockfile。

**lockfile 的做法改过一次。** 第一版删掉整份 lockfile 重新解析（Payload 子包互相 peer-depend 精确版本，
增量 `npm install` 会报 ERESOLVE），副作用是把范围内所有包都拉到了最新：next 16.3.8 → 16.4.2、
react / react-dom 19.3.0 → 19.3.1、geist 1.7.2 → 1.8.1、postcss → 8.5.30、vitest → 5.0.5 ——
和上一句「本轮没动」正好相反，而 package.json 的范围一个字没变，所以从 diff 上看不出来。合并前对比
直接依赖的解析版本时才发现。现在的 lockfile 从 main 的那份出发，只删掉 `payload` 与 `@payloadcms/*`
的条目让 npm 重新解析这一棵子树，再单独 `npm update source-map-js`（原先那条 high 是整份重解析顺带修掉的）。
结果：直接依赖里只有 7 个 Payload 包变了，`npm audit --omit=dev` 与第一版**逐条相同**（15 条，5 moderate / 10 high）。
复核过一遍：两份 lockfile 全深度只有 15 个条目的版本不同，直接依赖里 next / react / react-dom / geist /
postcss / vitest 全部回到 main 的版本。这条教训连同「删 lockfile 也要删 `node_modules`」一起写进了
`CLAUDE.md` 的「反复踩过的坑」。

### Added — Payload 3.91 给四张 locale 表的 `_parent_id` 建索引（#122）

`src/migrations/20261017_000001_payload_3_91_locale_parent_indexes.ts`：3.91 开始给每张本地化表的 `_parent_id` 外键建索引，`blogs_locales`、`categories_locales`、`projects_locales`、`tools_locales` 四张各一条。此前这个列只有外键约束没有索引，从主行连到它的译文是对 locale 表的顺序扫描。

CI 的 schema-drift 检查发现的（4 条全是 "code only"，没有删除项），这正是 `.github/dependabot.yml` 里写明「Payload 升级可能加列、schema-drift 会让 PR 变红」的那种情况 —— 只不过这次加的是索引不是列。纯增量、只动索引，不读写数据；两种部署顺序都安全（索引对应用不可见，还跑在 3.90 上的构建既不需要也不会注意到它），这点和 3.90 那次加列不同。用普通 `CREATE INDEX` 而非 `CONCURRENTLY`：Payload 的迁移跑在事务里，`CONCURRENTLY` 不能，而这四张表都只有几十行，写锁是瞬时的。

**生产迁移已于 2026-10-18 合并前执行**（经确认）：`migrate:status` 显示仅此一条待执行，`migrate` 用时 222ms，事后查 `pg_indexes` 四个索引都在。

## [1.35.3] — 2026-10-17

### Changed — 搜索面板关闭时直接卸载，不再用 effect 清状态（#121）

`CommandPalette` 的 `query`、`results`、`activeIdx` 放在一个始终挂载在 ⌘K 快捷键后面的组件里，
所以关闭时只能靠一个 effect 把三个 state 逐一设回去：先渲染一次把面板关掉，再渲染一次把上次的
搜索抹掉。更麻烦的是它需要人记住——以后谁往这个组件里加一个 state，忘了写进这个 effect，
那个值就会留到下一次打开。

- 对话框拆成 `CommandPaletteDialog`，只在面板打开时挂载。关闭即卸载，React 连着 state 一起丢掉，
  那个 effect 删除。一个文件，+18/−16。
- 原先记下的做法是给面板加 `key`。`key` 是用来给**仍然挂载着**的组件换一个实例的；这里对话框
  关着的时候本来就不必挂载，直接用卸载边界拿到同样干净的 state，不用再维护一个人造的 key。
- #61 和 #62 两处刻意不动：`CommandPaletteHost` 仍在浏览器空闲时预挂载这个 chunk，输入框仍靠
  `autoFocus` 在挂载时拿到焦点（外层组件才是被预挂载的那个，`isOpen` 翻转时对话框同步挂载，
  不存在输入框还没出现的空窗）；焦点的记住与归还在 store 里，没碰。解释 50 ms `focus()` 为什么
  被删掉的那段注释移到了 `autoFocus` 那一行，省得以后连着代码一起被删。

**验证**：`typecheck`、`npm test`（315 个）、`i18n:check` 全绿。交互按 `CLAUDE.md` 的要求用
`next build && next start` 实测，中英两个 locale 都走了一遍：⌘K 打开是空的且输入框已聚焦；
⌘K 之后立刻打字，四个字母一个不丢（#61 那个回归）；搜 `postgres` 出 4 条、中文页标签也是中文；
↑↓ 与 Enter 跳转正常，`aria-activedescendant` 跟着走；关闭再打开是空的、没有残留；Esc 之后焦点
回到搜索按钮（#62）；关闭后 `[role=dialog]` 从 DOM 里消失，确认确实卸载了。

## [1.35.2] — 2026-10-08

### Fixed — 调用 `/api/revalidate` 后，sitemap 和 RSS 也立刻更新（#117）

10 月 8 日用脚本发布《一个应用、一次部署》之后调了 `POST /api/revalidate`，返回 `{"revalidated":true}`，
文章页和首页都更新了，`/sitemap.xml` 却一直是 `x-vercel-cache: HIT`，`last-modified` 不变，没有这篇文章，
再调一次也一样。等每小时一次的兜底刷新跑过，它才出现。

在生产上对照测了一次：同一次 revalidate 之后，`/en` 和 `/zh/about` 返回 `REVALIDATED`，`/sitemap.xml`、
`/robots.txt`、`/feed.xml` 都还是 `HIT`。sitemap 身上本来就带着 `_N_T_/layout` 这个标签，`/en` 正是靠它刷新的，
所以换个路径写法（`revalidatePath('/sitemap.xml', 'page')` 之类）不会有用。Vercel 能按标签刷掉缓存的页面，
刷不到缓存下来的 route handler 响应。#90 加的 `revalidatePath('/sitemap.xml')` 当时只在本地验证过，
上线后其实没有起作用。

RSS 是同一个问题，表现不一样：它本来就是动态路由，但响应头写着 `max-age=86400`，CDN 照这个缓存一天，
revalidate 清不掉。10 月 8 日那次 RSS 能更新，是因为当时 CDN 上碰巧没有缓存。

- `src/app/sitemap.ts`、`src/app/feed.xml/route.ts` 改成每次请求时生成（`force-dynamic`），响应头为
  `max-age=0`，CDN 不再保留副本。查询结果放进 `unstable_cache`，标签分别是 `sitemap`、`feed`，一小时过期，
  和侧栏、搜索的做法相同。RSS 只取用得到的字段，不缓存正文。
- `revalidateSite()` 去掉 `revalidatePath('/sitemap.xml')`，改为 `revalidateTag('sitemap')`、`revalidateTag('feed')`。
- 本地用一次性 Postgres 跑生产构建验证过：只改库、不调 revalidate 时，sitemap 和 RSS 保持原样；调了以后两边都立即更新，
  发布和撤回两个方向都试过。生产上的验证在合并部署后进行。

## [1.35.1] — 2026-10-08

### Fixed — 发文脚本：代码块语言写成 `ts` 时，演练通过、写入失败（#116）

《一个应用、一次部署》第一次带 `--apply` 写入时，文章在最后一步被拒，报错只有 `errors: [ [Object], … ]`。
原因是代码块的语言标成了 `ts`，编辑器的 Code block 只认 `typescript`。分类、标签和题图在那之前已经写进去了，
文章本身没写成；修好后重跑，这三样都复用了，没有重复。

- `scripts/lib/markdown.ts`：代码块的语言从编辑器 Code block 自己的选项里读，不再另抄一份；常见简写
  （`ts`、`js`、`sh`、`bash`、`yml`、`py`、`cs` 等）映射成编辑器的名字；其余不认识的语言在解析时就报错，
  这样演练就能发现，不会等到写库时才失败。补了 2 个测试。
- `scripts/publish-drafts.ts`：Payload 校验失败时，逐个打印出错的字段和原因。

## [1.35.0] — 2026-10-08

### Added — 新文章《一个应用、一次部署》，新增「全栈」分类（#115）

每周发文的第一篇，写这个站自己的架构：Payload 3 跑在 Next.js 应用里面带来的好处，和它坑过的四次
（Local API 不做访问控制 #89、查询不带 locale 回落成中文 #27/#39/#40、开发模式不做静态渲染 #26/#48、
`loading.tsx` 把 404 变成 200 #34），以及缓存失效的做法（#78、#90、#107）。素材全部来自本仓库，不涉及任何公司内容。

- `scripts/publish-drafts.ts` 加入这篇文章（slug `one-app-one-deploy`），新增分类 `full-stack`（Full-Stack / 全栈）
  和标签 `payload-cms`。题图是为这篇画的一张技术制图风格的平面图，和之前几篇的老图版风格一致。
- 同一个文件里，系统工程那篇的中英文摘要还是 #114 改正之前的说法；不带 `--only` 跑这个脚本会把旧说法写回去。
  现在和线上一致。

写入生产库（以草稿形式）在合并后执行，发布由维护者在后台操作。

## [1.34.0] — 2026-10-08

### Added — 学历单列、新简历从站点数据生成、改正系统工程那篇文章的学位说法（#114）

核对简历时发现三处对不上：站上只写了 Northeastern，没有 Sussex 和本科；《系统工程给我的三个想法》说在读「系统工程硕士」，
实际是 Trine University 的工程管理硕士（M.S. Engineering Management，07/2026 入学），系统工程是它的第一门课
（SYS 5113 Systems Validation & Testing）；`public/resume.pdf` 还是 4 月的版本。

- **学历单列**：`src/lib/profile.ts` 新增 `EDUCATION`，四个学位按时间倒序，在读的标明「in progress / 在读」。
  首页和 About 各加一个「学历」区块（`src/components/EducationList.tsx`），首页的页面目录也加了这一项。
  Northeastern 从经历里移出来，助教单独算一条经历（03/2023 – 07/2023）。Person 结构化数据的 `alumniOf`
  列出三所已毕业的学校，不含在读的那所。
- **简历**：4 月那份 PDF 是从一个没提交的页面打印的，到 10 月还写着 0-to-1、Drizzle ORM、edge routing、
  self-hosted，这些站上早就改掉了；PDF 里还有电话号码，任何人都能下载。现在 `npm run resume`
  （`scripts/build-resume.ts`）用 headless Chrome 把 `scripts/lib/resume.ts` 渲染的页面打印成 PDF，
  内容取自 `profile.ts`，项目的几行取自项目页的说法。超过一页就报错。没有电话号码；`/en`、`/zh` 下的两份副本一起更新。
  测试会检查简历包含站上所有的工作和学校、没有电话号码、没有那几句改掉的说法。
- **文章**：`scripts/fix-post-wording.ts` 改正中英文的摘要和正文：学位改成工程管理硕士、写明第一门课；
  「最初的八周」改成「最初的几周」，「才上完一门课」改成「第一门课还没上完」：
  课程 8 月 24 日开始，文章 9 月 22 日发出，当时才上了四周左右。每处替换必须恰好匹配一次，否则什么都不写。
  这一步写生产库，合并后带 `--apply` 执行。

## [1.33.1] — 2026-10-07

### Fixed — 备份不再依赖 runner 上的 apt（#113）

#81 合并后第一次手动运行卡在 `apt-get update`：runner 的 Ubuntu 镜像（azure.archive.ubuntu.com）一直不响应，
12 分钟后手动取消。卡住之前，只读角色已经连上生产库、读到了服务器版本 17，所以设置本身没问题。

- `pg_dump` 改用同一大版本的官方 `postgres` 镜像（`docker run`），连接串用 `-e` 按变量名传入，不出现在命令行里。
- `age` 改用上游的发布包，版本固定为 1.3.2，下载后按 GitHub 公布的 sha256 校验。
- job 加了 15 分钟的上限。正常一次一分钟左右，原来卡住要等满六小时才会失败。

验证：本地用两个一次性 `postgres:17` 容器把新流程走了一遍：导出、加密、解密、恢复，2000 行全部还原。
从这个分支手动触发一次真实备份：成功，加密文件 134 KB；下载后用私钥解密，恢复到本地 `postgres:17`，21 张表、212 行和生产库逐表一致。

## [1.33.0] — 2026-10-07

### Added — 每晚加密备份生产库（#81）

仓库里没有备份方案，也看不出 Supabase 当前的计划有没有自带备份。生产库只有 14 MB，但它是唯一的一份。

- 新增 `.github/workflows/backup.yml`：每天 03:23（加州时间）运行，也可以手动触发。它用一个只读角色经 session pooler 导出
  `public` schema（Payload 的全部数据），用 age 加密后上传为 artifact，保留 30 天。
- **必须先加密再上传**：仓库是公开的，artifact 谁都能下载，而库里有评论者的邮箱和 IP、管理员的密码哈希。
  加密用的是公钥（`AGE_RECIPIENT`），私钥只在维护者手里，所以泄漏的 artifact 和这个 workflow 本身都解不开。
- `pg_dump` 按服务器的大版本从 PGDG 安装（现在是 17），因为它不接受比自己新的服务器。
- 三种情况会让运行直接失败，而不是悄悄产出一份没用的备份：配置缺失；角色一行数据都读不到
  （开了 RLS 却没有 BYPASSRLS，导出的就是空表）；加密后的文件小得不合理。
- `AI_DEPLOY.md` 新增「Backups」一节，写明一次性设置（只读角色的 SQL、age 密钥、GitHub 的 secret 和变量）
  和恢复步骤。恢复流程在 `postgres:17` 上完整演练过：导出、加密、解密、恢复、核对行数。演练中发现新建的库自带
  `public` schema，恢复前要先删掉，否则 `pg_restore` 会报 `schema "public" already exists`，这一步已写进文档。

一次性设置 2026-10-07 已完成：生产库建了 `backup_reader`（能登录、BYPASSRLS，`public` 下 21 张表和 19 个序列只有 SELECT，
以后新建的表和序列通过默认权限同样只读），GitHub 上配好了 `BACKUP_DATABASE_URI` 和 `AGE_RECIPIENT`。
PR 在 2026-09-26 开出，等这些设置等到 10 月才合并。

## [1.32.2] — 2026-10-07

### Changed — sharp 0.35.5，vitest 5.0.3（#112）

Dependabot 的 other 分组，两个都是补丁版本，只动 `package.json` 和 lockfile。sharp 带上 libvips 1.3.4，给 `linear` 和 GIF `delay` 数组加了长度上限检查，失败时 WebAssembly 回退的报错也更清楚。PR 上 CI 全部通过。

## [1.32.1] — 2026-10-07

### Security — Next.js 16.3.8，next-intl 4.14.9（#111）

Dependabot 的 next 分组，只动 `package.json` 和 lockfile。16.3.7 和 16.3.8 两个补丁版本一共修了 7 条公告：

- **高危**：Image Optimization 里的 SSRF（GHSA-cjq9-62q9-8jv4）。本站用 `next/image`，这条直接相关。
- **中危**：metadata 图片路由绕过 `dynamicParams` 泄露信息、SSG / ISR 缓存投毒（两条）、`use cache` 泄露 Draft Mode 内容、嵌套 `use cache` 跨 root param 泄露。
- **低危**：开发服务器 MCP 端点信息泄露，只影响 `next dev`。

next-intl 是 `useExtracted` 的两处小修，本站没有用到。PR 上 CI 全部通过（typecheck、测试、i18n、schema drift、seed、构建、冒烟）。

## [1.32.0] — 2026-09-29

### Changed — 分享与搜索的细节：文章分享图改成卡片，全站补 og:url 和 x-default（#110）

先对线上 60 个页面做了一次只读体检：标题、描述、canonical、hreflang、分享图、结构化数据、h1、图片 alt、全部外链和 RSS。
canonical、中英 hreflang、h1、alt、结构化数据全部通过；外链只有 LinkedIn（999）和 LeetCode（403）失败，两个站都拦爬虫，链接本身没坏。改的是剩下这几处：

- **文章分享图**：原来用封面图，1600×900 的 WebP，元数据却写着 1200×630。LinkedIn 的抓取器对 WebP 不可靠，说法有分歧：有的说 2024 年 12 月起已支持，也有建议只用 JPG / PNG 的。LinkedIn 推荐的比例是 1.91:1。
  现在文章和项目页都用站上已有的 `/og` 生成卡片，1200×630 PNG，卡片上直接印着标题。文章的 SEO 字段里另外指定了分享图时仍然优先用它，尺寸取图片的真实宽高。
  这样招聘方在 LinkedIn 上转发时，预览图是清楚的标题卡片，不会是空白。代价是封面照片不再出现在分享预览里。
- **`og:url`**：60 个页面都没有，现在每页都等于它的 canonical。原来没有自己分享图的页面（列表、归档、分类、标签）要在页面上写 `openGraph` 才能加 `url`，而写了就会整块覆盖 layout 的默认卡片。所以默认卡片抽成 `siteOpenGraph()`，layout 和这些页面共用。
- **`x-default` hreflang**：60 个页面和 sitemap 都没有。现在指向不带语言前缀的地址，代理会按浏览器语言跳到 `/en` 或 `/zh`，这正是 x-default 的用途。
  `localeAlternates()` 统一生成 canonical 和 hreflang，原来手写这两项的 8 个页面都改用它，sitemap 也用它，两边不会再对不上。
- **Playground 工具页**：给 X（Twitter）补上同一张卡片，原来 X 上显示的是 layout 的个人卡片。
- **RSS 的 `lastBuildDate`**：原来是每次生成的时间，现在是最近一篇文章的修改时间，和 sitemap（#108）一样。

体检里还剩三类没改：3 个标题偏长（Google 会自己截断）、5 个项目描述超过 160 字、标签和分类页的描述偏短。都不影响收录，也需要新写文案，这次不动。

验证：本地 `next build && next start` 后重跑体检，`x-default` 和 `og:url` 两类问题消失；文章分享图是 1200×630 PNG，声明的尺寸和实际一致；中文标题的卡片渲染正常。冒烟检查通过；typecheck、测试、i18n 检查通过。

## [1.31.2] — 2026-09-29

### Removed — `comments.turnstile_token` 列（#109）

两步删列的第二步。#36 把 Turnstile 验证挪进提交请求本身，从此不再写这一列：token 只能用一次，存下来的都是用过的，事后证明不了什么。当时字段定义和列都先留着，这样两种部署顺序都不会出问题。
这次从 `Comments` 集合里删掉字段定义，并加一条迁移 `20260929_000001_drop_comments_turnstile_token` 把列 DROP 掉；`payload-types.ts` 重新生成。评论提交接口和表单里的 `turnstileToken` 是请求体字段，不受影响。

生产库只读核对（2026-09-29）：只有 `comments` 有这一列，而且表里没有任何评论，删掉不丢数据。

**顺序**：先合并、等部署完成（新代码不再读这一列），再对生产执行 `npm run migrate`。迁移要你点头。

验证：一次性 Postgres 上迁移 up 后这一列消失，down 能加回来，再 up 又删掉；`scripts/schema-drift.ts` 比对「迁移建出的库」和「代码定义的结构」完全一致。

## [1.31.1] — 2026-09-29

### Fixed — sitemap 的 lastmod 如实填写；Roadmap 开头改成现在的样子（#108）

- **lastmod**：sitemap 30 条里有 17 条（首页、列表页、分类和标签页）的 lastmod 是生成那一刻，每次重新生成都说自己刚改过。搜索引擎只在 lastmod 一直准确时才会采信它。
  - 列表页现在取所列内容里最新的修改时间：首页取文章和项目，博客和归档取文章，项目列表和项目归档取项目，Playground 取工具。
  - 分类和标签页取其中最新的一篇文章。
  - 文章原来用发布时间，改过之后 lastmod 也不变；现在取修改和发布时间里较晚的一个。
  - 「关于」的内容写在代码里，没有可靠的日期，就不填 lastmod，不再编一个。
  - 新增 `src/lib/sitemapDates.ts`（带测试）；`taxonomyCounts.ts` 导出 `refId`，两处共用。
- **Roadmap**：开头的愿景和需求还写着「Drizzle ORM」「内部工具的统一调度引擎」「工具启停」，改成现在的架构。
  Phase 6、7 的条目早就全部完成，标题却还是「进行中」；Phase 8 还写着「动态工具引擎，等待内容」，现在注明它已经变成 Playground，自动化部分在 #83、#86 删掉了。

验证：本地 `next build && next start`。sitemap 里除「关于」外每条都有真实日期，连续请求两次内容完全一样；冒烟检查通过；typecheck、测试（301 个）、i18n 检查通过。

## [1.31.0] — 2026-09-29

### Added — 脚本写完生产库，线上立刻刷新（#107）

写库脚本走 Payload 的 Local API，不在 Next.js 里运行，保存时让缓存失效的那几个 hook 碰不到缓存，所以脚本写的内容要等每小时一次的兜底刷新才出现。今天改项目页那一句就等了 25 分钟。
部署也不一定能刷新：Vercel 会跨部署保留侧栏和搜索这两个数据缓存（有效期一小时）。

- 新增 `POST /api/revalidate`：和在 /admin 保存一样，让所有页面和两个数据缓存立刻失效。
  用 `REVALIDATE_SECRET` 作为 bearer token 保护，先哈希再做定长比较；没配或者不到 32 个字符时，接口返回 503、什么也不做。拿到密钥的人最多只能让下一个访客多等一次渲染。
- `patch-projects`、`add-projects`、`add-playground-tools`、`publish-drafts`、`retag-posts` 带 `--apply` 写完生产库后都会调这个接口（`scripts/lib/refreshSite.ts`），写的是本地库时不调。
  调用失败只打印原因（没配密钥、两边密钥不一致、网站连不上），不影响已经完成的写入。
- `revalidateSite()` 改成返回是否真的刷新了，接口据此返回 200 或 500，不再一律报成功。
- `AI_DEPLOY.md` 的环境变量表、`.env.example` 和 `CLAUDE.md` 都补上了 `REVALIDATE_SECRET`。

**需要你手动做**：用 `openssl rand -hex 32` 生成一个值，填进 Vercel 的 Production 环境变量 `REVALIDATE_SECRET`，重新部署一次；再把同一个值写进 `.env.local`。

验证：本地构建后用一个随机测试密钥启动。不带 token 和 token 错误都返回 401，GET 返回 405，服务端没配密钥时返回 503。token 正确时返回 200，下一次请求 `/zh/tools` 缓存从 HIT 变成 MISS（重新生成），再下一次又是 HIT。
用真正的 `refreshLiveSite()` 调本地服务，正确密钥显示「已刷新」，错误密钥显示两边不一致。冒烟检查通过；新增 8 个测试（`revalidateAuth`、`refreshSite`）。

## [1.30.0] — 2026-09-29

### Changed — 手机上更快：字体减半，Turnstile 延后加载，首屏不再等动画（#106）

先用 Lighthouse 量了线上 5 个页面，手机和桌面各测一遍：无障碍、最佳实践、SEO 都是 100，CLS 是 0，主线程几乎没有阻塞。唯一的短板是手机上的 LCP：首页 4.9 秒，文章页 6.8 秒，其余 4 秒左右（「良好」是 2.5 秒以内）。
这一版的每项改动都在本地构建上用 Lighthouse 复测过（手机、模拟慢速 4G，每页 3 次取中位数），没带来改善的不做。

| 页面 | LCP 改前 → 改后 | 下载量 |
|---|---|---|
| 首页 | 4.05s → 3.29s | 446 → 377 KiB |
| 文章页 | 3.69s → 3.51s | 512 → 443 KiB |
| Playground | 3.31s → 3.07s | 431 → 361 KiB |
| 关于 | 3.46s → 3.06s | 408 → 317 KiB |

所有页面的 FCP 都从 1.51s 降到 1.36s。本地没有配 Turnstile，所以文章页在线上的改善会比表里大，见下面第二条。

- **字体子集**：两套 Geist 都换成只保留 `src/fonts/subset.txt` 里的字符（Google Fonts 的 latin 子集，加上站上用到的箭头、`−≈≤`、π 和 dbt 终端的制表符），字重轴不变。
  Sans 从 70KB 降到 34KB，Mono 从 71KB 降到 36KB，每个页面少下载约 71KB。中文本来就用系统字体，不受影响。
  字体是 SIL OFL 1.1，没有保留字体名，可以裁剪；许可证放在 `src/fonts/OFL.txt`，`scripts/subset-fonts.sh` 能从 `geist` 包重新生成。
  新测试 `fontSubset.test.ts` 扫描文案和组件里的字符，出现子集没覆盖、Geist 本来有的字符就失败（放一个西里尔字母试过，会报错）。
- **Turnstile 延后加载**：它在文章页一打开就加载，线上实测 13 个请求、802KiB，占整页 1277KiB 的六成多，而评论框在文章最底部。
  现在等评论框进入视口附近（约一屏以内）、或者有人聚焦输入框时才加载；浏览器不支持 IntersectionObserver 时照旧立即加载。
  用无头 Chrome 验证过：页面顶部和离评论框 2.5 屏时都没有请求 Cloudflare，滚到一屏以内才加载，小部件正常渲染；聚焦输入框的路径也试过。
- **首页简介不在加载时淡入**：简介段落就是首页的 LCP 元素，它的 240ms 淡入动画原本在加载时也会播，LCP 被推迟了。现在只在点「简短 / 详细」切换时才淡入。
  首页观测到的渲染延迟从 292ms 降到 56ms。
- **文章顶图高优先级**：顶图是文章页的 LCP 元素。Next 16 里 `priority` 已经改成 `preload`，而且不再自动加 `fetchpriority="high"`，这次两个都显式写上了。

试过但没采用：
- `experimental.inlineCss`：LCP 反而多了 0.08–0.15s，每页多 27–47KiB。CSS 在 HTML 和 RSC 数据里各带一份，也不能再单独缓存。
- AVIF：顶图大约只能再省 10KB，每张图却要多转一次格式，这次不做。
- 翻译只下发客户端组件用到的命名空间：每页 gzip 后约省 5KB，但要拆多层 Provider，漏掉一个命名空间客户端就会报错，这次不做。

测量上的一个坑：线上 Lighthouse 显示每个页面都有一次 307 跳转，多算了 165–824ms。本地没有这次跳转，curl 也看不到；线上只是多一个 Vercel 的 `103 Early Hints`，Lighthouse 把它当成了跳转。真实访客不受影响。

> **更正（2026-11-02，#154）**：上面这段判断错了。307 是 Chrome 的内部重试：`withPayload` 给所有路径加了 `Critical-CH`，
> Chrome 丢掉第一次响应、带上客户端提示再请求一次，真实访客每个页面都多一次往返。curl 不实现客户端提示，所以看不到。
> #154 把这个头收窄到 `/admin` 后，线上手机 LCP 从 3.5–3.9 秒降到 2.1–2.4 秒。原文保留，不改。

验证：本地 `next build && next start` 冒烟检查全部通过；typecheck、测试（34 个文件、296 个）、i18n 检查通过。本地冒烟检查一开始报了 3 个 404 链接，原因是之前用 seed 数据库构建留在 `.next/cache` 里的侧栏缓存，清掉后通过，线上不受影响。

## [1.29.0] — 2026-09-29

### Added — 页脚：只有登录后台的人才看得到「后台」链接；加一行部署日期和提交号（#105）

- **后台入口**：页脚的 Admin 链接在 #77 去掉了，因为每个访客都看得到。现在只有在这个浏览器里登录过 /admin，页脚才会多出「后台」一项。
  - Payload 的登录 cookie 是 HttpOnly，页面脚本读不到；在服务端读 cookie，又会让所有缓存页面变成每次请求都渲染。所以 `Users` 集合在登录和续期时另外种一个可读的标记 `jd-editor=1`，有效期和登录一样是 30 天，退出时清掉（`src/lib/editorHint.ts`）。
  - 这个标记不是凭证。自己手动设上它，也只是多看到一个指向 /admin 的链接，点进去照样要输密码。
  - 现在已经登录着的会话，要等下次续期或者重新登录一次，才会拿到这个标记。
- **状态行**：版权下面多一行等宽小字「最近部署 2026年9月29日 · a9c00b3」，提交号链到 GitHub 上的这次提交。
  时间和提交号在构建时写进代码（`next.config.mjs` 的 `env`），页面后来重新生成时，显示的还是部署时间。本地构建没有提交号，只显示日期。

### Added — Playground 日志（#105）

`/tools` 的作品下面加了一份日志：每件作品什么时候上线、后来改了什么，每一条都链到对应的 PR。版式参考 Lazyweb 上找到的 bitdrift.io/changelog：日期、类型徽章（上线 / 更新 / 改名）、内容三栏；手机上日期和徽章并排，内容另起一行。

- 工具记录里只有创建时间，所以历史写在 `src/lib/playgroundLog.ts`，现在 5 条（#31、#35、#83、#93、#94），日期和 PR 都对过 git 记录。文字放在 messages 里，工具名取自记录，工具改名不用动这份文件。
- 不公开的工具不出现在日志里；一条记录如果只提到这类工具，整条隐藏。
- 测试：每个注册的内置工具必须有且只有一条「上线」记录（删掉一条试过，测试会失败）；条目按日期倒序；两种语言都有文字。`AI_DEPLOY.md` 加工具的步骤里补上了这一步。
- 新增 `formatDay()`，按 UTC 格式化 `YYYY-MM-DD` 这种日历日。换成 `formatDate()`，在加州会显示成前一天。

验证：
- 在一次性 Postgres（migrate + seed）上本地构建，通过 REST 把注册、登录、续期、退出各走一遍：前三个响应都带 `jd-editor=1`，续期那次的有效期按 token 的过期时间算；退出时是 `Max-Age=0`。Payload 自己的 token cookie 不受影响。测试账号的密码随机生成、没有写进任何文件，库用完就删了。
- 浏览器里：没有标记时页脚没有「后台」，加上标记刷新后出现，清掉后消失。中英文日志、深浅两种主题、375px 宽度都看过，没有横向滚动。
- 冒烟检查全部通过；typecheck、测试（33 个文件、294 个）、i18n 检查通过。

## [1.28.1] — 2026-09-29

### Fixed — jackdeng.cc 项目页去掉已经不成立的说法，整段按实际情况重写（#104）

旧文案有四处对不上：「静态页面无需任何客户端 JS」（首页的目录、搜索、主题切换、Playground 都要 JS）、「全球 TTFB 低于 200 毫秒」（从没测过）、「自托管、不依赖黑盒托管」（跑在 Vercel 和 Supabase 上）、「REST/GraphQL 接口」（GraphQL 在 #74 关掉了）。
新文案只写能在仓库里核对的事：Payload 和网站是同一个 Next.js 应用、同一次部署；后台保存后页面立刻失效；Supabase 只当 Postgres 用、两个公开角色没有权限且全表 RLS；CI 的 schema 比对和冒烟检查；手写迁移、分两步删列；写库脚本不带 `--apply` 不写。
「踩过的坑」换成三件有 PR 记录的事：查询漏传语言（#27、#39、#40）、评论两步请求可以绕过（#36）、草稿标题随 404 泄露（#89）。

- `scripts/patch-projects.ts` 新增 `fromDraft`：简介和详情整段从 `$DRAFTS_DIR/projects/<slug>.<locale>.md` 读，规则和 `add-projects.ts` 一样（第一段是简介）。
  详情按值比较：Postgres 的 jsonb 不保留键的顺序，逐字比 JSON 会让每次运行都以为有改动。已经用线上 DataHub 的记录核对过，按值比较相等。
- 拆草稿的逻辑抽到 `scripts/lib/drafts.ts`，两个脚本共用，带 3 个测试。
- 生产库只读 dry-run：jackdeng-hub 一条记录，中英文的简介和详情共 4 个字段要改，其余三个项目没有改动。**写入要等确认。**

## [1.28.0] — 2026-09-29

### Security — 全站强制执行 CSP，只有 `/admin` 还是只报告（#103）

完整策略从 #58 起以 report-only 试运行。违规记录只进 Vercel 函数日志，这边看不到，所以改成直接在浏览器里查：用内置浏览器打开线上每一类页面，读控制台里的 CSP 报告。
覆盖了中英文首页、文章列表、文章页、归档、分类、标签、关于、项目列表、项目归档、项目详情、Playground 列表、6 个工具（拖拽、点击、输入命令、开一局 Dev Day）、404、主题切换、⌘K 搜索，以及文章页评论区的 Turnstile（小部件正常渲染）。
结果一条违规都没有。为了确认这个办法本身查得出问题，在页面里故意加载了一张外站图片，控制台照常报了出来。

- 除 `/admin` 以外的路径，完整策略改进 `Content-Security-Policy`，不再发 report-only。路径规则是 `/:path((?!admin(?:/|$)).*)`。
- `/admin` 和 `/admin/…` 不变：只强制 `frame-ancestors 'self'`，完整策略继续 report-only。Payload 后台有自己的编辑器代码，这次没有逐项测过。
- `next dev` 下 `script-src` 多一个 `'unsafe-eval'`：React 在开发模式用 eval() 重建服务端组件的调用栈，不加的话本地开发会被自己的策略拦住。生产构建不带。
- 违规照旧发到 `/api/csp-report`，日志里的 `disposition` 区分两种：`enforce` 是站点上真被拦下的，`report` 是后台里将会被拦的。
- `scripts/smoke.py` 加了第 4 项检查：`/en`、一个 404 页和 `/api/search` 要带强制执行的策略，且没有 `'unsafe-eval'`、没有 report-only；`/admin` 和 `/admin/login` 要只强制 `frame-ancestors`，完整策略在 report-only 里。
  两条路径规则写错任何一条，页面都照常打开，只有这项检查会发现。CI 和部署后的冒烟检查都跑它。
- `AI_DEPLOY.md` 里嵌入外部工具那一步同步改了：没加进 `frame-src` / `script-src` 的来源，现在会被浏览器直接拦下。

验证：
- 用 Next 自带的 path-to-regexp 核对两条规则：`/`、页面、`/api`、`/_next`、`/feed.xml` 只走站点规则，`/admin`、`/admin/login`、`/admin/collections/…` 只走后台规则。
  `/admin/`（带斜杠）两条都不匹配，它只是一个 308 跳转。
- 本地 `next build && next start`：冒烟检查全部通过。同一个脚本对准还没改的线上跑，站点的 3 项 CSP 检查按预期失败，后台 2 项通过。
- 本地浏览器在强制模式下再扫一遍首页、文章页、项目归档、6 个工具和后台登录页，没有任何东西被拦；外站图片探针被拦下，`/api/csp-report` 收到 `disposition: enforce` 的记录。
- 本地没有配 Turnstile，强制模式下的评论框没法在本地测。线上 report-only 时它的脚本和 iframe 都没有违规。**合并后请打开任意一篇文章，勾一下「Verify you are human」，看能否通过。**

## [1.27.1] — 2026-09-29

### Changed — vitest 5.0.2（#88）

Dependabot 的 other 分组，补丁版本，只动 `package.json` 和 lockfile（带着 rolldown、oxc 的传递依赖一起升）。PR 上 CI 全部通过。
#102 之后合并，本地在合并后的 main 上重跑 `npm test`，29 个文件、273 个测试通过。

## [1.27.0] — 2026-09-29

### Changed — 博客归档按年份分组，每年开头一个大号空心年份（#102）

借鉴清单里的第 5 项，学的是 antfu.me/posts。`/blog/archive` 原本就是「年 → 月」分组，侧栏的月份链接也跳到对应月份，这次只换样式：

- 每年开头是一个很大的空心年份数字（`.ds-year-mark`，64–128px，描边用 `--border-strong`），月份列表压在它的下半截上。
  数字是装饰（`aria-hidden`），标题里另有一份给读屏的普通文字。
- 每篇文章后面加了阅读时长，和卡片上用的是同一个算法。
- 鼠标停在一篇上时同组其他几篇变暗，和首页一样；每一年的区块滚进视野时淡入。
- 调研时提到的「只有中文 / 只有英文」标记这次没做：现在发布的文章都是中英双语，暂时用不上。

## [1.26.3] — 2026-09-29

### Changed — 两个工作项目放进首页精选；数据平台详情去掉 snapshot 的说法（#101）

`scripts/patch-projects.ts` 加了两处能力：`isPinned` 可以改；一条记录可以替换多句话。另外，改过 slug 的补丁再跑时，会按新 slug 接着处理剩下的字段，不再整条跳过。
这次写入了 4 处：DataHub 和 B2B 客户门户设为精选，首页现在是 4 个精选项目；数据平台详情里的「数据质量测试，并使用 snapshot 处理缓慢变化维度」
改成「数据质量测试」（英文同步）。dbt 项目里没有 snapshot，测试是真的。

## [1.26.2] — 2026-09-28

### Fixed — 数据平台的角色统一为「参与架构设计并搭建了其中一部分」（#100）

首页简介写的是「从 0 到 1 搭建」，项目详情写的是「参与架构设计与部署」，两处说法对不上。Jack 定了准确的说法：参与架构设计，并搭建了其中一部分。
首页简介、详细简介和经历时间线的第一条都改成这个说法（中英文）。项目详情那句在数据库里，用新脚本改。

### Added — 改项目记录的脚本 `scripts/patch-projects.ts`

按 slug 找记录，逐字段打印「旧值 → 新值」，带 `--apply` 才写。详情只替换一句确切的原文，找不到或出现不止一次就报错；改 slug 的补丁重复执行时会跳过。
这次用来给数据平台和 jackdeng.cc 填年份和「在哪做的」，并把两个工作项目的名称和网址里的公司名去掉
（`data-hub`、`b2b-customer-portal`；「在哪做的」仍写 VWD / Viterra）。`add-projects.ts` 里的 slug 和名称也同步改了，免得再跑一次时按旧 slug 重复建。

## [1.26.1] — 2026-09-28

### Added — 新建项目记录的脚本 `scripts/add-projects.ts`（#99）

给 VWD DataHub 和 Viterra 客户门户建项目记录用。文字放在 `$DRAFTS_DIR/projects/<slug>.<locale>.md`：第一段是一句话简介，其余转成详情（Lexical）。
和其他写库脚本一样，默认只读、打印计划，带 `--apply` 才写；已经存在的 slug 不动，所以不会覆盖在 /admin 里改过的内容。
脚本写入不会触发页面缓存失效，新项目最晚一小时后出现，或者在 /admin 里随便保存一个项目后立刻出现。

## [1.26.0] — 2026-09-28

### Added — 项目归档表 `/projects/archive`（#98）

借鉴清单里的第 3 项，学的是 brittanychiang.com/archive：所有项目列成一张表，列出年份、项目、在哪做的、技术栈、链接。

- **两个新字段**：项目集合加了「年份」（纯文本，例如 `2024`、`2022–2023`、`2024–`）和「在哪做的」（中英文分开存）。
  两个都是可选的，没填的格子显示「—」，读屏读「未填写」。以前只有 `createdAt`，那是建记录的时间，拿来当年份会误导人。
  迁移 `20260928_000001_projects_year_made_at` 手写，只加列：`projects.year`、`projects_locales.made_at`；本地 schema-drift 检查通过。
- **排序**（`src/lib/projectArchive.ts`，带测试）：按年份里最新的那一年从新到旧；没写结束年份的（`2024–`、`至今`、`present`）算进行中，排最前；
  没填年份的排最后；同一年里新建的在前。
- **表格**：项目名链到详情页，链接列显示去掉协议的地址并在新标签页打开。窄屏从右往左收起列：链接 sm 起显示，
  「在哪做的」md 起，技术栈 lg 起。悬停一行时其余行变暗，和首页同一套效果。
- **入口**：`/projects` 底部加了「查看完整项目归档 →」，归档页也进了 sitemap。

## [1.25.0] — 2026-09-28

### Changed — 首页改成两栏：左栏固定，右栏滚动（#97）

借鉴知名个人网站的第 1 项，学的是 brittanychiang.com 的布局。

- **布局**：从 lg 起分成两栏。左栏固定不动（sticky），放地点、名字、职位、简历和邮件按钮，下面是一份页面目录；
  右栏依次是简介（简短 / 详细）、经历、技能、精选项目、最新文章。手机和打印仍是单栏，顺序不变。
  原来 hero 右侧的两张悬浮项目卡片去掉了，项目都在右栏里，`.ds-float` 也一并删除。
- **页面目录**（`SectionNav`）：每一项是一条线加标签，正在读的那一节线会变长。判断规则是 `src/lib/sectionNav.ts` 里的纯函数，带测试：
  取顶部已越过视口三分之一处的最后一节；页面最顶部算第一节，滚到底算最后一节。点「关于」回到页面顶部。
  链接是页内锚点，不开 JavaScript 也能跳转；没开减少动效时平滑滚动。
- **悬停时其余变暗**：鼠标停在一段经历、一张项目卡片或一篇文章上时，同组的其他项降到 50% 不透明度，只在能悬停的设备上生效。
  滚动入场动画因此改用 `filter: opacity()`，把 `opacity` 留给这个效果。
- **右栏变窄**：技能改成两列，项目和文章改成两列网格（`PAIR_GRID` / `pairSpan`，奇数时最后一张占满一行）。
  极光和线格挪进一个自己裁剪的装饰层：祖先元素上的 `overflow: hidden` 会让左栏的 sticky 失效。

## [1.24.0] — 2026-09-28

### Added — 首页简介可切换简短 / 详细；主题切换从点击处圆形展开（#96）

调研了十几个知名个人网站后，Jack 先挑了这两项。

- **简介切换**（`IntroSwitch`，学的是 leerob.com）：简介上方一个「简短 | 详细」开关，默认是原来那两句。详细版有四段，
  内容只取站上已有的事实（经历时间线和 About 页）：现在的平台和管道、实习、硕士期间当助教、这个网站放什么。
  还在核对中的数字（每天数万条、效率提升 40%、GPA）没有写进去。两段文字都在服务端渲染进页面，没选中的那段带 `hidden`，
  所以不开 JavaScript 也读得到。开关按钮用 `aria-pressed`，打印时隐藏。
- **主题切换动画**（`useThemeSwitch`，学的是 antfu.me）：浏览器支持 View Transitions 时，新主题从按下的按钮处以圆形展开，
  约半秒铺满整屏。next-themes 是在状态变化后的 effect 里才换 `<html>` 的 class，时机赶不上截图，所以在过渡的回调里先自己换好 class，
  再调 `setTheme` 同步状态和存储；切换期间关掉 CSS 过渡，新截图才是换好之后的颜色。主题实际不变、浏览器不支持、
  开了减少动效时，照旧直接切换。桌面上的三段式按钮、方向键和手机上的循环按钮都走这条路径。

## [1.23.0] — 2026-09-28

### Changed — 首页：极光背景、卡片倾斜与悬浮、滚动入场（#95）

首页做得花哨一点。效果是 Jack 从几个选项里挑的，参考了 Lazyweb 上几个个人作品集首页的做法（Florent Biffi 的渐变色块等）。

- **极光背景**（`.ds-aurora`）：hero 背后三团模糊色块，蓝、紫、青，各自用 22 到 31 秒慢慢漂移，底部渐隐，叠在原来的线格下面。
  只有 transform 在动，模糊只画一次。深浅主题各有一套颜色和透明度；开了减少动效就静止，打印时隐藏。
- **卡片倾斜**（`.ds-tilt`）：项目卡片和文章卡片会朝鼠标的方向微微倾斜（最多 5°），悬停时再抬起 3px。
  和卡片柔光共用 `SpotlightTracker` 里的同一个指针监听；鼠标离开卡片或窗口就回正。只在能悬停、没开减少动效的设备上生效。
  项目卡片悬停时，顶部的点阵还会缓缓流动。
- **悬浮卡片**：hero 右边的两张项目卡片上下缓慢浮动，两张错开半个周期。浮动用的是 `translate`，和倾斜的 transform 可以叠加。
- **技能标签**：悬停时边框变成强调色，并上移 1px。
- **滚动入场**（`.ds-reveal`）：经历、技能、项目、文章的每一块滚进视野时淡入上移，纯 CSS（`animation-timeline: view()`）。
  动画只改 `translate` 和 `opacity`，不会盖掉卡片的倾斜。浏览器不支持、开了减少动效或者打印时，直接显示。

## [1.22.0] — 2026-09-28

### Added — Playground：程序员的一天（#94）

一个回合制的程序员模拟器（`dev-day`）。从 9:00 到 18:00，每小时做一件事：认真做或糙快猛地推进收件箱里的任务、开会、喝咖啡、摸鱼、还技术债。
管理的是四个数值：精力、专注、技术债、老板满意度。

- **规则**在 `src/lib/devDay.ts`，是纯函数，带测试。随机状态放在游戏状态里，所以同一个「第 N 天」可以重玩出一模一样的一天。
  糙快猛快一倍但加技术债，技术债越高，后面越容易冒出事故；错过截止、不去开会扣满意度；满意度扣光或 18:00 前精力耗尽，这一天提前结束。
  到点下班时按数值给出结局，一共七种。
- **数值**是跑了几种模拟玩家定下来的：稳妥的打法大约四分之一拿到最好的结局「靠谱」，一直糙快猛的多半落到「今天的英雄」
  （活干完了，技术债堆成山），一直摸鱼的多半被叫去谈话。
- **界面**是 `src/components/tools/DevDay.tsx`，点「开始上班」才生成当天，服务端没有随机内容，水合不会不一致。
  手机上「这一小时」排在收件箱上面，免得错过开会。最高分存在 localStorage 里，读不到也不影响玩。
- 工具记录加进了 `scripts/lib/playgroundTools.ts`，文案中英双语，过了 humanizer。

## [1.21.0] — 2026-09-28

### Added — Playground 新增四个实验：dbt 终端、文字漩涡、蓝图字标、技能掉落（#93）

界面调研的第三批。点子来自 ThreeUI（CRT 终端、Typography Vortex）和 React Bits（Tech Text、Falling Text），代码都是自己写的，没有复制源码。
四个组件按 slug 注册、按需加载，只在各自的页面下载；逻辑放在 `src/lib/`，带测试。

- **dbt 终端**（`dbt-terminal`）：一块用 CSS 画的 CRT 屏幕（扫描线、暗角、荧光），滚进视野后自动敲一次 `dbt build`，重放 dbt Labs
  示例项目 jaffle_shop 的运行日志：3 个 seed、5 个模型、20 个测试。可以输入 `dbt build / run / test / seed`、`help`、`clear`，
  上下键翻历史。打开「弄挂一个测试」后，`accepted_values_stg_orders_status` 会失败，`dbt build` 照常跑 stg_orders 的其他测试，
  下游的模型和测试全部 SKIP。日志由 `src/lib/dbtLog.ts` 生成，页面上写明了是模拟的。
- **文字漩涡**（`text-vortex`）：画布上一圈圈文字，内圈转得快。鼠标划过会把字冲散，按住会把所有圈吸向中心；文字可以自己输入，
  有中英文预设。滚出视野就停止绘制。
- **蓝图字标**（`blueprint-type`）：8px 网格上的空心字，可以拖动，也可以用方向键移动（按住 Shift 一次 1 像素）。选中的字母显示坐标、
  辅助线和宽度。字号按画布宽度自动缩放，手机上也放得下。
- **技能掉落**（`falling-skills`）：About 页的 25 个技能做成有物理效果的标签，掉进盒子里，按分类上色，可以抓起来扔，也可以「摇一摇」。
  物理引擎是 matter-js（MIT，新增依赖），盒子进入视野才加载。拖动是用约束自己实现的，没用 matter-js 的 MouseConstraint：
  它会拦掉滚轮和触摸事件，鼠标停在盒子上时页面滚不动。
- **减少动效**：终端直接打印完整日志，漩涡不自己转，技能要点「放下」才会掉。
- **工具记录**：新增 `scripts/lib/playgroundTools.ts`，列出五个内置工具的中英文名称、描述和图标。`scripts/seed.ts` 用它给 CI 的库
  建全部工具，CI 构建时会预渲染每个工具页，冒烟检查也会访问到。`scripts/add-playground-tools.ts` 给生产库补建缺的记录：默认只读，
  带 `--apply` 才写，已有的记录不动。`AI_DEPLOY.md` 补上了这一步。

## [1.20.0] — 2026-09-28

### Changed — 界面第二批：语言与搜索按钮、首页经历展开、时间线滚动填充、博客骨架屏、404 翻牌（#92）

接着 #91 的调研做第二批。仍然没有加依赖，样式都用网站的 token 写。

- **语言切换**：从 sm 起改成「EN | 中文」两段式，两个选项都看得见，当前语言是填充的那一格。原来的按钮只显示另一种语言，
  看不出现在是哪种。另一格是普通链接，指向同一路径的另一种语言，带 `hreflang`。手机上还是原来的按钮。
  两段式和主题切换共用 `.ds-seg-group` / `.ds-seg`，原来的 `.ds-theme-*` 改了名。
- **搜索按钮**：悬停效果从行内的 `onMouseEnter` 改成 CSS（`.ds-search-btn`），加了键盘聚焦描边，快捷键画成键帽。
  苹果设备显示 ⌘K，其他系统显示 Ctrl K。服务端先按 ⌘K 渲染，客户端再改，不会水合不一致。
- **首页经历**：每段经历原来只显示第一条，其余几条现在收在「展开其余 N 条」里，不用跳去 About 才能看到。打印时仍只印第一条。
- **About 时间线**：竖线随滚动用强调色填满，纯 CSS（`animation-timeline: view()`）。浏览器不支持、开了减少动效或者打印时，
  还是原来的灰线。
- **博客列表骨架屏**：加载占位照真实页面排：标题区、16:9 封面、分类和日期、标题、摘要、标签，lg 起右边还有侧栏。
  原来只有标题加两行字的卡片，内容一到整页都会跳。其他列表页这次没动。
- **404**：灰色的「404」换成三块翻牌，加载后每块翻几下，从左到右依次停住。服务端直接渲染「404」，读屏只读一遍；
  开了减少动效、或者页面在后台标签页打开时，不翻。

## [1.19.0] — 2026-09-28

### Changed — 界面第一批：hero 网格、Bento 项目网格、卡片柔光、三段式主题切换（#91）

方案来自对 React Bits、Uiverse、Aceternity UI、ThreeUI 四个组件库的调研。这一批选的是提升最大、又几乎不加 JS 的几项；
样式都是照着思路自己写的，没有复制各库的源码，颜色全部取自网站的 token，深浅两套主题都能用。

- **首页 hero**：背景加了一层淡淡的线格（`.ds-hero-grid`），从顶部中间往外淡出。原来那团光晕写死的是旧的靛蓝色，已删掉。
  悬浮的项目卡片去掉了阴影，DESIGN.md 本来就规定不用阴影。
- **精选项目和 /projects**：改成 Bento 网格（`src/lib/bento.ts`，带测试）。三列布局下按「宽＋窄」「窄＋宽」交替排列，
  每一行都能排满；卡片数为奇数时，最后一张占满整行。
- **项目卡片封面**：原来是按项目名散列出来的 8 种写死的彩虹渐变，现在换成 token 画的点阵加一层强调色淡色（`.ds-dot-cover`）。
- **卡片柔光**：项目卡片和文章卡片上加了一道跟着鼠标走的柔光（`.ds-spotlight`）。全站只挂一个指针监听
  （`SpotlightTracker`，放在布局里），所以卡片不用改成客户端组件。只在能悬停的设备上出现。
- **主题切换**：从 md 起换成「浅色 / 跟随系统 / 深色」三段式单选组，可以用方向键切换。原来的按钮每点一次换一个主题，
  界面上只看得到当前主题的图标。手机上仍然用原来的按钮。
- **全站减少动效**：加了一条统一规则，系统开启「减少动效」时，动画只播一次且立即结束，过渡瞬间完成，平滑滚动也关掉。
  主按钮悬停时的放大效果也只在没有开启减少动效时才出现。
- **代码块复制按钮**：原来的「Copy / ✓ Copied」写死了英文，现在改走 messages，中文页显示「复制」「已复制」。
  另外，键盘聚焦时按钮也会显示出来，原来只有鼠标悬停时才看得见。

## [1.18.2] — 2026-09-28

### Fixed — 在后台保存后，sitemap 也随即更新（#90）

2026-09-28 在 `/admin` 发布新文章后，文章页、侧栏和 RSS 都立刻更新了，只有 `/sitemap.xml` 还是旧的：既没有这篇文章，也没有新建的分类和标签。
本地演练时，`revalidatePath('/', 'layout')` 能把 sitemap 一起刷新；到了 Vercel 上却刷新不到。

- `revalidateSite()` 另外单独调用 `revalidatePath('/sitemap.xml')`。
- sitemap 的 `revalidate` 从一天改为一小时，与各页面一致。这样即使以后再有写入绕开了 hook，比如脚本，sitemap 最多也只会旧一小时。

## [1.18.1] — 2026-09-28

### Security — 草稿的标题和摘要不再出现在 404 响应里（#89）

文章详情页的 `generateMetadata` 按 slug 查询时没有过滤 `status`，而 Local API 默认跳过访问控制，所以连草稿也能查到。页面本身
返回 404，`<title>` 也只是站名，但 Next 仍会把 metadata 放进 404 响应的 RSC 数据里。这样一来，只要试一下草稿的 slug，就能拿到它的
标题、摘要和封面地址。2026-09-28 在生产上确认过：新文章还是草稿时，它的中文 404 响应里就带着标题。两篇改回草稿的 AI 汇编也是一样，
不过它们以前公开过，影响不大。

- metadata 查询只找 `status: published` 的文章，和页面本身的查询一致；找不到时的标题改为从 `notFound` 文案读取，不再写死英文。
- `tools/[slug]` 里的注释原来写着「Next 在 notFound() 时会丢掉 metadata，所以没有泄露」，这句不对，已经改正。那个页面用的是
  `VISIBLE` 过滤，不受这次问题影响。
- 回归检查：`scripts/seed.ts` 额外建一篇草稿，CI 的冒烟检查通过 `SMOKE_DRAFT_SLUG` / `SMOKE_DRAFT_TITLE` 确认它在两种语言下
  都返回 404，并且响应里找不到它的标题。把这项检查对准修复前的生产环境跑，会报出这个泄露；对准修复后的构建跑，则全部通过。

## [1.18.0] — 2026-09-26

### Added — 文章正文支持代码块、表格和编号列表；发文脚本可以只处理一篇、先预演（#87）

新文章《迁移笔记里写着“最多差 1”，实际差了 2 天》里有 6 个代码块、2 张表格和 1 个编号列表，而发文链路里的每一环都不支持：

- **`scripts/lib/markdown.ts`**：新增 fenced 代码块（转成编辑器里已有的 `Code` block，前台带复制按钮）、GitHub 风格的
  表格（`@lexical/table` 节点，首行作为表头）、编号列表，以及行内的双反引号代码（`` `Column Name` ``）。代码块里的内容
  原样保留，不做任何解析；没有闭合的代码块直接报错，免得把后文整段吞进去。同时补了 7 个测试。
- **编辑器**：启用 `EXPERIMENTAL_TableFeature`，并重新生成 admin 的 `importMap`。不启用的话，`/admin` 打不开带表格的
  文章，在后台保存一次还会把表格丢掉。
- **渲染**：Payload 默认的表格转换器把表头也放进 `<tbody>`，还写死了 `1px solid #ccc` 的边框，所以网站的表格样式和
  深浅两套主题都不生效。`LexicalRenderer` 改为把表头行放进 `<thead>`，样式交给 `prose-ds` 的 token；表格外面包一层
  容器，窄屏上在容器里横向滚动，不会把整页撑宽。
- **`scripts/publish-drafts.ts`**：
  - 默认只读，打印计划：文件转换出哪些节点、封面、缺哪些分类和标签、是新建还是改写。带 `--apply` 才写入。
  - 新增 `--only <slug>`。原来每次运行都会处理全部文章，已有的文章会被重写正文，后台里的修改也会一起被覆盖。
  - 缺少的分类（「数据 / Data」）和标签（dbt、Databricks、SQL Server）在 `--apply` 时补建，但只补这一篇文章用到的。
  - 旧文章的标签配置同步成 #84 之后库里的实际值。

在本机一次性 Postgres 上端到端验证过：
- 迁移、seed，再用 dry-run 和 `--apply` 写入这篇文章，然后构建。
- 中英文页面：表格有 `<thead>`，6 个代码块都在；深色模式正常；正文区压到 343px 宽时页面不会横向滚动，代码块在各自的框里滚动。
- `/admin` 能正常打开这篇文章，编辑器里显示 2 张表、6 个代码块，没有 Lexical 报错。
- 通过 REST 原样保存回去，两种语言都返回 200，存下来的内容与保存前完全一致。

## [1.17.0] — 2026-09-26

### Removed — 自动化工具引擎，第二步：schema（#86）

#83 已经删掉 callback 接口，并把自动化字段在后台隐藏。这一步把代码和数据库里剩下的部分全部删掉：

- **代码**：删掉 `ToolRuns` 集合，以及它在 `payload.config.ts` 里强制外键 `ON DELETE CASCADE` 的 `beforeSchemaInit`；
  删掉 `Tools` 的 5 个自动化字段和 `toolType` 本身。自动化没了以后，每个工具都是交互式的，这个字段已经不表达任何信息，
  所以列表页、详情页、sitemap 和搜索索引里的 `toolType: interactive` 过滤条件也一并去掉。`payload-types.ts` 已重新生成，
  集合访问规则的测试同步减去 `tool-runs`（180 → 176 个测试）。
- **迁移 `20260926_000002_drop_automation`**：删除 `tool_runs` 表和 `payload_locked_documents_rels.tool_runs_id`、`tools` 上的
  6 列，以及 3 个 enum 类型。它用 `DROP COLUMN` 让依赖这些列的外键和索引一起删除，这样就不依赖约束的具体名字。
  `down()` 会把空表和空列按原样重建。
- **部署顺序**：先部署新代码，再执行迁移。新代码不再读这些列；`tool_type` 在数据库里有默认值，所以在两步之间新建工具也不会出错。
  已经验证过：新代码连着生产库当前的 schema 构建，冒烟检查全部通过。

在本机 `postgres:16` 上按 CI 的方式演练过：
- up 之后与代码定义的 schema 完全一致（163 列、45 个约束、88 个索引、7 个 enum）。
- down 之后与迁移前完全一致（179 列、48 个约束、93 个索引、10 个 enum）。
- 再 up 一次，仍然一致。

## [1.16.2] — 2026-09-26

### Fixed — 中文页面上残留的英文（#85）

- **文章页的语言切换**：中文页原来显示「以 English 阅读」，英文页显示「Read in 中文」。文案是用
  `locale === 'en' ? '中文' : 'English'` 这个三元表达式拼出来的，#77 清理同类写法时漏掉了这一处。
  现在换成每种语言各一句完整的话：中文页「阅读英文版」，英文页「Read in Chinese」。
- **About 页的链接**：文字原来直接取自 `PROFILE_LINKS` 里写死的英文 label，所以中文页上出现了「Email」「Resume」。
  现在改从 `about.links` 读取，中文页显示「邮箱」「简历」，英文页显示「Email」「Résumé」。GitHub、LinkedIn、LeetCode
  是品牌名，保持不变。

## [1.16.1] — 2026-09-26

### Fixed — 首批文章的标签与内容对上，两篇 AI 新闻汇编改回草稿（#84）

四篇首批文章的标签是从预置列表里挑的，没有照着内容来：讲欧盟 AI 法案的那篇标了 REST API，讲系统工程的那篇标了
PostgreSQL，还有一篇标了 NetSuite 和 Boomi，正文里却一个都没提到。内容审查还认为，两篇 AI 新闻汇编大多是二手统计，
又复用了同一段故事。

- 新增 `scripts/retag-posts.ts`，默认只读、只打印计划，带 `--apply` 才写入，写入受 `requireApply` 约束。
  它新建四个标签：AI、Security、Systems Engineering、Data Engineering，并给四篇文章重打标签：
  last-mile → AI、REST API；systems-engineering → Systems Engineering、Data Engineering；
  three-dates → AI；agent-key → AI、Security。
- three-dates 和 agent-key 改为草稿（没有删除），等重写或决定不要。
- 2026-09-26 已对生产执行，并紧接着部署 #83，页面缓存随新部署刷新，撤稿立即生效。线上核对结果：
  - 两篇草稿都返回 404，也不在 sitemap 里。
  - 侧栏只剩 2 个分类、4 个标签；NetSuite、Boomi、PostgreSQL、Security 这几个标签页带 noindex。

## [1.16.0] — 2026-09-26

### Changed — `/tools` 改名 Playground（实验室）（#83）

这一页只有一个落沙小游戏，副标题却写着「实用开发小工具，免费在线使用」，这个说法和内容对不上。改成 Playground
（中文导航叫「实验」，页面标题叫「实验室」），副标题改为「在浏览器里跑的小实验」，标题图标从 🛠️ 换成 🧪。
URL 仍然是 `/tools`，已有的链接和 sitemap 都不受影响。

### Removed — 自动化工具引擎，第一步（#83）

自动化工具在别处运行，通过 `POST /api/tools/[slug]/callback` 往站里回报结果。自从签证监控在 #33 删掉以后，
再也没有自动化工具在跑。对生产的只读检查结果：唯一的工具是落沙（交互类型），`tool_runs` 表是空的。

- 删掉 callback 路由、详情页上的 Automation 徽章、`.env.example` 里的 `CRON_SECRET`，以及文档里讲回调协议的那一节。
- 详情页的可见性条件加上 `toolType: interactive`，和列表页、sitemap 保持一致，残留的自动化记录不会再渲染出一个没人链接的页面。
- `ToolRuns` 集合、`toolType` 和 5 个自动化字段在 `/admin` 里隐藏，但暂时留在 schema 里。
  按删列分两步的规矩，由后续一条单独的迁移删除（`tool_runs` 表、这 5 列，以及 enum 里的 `automation`）。
- 合并后请在 Vercel 删掉 Production 环境的 `CRON_SECRET`。

## [1.15.4] — 2026-09-26

### Security — 收回 Supabase API 角色对全部数据的读写权限（#82）

Supabase 通过 Data API（PostgREST）对持有项目 anon key 的人开放 `public` schema，并用默认权限把 `postgres`
建的每张表的全部权限授给 `anon` 和 `authenticated`。Payload 的表都是以 `postgres` 身份建的，而且一张都没开 RLS。
2026-09-26 对生产的只读检查结果：这两个角色对全部 22 张表都有 SELECT、INSERT、UPDATE、DELETE 和 TRUNCATE，
其中包括 `users`（管理员密码哈希）、`users_sessions`、`comments`（评论者的邮箱和 IP）。换句话说，拿到 anon key
就能读出这些数据、改掉或删光全部内容。这个站从来不用 Data API，anon key 也从未出现在仓库或环境变量里，所以它大概率
没有外流过；但 anon key 本来就是设计成可以公开的（前提是开了 RLS），除了它，没有别的东西挡在数据前面。

新迁移 `20260926_000001_lock_down_supabase_api_roles` 做两层防护：

- 收回两个角色在全部表和序列上的权限，并收回默认权限，这样以后的迁移新建表时也不会再自动授给它们。
- 所有表开 RLS，不加任何 policy。Payload 以 `postgres` 连接，它是表的所有者，并且有 BYPASSRLS，不受影响。
- 这两个角色只在 Supabase 上存在，CI 和本地容器里会跳过收回权限这一步；RLS 在所有环境都会开启，schema-drift 不比对 RLS。

在模拟 Supabase 角色和默认权限的 `postgres:17` 上演练过：

- 迁移前是 22/22 张表可读写、0 张开 RLS，与生产一致。
- up 之后 0 权限、22 张开 RLS，默认权限清空；down 完整恢复；再 up 又回到收紧状态。
- `anon` 查询 `users` 得到 `permission denied`；之后新建的表 `anon` 没有权限。
- 即使所有者既不是超级用户也没有 BYPASSRLS，开了 RLS 后照样能读到全部数据。

另外还要在 Supabase 控制台关掉 Data API（Settings → API），这一步由维护者手动完成。这条迁移保证即使以后有人把它重新打开，数据也不会重新暴露。

## [1.15.2] — 2026-09-26

### Security — 关掉 Preview 部署（#80）

Vercel 给每个 PR 建 preview 部署，而 preview 连的是生产库：构建时拿生产库凭证预渲染，preview 上的 `/admin`
也直接写生产库。这样一来，任何 PR 分支里的代码都能拿到生产库的可写连接串，Dependabot 的 PR 也不例外，
而它升级后的依赖正是在构建时运行。preview 唯一的用处是在合并前跑一次 `next build`，这件事 #79 已经交给
CI：CI 在一次性 Postgres 上构建，而且和 preview 不同，失败了能拦住合并。

- `vercel.json` 加上 `ignoreCommand`，调用 `scripts/vercel-ignore-build.sh`：`VERCEL_ENV` 为 `preview`
  或 `development` 时跳过构建，其他情况照常构建。变量缺失时也构建，这样即使这一步出了意外，生产部署也
  不会悄悄停掉；而误触发的 preview 构建会因为 Preview 环境里没有数据库地址而失败，不会连上任何库。
- PR 上的 Vercel 检查以后会显示为已跳过。分支保护本来就只要求 `typecheck`。
- 同步更新 `AI_DEPLOY.md`、`CLAUDE.md` 和 `dependabot.yml` 的注释：Dependabot 带来新列时，在 PR 分支上
  补迁移直到 CI 通过，合并前对生产执行，不再有「重跑 preview」这一步。
- 需要在 Vercel 控制台手动删掉 Preview 环境里的 `DATABASE_URI`、`PAYLOAD_SECRET`、`CRON_SECRET` 和
  `BLOB_READ_WRITE_TOKEN`。跳过构建之后，这些变量虽然不会再被用到，但只要还在，就还是一份多余的副本。

## [1.15.1] — 2026-09-26

### Added — CI 在合并前构建网站并跑冒烟检查（#79）

CI 从来不跑 `next build`：理由是构建要连库，而唯一的库是生产库。构建因此只在 Vercel 的 preview 部署上跑，
这有两个代价：每次 preview 构建（包括 Dependabot 的）都带着生产库凭证；preview 失败了也拦不住合并。
冒烟检查也只在生产部署之后跑，#26 那类请求期错误要等上线后才发现。

- `typecheck` job 在 schema-drift 之后接三步：往已经跑过迁移的一次性 Postgres 里 seed，
  `next build`，启动构建产物并跑冒烟检查。任何一步失败，PR 都合不进去。
- `smoke.yml` 里的 bash 路由检查和 Python 链接爬虫合并成 `scripts/smoke.py <base-url>`，只用标准库。
  CI 用它测本地构建，`smoke.yml` 用它测线上。新脚本对 sitemap 里的页面本身也要求返回 200，原来只检查这些页面上的链接。
- `smoke.yml` 除了生产部署后运行，每天还会定时跑一次，这样两次部署之间出的问题也不用等下一次 push 才暴露。
- `scripts/seed.ts` 补上一个分类、一个标签、一个项目和落沙工具，这样构建和冒烟检查每类页面都能覆盖到。
  seed 失败时也会以非零码退出：原来失败只打一行日志，打开的数据库连接池让进程一直挂着，CI 会卡住而不是报错。

本机用 Postgres 16 容器按 CI 的步骤演练过：迁移、seed、`next build`、`next start`、`smoke.py`，全部通过。
新的 `smoke.py` 对线上跑一遍，结果与原来的检查一致（22 个 sitemap 页面、26 条站内链接）。

## [1.15.0] — 2026-09-26

### Added — 在后台保存后立即更新页面（#78）

所有页面缓存一小时（`revalidate = 3600`），sitemap 缓存一天，而内容变了却没有任何东西通知缓存。
在 `/admin` 发布一篇文章，最多要等一小时才出现；撤回一篇，它在线上还能多挂一小时，sitemap 里还要多挂一天。

- 新增 `src/lib/revalidate.ts`（带测试）。`revalidateSite()` 用 `revalidatePath('/', 'layout')` 让所有页面和
  sitemap 失效，再用 `revalidateTag(tag, { expire: 0 })` 让侧栏和搜索索引两个 `unstable_cache` 失效，两者都是立即过期，
  不走 stale-while-revalidate。搜索索引由 `/api/search` 填充，不在任何页面之下，所以两个缓存都加了显式 tag。
- Blogs、Comments、Projects、Tools、Categories、Tags 挂上 `afterChange` / `afterDelete`。Blogs 只在保存前后
  任一版本是已发布时才触发，Comments 同理只看已批准，所以保存草稿或收到新评论（总是待审核）都不会清缓存。
- tsx 脚本（`publish-drafts`、CI 的 seed）在 Next 请求之外运行，`next/cache` 会抛出
  `Invariant: static generation store missing`。hook 捕获这个异常、记一条日志后跳过，写入照常进行，
  页面按原来的一小时周期更新。
- 各页面的 `revalidate = 3600` 保留，作为兜底。

在本机一次性的 Postgres 16 上端到端验证过（迁移、seed、`next build && next start`，改动通过 REST 写入）：

- 保存草稿后，文章列表仍然命中缓存（`HIT`）。
- 修改已发布文章的标题后，下一个请求就是 `MISS` 并拿到新标题，文章列表和搜索同时更新。
- 撤回后页面立即 404，sitemap 里也不再列出；重新发布后两处都恢复。

## [1.14.1] — 2026-09-26

### Removed — 用不到的依赖、文件和一次性脚本（#77）

- **依赖**：`otplib`、`qrcode`、`@types/qrcode` 在 4 月去掉 MFA 后就没人用了；`lucide-react`、
  `cross-env` 从没被 import 过。`@payloadcms/translations` 是反过来：`payload.config.ts` 在用，却只靠
  传递依赖装上。现在按 Payload 锁步规则写成 `3.90.2` 精确版本，Dependabot 的 payload 分组会带着它一起升。
- **Docker**：`Dockerfile` 用的 Node 20 低于 `engines` 要求的 24，还会复制一个不存在的根目录
  `payload.config.ts`。部署走 Vercel，没有任何地方引用这三份 Docker 文件。
- **文档**：`v1_SPRINT_SPEC.md`，v1 冲刺早已结束，也没有文件链接到它。
- **一次性脚本**：测试图片那组（`upload-test-images`、`purge-test-media`、`reset-media-and-apply`），
  测试图片在 1.9.2 已经清空；`apply-projects-localization`，迁移早已跑完；`cleanup-blogs`，内容上线前
  用来清空文章和评论。`src/scripts/seed-taxonomy.ts` 带着 `--apply` 会先删光所有分类和标签，再按一套
  写死的列表重建，现有文章的分类和标签关联会全部断掉；`verify-taxonomy` 是和它配套的。

### Fixed — 几处违反 CLAUDE.md 约定的写法（#77）

- **RSS 标题和描述**写的是 `locale === 'zh' ? … : …`，改为从新的 `feed` 命名空间读取。未知的
  `?locale=` 以前会原样传给 `payload.find`，现在按英文处理。`footer.builtWith` 没人读，删掉，
  `i18n:check` 的警告归零。
- **项目页**的链接用的是 `next/link`，并手写 `/${locale}/` 前缀，改用 `@/i18n/navigation` 的 `Link`。
- **日期格式**统一走 `src/lib/formatDate.ts`：新增 `formatMonth` 和 `formatMonthName`，删掉
  `CommentList`、归档页、侧栏各自的副本。侧栏归档原来显示「2026年九月」，现在是「2026年9月」。
- **页脚**去掉了每页都有的 Admin 链接。后台地址不变，访客不需要看到它。
- **`vitest.config.ts`** 排除 `.claude/**`。本地跑测试时，Claude Code worktree 里的测试副本会被重复计入。

## [1.14.0] — 2026-09-26

### Added — 访问统计：Vercel Web Analytics（#76）

之前只装了 Speed Insights，它只测性能。有没有人来、从哪来、看了哪些页，一概不知道。

- 在 `[locale]` 布局里挂上 `@vercel/analytics` 的 `<Analytics />`，后台 `(payload)` 不统计。
- 脚本和上报都走同域 `/_vercel/insights/*`，现有 CSP（`script-src` / `connect-src 'self'`）不用改，
  `src/proxy.ts` 的 matcher 本来就排除了 `_vercel`。它不写 cookie，不需要同意弹窗。
- 部署后要在 Vercel 项目的 Analytics 页面打开 Web Analytics，否则脚本会 404、不记录任何数据。

## [1.13.5] — 2026-09-26

### Fixed — 侧栏、sitemap 和索引不再指向没有文章的分类和标签（#75）

分类和标签是一次性预先建好的：6 个分类、20 个标签，而已发布的 4 篇文章只用到其中 2 个分类、
4 个标签。于是博客侧栏列出 4 个计数为 0 的分类，「热门标签」按数据库顺序排出 20 个标签，其中
16 个点进去是「暂无文章」；sitemap 也把这些空页面全部报给了搜索引擎，42 条 URL 里有 20 条是空页。

- 新增 `src/lib/taxonomyCounts.ts`（带测试）：统计每个分类、标签下的已发布文章数，筛掉 0 篇的，
  并按篇数从多到少排序。侧栏和 sitemap 共用这一份。
- 侧栏只显示有文章的分类和标签。标签按篇数排序，「热门标签」这个名字现在名副其实。
- 没有文章的分类页和标签页输出 `noindex, follow`，sitemap 也不再列出。页面本身照旧返回 200：
  等文章用上这个分类或标签，页面自然会恢复收录。

## [1.13.4] — 2026-09-26

### Security — 收紧 Payload 自动生成的 REST 接口（#74）

Payload 给每个集合都生成 `/api/<slug>`，不管有没有页面用到，挡在访客和数据表之间的只有
`access`。公开页面都走 Local API，所以下面两条规则放得比网站需要的宽，却从没在页面上表现出来：

- **`comments` 的 `read`** 对匿名调用者返回所有已批准的评论。REST 返回整条文档，包括评论者的
  `authorEmail` 和 `ip`。2026-09-26 只读查询生产：已批准的评论 0 条，还没有泄露过。`read`
  改为只限登录；`authorEmail`、`ip` 另加字段级 `access.read`，以后就算重新对匿名开放已批准
  评论，这两个字段也不会出去。文章页的 `CommentList` 用 `overrideAccess` 加自己的 `status`
  过滤，不受影响；限流查询 `ip` 也带 `overrideAccess`，字段权限同样跳过。
- **`tool-runs` 的 `create`** 是 `() => true`，本意是给自动化工具回调用。但回调走的是
  `POST /api/tools/[slug]/callback`（先验 `x-cron-secret`，再用 Local API 写），这条规则顺带
  放开了什么都不验的 `POST /api/tool-runs`，任何人都能伪造运行记录。改为只限登录。回调里的
  `create` / `update` 显式写上 `overrideAccess: true`：这本来就是 Local API 的默认值，写出来
  是为了让这次写入不再悄悄依赖默认值。

### Security — 缺 `PAYLOAD_SECRET` 时拒绝启动（#74）

原来是 `secret: process.env.PAYLOAD_SECRET || 'YOUR_SECRET_HERE'`，缺变量就回落到仓库里公开的
字符串。Payload 用它签发后台 session token，哪个部署缺了这个变量，任何人都能自己签一个管理员
token。生产和 Preview 都配了这个变量：生产的依据是 `vercel env pull` 拉下的 production 快照，
Preview 的依据是本 PR 的 preview 构建通过了（缺这个变量，构建在加载配置时就会失败）。所以此前
没有哪个部署真的在用那个公开字符串。现在 `payload.config.ts` 读不到变量就直接抛错：缺变量的部署
会构建失败，不会悄悄用公开的密钥。

CI 的 schema-drift 前两步（`payload migrate`、`schema-drift.ts push`）要加载配置，`ci.yml`
里给这两步写了一个一次性的值。它不是 repository secret，所以 Dependabot 的 PR 也拿得到。

**以后**：新建任何 Vercel 环境都要配 `PAYLOAD_SECRET`，否则构建失败。

### Removed — GraphQL（#74）

没有任何代码调用 GraphQL：页面走 Local API，后台走 REST。开着它，每个集合就多一个公开查询
入口（生产上 `POST /api/graphql` 能匿名查询，还带 introspection），却没有页面或测试覆盖它。
改为 `graphQL: { disable: true }`，删除 `src/app/(payload)/api/graphql/route.ts`，
`/api/graphql` 现在返回 404。`graphql` 依赖保留，它是 `payload` 的 peer dependency。
`DEPLOY_ISSUES.md` 的 Issue 2 当年修的正是「`/api/graphql` 返回 404」，加注说明现在的 404
是预期行为，不要按旧修法恢复。

### Added — 集合访问规则的单元测试（#74）

`src/collections/access.test.ts` 以 `req.user = null` 调用每个集合的 `create` / `read` /
`update` / `delete`，以及集合额外定义的访问键（比如 `readVersions`），断言结果：

- 允许匿名做的事列在一张表里（blogs 读已发布、categories 和 tags 读、tools 读在线且公开），
  表里没有的操作一律必须拒绝。集合没写的操作按 Payload 的默认规则（登录才行）计算。
- `comments.authorEmail` / `.ip` 匿名读不到，登录后读得到。
- `src/collections` 下每个集合文件都要登记在测试里，新集合忘了登记会变红。

变异验证：把 `ToolRuns.create` 改回 `() => true`、`Comments.read` 改回已批准过滤、去掉 `ip`
的字段权限、给 Blogs 加 `readVersions: () => true`、给 Tags 加 `update: () => true`、新建一个
没登记的集合文件，六种情况各有一条测试变红。

### 验证

`typecheck`、`npm test`（162 个，新增 39 个）、`i18n:check` 通过。在一次性 Postgres 16
（Docker）上 `payload migrate` → `next build && next start`，环境变量全部显式指向本地库：

- 匿名 `GET /api/comments`、`/api/comments/1`、按 `ip` 过滤都是 403；登录后 200，含
  `authorEmail` 和 `ip`。
- 匿名 `POST /api/tool-runs` 403，登录后 201。callback 不带 secret 或 secret 错误 401，
  secret 正确 200，写入运行记录并更新工具的 `lastRunStatus`。
- `GET` / `POST /api/graphql` 404。
- 文章页照常渲染已批准的评论（作者名和内容），HTML 里没有邮箱和 IP。
- 匿名 `/api/blogs`、`/api/tools` 的结果不变，`/admin` 200。
- `PAYLOAD_SECRET` 为空时，`payload migrate` 和 schema-drift push 都报错退出；带上 CI 里的值，
  schema-drift 比对通过。

---

## [1.13.3] — 2026-09-26

### Changed — 重写 `AI_DEPLOY.md` 的部署和工具引擎两节（#73）

这两节是 4 月写的，之后项目换了部署方式和工具架构，照着做会出错：

- **部署一节**让 agent 在本机 `npm run build` 再 `nohup npm run start`，还说迁移「部署时
  自动执行」。实际是 Vercel 的 Git 集成，push 到 `main` 即部署；构建只是 `next build`，
  不跑迁移（也没有配 `prodMigrations`），迁移要手动对生产执行。
- **工具一节**让人把工具写进 `src/app/(app)/tools/[slug]/page.tsx`，这个路径不存在。

新的「Deployment」一节写明：

- production、preview 和部署后冒烟检查各是怎么触发的。preview 连的也是生产库。
- 回滚的前提：只要之后的迁移都只做加法，旧代码就还能跑在当前 schema 上。
- 环境变量逐项说明。`.env.example` 原来缺 `CRON_SECRET`（automation 工具 callback 的共享密钥），
  一并补上。
- 迁移的执行顺序和彩排方式，以及为什么不用 `payload migrate:create`。
- 本地开发要注意 `.env.local` 连的是生产库。

新的「Extending the Tools Engine」一节写明：

- 工具的可见性规则，以及详情页按什么顺序选渲染方式。
- 加一个内置工具的五步。
- 嵌入外部工具时要把来源加进 CSP 的 `frame-src` / `script-src`。
- 自动化工具 callback 的请求格式和状态取值。
- 目前没有运行记录面板，也没有出站触发。

`CLAUDE.md` 里「这两节已过时」的提示改为指向新内容。

---

## [1.13.2] — 2026-09-26

### Added — `CLAUDE.md`（#72）

CHANGELOG 从 #16 起停更了 55 个 PR（见本文件顶部的说明）。原因是记 CHANGELOG 的规定只写在
`AI_DEPLOY.md` 里，仓库没有 `CLAUDE.md`，接手的 agent 不会自动读到它。新增 `CLAUDE.md`，
写明：

- 每个 PR 同步 CHANGELOG 和 roadmap，提交前跑 `typecheck`、`npm test`、`i18n:check`。
- `.env.local` 指向生产库；schema 推送和写库脚本各有守卫；写生产库之前先问。
- 迁移要手动对生产执行、手写、删列分两步。
- CI 只有 `typecheck` 一个 required check，新检查要加进这个 job。
- 反复踩过的坑：`payload.find()` 不传 `locale`、用 `next/link`、硬编码中英三元、吞掉
  查询错误、`loading.tsx` 的作用域、Payload 包不锁步。

另外注明 `AI_DEPLOY.md` 有两节已经过时：一键部署一节写着 `nohup npm run start`，还说迁移
「部署时自动执行」；「Extending the Tools Engine」一节指向不存在的
`src/app/(app)/tools/[slug]/page.tsx`。

### Removed — 仓库根目录的一次性脚本 `.tmp-online.ts`（#72）

#31 上线落沙后，用来把它的记录改成 `online` 的一次性脚本，随 #32 误提交进了仓库根目录。
它早已执行完（落沙现在是 `online`），删除。

### Docs

- #72：回填 1.10.0–1.13.1，roadmap 补记 #69–#71。

---

## [1.13.1] — 2026-09-26

### Changed — `/og` 分享卡改用 Node.js 运行时（#69）

`next build` 对 `src/app/og/route.tsx` 报两条警告：

```
⚠ The Edge Runtime is deprecated. You can use the "nodejs" runtime instead.
⚠ Using edge runtime on a page currently disables static generation for that page
```

删掉 `export const runtime = 'edge'`，路由改用默认的 Node.js 运行时，别的都不用改：
这个路由不按 URL 加载任何字体或资源；next/og 的 Node 版本内置同一款默认字体
（Geist Regular），CJK 字形也和 Edge 版一样，在渲染时从 Google Fonts 拉取。

验证：`npm test` 16 个文件、115 个测试通过（没有测试覆盖 `/og`，所以测试没改）；
`npm run typecheck` 无报错；对一次性本地 Postgres（按 CI 的方式迁移）跑
`npm run build` 成功，两条 Edge 警告都不再出现，`/og` 仍构建为 `ƒ`（动态），因为它
读 query string，这是预期的。dev server 上用从 `/en`、`/zh` 取出的 `og:image` URL，
加上中英文各一个 `type=blog` 标题，四张图都返回 `200 image/png`、1200×630，中文图里
的汉字渲染正确，没有缺字方块。

部署后线上核对：`/en` 与 `/zh` 的 `og:image` 都返回 `200 image/png`，中文副标题
没有缺字。

**安全：** #64 判断 `/og` 不受 GHSA-vcvr-r3jv-pc5j（`next/og` `ImageResponse` 远程
代码执行）影响，依据是它跑在 Edge 上。改到 Node.js 之后这条依据不再成立，但当前锁定
的 `next` 是 16.3.6，已含修复，不受影响。以后如果回退 `next` 版本，要记得这一点。

---

## [1.13.0] — 2026-09-24

### Fixed — 迁移链补齐到代码定义的 schema（#53）

#46 之前，Payload 的开发模式推送一直直接改生产库，生产库跟着集合配置在变，
迁移文件却落在后面：从零跑迁移建出来的库和生产库有 **26 处**不同。新环境
（本地、CI、灾备恢复）按迁移建库就和生产不一样，以后写新迁移也会以错误的
状态为基线。

生产库的结构来自 4、5 月的代码，不能直接当成标准，所以先建了三个库两两比对：
只跑迁移的库 vs 把当前代码 schema 推进空库的库，差 26 处；当前代码 vs 生产，
列、约束、索引（连名字）、枚举**完全一致**。结论是生产库没问题，落后的只是迁移链：

- 4 个 select 字段（`tools.tool_type` / `.embed_type` / `.last_run_status`、
  `tool_runs.status`）迁移里是 `varchar`，代码里是 Postgres 枚举，另有 4 个
  枚举类型迁移里没有；`tool_runs.detail` 迁移是 `text`、代码是 `varchar`；
  `tool_runs.run_at` 迁移多了 `now()` 默认值；`blogs.status` 迁移可空、代码 `NOT NULL`。
- 索引：`categories_locales` 唯一索引的列顺序和名字不同；`tool_runs_tool_id_idx`
  应改名为 `tool_runs_tool_idx`；缺 `created_at`、`updated_at`、`cover_image`
  三个索引；多一个 `run_at DESC` 索引。

新增迁移 `20260924_000001_align_schema_with_code`，每一步先检查再动手：还是
varchar 才转枚举，枚举类型已存在就跳过，索引用 `IF [NOT] EXISTS`，改名前检查
新旧两个名字。所以它在生产上什么都不改，在从零建的库上补齐全部 26 处。`down()`
还原到这条迁移之前的状态，注释写明不要在生产上单独回滚它。没有用
`payload migrate:create`：Payload 自动生成的 schema 快照（`.json`）只到 04-10，
之后 9 条迁移都是手写的，它会拿 4 月的快照当基线算差异。

验证全在一次性 Postgres 上彩排：迁移链库先写入覆盖各种取值的测试数据（含 NULL
和长文本），up 后与代码 schema 完全一致、数据原样保留；down 后与迁移前快照完全
一致；再 up 仍一致、行数不变；在与生产同构的库上连跑两次 `up()`，零变化。
`typecheck`、`npm test`、`i18n:check` 通过。

Vercel 构建不跑迁移（`build` 只是 `next build`），合并后手动对生产执行了一次
`payload migrate`（2026-09-24，`payload_migrations` 第 18 批）：结构不变，只登记
这一条。

### Added — CI 检查迁移建出的库是否等于代码定义的 schema（#54）

#53 那 26 处偏差持续了 5 个月，因为从来没有东西比较「迁移建出来的库」和「集合
定义的 schema」：改了集合忘了写迁移，或者迁移和配置不一致，CI 照样是绿的。

`.github/workflows/ci.yml` 的 `typecheck` job 加一个 Postgres service 和三个
步骤：`payload migrate` 建 `migrated` 库 → 把代码 schema 推进空的 `pushed` 库
→ 用 `scripts/schema-drift.ts` 逐项比对列、约束、索引和枚举，有任何差异就失败
并逐条列出。放在 `typecheck` 里而不新开 job，理由和 i18n 检查一样：分支保护
要求的检查名是 `typecheck`，新 job 会跑但拦不住合并。全程只用这个一次性
Postgres，不需要 secret，不碰生产库。

第 2 步要推 schema，所以 `payload.config.ts` 的 `push` 从恒为 `false` 改成
`PAYLOAD_SCHEMA_PUSH=1` **且** `DATABASE_URI` 是 localhost。判断抽成
`isLocalDatabaseUrl()`（`src/lib/localDatabase.ts`），单测专门覆盖看起来像本地、
实际是远程的地址：`localhost.evil.com`、`?host=localhost`、userinfo 里塞
`@localhost`、路径里放 `localhost`。脚本本身不读 `.env.local`（它指向生产库），
两个库地址不是 localhost 就拒绝执行。变异验证：改成子串匹配、去掉端口和路径的
锚定，测试都会变红；把 userinfo 放宽到允许 `@` 的变异存活了，但它是等价变异，
两种写法放行的地址完全相同。

验证（本地一次性 Postgres 上原样跑这三步）：当前代码通过，177 列 / 48 约束 /
93 索引 / 10 枚举全部一致；把 #53 的对齐迁移移出目录，报 26 处差异；给
Projects 加一个字段不写迁移，报 `code only: projects | ci_drift_probe | varchar`；
库地址设成远程或 `localhost.evil.com`，脚本拒绝。只删 `src/migrations/index.ts`
里的登记不会报红，因为 `payload migrate` 直接读 `src/migrations` 目录。
`npm test` 95 个（新增 4 个）。GitHub runner 上的 Postgres service 由这个 PR
自己的 CI 首次跑通。

另外在生产库上做了一处清理（已完成）：`payload_migrations` 表里有一条 04-04
留下的 `batch = -1` 开发推送记录，它让每次 `payload migrate` 都弹出「dev mode
… data loss」确认。在事务里删掉这一行，要求受影响行数正好是 1；之后
`payload migrate` 直接输出 `Done.`。

### Added — Person 结构化数据与带定位语的分享卡片（#55）

这个站要能代替简历，除了访客直接打开的页面，还有两个间接入口：有人搜名字时的
搜索引擎，和链接发到 LinkedIn、微信、Slack 时的分享预览。之前首页和 About 没有
任何 JSON-LD，搜索引擎没法把本站、GitHub、LinkedIn 认成同一个人；分享卡片上
只有一行「Jack Deng」，看不出是做什么的。

- **结构化数据**：首页加 schema.org `Person`，About 加 `ProfilePage`，它的
  `mainEntity` 就是这个 Person。数据来自 `src/lib/profile.ts`，只用站上已经公开
  的信息：名字（`alternateName` 是 Jie Deng，与简历、LinkedIn 一致）、所在州、
  当前公司、Northeastern、技能，以及 GitHub、LinkedIn、LeetCode。刻意不写
  `jobTitle`：定位语讲的是方向，不是在任职位，放进了 `description`。也不写
  email：页面上已有邮箱链接，放进结构化数据只会更容易被爬虫抓走。
- **`toJsonLd()`**（`src/lib/jsonLd.ts`）把 `<` 转义，字段值里出现 `</script>`
  也不会提前闭合脚本标签。
- **分享卡片**：`/og` 加可选的 `subtitle` 参数，首页和 About 传当前语言的定位语；
  全站默认卡片也带上定位语，博客列表、工具页这些没单独设卡片的页面一并受益。
  title 和 subtitle 截断到 120 字符：这个接口会把查询参数原样画进本站域名下的
  图片，不该允许任意长度的文字。

验证（本地生产构建）：`/en`、`/zh`、`/en/about`、`/zh/about` 的 JSON-LD 都能
解析，类型、当前语言的描述、公司、3 个 `sameAs`、25 项 `knowsAbout` 齐全，
没有 `jobTitle` 和 `email`；四页缓存仍是 `HIT`；中英卡片实际渲染正确，不传
subtitle 的旧用法不变，title / subtitle 各 5000 字符截断后正常出图；站内链接
检查 42 页 46 个链接通过；`</script>` 注入有单测。`npm test` 99 个（新增 4 个）。
合并后可以用 Google 富媒体结果测试和 LinkedIn Post Inspector 检查线上首页；
LinkedIn 缓存的旧卡片要在 Post Inspector 里重新抓取一次才会更新。

### Fixed — 浅色模式可读，全站文字对比度达到 WCAG AA（#56）

系统是浅色模式的访客默认看到浅色主题，而它从设计系统落地起就是坏的：白天用 Mac
的招聘方打开首页，先看到一条深色顶栏，上面的名字是近黑色。修改前在生产上测
（浅色、`/en`）有 **11 组**颜色不达标。最差的是顶栏名字 1.6:1：浅色覆盖规则选的
是 `header[data-navbar]`，属性却加在 `<nav>` 上，从没匹配过。其余几处：直接拿
品牌色当字色的 JavaScript / React 标签（1.3 / 1.5:1），用 `--text-disabled`
（#ccc）的阅读时长（1.5:1），只为深色调过、复制在六个文件里的「Active」徽章
（2.2:1），用 `--text-tertiary` #999 的日期、地点、页脚、技能分组（2.6–2.9:1）。
深色模式好一些：tertiary 3.7–4.1:1，`#3b82f6` 上的白字（简历按钮、跳转链接）3.7:1。

- **顶栏和手机菜单**改用主题变量（`--nav-bg`、`--nav-menu-bg`、`--bg-hover`、
  `--bg-subtle`），删掉那段不生效的 `<style>` 覆盖，菜单按钮补 `aria-expanded`。
- **按主题重调 token**：浅色 tertiary `#6b6b6b`、secondary `#525252`、accent
  `#005cc5`，状态色加深；深色 tertiary `#8b8b94`、accent `#4d8ff8`。
- **白字统一放在 `--accent-solid` / `--danger-solid` 上。** 深色模式下，同一个
  蓝没法既在黑底上看得清、又托得住白字。涉及简历和 About 的 CTA、404 与错误页
  按钮、项目的 live demo 按钮、评论提交、分页、跳转链接和确认弹窗；弹窗里 danger
  按钮 hover 时不再变蓝。
- **`src/lib/statusColors.ts`** 取代项目和工具状态色的六份拷贝，底色用
  `color-mix()` 生成；原来 `color + '18'` 拼十六进制透明度的写法接不了 CSS 变量。
- **标签字色**是品牌色 35% 混进 `--text-primary`，色相保留，在用的每个标签色
  两套主题下都超过 5:1；圆点仍用纯品牌色。
- 阅读时长改用 `--text-tertiary`，面包屑的 `/` 分隔符加 `aria-hidden`；修掉
  「View project → →」「View details → →」的双箭头（文案和图标各画了一个）。

验证：13 个页面在 375px 宽、两套主题下逐个可见文字节点算对比度，全部 ≥ 4.5:1
（大字 ≥ 3:1）；截图核对浅/深色首屏、浅色下展开的手机菜单和项目卡片；84 个
中英页面与生产的可见文字 diff（含 text、href、meta、aria-label）只有去掉的箭头，
另有一页标签顺序变了、内容没变。`typecheck`、99 个测试、`i18n:check`、
`next build` 通过。locale 下未知路径落到根 `not-found.tsx` 的问题属于路由，
见 #57。

### Fixed — 扫描器探测路径答 404 而不是 500，locale 下未知路径走站点的 404 页（#57）

生产上未知 URL 有两种出错方式，外加一个小问题：

- **带点的路径答 500。** `/wp-login.php`、`/.env`、`/foo.txt`、`/nope.png`
  都是 500。middleware 的 matcher 跳过所有带点的路径（这样 `robots.txt` 之类
  不会被重定向到 locale），于是 `[locale]` 把 `/foo.txt` 认成 locale
  `"foo.txt"`。layout 在 `setRequestLocale()` 之前就调了 `notFound()`，404 页的
  `getTranslations` 只好退回去读请求头，静态渲染的路由不允许这样做：
  `DYNAMIC_SERVER_USAGE`，500。每个扫描器探测拿到的都是服务端错误。现在
  `[locale]/layout.tsx` 遇到非法 locale 先 `setRequestLocale(routing.defaultLocale)`
  再 `notFound()`。
- **locale 下的未知路径是一张光秃秃的页面。** `/en/nope`、`/zh/a/b` 虽然回 404，
  但 `[locale]` 下没有路由匹配时，Next 把 404 交给根 `not-found.tsx`；它故意放在
  locale layout 之外，拿不到主题、翻译和导航。新增 `[locale]/[...rest]/page.tsx`
  调 `notFound()`，让 `[locale]/not-found.tsx` 在 locale layout 里渲染，标题
  本地化并带 `noindex`。
- **locale 下的 404 有两个页脚**（如 `/en/blog/<不存在的 slug>`）：
  `[locale]/not-found.tsx` 不再自己画页脚，layout 已经渲染了一个。

`smoke.yml` 加两条反向探针：`/en/<nope>/deeper` 和 `/<nope>.php`。

验证（`next build && next start`）：21 条路径的状态码逐一核对，带点的探测和
locale 下的未知路径 `404`，`/xx` 仍是 `307`，`/robots.txt`、`/sitemap.xml`、
`/feed.xml`、`/og`、`/icon.svg`、`/favicon.ico`、`/resume.pdf` 和真实页面 `200`；
浏览器里 `/en/nope`、`/zh/a/b` 渲染带主题、翻译和导航的 404，只有一个页脚，标题
「Page not found — Jack Deng」，带 `noindex`；84 个中英页面与生产的可见文字
diff 无差异。`typecheck`、99 个测试、`next build` 通过。

### Security — 完整 CSP 以 Report-Only 试运行（#58）

#49 的 CSP 只有 `frame-ancestors 'self'`，只防点击劫持：脚本和图片从哪个域名来、
表单往哪提交、能不能嵌第三方 iframe，一概不管。凭猜测直接写一份严格策略大概率
会弄坏东西，最可能是 `/admin` 或 Turnstile 周边。所以完整策略以
`Content-Security-Policy-Report-Only` 头发出：**浏览器一条都不拦，只上报违规。**
原来强制执行的 `frame-ancestors 'self'` 不变。**CSP 目前仍是 Report-Only 试运行，
没有切到强制**；等日志安静下来，再另开 PR 改成强制执行。

策略写在 `next.config.mjs`：

```
default-src 'self'
script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com
style-src 'self' 'unsafe-inline'
img-src 'self' data: blob: https://*.public.blob.vercel-storage.com
font-src 'self' data:
connect-src 'self' https://challenges.cloudflare.com
frame-src 'self' https://challenges.cloudflare.com
worker-src 'self' blob:
object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'
report-uri /api/csp-report
```

`script-src` 保留 `'unsafe-inline'`：Next 把页面以内联 `<script>` 分块流式输出，
改用 nonce 会让每个 ISR 页面都变成按请求渲染。即便如此，这份策略仍能挡住其他
域名的脚本、插件、`<base>` 劫持、表单外发和第三方 iframe。

上报接口 `POST /api/csp-report`（解析在 `src/lib/cspReport.ts`）同时接受
`application/csp-report` 和 Reporting API 的 `application/reports+json` 数组，
每条违规往 Vercel 函数日志写一行 `[csp] {directive, blocked, page, source?, line?}`。
浏览器自己发报告，所以接口不鉴权，也什么都不信：超过 16 KB 的 body 不读直接回
`413`，每个请求最多记 20 条，URL 一律截到 origin + path（丢掉查询串和 fragment），
`data:` / `blob:` URL 只留 scheme。

顺带：博客和项目详情页的 JSON-LD 改用 #55 的 `toJsonLd()`（转义 `<`），首页和
About 之前已经是了。

验证：解析器 11 个测试，8 处故意改坏各自让测试变红；`next build && next start`
上浏览首页、`/zh/about`、博客、文章、项目、工具、404 和 `/admin/login`，没有
产生 `[csp]` 日志；端到端执行
`new Image().src = 'https://example.com/csp-probe.png?secret=1'`
触发 `securitypolicyviolation`，服务端日志里是 `https://example.com/csp-probe.png`，
查询串已去掉；接口对合法报告回 `204`、坏 JSON 回 `400`、20 KB 回 `413`、GET 回
`405`；5 个页面的 JSON-LD 与生产逐字节一致。110 个测试、`typecheck`、
`next build` 通过。

**未验证：**

- **Turnstile**：本地没有配置 site key，评论组件在这套策略下没有测过，PR 里说
  合并后在生产上检查。
- **登录后的 `/admin`**：需要登录会话，本地只测到登录页。如果有违规会进日志，
  这正是 report-only 的用途。

### Fixed — 归档、分类、标签页补 canonical 与 hreflang（#59）

对 sitemap 里全部 84 个中英页面做了一次元数据审计（title、description、
canonical、hreflang、`og:image`、`<h1>` 数量、alt 文本），发现三类问题：

- **归档、6 个分类、21 个标签页没有 canonical 也没有 hreflang**，中英合计 44 页。
  博客首页、文章、项目、工具都有，只有这几类列表页漏了，搜索引擎无从知道 `/en`
  和 `/zh` 是同一页的两种语言。新增 `src/lib/alternates.ts` 的
  `localeAlternates(locale, path)`，返回 canonical 加每个 locale 一条 hreflang，
  用在归档、分类及其 `/page/N`、标签及其 `/page/N` 上；分页页面各自是 canonical，
  与 `/blog` 同一规则。
- **21 对页面的中英 description 相同**：标签没有本地化，归档页的描述写死了英文。
  归档描述改从翻译取（`blog.archiveDescription`）；标签页中文用翻译模板
  （`带有 NetSuite 标签的文章。`），英文用模板加标签自身的描述
  （`Posts tagged with NetSuite. Oracle NetSuite ERP.`）。
- **工具详情页没有分享卡片**（2 页）：它自己的 `openGraph` 把 layout 的整个替换
  掉，图片也没了。现在补一张带工具名和描述的 `/og` 卡片。

验证（`next build && next start`）：重跑审计，44 页都有指向自身的 canonical 和
en/zh hreflang，重复 description 从 21 组降到 0；`/og?title=Falling Sand&subtitle=…`
返回 `200` `image/png`；84 页与生产的可见文字 diff 正文无变化，差异都在
`<head>`；文章不够多的标签和分类的 `/page/2` 仍是 `404`，归档仍是 `200`；
`localeAlternates` 新增 2 个测试，故意改坏会变红。112 个测试、`typecheck`、
`i18n:check`、`next build` 通过。两篇文章标题超过 65 字符、一个项目描述 195
字符，属于内容问题，没有改。

### Changed — toast 库和搜索面板按需加载，Geist Mono 不再预加载（#60）

线上首页测得 **207 KB JS**（gzip，15 个文件）和两个预加载字体（各约 70 KB）。
大头是 Next.js / React 运行时和 next-intl，这些留着；有三样没必要每页都带：

- **`sonner`（toast，约 13 KB gz）** 每页都下载，用到它的只有文章页评论提交失败。
  `<Toaster />` 从 `[locale]/layout.tsx` 挪到文章页的 `<CommentForm />` 旁边。
- **搜索面板（约 4 KB gz）** 每页都下载，只在按 ⌘K 或点搜索时才用。layout 现在
  挂的是 `CommandPaletteHost`，只含 ⌘K / Ctrl+K 快捷键和 store 订阅，面板第一次
  打开时再用 `next/dynamic` 加载 `CommandPalette`，之后保持挂载，再开不用等。
  快捷键从 `CommandPalette` 里移了出来，两处都注册会一次按键切换两次。
- **Geist Mono 的 preload** 每次加载一开始就抓 71 KB，只为日期和小标签。
  `src/lib/fonts.ts` 自行声明这个字体，`preload: false`，其余配置（variable、
  weight、fallback 字体栈、`adjustFontFallback: false`）与 `geist` 包自己的声明
  一致。字体照样在排到等宽文字时加载，只是不再挤占关键路径。

结果（`next build && next start`，gzip）：`/en` 219.2 → 209.7 KB，`/en/about`
与 `/en/projects` 212.8 → 203.4 KB，`/en/blog` 218.4 → 209.0 KB，
`/en/tools/falling-sand` 216.1 → 205.8 KB，文章页 226.4 → 226.2 KB（它需要
sonner）；每页预加载的字体 2 → 1。

验证（浏览器里真实按键）：⌘K 打开面板并加载一个新 chunk，再按关闭、第三次
重开，每次只切换一次；Esc 关闭，搜索按钮能打开；输入「sand」出 Falling Sand。
toast 容器文章页有、`/en` 和 `/zh/about` 没有；stub 掉 `fetch` 让评论提交失败
（没有真的发出请求），错误 toast 正常弹出。日期仍用 Geist Mono 渲染
（`document.fonts` 显示已加载）。84 个中英页面与生产的可见文字 diff 只有少掉的
那条字体 `<link rel="preload">`。112 个测试、`typecheck`、`next build` 通过。

### Fixed — 按 ⌘K 后立刻打字，字会丢（#61）

在线上验证 #60 时发现：按 ⌘K 紧接着输入 `sand`，搜索框是空的。根因早于 #60：
面板打开 **50 ms 后**才用 `setTimeout` 聚焦输入框，而「打开时清空」的 effect
（`setQuery('')`）在首次渲染**之后**才执行，这段空窗里敲的字要么没进输入框，
要么被清掉。#60 改成首次打开才挂载面板，把空窗拉长到一次 chunk 加载；#60 的
本地测试没发现，是因为按键和输入之间隔了 800 ms。

- 输入框用 `autoFocus`，挂载时即获得焦点，不再用定时器。
- 查询、结果和选中项改在**关闭时**重置：下次打开照样是空的，打开后输入的字
  不会被清掉。
- `CommandPaletteHost` 在页面加载后第一次浏览器空闲时以关闭状态挂载面板
  （`requestIdleCallback`，最多等 3 s；不支持时用 `setTimeout`）。面板仍不在
  页面等待的脚本里，但在有人按 ⌘K 之前就已就绪；比这更早打开则立即挂载。

验证（`next build && next start`，真实按键）：⌘K 后立即输入 `sand`，四个字
全部保留并列出 Falling Sand，换成 `post` 同样正常；用 ⌘K 和搜索按钮关闭再打开，
输入框为空且已聚焦；↓ + Enter 跳到选中结果（`/en/blog`）并关闭面板。首屏 JS 与
#60 持平（`/en` 209.8 KB、`/en/about` 203.5 KB gzip），没有首屏脚本包含面板。
`typecheck` 与 `next build` 通过。

### Fixed — 中文页的读屏标签是英文，搜索框焦点外泄（#62）

对 15 个中英文页面做了可访问性审计：控件的可访问名称、图片 alt、标题层级与
`<h1>` 数量、重复 id 与 landmark、表单 label、`target=_blank` 缺 `rel`，全部
合格。不合格的只有两处：

- **中文页对读屏软件说英文。** 每个中文页有 3 个英文标签，中文文章页有 6 个。
  语言切换、菜单、主题切换（标签与 tooltip）、分享按钮、toast 区域
  （`containerAriaLabel`）和搜索框的标签全部改走翻译。按 WCAG 2.5.3
  （label-in-name），标签包含按钮上的可见文字：`切换语言：EN`、`分享到 Twitter`、
  `Switch language: 中文`。
- **搜索框是模态的，焦点却会漏出去。** Tab 会走进背后的页面，关闭后焦点落回
  `<body>`，键盘用户得从页面顶部重来。输入框是对话框里唯一可聚焦的元素（结果
  用方向键选），所以在输入框里按 Tab 不做任何事；`commandPaletteStore` 打开时
  记下 `document.activeElement`，关闭时还回去，Escape、⌘K、点背景、选中结果
  都走这条路径（`toggle()` 改为经过 `open()` / `close()`）；输入框补上 combobox
  语义：`role="combobox"`、`aria-controls`、`aria-autocomplete="list"`，
  `aria-activedescendant` 指向高亮的选项，选项补上 id。
- `ThemeToggle` 删掉 `sr-only` 的 span：`aria-label` 会覆盖元素内容，那段文字
  从来不会被读到。

Roadmap 上记为「未验证」的跳转链接这次用真实按键验证通过，没改代码：第一次 Tab
落在它上面，`:focus-visible` 生效，关掉过渡后 transform 为 `translateY(0)`。
之前读到的 −82px 是面板隐藏（`document.hidden`）时过渡停在第 0 帧。

验证（`next build && next start`，真实按键）：`/zh` 顶栏标签为 `搜索 (⌘K)`、
`切换语言：EN`、`切换到深色主题`、`菜单`；搜索框里输入 `post` 后按 3 次 Tab，
焦点仍在输入框，Escape 和第二次 ⌘K 都把焦点还给 `搜索 (⌘K)`；结果加载后
`aria-activedescendant=command-palette-option-0`，与 `aria-selected="true"`
的选项一致；中文文章页的英文 `aria-label` 从 6 个降到 0；与生产的 84 页 diff
只有 `aria-label` 值变化。112 个测试、`typecheck`、`i18n:check`、`next build`
通过。

### Added — 首页与 `/about` 可以直接打印成简历（#63）

首页和 `/about` 代替简历，而简历会被打印或存成 PDF，站点却没有打印样式。用
headless Chrome 打印线上页面：导航栏和「Skip to content」印在每一页上；卡片被
分页切成两半，`/about` 的 EXPERIENCE 标题孤零零落在第 1 页底部；Email、GitHub、
LinkedIn 印出来只是按钮形状，没有地址；博客封面图和项目渐变横幅各占一整页；
深色模式的访客会打出接近白色的字。

- **`globals.css` 加 `@media print`**：一律用浅色配色（`:root`、`:root.light`、
  `:root.dark` 都覆盖），白底、`@page` 边距，隐藏跳转链接与 toast，标题
  `break-after: avoid`，并设 orphans / widows。
- **逐页用 `print:hidden!` 隐藏**（多数元素带内联 `display`，所以要 `!`）：导航栏
  和页脚；首页的 hero 按钮行、浮动预览卡片、「→」区块链接、文章区、项目卡片的
  横幅与 CTA；`/about` 的链接胶囊与 CTA 卡片。
- 时间线条目、经历与项目卡片、技能分组加 `print:break-inside-avoid`。
- **新增 `<PrintContact />`**：只在打印时出现在名字下方的一行
  `email · github.com/… · linkedin.com/in/… · leetcode.com/u/… · www.jackdeng.cc`，
  由 `PROFILE_LINKS` 和 `printableUrl()` 拼出（3 个测试）。

结果（`next build && next start` 后用 headless Chrome 打印）：`/en/about` 从 3 页
变 2 页，带联系方式、不再印导航；`/en` 从 4 页变 3 页；`/zh/about` 2 页，版式
相同。屏幕上不变：联系方式行计算为 `display: none`，84 个中英文页面与生产的文本
diff 只多出这行隐藏文字（4 个页面）。115 个测试、`typecheck`、`next build` 通过。

### Security — Next.js 16.3.6 与 Payload 3.90.2 安全版本（#64）

**合并顺序：先在生产执行 `payload migrate`，再合并。** 3.90 每次查询 `users` 和
`media` 都会读两个新列。迁移只加列，当时线上的 3.89 构建会忽略它们；迁移执行前，
Vercel preview 构建会在预渲染时失败，因为它读的是生产库，而生产的 `media` 表还
没有 `_objectkey` 列。生产迁移已于 2026-09-24 执行（`payload_migrations` 第 19 批）。

- **`next` 16.3.5 → 16.3.6**：修复 GHSA-vcvr-r3jv-pc5j（critical），`next/og` 的
  `ImageResponse` 远程代码执行。本站 `/og` 当时跑在 Edge 运行时上，公告列为不受
  影响，但它是服务全站页面的框架的补丁版本，照升。#69 之后 `/og` 改跑 Node.js，
  正是公告里受影响的运行时，所以这次升级从「顺手」变成了必需。`next-intl` 4.14.4 → 4.14.7。
- **Payload 9 个包锁步升到 3.90.2。** 3.90.0 标注为一组 critical 安全修复、请尽快
  升级，细节不公开。用先卸载再安装的方式，不重新生成 lockfile，只有 Payload 自己的
  依赖树变动：40 处版本变化，主要是 `@lexical/*` 0.41 → 0.50。站点自己渲染存下来的
  Lexical JSON，没有直接依赖 `lexical`，所以 Lexical 升级只影响 admin 编辑器。对照
  升级说明检查过，适用于本项目的只有新的 auth 字段。
- **迁移 `20260924_000002_payload_3_90`**（幂等，带 `down`）：
  `users.reset_password_requested_at timestamptz`，供 forgot-password 限流；
  `media._objectkey varchar`，存储插件按每次上传划分的目录段。已有文件为 null，
  插件按只有前缀处理，路径不变，已有图片 URL 不变（在 `buildPrefixWithObjectKey`
  里核对过）。`payload-types.ts` 重新生成，多 2 个字段。
- **`scripts/schema-drift.ts` 推送时补一个占位的 `BLOB_READ_WRITE_TOKEN`。** 存储插件
  只在这个变量存在时启用，所以 CI 一直在比对一个没有插件字段的 schema：这次缺了
  `media._objectkey` 它也放行了，是 `next build` 撞上的。

验证在一次性 Docker Postgres 上进行，`.env.local` 事先移开：迁移加推送得到一致的
schema（179 列）；删掉 `_objectkey` 那行后检查准确报出这一列；`migrate:down` 再
`migrate` 往返正常；3.90 构建连临时本地用户，`POST /api/users/login` 返回 200 和
token、错误密码返回 401，`forgot-password` 返回 200 并写入
`reset_password_requested_at`，`/admin/login` 正常渲染。115 个测试、`typecheck`、
`i18n:check` 通过。

**未记录：** PR 计划在生产迁移后对生产库跑 `next build`、与线上 diff 84 页再合并，
这一步的结果 PR 描述里没有写。

### Added — Dependabot 每周检查依赖更新，Payload 的包成组升级（#65）

#64 的两个安全版本（Next.js 16.3.6 的 `next/og` critical RCE、Payload 3.90 的
critical 安全修复）是手动跑 `npm outdated` 发现的，之前没有任何东西在盯。新增
`.github/dependabot.yml`：

- **npm**：每周一 09:00 PT，最多 5 个未关闭的 PR。分四组：`payload` +
  `@payloadcms/*`；`next` / `next-intl` / `@next/*`；`react` 及其类型包；其余依赖
  的 minor 与 patch。
- **github-actions**：每月一次，全部合成一组。
- **Payload 必须锁步。** 每个 `@payloadcms/*` 包都精确锁定 `payload` 的版本，单独
  升一个会 ERESOLVE，#64 就遇到过。
- **忽略大版本**（TypeScript 7、GraphQL 17 等要等 Payload 和 Next 支持），安全修复
  会落在当前支持的大版本里。

CI 不需要 secrets，Dependabot 的 PR 照常跑。加了新列的 Payload 版本会被 schema-drift
检查（`code only: <table> | <column>`）和 Vercel preview 拦下，处理流程写在文件头
注释和 roadmap 里：在 PR 分支上写迁移，先在生产执行（只加列的迁移可以先于部署），
重跑 preview，再合并。

验证：用 ajv 按 SchemaStore 的 `dependabot-2.0.json` 校验通过；把 `interval` 改成
`fortnightly`、`update-types` 填非法值的副本，两处都被拒。

**需要手动操作：** 在 GitHub → Settings → Code security 打开 Dependabot alerts 和
Dependabot security updates。仓库目前关着漏洞告警（`GET /vulnerability-alerts`
返回 404），这是安全设置，PR 没有代改。打开后，已知 CVE 的修复会立刻开 PR，不必
等到周一。合并后还需确认 GitHub 已读到这份配置。

### Changed — CI 的 actions/checkout 与 actions/setup-node 从 v5 升到 v7（#66）

Dependabot 第一次 actions 分组更新，只改 `.github/workflows/ci.yml` 两行：
`actions/checkout` 与 `actions/setup-node` 都从 `@v5` 升到 `@v7`。两者都是大版本，
但 #65 的忽略大版本规则只管 npm，所以照常开了 PR。上游值得注意的破坏性变化：
checkout v7 不再允许在 `pull_request_target` / `workflow_run` 下检出 fork 的 PR，
setup-node v7 去掉了占位的 `NODE_AUTH_TOKEN` 导出；本仓库 CI 只由 `pull_request`
和 `push` 触发，也没用到 `NODE_AUTH_TOKEN`，两条都碰不到。这个 PR 自己的 CI 在
新版本上跑通。

### Changed — TypeScript 6.0.3、vitest 5.0.1、lucide-react 1.47、@libsql/client 0.18（#67）

Dependabot 第一次 other 分组更新，只动 `package.json` 与 lockfile：`typescript`
6.0.2 → 6.0.3、`vitest` 5.0.0 → 5.0.1、`lucide-react` 1.45.0 → 1.47.0、
`@libsql/client` 0.17.4 → 0.18.0。前两个是补丁版本，lucide-react 这两个 minor 是
新增图标和少量图标调整，上游说明里都没有破坏性变化。合并 main（带上 #66 的
checkout v7）后重跑 CI：typecheck、测试、i18n、schema drift 和 Vercel 构建都通过。

### Removed — 删掉用不到的 `@libsql/client`（#68）

站点跑在 `@payloadcms/db-postgres` 上，`src/`、`scripts/`、`next.config.mjs` 都没有
引用 libsql，它却在 `dependencies` 里，#67 刚让 Dependabot 把它升到 0.18，以后每次
libsql 发版都会再来一个 PR。查过谁还要它：`drizzle-orm` 只把它列为可选 peer，只有
Postgres adapter 不加载的 `drizzle-orm/libsql` 入口用得到；`withPayload` 把
`'libsql'` 写进 externals，包不存在时这条不起作用。lockfile 只删不增（−219 行、
18 个条目，全在 libsql 这一支，含它钉住的 `detect-libc@2.0.2`；sharp 等包各自嵌套的
2.1.2 不受影响）。验证：`npm ls @libsql/client libsql` 为空，typecheck、115 个测试、
`i18n:check` 通过，对生产库跑 `next build`（构建只读）编译成功，96/96 页，无警告。

### Fixed — 代码审查的前三条问题（#70）

对当天合并的 #53–#68 做了一轮代码审查，共 9 条问题，#70 修前三条，#71 修其余六条。

1. **本地推送守卫可以被绕过。** `isLocalDatabaseUrl` 接受带 query string 的 URL，
   而 `pg` 允许 `?host=` 替换 URL 里的主机：
   `postgresql://u:p@localhost:5432/db?host=<remote>` 能通过检查，实际连到
   `<remote>`。配合 `PAYLOAD_SCHEMA_PUSH=1`，就是往远程库推 schema，而
   `payload.config.ts` 写明任何设置都不能导致这种情况。现在带 query string 或
   fragment 的 URL 一律拒绝（`src/lib/localDatabase.ts`，新增 3 个测试）。
2. **`/api/csp-report` 会把不限大小的请求体整个读进内存。** 16 KB 上限只在请求带了
   `Content-Length` 时才提前生效；不带的话，`req.text()` 先读完整个 body 才检查，
   而且数的是 UTF-16 code unit，不是字节。新增 `readCapped`，自己读流，超过 16 KB
   就取消（`src/lib/cspReport.ts`，新增 4 个测试）。
3. **schema-drift 检查漏比外键规则，补上后查出真实漂移。** 约束快照原来只记表、约束
   类型和本表的列，现在比对 `pg_get_constraintdef`，外键指向、`ON DELETE` /
   `ON UPDATE` 规则和 `CHECK` 约束都在内。放宽后立刻查出：迁移建的 `tool_runs` 外键
   是 `ON DELETE CASCADE`，代码生成的是 `ON DELETE SET NULL`（Payload 给所有单值
   关系的默认规则）。`tool_id` 是 `NOT NULL`，`SET NULL` 只可能失败：删除一个有运行
   记录的工具会报错。**以 CASCADE 为准：** `payload.config.ts` 加 `beforeSchemaInit`
   hook，给 `tool_runs.tool` 设 `onDelete: 'cascade'`；新迁移
   `20260924_000003_tool_runs_cascade` 不管 `tool_id` 现有外键叫什么名字都先删掉，
   再加 CASCADE 的那条，幂等。

新迁移需要在生产手动执行，合并前后都可以，没有正在运行的代码依赖这条删除规则。
已于 2026-09-25 执行（第 20 批），2026-09-26 只读核对生产外键为 `ON DELETE CASCADE`。

验证：`npm test` 278 个通过，`typecheck` 无报错；本地 Postgres 16 上完整跑一遍
schema-drift（migrate → push → compare），列、约束、索引、枚举全部一致；对同时带着
两条 SET NULL 外键（`tool_runs_tool_id_fkey` 与 `tool_runs_tool_id_tools_id_fk`）的
`tool_runs` 连续执行两次新迁移，最后只剩一条 `ON DELETE CASCADE`。

### Fixed — 代码审查的其余六条问题（#71）

4. **迁移 `20260924_000001_align_schema_with_code` 补上对旧数据的处理。** `status`
   改成 NOT NULL 之前，先把 status 为 NULL 的博客文章设为 `draft`；某个 status 列里
   有新枚举没有的值时，迁移停下并指出是哪个值，而不是只报一个类型转换错误。生产
   已经跑过这个迁移，这次修改只影响新建的数据库（比如 CI 的 schema-drift 库），
   生产上不需要执行任何东西。
5. **打印配色补上 `--status-*` 和 `--accent-solid`**（`src/app/globals.css`）。之前从
   深色模式打印时，`#10b981` 会印在白底上，对比度约 2.5:1。
6. **选中搜索结果时不再把焦点还给即将离开的页面。** #62 让选中结果也归还焦点；现在
   `commandPaletteStore` 新增 `closeForNavigation()`，选中结果时用它关闭，Escape
   和点背景仍然归还焦点。
7. **标签页的英文 meta description 不再以 `..` 结尾**
   （`src/app/[locale]/blog/tag/[slug]/view.tsx`）：标签自己的描述已经是完整句子时，
   原来会再补一个句号。
8. **兜底分享卡的标题跟随页面语言**（`src/app/[locale]/layout.tsx`）。原来所有没有
   自己分享卡的 `/zh` 页面，分享出去的都是英文卡片。
9. **`ogCardUrl()` 统一拼 `/og` 的 URL**（`src/lib/ogCard.ts`）。博客、项目、工具和
   个人资料的分享卡都改用它，生成的 URL 与之前逐字节相同。

验证：`npm test` 281 个通过（新增 3 个 `ogCardUrl` 测试），`typecheck`、`i18n:check`
无报错；本地 Postgres 16 上 schema drift 全部一致。迁移守卫：回滚 `000001`，造一条
status 为 NULL 的博客和一条 `tool_runs.status = 'bogus'` 再重跑，有坏值时停在
`tool_runs.status holds values the enum enum_tool_runs_status does not have: bogus`，
删掉那行后跑通并把 NULL 改成 `draft`，再跑一次没有变化。浏览器（dev server）里：
`/zh/blog` 分享卡的副标题为「全栈工程师 · 专注后端与数据」，`/en/blog` 为英文；
`/wp-login.php` 和 `/en/nope/deeper` 仍返回 404；在页面中部选中搜索结果后直接跳转，
不会回焦旧链接；Escape 把焦点还回原处。

---

## [1.12.0] — 2026-09-23

### Security — 评论提交在同一个请求里验 Turnstile 并写库（#36）

评论表单先调 `/api/verify-turnstile` 验证，再把评论 POST 给 Payload 自带的
`/api/comments`，两个请求之间没有任何绑定，而 `Comments.access.create` 是
`() => true`：跳过第一步直接打第二步就能写库。线上确认过（未写入数据）：匿名
`POST /api/comments` 带空 body，返回 `400` 字段校验错误而不是 `403`。
修的过程中又挖出两个恰好互相抵消的问题，所以这套东西看起来一直正常：

- **生产从没配过 Turnstile。** `vercel env pull` 的 production 快照里没有
  `TURNSTILE_SECRET_KEY` 和 `NEXT_PUBLIC_TURNSTILE_SITE_KEY`，而旧路由缺 secret
  时直接返回成功，线上评论实际只有蜜罐和 IP 限流两道防线。
- **siteverify 地址是错的。** 旧路由打 `/turnstile/v1/siteverify`，Cloudflare
  对它返回空的 `404`（正确的是 v0），即使配了 secret 也会 100% 失败。这是新代码
  fail closed 之后，用 Cloudflare 的测试密钥跑 happy path 失败才追出来的。

改法是把验证和写入合成一个拆不开的请求：

- 新增 `POST /api/comments/submit`（校验 → 验 Turnstile → local API 写入），
  `Comments.access.create` 收紧为 `Boolean(req.user)`，删掉 `/api/verify-turnstile`。
- siteverify 改用 v0 并 fail closed：Cloudflare 不可达、非 200、body 不是 JSON，
  一律算失败。
- 限流 IP 只取 `x-real-ip` / `x-vercel-forwarded-for`，不读 `x-forwarded-for`、
  `cf-connecting-ip` 这类提交者能自己写的 header；取不到时与所有未知来源共用一个桶。
  已核实本站 DNS 直连 Vercel、前面没有 Cloudflare 代理；以后加了代理，这条限流会
  静默失效，代码里写了注释。
- 错误返回机器可读的 code，由浏览器翻译（en/zh 各加 6 个键）。反垃圾逻辑仍留在
  collection hook 里，以后新增的写入路径也覆盖得到。

**部署前提：** Vercel 生产必须配上面两个变量，否则提交一律 `503`。这是有意
fail closed，README 已补说明；当时评论数为 0，没有用户受影响。生产现已配置
（2026-09-26 核对：生产 JS 里编进了正式的 site key）。

验证在一次性 Postgres 上做（先用 `/api/blogs` 确认连的不是生产库）：旧路径
`POST /api/comments` 返回 `403`；测试密钥正常提交 `201`，落库为 `pending`；蜜罐
`400 bot_detected`；塞进去的 `status:"approved"` 和 `ip` 被忽略；轮换
`x-forwarded-for` / `cf-connecting-ip` 连发，全落同一个桶，第 6 条 `429`；不配
secret 时 `503` 且不写库。单测 37 → 61，新测试做过变异验证。

**未做：** `comments.turnstile_token` 列已停止写入但保留，按 #29/#32 的两步法
留给后续迁移 DROP。

### Added — 冒烟检查断言 404，i18n 校验进 CI（#37）

两个装了却拦不住的闸门。#27 的冒烟检查只问该在的页面在不在，所以 #34 那种软 404
（编造的 slug 返回 `200` 配 404 页面）在冒烟里一直是绿的；现在 `smoke.yml` 对五个
调 `notFound()` 的路由各打一个不存在的 slug，要求必须 `404`。
`scripts/i18n-check.mjs` 从 v0.8.0 起只靠人手跑，现在作为一个 step 放进已有的
`typecheck` job：分支保护要求的 check 名就是 `typecheck`，新开 job 会跑但拦不住
合并，#18 踩过这个坑。

验证：反向探针指向一篇真实文章时脚本报 FAIL、exit 1；指回编造的 slug，对生产
（只发 GET）14 条 `200`、6 条 `404`，exit 0。删掉 `zh.json` 一个键，i18n 校验
exit 1，补回后 exit 0。

### Changed — 项目详情页从 force-dynamic 改回 ISR（#38）

`projects/[slug]` 是全站唯一的 `force-dynamic` + `revalidate = 0`，每个请求打三次库
（`generateMetadata`、页面、相关项目各一次），而它的列表页早就是
`revalidate = 3600`。它是 v1.3.1（cd607e2）为修一个 `DYNAMIC_SERVER_USAGE` 500
改成这样的，当时的诊断是项目在 build 之后才 seed、`generateStaticParams` 返回 0 条
路径。**那个诊断是错的**：根因和 #26 相同，是 `[locale]/layout.tsx` 里的
`getMessages()` 读请求头，真正修好它的是 #26 的 `setRequestLocale`。

现在对齐 `blog/[slug]`：`revalidate = 3600` + `generateStaticParams`（每个 slug
两个语言），项目查询包进 React `cache()`，`generateMetadata` 和页面共用一次查询。

验证做了三次本地 `next build && next start`：本 PR 构建时 10 条路径预渲染，全部
`200 HIT`，编造的 slug `404`；让 `generateStaticParams` 临时返回 `[]`，真实 slug
首次 `200 MISS`、再次 `HIT`；在此基础上再注释掉 layout 的 `setRequestLocale`，
立刻 `500` `DYNAMIC_SERVER_USAGE`，4 月的现象原样重现。临时改动都已还原。

取舍：后台改项目最多 1 小时后才上线，和博客一致。按需 revalidate（Payload
`afterChange` → `revalidatePath`）适用于所有内容集合，留给单独的 PR。

### Added — 命令面板改由一个带缓存的服务端搜索路由应答（#39）

CommandPalette 每次输入（debounce 后）从浏览器并发打 `/api/blogs`、
`/api/categories`、`/api/tags` 三个 REST 端点，只 `like` 标题和摘要：正文搜不到，
项目和工具不在范围里。分类、标签的查询还没传 `locale`，Payload 回落到
`defaultLocale: zh`，线上英文站搜 `career` 得到 0 条（带 `locale=en` 是 1 条）。

- **`GET /api/search?q=&locale=`**：整站公开内容按语言建成纯文本索引
  （`src/lib/searchIndex.ts`），`unstable_cache` 1 小时，与页面同一个 revalidate
  窗口；按键时只在内存里扫索引、不查库，响应带 `s-maxage=300`。local API 默认跳过
  访问控制，所以过滤条件逐条对齐公开页面和 `sitemap.ts`。`locale` 缺失或不合法
  返回 `400`，查询截断到 100 字符、最多 8 个词。
- **匹配**（`src/lib/search.ts`，纯函数）：多词 AND；权重标题 10、摘要和关键词 4、
  正文 1；只命中正文时描述行换成命中处的片段。拉丁词按词首前缀匹配（`sand` 找得到
  Falling Sand，不会命中 thousands），CJK 按子串，匹配前先做 NFKC。
- **CommandPalette**：只调一次 `/api/search`，新请求会中止还在路上的旧请求；新增
  「项目」「工具」两种结果；改用 next-intl 的 `useRouter`，结果链接自带 locale，
  不再多绕一次 middleware 的 `307`；硬编码的 `Home` 等文案走 i18n（en/zh 各 9 个键）。

验证：新增 19 个单测（共 56 个），把代码改坏 14 次，每次都变红。本地生产构建下用
`career`/en、`职业`/zh、`sand`/en、`retry`/en（只在正文出现）等探针核对结果，
`locale=fr` 和缺 locale 返回 `400`。浏览器里在 `/zh` 搜 `postgresql`，只发出一个
请求，回车落到 `/zh/projects/pg-performance-toolkit`。`searchIndex.ts` 在 #40 之后
补了一个提交，改用 Payload 生成的类型，去掉 11 处 `as any`，转译出的 JS 前后相同。

刻意没做：限流（这条路径不查库）；关掉 `/api/blogs` 的匿名读（冒烟检查靠它取
slug）；Postgres 全文检索（Vercel data cache 单条上限 2 MB，够放几百篇文章）。

### Changed — 页面查询去掉 `as any`（#40）

`src/` 里有 83 处 `as any`，几乎都在页面查询上。但 `payload-types.ts` 里有
`declare module 'payload'`，`payload.find()` 本来就返回 `Blog` / `Project` /
`Tool`，是页面自己用强转丢掉了类型。去掉强转后报了 18 个错误，分四类处理：

- 关系字段是 `number | Doc`：新增 `populated()` / `populatedList()`
  （`src/lib/relations.ts`，带单测），替掉 6 份复制粘贴的过滤代码。
- 路由参数 `locale` 是 `string`：新增 `asLocale()`，用检查代替强转。
- BlogCard / Sidebar 自己定义的 Tag/Category 用 `id: string`，而 Payload 的 id 是
  `number`：改为从 `payload-types` `Pick`。
- CommentList / CommentForm 的 `postId: string` 实际一直收到数字：改为 `number`。

还有一种不写 `as any` 也会丢类型的写法：`.catch(() => ({ docs: [] }))`。
`strict: false` 下字面量 `[]` 是 `any[]`，和真实结果取并集后每个文档都退化成
`any`。全站 10 处收成泛型 `orEmpty()`（`src/lib/payload.ts`）。`strict: false` 下
回调参数悄悄变成 `any` 时编译器不报错，所以另写了一个探针，用 TypeScript API 逐个
检查声明的推断类型，范围内 14 个文件为零。83 → 16，剩下的是 `projects/[slug]`
（等 #38 合并）以及 Lexical 节点树、`payload.config.ts` 插件类型、scripts 等。

验证零行为变化：main 和本分支各做一次生产构建，抓 14 个页面比对可见文本、
href/src/alt、meta。12 页一字不差；`/en/blog/archive` 的差别就是下一节的修复；
`/en/tools/falling-sand` 内容相同，只是流式输出的 metadata 位置不同。测试 37 → 43。

**顺带发现，未在此改：** `.catch()` 吞掉数据库错误，首页、列表页、sitemap 查询
失败时渲染空列表并返回 `200`（见 #42）。

### Fixed — 英文归档页显示中文标题；文章页两处硬编码文案（#40）

- **英文归档页的标题全是中文。** `blog/archive` 的查询没传 `locale`，Payload 回落到
  `defaultLocale: zh`，线上 `/en/blog/archive` 4 篇文章都显示中文标题。这是这类缺陷
  第三次出现（#27 分类名、#39 搜索）。扫过全站的 `payload.find()`，其余不带 locale
  的查询只取 slug / `updatedAt`，或者查的是不分语言的集合，不受影响。
- **文章页的「相关文章」和目录标题是硬编码三元。** 改为 `t('relatedPosts')` 和
  `useTranslations('blog')`，TableOfContents 原来靠 `locale` prop 判断语言，这个
  prop 删掉了。`i18n:check` 只核对两份 json 的键是否一致，查不出这种绕开 json 的
  写法。验证：本地生产构建下 `/en`、`/zh` 的文章页各自只显示本语言的文案，
  hydration 之后仍然正确。

### Fixed — 查询失败不再渲染成空列表（#42）

首页、博客列表、项目列表、sitemap 的查询都包着 `orEmpty()`，数据库一出错就渲染成
「没有文章 / 没有项目」并返回 `200`，冒烟检查只看状态码，照样通过。本地生产构建
实测：首页、`/blog`、`/projects` 是 `ƒ` 动态路由，空页面不会被缓存，只是每次请求都
静默出错；真正被缓存的是 sitemap，模拟 blogs / projects 查询失败后，重验证的版本以
`HIT` 进缓存，URL 从 42 条掉到 33 条，线上会维持一整天（`revalidate = 86400`）。

- `sitemap.ts` 的 5 个查询、首页（文章和置顶项目）、`/blog`（连同
  `buildSidebarData().catch(() => ({}))`）、`/projects` 去掉兜底，直接抛错。
- 文章页「相关文章」保留降级为空，但 `orEmpty()` 现在必须传上下文，失败时
  `console.error`。
- `smoke.yml`：`/blog`、`/projects` 在 `(list)/loading.tsx` 的 Suspense 边界里，
  状态码随骨架先提交（同 #34），抛错后访客看到 `error.tsx`，状态码却仍是 `200`。
  所以 body 里出现数字 `data-dgst` 也判失败；正常页面上也有
  `BAILOUT_TO_CLIENT_SIDE_RENDERING` 这类非数字 digest，正则只匹配数字。

验证：临时让 `getPayload()` 返回一个按 flag 文件抛错的代理（已还原，未进提交）。
修复后 sitemap 两轮失败重验证仍是 42 条 `HIT`；首页 `500`；`/blog`、`/projects`
显示 `error.tsx` 并带数字 digest；只有相关文章失败时文章照常渲染，日志里有一条
`[orEmpty]`。改过的冒烟脚本对本地服务跑：正常时 14 条全过，模拟失败时首页和列表页
共 5 条判红，改之前这 5 条都会过。

**需要知道的：**

- 构建时连不上数据库，现在会让 build 失败，而不是产出一份缺内容的 sitemap。
- 首页置顶项目查询单独失败，也会让整个首页进 `error.tsx`。
- 相关文章失败时，空区块会被缓存一个重验证周期，这是有意的取舍。

### Fixed — 项目详情页「其他项目」查询失败时记日志（#43）

#42 让 `orEmpty(query, context)` 失败时先 `console.error` 再降级，当时
`projects/[slug]` 正被 #38 重写，没有改。现在「其他项目」的查询从内联
`.catch(() => ({ docs: [] }))` 换成 `orEmpty()`，出错时日志里有一条带页面和语言的
`[orEmpty]`。区块仍降级为空，页面照常渲染；ISR 下空区块最多缓存 1 小时，与文章页
「相关文章」一致。返回值带上 `Project[]` 类型，两处 `(otherProjects as any[])` 删除。

### Changed — 项目详情页自身查询的类型（#44）

接着 #40 做：`projects/[slug]` 当时正被 #38 重写，#40 跳过了它。沿用 `asLocale()` /
`populated()`，`getProject()` 返回 `Project | null`，文件里的 `as any` 从 9 处降到
4 处，剩下的都在「其他项目」区块，等 #43 换成 `orEmpty()`。本地构建与线上 10 个
项目页比对，除每次构建都会变的图标缓存哈希外完全一致。

### Changed — 项目详情页最后两处 `any`（#45）

接着 #40、#44：#43 让「其他项目」区块有了类型，剩下的 `locale: locale as any` 换成
`asLocale(locale)`，`techStack` 回调的 `(t: any)` 去掉注解，这个文件清零。转译后的
JS 只差这一行，layout 已挡掉非法 locale，行为不变。`src/` 里的 `as any` 从 #40 之前的
83 处降到 6 处，页面查询全部清零。

### Fixed — 开发模式启动时不再把 schema 推进生产库（#46）

`.env.local` 指向生产 Supabase，而 Payload 的 Postgres 适配器在非 production 环境下
默认 `push: true`，启动时直接把集合定义同步成数据库结构。于是每次 `npm run dev`、
每个没设 `NODE_ENV=production` 的 tsx 脚本，都在对生产库做一次不经迁移、不经审查的
在线 DDL。发现经过：一次只读的 tsx 查询输出了 `Pulling schema from database...`，
`payload_migrations` 里 `batch = -1` 的 dev 记录时间随之更新；这条记录 2026-04-04
就存在，说明以前已经发生过很多次。

改为 `postgresAdapter({ push: false })`（`src/payload.config.ts`）。仓库一直用迁移
管理表结构，不影响正常流程。验证：不设 `NODE_ENV`、以开发模式启动 Payload 读数据，
不再出现 `Pulling schema`，dev 记录的时间戳前后不变。

影响评估：按 OID 和 relfilenode 判断，当天那次运行没有新建表、索引或类型，也没有
重写表；`SET NOT NULL`、删默认值、删索引不留痕迹，无法百分之百排除。另与只跑迁移的
一次性库逐列比对，生产库有 24 处差异（几个列在生产上是枚举而迁移里是 `varchar`、
`blogs.status` 多了 `NOT NULL`、若干索引不同），按 OID 都早于 5 月 25 日。这些记进了
roadmap 技术债，**本 PR 不处理**，需要一条先在一次性库上彩排过的对齐迁移。

### Changed — 首页改成能代替简历（#47）

站点目标之一是在访问时代替简历，但从招聘方第一次打开的角度看，首页做不到：首屏是
「Building for the web」，没有名字、雇主、所在地，简历和联系方式都在 About 页最底部；
Tech Stack 只有 4 张卡，两张图标是占位的「NS」「N」，当前工作的 Databricks、dbt、
C#、React 都没列；经历不在首页；头衔写 Senior，和简历对不上。另外 About 页的
「Get in touch」链接到 `hello@jackdeng.cc`，而 `jackdeng.cc` 没有 MX 记录，
**邮件会被退回**；同一页的「Email」又是另一个 gmail 地址。

- **首屏**依次是所在地、名字、定位「Full-Stack Engineer · Backend & Data」、两句
  现状、Résumé (PDF) 主按钮和 Email / GitHub / LinkedIn。区块顺序改为经历 → 技能 →
  精选项目 → 最新文章。
- **`src/lib/profile.ts`** 集中联系方式、外链、技能、时间线，首页和 /about 都从这里
  读，不会再出现两个邮箱。`CONTACT_EMAIL` 暂用 gmail，`hello@` 配好转发后改这一行。
- **技能**按简历补上 Databricks、dbt、C#、React、SQL Server、MySQL、AWS S3；首页
  标题、About 标题、全站 meta description 去掉 Senior。
- 中文页上三处显示英文的地方改走 i18n：项目卡状态、技能分组名、日期里的「present」。
- 数据侧直接改了生产库：Databricks 平台置顶，Visa Monitor 取消置顶（都是可以改回的
  字段更新）。

验证：本地生产构建下两种语言的首页、About、项目、博客均 `200`；mailto 都指向
gmail，`hello@`、「Senior」「高级软件」出现 0 次；`/resume.pdf` 返回 `200`
`application/pdf`；375 宽度下没有横向滚动。

**待本人处理：**

- 经历条目上的职位名称：站点写 Software Engineer (Backend & Data)，正式职位是
  ERP Specialist，背调核实的是正式职位。
- Visa Monitor 仍出现在 /projects、sitemap 和搜索里，需要在 /admin 删除。
- PG 工具集的 GitHub 链接是 404。
- 4 月版的简历 PDF 与站点在细节上还有出入。
- 要用 `hello@jackdeng.cc`，需要在 Cloudflare Email Routing 配一条转发。

### Changed — 首页与 `[locale]` 下的列表页走 ISR 缓存（#48）

逐路由测了线上 TTFB 和 `x-vercel-cache`：文章详情、项目详情、About 是 `HIT`
（0.10–0.14s），首页 `/en`、`/zh` 每次 `MISS`（0.5–1.0s），项目列表、工具列表、工具
详情也每次 `MISS`，尽管它们都写了 `revalidate = 3600`。区别在
`generateStaticParams`：能走缓存的页面都有自己的，没走缓存的都没有，而
`[locale]/layout.tsx` 也没有声明 `[locale]` 的取值，Next 只能把这些页面标成 `ƒ`，
每次请求都渲染。

`[locale]/layout.tsx` 加 `generateStaticParams` 返回 `routing.locales`（next-intl
推荐的做法）；`tools/[slug]` 加 `generateStaticParams`，只列公开工具，没列出的 slug
仍按需渲染。构建输出里首页、项目列表、工具列表、工具详情从 `ƒ` 变成 `●`。

验证（`next build && next start`）：11 个页面连打两次全部 `200 HIT`；编造的 slug
仍 `404`；服务端日志没有 `DYNAMIC_SERVER_USAGE`；在缓存的中文首页上用命令面板搜
「落沙」能正常跳到工具页。

取舍：首页从每次实时查询变为最多 1 小时的缓存窗口。博客列表、分类、标签、归档读
`searchParams`，要改 URL 结构，另做（见 #51）。顺带发现的工具详情页不检查
`accessControl`，由 #50 修复。

### Security — 所有响应加基本安全响应头（#49）

线上唯一的安全响应头是 Vercel 自带的 HSTS，没有 `frame-ancestors` 或
`X-Frame-Options`，`/admin` 也一样，任何网站都能把后台嵌进 iframe 做点击劫持。
`next.config.mjs` 的 `headers()` 现在给所有响应加上：

- `Content-Security-Policy: frame-ancestors 'self'`
- `X-Frame-Options: SAMEORIGIN`（给不支持 `frame-ancestors` 的老浏览器）
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`

CSP 刻意只写 `frame-ancestors` 一条：完整策略要放行 Payload 后台、Turnstile 和
Vercel 的脚本，应先用 report-only 观察，而不是靠猜。站内没有依赖被 iframe 嵌入的
功能（文章预览在新标签页打开）；工具页的 `<iframe>` 是本站嵌别人，方向相反。

验证（本地生产构建）：页面、`/admin`、`/api/search`、`/resume.pdf`、`/sitemap.xml`、
`/robots.txt`、`/_next/static` 下的 JS、404 页都带上 5 个头；从另一个源用 iframe
嵌入首页和 `/admin`，浏览器报 `frame-ancestors 'self'` 拦截；`/admin` 登录页和落沙
正常，控制台没有 CSP、Permissions-Policy 或 MIME 相关的报错。

**未验证：** Turnstile 只配在 Production，本地和 Preview 都不会加载，只能合并后在
线上文章页确认。原理上 `frame-ancestors` 不限制本站嵌入的子 iframe，不受影响。

### Security — 工具详情页不再对外显示私有工具（#50）

工具详情页的查询只过滤 `status != offline`，注释说权限在渲染层处理，但渲染层并没有
任何检查；local API 默认跳过集合上的访问控制，所以一个上线状态的私有工具，任何拿到
slug 的人都能看到名称、描述和嵌入地址。线上当时只有一个公开工具（落沙），还没有
真正暴露。

页面、`generateMetadata`、`generateStaticParams` 现在共用同一个 `VISIBLE` 条件：
不是 offline，而且是 public。维护中的工具照旧可见并显示维护标记；私有工具对所有
访客（包括本人）都返回 `404`，在 /admin 里管理。要做到登录后可见，页面就得读会话，
#48 的缓存会退回动态渲染，所以没这么做。

验证：不往生产库写测试数据，另起一次性 Postgres 跑完 17 条迁移，建公开上线、私有
上线、公开维护、公开下线四个工具，再 `next build && next start`。修复前私有上线工具
返回 `200`，标题就是它的名字；修复后两种语言都是 `404`，HTML 里没有它的内容；其余
三个行为不变。测试中还发现页面调 `notFound()` 时 Next 会丢弃 `generateMetadata` 的
结果，metadata 这条路径原本没有泄露，但同样加了过滤，不依赖这一点。

### Changed — 博客列表、分类、标签、归档页走缓存，分页改为路径形式（#51）

#48 之后，`[locale]` 下只剩这四类页面每次请求现场渲染：前三个读 `?page=N`，归档读
`?year=&month=`，读 `searchParams` 会强制动态渲染，`revalidate` 不起作用。

- **分页改成路径段。** `/blog?page=2` → `/blog/page/2`，分类、标签同理。第 1 页留在
  不带页码的地址，`/page/1` `308` 回去；页码严格校验（`src/lib/pagination.ts`），
  `0`、`02`、`abc`、过大的数字都 `404`。新路由放在所有 `loading.tsx` 之外，否则
  Suspense 边界会让越界页码先提交 `200`（#34）。三个列表页各抽出一个 `view.tsx`，
  第 1 页和 `/page/N` 共用。
- **旧链接不失效。** `next.config` 的 `redirects()` 把 `?page=N`（N ≥ 2）永久重定向
  到新地址；`?page=1` 和不合法的值直接显示第 1 页。
- **归档页始终显示全部文章**，侧边栏的月份链接改为页内锚点（`#2026-9`）。顺带修了
  中文页上显示英文的两处：月份名来自写死的英文数组（现在用 `Intl` 按语言格式化），
  以及筛选提示里的「Showing:」「✕ Clear」。
- 第 2 页起标题带页码，canonical 指向页面自身。

验证：站上只有 4 篇文章，临时把每页篇数改成 1 构建：博客第 2–4 页、分类和标签第 2 页
首次 `MISS`、再次 `HIT`，标题带页码；越界和不合法的页码 `404`；`/page/1` 和
`?page=2` 都是 `308`。改回 12 后重新构建，六类页面全部 `HIT`，服务端日志无错误。
新增 5 个测试（共 91 个）。顺带发现博客链接不带语言前缀，由 #52 修复。

### Fixed — 博客链接保留语言前缀，首页项目卡片不再 404（#52）

两个问题同一个根源：`next/link` 和 next-intl 的 `Link` 混着用。

- **首页「精选项目」4 张卡片全部 404，持续了约 5 个月。** `HomeProjectCard` 用的是
  next-intl 的 `Link`，会自动加语言前缀，href 里却又手写了 `/${locale}/`，生成
  `/en/en/projects/…`，中英文都一样，从 2026-04-16 的 fb40d3f 起就是这样。href
  去掉前缀，组件多余的 `locale` 属性一并删掉。
- **博客链接不带语言前缀。** BlogCard、TagBadge、CategoryBadge、Sidebar、文章页面包屑
  用 `next/link` 写成 `/blog/xxx`，每次点击都经过 middleware 多一次 `307`，禁用
  cookie 时会按浏览器语言跳到另一种语言。改用 next-intl 的 `Link`；文章页「用另一种
  语言阅读」原来手写 `/zh/…`，改为用 `locale` 属性指定目标语言。

冒烟检查一直没发现，是因为它只用 `curl -L` 抓一份固定的 URL 清单，从不点页面上的
链接，`-L` 又会自动跟随重定向。新增冒烟步骤
「Every internal link resolves without a redirect」：抓 sitemap 里所有页面，不跟随
重定向，逐个检查站内链接，出现双重前缀、没有前缀或目标不是 `200` 就失败。

验证：同一个脚本对修复前的线上生产跑出 36 处失败、exit 1（4 个 `/en/en/projects/…`，
其余是不带前缀的 `/blog/…`）；对修复后的本地生产构建，42 个页面、46 个不同的站内
链接全部通过，exit 0。这个步骤从 YAML 里原样取出用 bash 执行过，确认 heredoc 缩进
正确。

---

## [1.11.0] — 2026-09-22

### Fixed — 首批文章发布后，所有文章详情页 500（#26）

首批 4 篇文章发布后，**每个文章 URL 都返回 500**：4 篇 × 2 个语言共 8 个页面，
`digest: DYNAMIC_SERVER_USAGE`。文章随即撤回为草稿，线上回到发布前的状态。

`[locale]/layout.tsx` 调 `getMessages()` 时不带 locale，next-intl 只能靠**读请求头**
确定语言，而这是一个 dynamic API。构建路由表里 `[locale]/blog/[slug]` 是唯一的静态
路由（`revalidate = 3600`），其余页面都读 `searchParams`，本来就是动态的。静态渲染里
调 dynamic API 会直接抛错，所以只有文章页中招。

一直没暴露，是两件事叠在一起：线上 `blogs = 0`，这条路由在生产上**从没被渲染过**；
`next dev` 又从不做静态渲染 —— 同样 4 篇文章，几分钟前在 dev server 里还是 200。
和 #23 的 `readingTime` 问题同一个模式：空集合藏住了真实缺陷。

修法是在 layout 里加一行 `setRequestLocale(locale)`。**必须放在 layout，不能放在
page**：layout 先渲染，放进 `[slug]/page.tsx` 就晚了（先这样试过，无效）。中途还一度
误判是 `Sidebar` / `CommentList` 里的 `getLocale()`，把两个组件都删掉重新构建，照样 500。

验证用的是本地**生产构建**（`next build` + `next start`），正是 dev 看不到的那一层：
8/8 文章 URL 返回 200，`DYNAMIC_SERVER_USAGE` 出现 0 次；两个语言的 `<html lang>`、
`<title>`、`min read` / `分钟阅读` 都正确；`/en`、`/zh/about`、`/en/tools`、
`/en/projects`、`/zh/blog/category/backend` 和两个博客列表页无回归；
`npm run typecheck` 干净，`npm test` 30/30。

**已知缺口：** CI 拦不住这类问题。#18 有意不跑 `next build`，Vercel preview 构建也照样
会过 —— **错误在请求期抛出，不在构建期**。本 PR 未处理，部署后冒烟检查见 #27。

### Fixed — 中文站的分类名和分类/标签页文案是英文（#27）

`Categories` 的 `name` / `description` 没有 `localized: true`。不是数据没填，是字段本身
就不支持两种语言，于是 `/zh` 的侧边栏、面包屑、`CategoryBadge` 和分类页标题显示的都是
`Career & Thoughts`、`DevOps & Tools`。所有查询本来就传了 `locale`，读路径上把字段改成
localized 就够了。

迁移 `20260922_000001_localize_categories` **有意只做加法**，不像
`20260525_000001_add_projects_localization` 那样删掉旧列。删列在两种部署顺序下都会留下
破损窗口：先迁移，线上旧构建 `SELECT` 一个已经没了的列；先部署，新构建 `SELECT` 一张
还不存在的表。保留旧列并去掉 `NOT NULL`（让 Payload 仍能 `INSERT` 新分类），迁移就能在
部署**之前**跑，不停机。先在生产库的事务里彩排并回滚，再正式执行（batch 14），之后在
旧构建上复查 `/en/blog`、`/zh/blog`、一个文章详情页、`/zh/blog/category/backend` 和
`/en`，仍然全是 200。英文值写进 `en` 槽、中文写进 `zh` 槽，**不沿用** projects 迁移那种
先全塞进默认 locale、以后再回填的做法 —— 本站用 fallback 拿英文充中文就是这么来的。

分类页和标签页各有三处硬编码英文：`<title>`、meta description 和 eyebrow 标签
（`${cat.name} — Blog`、`Posts in the ... category.`、`Category` / `Tag`），现在都走
next-intl，en/zh 各 172 个 key。

验证（本地生产构建）：`/zh` 的分类名和描述是中文、`/en` 是英文；分类页与标签页的
`<title>` / meta description / eyebrow 跟随语言；首页、about、tools、projects、两个博客
列表、两个文章详情页和 `/en/blog/archive` 全部 200，无服务端报错；`typecheck` 干净，
`npm test` 30/30，`i18n:check` 0 错误 0 警告。

**有意没做：** Tags 不本地化（NetSuite、PostgreSQL、Docker 是专有名词）；分类 slug 也
不本地化，一个分类一个 URL，hreflang 配对和已有链接保持不变。废弃的 `categories.name` /
`.description` 等这个构建上线后另起迁移删除（#29）。

**已知的短暂现象：** 侧边栏包在 `unstable_cache` 里（`revalidate: 3600`）。缓存 key
**包含** locale（清掉 `.next/cache` 后先请求 `/zh` 再请求 `/en` 验证过），但改动前写入的
条目还在，`/zh` 可能要等它们过期才显示中文分类名。

### Added — 部署后冒烟检查（#27）

#26 那个把每篇文章都变成 500 的提交，`typecheck` 过了、单元测试过了、Vercel 构建也是
绿的 —— 错误在请求期抛出，CI 里没有任何一步真正去取一个页面。

新增 `.github/workflows/smoke.yml`：生产部署成功后请求 12 个 URL，其中包括**两个语言**的
文章详情页，slug 从 `/api/blogs` 读取。它挂在 `deployment_status` 上而不是
`pull_request`，因为它需要一个已部署的 URL 和背后的生产库。脚本对生产 dry-run：12/12。
触发条件写错了，合并后并没有真正跑起来，见下一节。

### Fixed — 冒烟检查从未触发（#28、#30）

#27 加的冒烟检查**每次部署都被跳过**，包括 `main` 上的生产部署。运行记录照样出现在列表
里、看起来一切正常，这比没有这个检查更糟。

- **#28：Vercel 发的环境名不是裸 `Production`。** 查 deployments API，实际是
  `Production – <project>`（en dash），`== 'Production'` 永远不匹配。改成 `startsWith` +
  `endsWith`，`endsWith` 顺带挡住同一仓库上的第二个 Vercel 项目 `jackdeng-hub-83t7`，
  免得它对同一个 URL 再跑一遍。此后作业跑过一次并通过（run `35789039910`，12/12）。
- **#30：删掉重复项目后又开始跳过。** Vercel 只在一个仓库挂了多个项目时才在环境名后面
  追加项目名来区分。删掉 `jackdeng-hub-83t7` 后环境名退回裸 `Production`（deployments API
  里 `cba2c9e` 发的是 `Production – jackdeng-hub`，`354de46` 发的是 `Production`），
  `endsWith` 随即失效，紧接着的那次部署就跳过了。改为只匹配前缀：后缀只在多项目并存时
  存在，前缀才不会变。`environment_url` 也用不上，它是每次部署自己的 `vercel.app`
  域名，挡在 deployment protection 后面，不是正式域名。

**接受的代价：** 以后再挂第二个项目，作业会对同一个 URL 跑两次。吵，但看得见，好过悄悄
不跑。两次修正的验证方式相同：合并即部署生产，触发 `deployment_status`，作业跑不跑就是
全部的测试。

### Removed — 删除 `categories` 的旧列（#29）

#27 两阶段迁移的第二步：`20260922_000002_drop_legacy_category_columns` 删掉已无人读取的
`categories.name` / `.description`（`categories_name_idx` 随之删除，按语言的唯一性由
`categories_locales_name_idx` 保证）。`20260922_000001` 的 `down()` 会先更新这两列，所以
本迁移的 `down()` 要把两列加回并从 `en` 槽回填。生产库事务里彩排 up → down → up 后回滚
（6/6 行还原、0 空值），再正式执行（batch 15）；之后十个生产路由全部 200，写路径（新建
分类、写两个语言、读回、删除）正常。

### Fixed — builtin 工具无法渲染，Tools 字段不支持多语言（#31）

`/tools` 从集合上线起就显示 "No tools available yet"。放第一个工具进去之前有两件事必须
先成立，而它们都被空表藏住了。

- **`embedType: 'builtin'` 是个死选项。** 后台提供 "Built-in page"，但详情页只处理
  `iframe` 和 `script`，选它只会落到占位页。另外 `isAutomation ? <VisaMonitorDashboard />`
  让**所有**自动化工具都渲染签证监控面板，而这个组件是以某个具体工具命名的。两处都换成
  按 slug 的注册表（`src/components/tools/registry.tsx`）；没注册的 slug 仍落到占位页，
  这是诚实的结果：记录在，页面还没写。
- **`Tools` 没有本地化字段，和 #27 的 Categories 同一个缺陷。** `name` / `description`
  是单列，用 `locale: 'zh'` 写中文名只是一次 `UPDATE`，把英文名覆盖了，表现是英文页标题
  变成「落沙」。另一半：列表、详情、`generateMetadata` 三处查询**都没传 `locale`**，字段
  即使本地化也会回落到默认 locale（`zh`）；Categories 没有这一半，因为那些页面本来就传了。
  迁移 `20260922_000003` 和 #27/#29 一样只做加法、先彩排，已在生产执行（batch 16），
  还顺带把 `visa-checker` 的英文名和中文描述拆回各自的语言。

验证：每个语言显示自己的名称和描述，`<title>` 在 `/en` 是 `Falling Sand`、在 `/zh` 是
`落沙`。废弃的 `tools.name` / `.description` 留给后续迁移删除（#32）。

### Added — 落沙工具（#31）

`/tools` 的第一个工具（`src/components/tools/FallingSand.tsx`）。200×120 网格上的元胞
自动机：沙会堆积，水会铺开并找平，沙能沉过水，石头不动。绘制时把一张网格大小的
`ImageData` 关掉平滑后放大，而不是调几千次 `fillRect`。画布本身透明，背景取
`var(--bg-panel)`，两种主题下都对，不用读 computed style，也不用在切主题时重绘。设了
`prefers-reduced-motion` 时启动即**暂停**；初始预置一堆沙，第一帧就是沙在落，而不是一个
空矩形。

冒烟检查加上工具详情页，两个语言各一条，slug 从 `/api/tools` 读取：匿名调用只返回
online + public 的工具，跟着实际上架的内容走，不会因为改名而悄悄失效。dry-run 确认工具
还在预备状态时会正确走跳过分支。

验证（本地生产构建，两个语言、两种主题、桌面与 375px）：物理正常（沙堆成沙丘，水倒上去
填平低处）；绘制、切换材料、笔刷、暂停、清空都可用；移动端控件换行，
`scrollWidth <= innerWidth`，无横向溢出；`typecheck` 干净，`npm test` 30/30，
`i18n:check` 0 错误。

合并时记录是 `maintenance`，详情页能渲染，但 `/tools` 和 sitemap 都只列 `online`，
所以在画它的构建上线前不会对外展示。部署后已改成 `online`，
`/en/tools/falling-sand` 返回 200。

### Removed — 删除 `tools` 的旧列（#32）

#31 两阶段迁移的第二步，做法同 #29：`20260922_000004_drop_legacy_tool_columns` 删掉
`tools.name` / `.description`，`down()` 同样要把两列加回并从 `en` 槽回填。生产库事务里
彩排 up → down → up 后回滚（2/2 行还原、0 空值），再正式执行（batch 17）。之后九个生产
路由 200，`<title>` 仍分别是 `Falling Sand` / `落沙`；插入路径（不带 name / description
的基础行加每个语言一条 `tools_locales`，事后回滚）正常。至此 `categories` 和 `tools`
都已完全本地化，不再有废弃列。

### Removed — 删除 visa-checker 面板及其文案（#33）

这个工具上线以来一直是 `offline` + `private`，`tool_runs` 停在 **2026-04-16**，背后的
自动化已经五个多月没推送过数据。与其为一个没在跑的东西设计出站触发通道，不如删掉。

- **代码：** 删掉 `VisaMonitorDashboard.tsx`（473 行，只有一个使用方）和它在注册表里的
  条目，注册表只剩落沙一项；整组 `tools.dashboard.*` 文案一并删除。理由和 #20 删
  next-auth 一样：只有一个使用方，就删掉而不是泛化。
- **数据：** `tools` 记录及其 `tools_locales` 行、21 条 `tool_runs`，在这次部署之后
  删除（现在 `tools` 只剩落沙一条，`tool_runs` 为 0）。**先代码后数据**：部署前
  删记录，线上构建的注册表会指向一个不存在的工具。`tool_runs` 必须跟着删，因为外键
  `tool_runs_tool_id_tools_id_fk` 当时是 `SET NULL` 而不是 `CASCADE`（#70 起改为
  `CASCADE`），只删工具会留下 21 条 `tool_id` 为 NULL 的行，和 v1.9.2 清掉的孤儿
  媒体文件是一回事。

**有意保留：** `ToolRuns`、`POST /api/tools/[slug]/callback` 以及 `Tools` 上的 cron /
webhook 字段。它们都与签证无关，是以后的自动化工具接入用的通用**入站**管道，留着没有成本。

验证（本地生产构建）：`/tools` 和两个语言的落沙页 200，无服务端报错，`typecheck` 干净，
`i18n:check` 通过，每个语言 156 个 key。验证时顺带发现的软 404 由 #34 修复。

### Fixed — 不存在的 slug 返回 200 而不是 404（#34）

站内任何编造的 slug 都返回 **HTTP 200** 配 404 页面正文，`blog/[slug]`、
`blog/category/[slug]`、`blog/tag/[slug]`、`tools/[slug]`、`projects/[slug]` 都是如此，
只有完全匹配不到路由的 URL（如 `/en/totally-bogus-page`）才是真 404。搜索引擎会把软 404
当成有效页面。与 v1.6.2 修过的根路由 `307→404` 同一类。

原因不在 404 处理，在 `loading.tsx`。v1.8.0 给三个列表页加了骨架，而 **`loading.tsx`
作用于整个子树**，上面五个详情路由都落进了 Suspense 边界。响应一旦开始流式输出，**状态码
随第一个数据块就提交了**，远早于页面走到 `notFound()`；404 的 UI 照常流下去，但 200 已经
发出。受影响的恰好是调用 `notFound()` 的这五个页面。

定位过程：从只调 `notFound()` 的最小页面起，逐个加上动态 `[slug]` 段、
`generateStaticParams` + `revalidate`、`notFound()` 之前的 Payload 查询、
`getTranslations`、`generateMetadata`，都是正确的 404；删掉 `[locale]/not-found.tsx`、
把路由移出 next-intl matcher，真实路由仍是 200。最后把博客详情页**逐字复制**到另一个目录，
复制品返回 404。唯一的差别是原页面旁边的 `loading.tsx`，给复制品旁边也放一个，立刻变 200。

修法：三个列表页连同各自的 `loading.tsx` 移进路由组 `(list)`（如
`src/app/[locale]/blog/(list)/`）。路由组不影响 URL，`/blog`、`/tools`、`/projects`
不变，边界也不再罩住同级的详情路由。`blog/archive` 原本也在旧边界里，它是列表页、不调
`notFound()`，流式输出对它没有代价，所以单独补了一个 `loading.tsx` 保留骨架。

验证（本地生产构建）：8 个编造路径（覆盖两个语言）返回 404；9 个真实页面 200，含两个
列表页、归档、一篇文章、一个工具、一个分类页和一个标签页；4 个列表页仍有骨架；404 正文
语言正确（`Page not found` / `找不到`）；服务端日志干净，`typecheck`、`npm test` 30/30、
`i18n:check` 全部通过。

### Added — 生命游戏模式（#35）

和落沙共用一块画布。落沙是 200×120、每帧推进；生命游戏用 100×60 的粗网格（200 宽的板子
上一个 glider 只是个小点），按自己的 80ms 时钟推进，速度不随显示器刷新率变化。两者都是
5:3，切换模式时画布尺寸不变，布局不跳。控件随模式切换：Water 和 Stone 换成 **Draw**、
**Eraser** 和一个 **Step**（暂停时单步推进），Randomize 重新填充当前模式。

规则（B3/S23，环面）抽成纯函数 `src/lib/life.ts`，测试在 `src/lib/life.test.ts`。邻居数
算错的自动机照样闪得像模像样，画布自己证明不了对错，所以用行为已知的图案校验：block 在
1 代和 10 代后不动；blinker 翻转，且奇数步后落在正确相位；glider 每四代沿对角线走恰好
一格，仍是五个细胞；跨边界的 blinker 经过环绕后存活；出生与死亡边界（三个邻居出生、两个
不出生、四个致死）。按 #24 定下的做法，每条断言都故意改坏规则确认会红：存活 `2` → `4`
红 3 条，裁剪边界代替环绕红 2 条，出生条件 `3` → `2` 红 5 条。规则复原后 37 个测试全过。

验证（生产构建）：画布变为 100×60，控件切换正确；随机初始的细胞密度两秒内从 4.8% 降到
3.87%，朝生命游戏已知的约 3% 残余密度收敛；细胞分布在上下两半（上 167 / 下 65），没有
像沙一样堆到底部；两个语言都有模式名、控件、提示和画布 `aria-label`；375px 下
`scrollWidth === innerWidth`，无横向溢出；`typecheck`、`i18n:check` 干净。

---

## [1.10.0] — 2026-09-14

### Fixed — 运维脚本不预先 export 就连不上数据库（#16）

`npx tsx scripts/<name>.ts` 一律以 `connect ECONNREFUSED 127.0.0.1:5432` 挂掉，
除非 shell 里恰好已经 export 了 `DATABASE_URI`。十个脚本症状相同，成因分两批：

- **`scripts/` 下是 ESM import hoisting。** `cleanup-blogs.ts`、`seed.ts`、
  `upload-test-images.ts` 把 `dotenvConfig()` 写在静态 import 之间，但 ESM
  先求值所有静态 import，`src/payload.config.ts` 读 `DATABASE_URI` 时 `.env`
  还没加载，postgres adapter 回落 localhost:5432。沿用 `purge-test-media.ts`
  的修法：dotenv 留在顶部，config 改在 async 函数里动态 `await import`。
- **`src/scripts/` 下根本没有 dotenv。** `seed-taxonomy.ts`、`verify-taxonomy.ts`、
  `seed-databricks-project.ts` 改成同样的形态。

`reset-media-and-apply.ts` 其实没被 hoisting 坑到（`import 'dotenv/config'` 按
书写顺序求值），缺的只是 `.env.local`；`apply-projects-localization.ts`、
`snapshot-projects.ts`、`verify-migration.ts` 是纯 `pg` 脚本，只补了 dotenv 调用。

**副作用：** `.env` 的 `DATABASE_URI` 指向生产 Supabase。此前写库脚本连不上
localhost 就死，等于一根意外的保险丝；修好之后它们起手即写生产库，没有预演也
没有确认。替代的守卫见 #17。

验证：`tsc --noEmit` 零报错；只读的 `verify-migration.ts`、`verify-taxonomy.ts`
连通生产库、输出正常；payload init 那一半用临时脚本验证后删掉。写库脚本一个没跑。

### Added — 写库脚本对生产库默认拒绝执行（#17）

#16 拆掉保险丝之后，`npx tsx scripts/seed.ts` 会直接写生产 Supabase。新增
`scripts/lib/env.ts` 作为有意的替代：

- `loadEnv()`：先 `.env` 再 `.env.local`，收掉十份各自复制的 dotenv 前导块。
- `requireApply()`：`DATABASE_URI` 的 hostname 匹配 `/\.supabase\.(co|com)$/`
  时，没有 `--apply` 就 exit 1，而且在建立数据库连接之前退出。只打印
  hostname，完整 URI 里带密码。

这是拒绝执行，不是 dry-run：脚本内部逻辑一行没改，加上 `--apply` 后行为和以前
一样。真正的 dry-run 要把每处写入调用都包一层，不该作为这次修复的副产品塞进来。
七个写库脚本（`seed` `cleanup-blogs` `upload-test-images` `reset-media-and-apply`
`apply-projects-localization` `seed-taxonomy` `seed-databricks-project`）两个都加；
`verify-migration` `snapshot-projects` `verify-taxonomy` 只加 `loadEnv()`；
`purge-test-media` 保留自己更严的 `--apply` 门禁，不叠加。

验证：七个写库脚本不带 `--apply` 全部拒绝、exit 1；`verify-migration.ts`、
`verify-taxonomy.ts` 和 `purge-test-media.ts` 的 dry run 经 `loadEnv()` 照常运行；
`tsc --noEmit` 零报错。全程没有任何脚本带 `--apply` 跑过。

### Added — CI typecheck job（#18）

#16、#17 合并时没有任何自动检查，`tsc --noEmit` 是手动跑的，`main` 也没有
分支保护。新增 `.github/workflows/ci.yml`，每个 PR 和 push to main 跑 `npm ci` +
`npm run typecheck`；`package.json` 补上 `typecheck` 脚本和声明 Node 大版本的
`engines` 字段。`tsconfig.json` 的 include 是 `**/*.ts`，`scripts/` 与
`src/scripts/` 也在检查范围内。

刻意不跑 `next build`：Payload 在 config 求值时读 `DATABASE_URI`，CI 跑 build
就得把数据库凭据放进 repository secrets，而项目只有生产库一个库。Vercel preview
本来就跑完整 build（`next.config.mjs` 没设 `typescript.ignoreBuildErrors`），
它唯一不做的是拦住合并。eslint 也没加：给 97 个既有文件从零加 lint 应该单独开 PR。

光有这个 job 只会跑、不会拦，还得在仓库设置里给 `main` 开分支保护，那一步不在
代码里。合并时一并开启：required check 为 `typecheck`，不强制 review，管理员
可以绕过。合并前在分支上故意推了一个类型错误，CI 变红，下一个提交还原后变绿。
本地 `npm run typecheck` exit 0。

### Security — 匿名访客不能再枚举媒体库（#19）

`src/collections/Media.ts` 的 `access.read` 是 `() => true`，不登录就能
`GET /api/media` 拿到整个媒体库清单：文件名、alt 文本、mime 类型、尺寸、CDN
URL。`purge-test-media.ts` 的文件头早就点出过这一点，当时清掉了图，没堵口子。
`media` 表现在是 0 条，洞是潜伏的；但填内容必然要上传真实图片，所以排在内容
之前修。改为 `Boolean(req.user)`。

**只堵匿名枚举，不让文件私有。** `src/payload.config.ts` 配了
`disablePayloadAccessControl: true`，图片 URL 是 Vercel Blob 的公开 CDN 地址，
会随 `coverImage.sizes.*.url` 发到前端，知道 URL 就能直取。要文件也私有得去掉
这个选项、让每张图走 Payload 代理，代价是丢掉 CDN，这次不做。`payload.config.ts`
里说 media 全公开的那条注释同步改掉。前台不受影响：公开页面走服务端 Local API，
默认 `overrideAccess: true`。

验证（本地 dev server）：匿名 `GET /api/media` 改前 200、改后 403；
`purge-test-media.ts` dry run 走 Local API 照常读到 media；`/en`、`/en/blog`
渲染正常、无新增 console error，网络日志显示页面自身从不请求 `/api/media`。

### Removed — 删掉 next-auth，工具面板改认 Payload 登录态（#20）

1.9.1 记下的「两套登录混用」：`VisaMonitorDashboard` 用 next-auth 的 Google
session 决定渲染，它拉的 `/api/tool-runs` 却由 Payload 的 `req.user` 把关。
Google 登录后每次 fetch 都 403，`data.docs ?? []` 加空的 `catch {}` 把错误吞掉，
显示成一个空面板，和「这个工具从没跑过」分不出来。

next-auth 全站只有这一个消费者，所以没做 session 桥接：面板改读
`/api/users/me`，第二套鉴权整个删掉 —— `src/app/api/auth/[...nextauth]/route.ts`、
`next-auth` 依赖（连带 14 个传递依赖）、`.env.example` 里的 `NEXTAUTH_URL` /
`NEXTAUTH_SECRET` / `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`，以及无引用的
`src/components/VisaMonitorPanel.tsx`（186 行）。非 2xx 响应现在显示成横幅；
未登录态不再链到 `/admin/login`（工具页可能是公开页），只留提示文案。

**受众变化（有意保留）：** 原 next-auth 白名单只放行一个 Google 账号，现在任何
Payload 用户都能看到面板（`users` 表目前 2 行）。但 `ToolRuns.access.read` 一直是
`Boolean(req.user)`，这些记录本来就能直接调 API 读到，这次只是让 UI 与之一致。
要真限制到一个人，该改的是 `ToolRuns.access.read`。

验证：匿名 `GET /api/users/me` 200、`user: null`；匿名 `GET /api/tool-runs` 403；
`GET /admin` 200（本地缺 `NEXTAUTH_*` 变量时 admin 500 的老问题随之消失）；
`tsc --noEmit`、`scripts/i18n-check.mjs` 通过。

**未验证：** 登录后的面板渲染。`/tools/visa-checker` 是 `offline` + `private`，
目前 404，要让它可见得写生产库，没做。Vercel 上的 `NEXTAUTH_*` /
`GOOGLE_CLIENT_*` 环境变量已成残留，可以清掉。

### Added — 从 markdown 写入博客文章的脚本（#22）

新增 `scripts/publish-drafts.ts`：把 markdown 转成 Payload 存储的 Lexical 节点，
上传题图，写进数据库。文章一律建为 draft，在 `/admin` 点发布之前不公开。
提交前自查出 4 条问题，修了 3 条，前两条已经写进了生产库：

- **markdown 链接存成字面量。** 第一篇里是原样的 `via [kore.ai](https://...)`；
  行内解析器现在产出 Lexical `link` 节点。
- **无序列表被压成一段。** 按空行切块后又把块内换行换成空格，四条 Sources
  成了一段带连字符的文字；改为逐行解析，产出 `list` / `listitem` 节点。
- **分类和标签用裸主键引用。** 改为按 slug 查找，换库时直接报错而不是归错类。

第 4 条有意保留：media 复用检查按源文件名查，Payload 入库时若改了文件名就查
不到，代价是多传一份文件，不会写错文章。已入库的两篇靠把「slug 已存在就跳过」
改成「更新正文」修好，只动 `content`，不碰 `/admin` 里改过的状态、封面和发布时间。

**`BLOB_READ_WRITE_TOKEN` 防护：** 没有这个 token 时 `vercelBlobStorage` 不启用，
Payload 把文件写进 `./public/media`，却在共享数据库里记下 `/api/media/file/...`
的 URL，指向只存在于某台笔记本上的文件。脚本第一次运行就是这样，事后删了两条
坏 media 记录。现在上传前会拒绝；更新路径不碰文件，不要求这个 token。

验证：`npm run typecheck` 通过；不带 `--apply` 时被生产库守卫拦住；重跑后回读
21 号文章，节点为 `{paragraph:14, heading:4, list:1}`，list 有 4 个 item，首项含
指向正确 URL 的 `link` 节点，原始 markdown 语法为零。之后直接推到 main 的
`975c1ef` 修了收尾提示：原先每次都说封面还要去 `/admin` 手动挂，连刚挂好四张
封面的那次也是，现改为说明日志里没点名的封面都已挂上。

### Fixed — 阅读时长恒为 1 分钟，中文按空格分词（#23）

两个 bug 都早于这次工作存在，只是站上一直 0 篇文章、0 条中文内容，本地渲染
第一批真实文章时才看见。都在 `src/lib/readingTime.ts`：

- **每篇都显示「1 min read」。** `countWords` 收到的 Lexical 文档是
  `{ root: { children: [...] } }`，顶层既没有 `text` 也没有 `children`，遍历返回
  0，`Math.max(1, 0)` 得 1。改为从 `root` 开始数。933 词的文章修复前 0 词、
  1 分钟，修复后 5 分钟。
- **中文按 `/\s+/` 切词。** 1,454 个汉字被数成约 170 个「词」，又是 1 分钟。
  现在 CJK 字符单独按 400 字/分钟计，空格分隔的文本仍按 200 词/分钟；切词前先
  剥掉 CJK，混排文本不会数两遍；两个分数相加后再取整，夹着英文术语的中文文章
  不会被向上取整两次。

验证：对 id 21–24 四篇文章的 8 个语言槽实算，英文 4–5 分钟、中文均为 5 分钟；
浏览器里中文页显示「5 分钟阅读」，英文页「5 min read」。

### Added — 纯函数单元测试（#24）

#23 的两个 bug 都是纯函数 bug，五行的单元测试当场就能抓到。同目录的
`src/lib/extractHeadings.ts:35` 写的是 `if (!content?.root?.children) return []`，
同一个数据结构它处理对了，仓库里却没有任何东西能分辨两者。CI 闸门拦得住类型
错误，拦不住「看着对但算出来是 0」。

引入 `vitest` 和 `npm test`，在现有 CI job 里加一步。30 个测试覆盖四个纯函数
模块，不碰数据库和浏览器，不需要 secrets，required check 名字 `typecheck` 不变：

- `readingTime`：从 root 下钻、英文 200 词/分、中文 400 字/分、混排不重复计数
  也不二次取整、junk 输入返回 1。
- `extractHeadings`：层级与文档顺序、跨子节点的标题文本拼接、重复 id 去重、
  CJK slug。
- `formatDate`：en / zh 输出，未知 locale 退回英文。
- `toLexical` / `inline`：从 `scripts/publish-drafts.ts` 抽到
  `scripts/lib/markdown.ts` 以便 import；#22 里进过生产库的两个缺陷（链接存成
  字面量、列表压成一段）各有测试盯着。

每条断言都靠把被测代码改回坏的版本确认过：root 下钻改回原样 5 个红，去掉
CJK 分支 1 个红，去掉 inline 正则里的链接 token 2 个红，还原后 30 个全绿。

自查还发现 `formatDate` 按本地时区渲染，测试里固定的 9 月 14 日在 UTC+12 读出来
是 9 月 15 日；CI 跑在 UTC 上永远绿，只有新西兰、澳东的贡献者会踩到。
`vitest.config.ts` 把 `TZ` 钉为 UTC，移走配置在 `Pacific/Auckland` 下重跑确认
那两条报错，放回后变绿。刻意不做：组件测试、e2e、覆盖率指标、eslint。

### Docs

- #21：`PROJECT_ROADMAP.md` 技术债表补记 #16–#19 四行，「工具面板两套登录混用」
  结案到 #20。
- #25：技术债表补记 #22–#24；「内容真空」改为进行中（四篇中英双语 draft 已入库）；
  「零测试」的优先级由中改判为高，依据是 #23。

---

## [1.9.2] — 2026-09-12

### Removed — 清空遗留的测试媒体（经确认）

media 库里 10 条 `test-image-N.jpg` 是库里**仅有**的内容，而 `Media.access.read`
是 `() => true`，所以任何人 `GET /api/media` 就能把它们全列出来。

- 新增 `scripts/purge-test-media.ts`：默认 dry run，`--apply` 才真删；
  只碰匹配 `/^test-image-\d+\.jpg$/i` 的文件名，并且在删之前反查
  blogs 的 coverImage 和 projects 的图片字段，只要还有引用就拒绝执行。
  实测 10/10 匹配、0 引用，删除后 `GET /api/media` 返回 `totalDocs: 0`。
- 一并删掉 `public/test-images/`（12 个文件）与 `public/media/` 里
  commit 94dff63 那轮种子数据留下的 30 个孤儿文件（`img_1..img_15` 及其
  webp 变体）—— media 表清空后它们不再被任何记录指向，却仍然公开可取。
- `public/media/` 本身保留（`Media.upload.staticDir` 指着它），加了 `.gitkeep`
  并把目录内容加进 `.gitignore`：生产的上传走 Vercel Blob
  （`BLOB_READ_WRITE_TOKEN` 存在时 `vercelBlobStorage` 自动启用），
  落到这个目录里的只可能是本地 dev 的产物，不该再进仓库。

### Fixed — 脚本的 dotenv 永远晚于 payload.config 执行

`scripts/` 下既有脚本都是先 `dotenvConfig()` 再 `import '../src/payload.config'`，
但 ESM 会把所有静态 import 提升到语句之前，于是 config 在 dotenv 跑之前就读了
`process.env.DATABASE_URI`，拿到 undefined，postgres adapter 回落到
`localhost:5432` 并报 `ECONNREFUSED`。新脚本改成 dotenv 之后再动态
`await import('../src/payload.config')`。既有脚本没动，但同样的坑还在。

---

## [1.9.1] — 2026-09-12

### Fixed — Automation 工具面板的三个残留问题

`VisaMonitorDashboard` 是 automation 类工具详情页唯一的渲染出口，但它被
v1.6.3 的本地化清扫整个漏掉了。

- **未登录状态下的登录按钮是隐形的。** 按钮写的是 `background: 'var(--accent)'`，
  而设计系统里根本没有 `--accent` 这个 token（只有 `--accent-primary` /
  `--accent-hover` / `--accent-subtle`）。未定义的自定义属性等于没写，于是
  白字落在透明底上。改用 `var(--accent-primary)`，并补上 `.ds-accent-btn`
  让它有 hover 态 —— 站内其他主按钮都有。
- **整个面板硬编码中文**，英文访客在 `/en/tools/<slug>` 上看到的是一屏中文：
  状态标签、metadata 字段名、"运行详情"、"暂无运行记录"、相对时间（"3m 前"），
  连 `toLocaleString('zh-CN')` 都是写死的。新增 `tools.dashboard` namespace
  （en/zh 各 32 键），时间格式改走 `useLocale()`。
  状态与 metadata 的标签沿用 `tools/[slug]/page.tsx` 已有的静态 map 写法 ——
  next-intl 的 key 必须可静态分析，不能 `t('runStatus.' + x)`。
  metadata 的 key 保持 snake_case，因为它们直接来自 Python 工具推送的 JSON。

### Fixed — Payload admin 的 tab 图标 404

`payload.config.ts` 的 `admin.meta.icons` 指向 `/favicon.svg`，但 `public/`
下没有这个文件 —— v1.6.2 补站点图标时加的是 Next metadata route
`src/app/icon.svg`（服务于 `/icon.svg`），admin 这处没跟上。改指 `/icon.svg`，
实测 200。

### Known gaps（记录，未动）

- **`/tools` 仍然是空的**，"第一个真实工具做什么"还没定，引擎跑空。
- **Roadmap 上"工具运行前接 ConfirmDialog"目前无处可接**：现在的 automation
  架构是**工具往站里推**（Python 脚本 → `POST /api/tools/[slug]/callback`，
  `x-cron-secret` 鉴权），站里没有任何"运行"触发入口，面板是纯只读的。
  要接确认弹窗，得先设计出站方向的触发通道。
- **两套登录混用**：面板用 NextAuth Google session 决定显不显示，
  但它拉的 `/api/tool-runs` 由 Payload 的 `access.read: Boolean(req.user)`
  把关 —— 那是 Payload admin session，不是同一套。Google 登录成功的人
  会看到面板骨架但拉不到数据。有真实 automation 工具之前不好验，先记在这里。

---

## [1.9.0] — 2026-09-12

### Fixed — 每个页面都在渲染两层 `<html>` / `<body>`

`src/app/layout.tsx` 是一个自己带 `<html><body>` 的根布局，而 `[locale]/layout.tsx`
和 `(payload)/layout.tsx`（Payload 的 `RootLayout`）各自也带一套。结果线上每个响应的
HTML 都长这样：

```html
<html>            <!-- src/app/layout.tsx，没有 lang -->
<body>
<html lang="en">  <!-- 真正的那层 -->
<body>
```

- **`/admin` 的 hydration 直接报错**：`In HTML, <body> cannot be a child of <html>` +
  `Hydration failed` + 两条 "mounting a new <html>/<body> while a previous one has not
  unmounted"。浏览器控制台 5 条 error。
- 输出的是**非法 HTML**。浏览器的解析器会把第二个 `<html>` 的属性合并到 documentElement
  上，所以 `lang` / Geist className 侥幸没丢；但不做这层合并的爬虫、阅读器、校验器
  看到的是一个**没有 `lang` 属性的文档**。

**修法：删掉 `src/app/layout.tsx`。** Next.js 的 multiple root layouts 本来就是这么用的 ——
`[locale]/layout.tsx` 给前台当根布局，`(payload)/layout.tsx` 给 admin 当根布局，
route handlers（`robots.ts` / `sitemap.ts` / `og` / `feed.xml` / `api`）不需要布局，
`not-found.tsx` 和 `global-error.tsx` 本来就各自带 `<html><body>`（它们当初就是照
无根布局的写法写的 —— 那个根布局是后加的，nesting 由此而来）。

验证：`/en` `/zh/tools` `/zh/about` `/en/blog` `/admin` 现在每页只有一个 `<html>`，
`lang` 正确；`/admin` 的 hydration error 全部消失；构建产物的路由表与修复前完全一致。

### Fixed — 博客列表页和详情页没有 `<main>` landmark

v1.8.0 加的 `.ds-skip-link` 指向 `#main`。`archive` / `category` / `tag` / `projects` /
`tools` / `about` / 首页都有 `<main id="main">`，**唯独站点最重要的两个页面
`blog/page.tsx` 和 `blog/[slug]/page.tsx` 没有** —— 跳转链接在这两个页面上跳空，
辅助技术也找不到主内容区。

- `blog/page.tsx`：最外层那个 `<div>` 其实是在重复 `blog/layout.tsx` 已经画好的页面外壳，
  直接换成 `<main id="main">`，与 `archive/page.tsx` 的写法对齐。
- `blog/[slug]/page.tsx`：`<main id="main">` 落在封面图**之后**的内容容器上，
  键盘用户跳过导航后直接落到正文，而不是落到一张装饰性大图上。

### Notes

- 开发时如果发现 `/blog` `/tools` `/projects` 一直停在骨架屏不动、DOM 里有两个
  `main#main`（一个 `aria-busy` 可见、一个内容藏在 `div#S:0[hidden]` 里）——
  这是**浏览器标签页不可见**导致的，不是站点 bug。React 的 `$RC` 揭示逻辑走
  `requestAnimationFrame`，标签页 hidden 时 rAF 不触发。前台打开即正常。

---

## [1.8.1] — 2026-09-12

### Security — 依赖安全升级（31 条公告 → 5 条，critical 2 → 0，high 13 → 0）

此前 `npm audit` 报 31 条，其中 2 条 critical、13 条 high。之前的 roadmap 把它记成
"Next.js 小版本升级"，严重低估了。

- **`next` 16.2.2 → 16.3.5**（critical）。受影响范围 `9.3.4-canary.0 - 16.3.2`。与本站直接相关的：
  多条 **Middleware / Proxy bypass in App Router**（CVSS 7.5–8.1，本站 `src/proxy.ts` 就是
  next-intl middleware）、**SSRF via WebSocket upgrades**（CVSS 8.6）、**Image Optimization API
  的 RCE（AVIF）与 DoS**（站点用 next/image + Vercel Blob）。Windows 主机的未认证 RCE（CVSS 9）
  对 Vercel/Linux 不适用。
- **`payload` 与全部 `@payloadcms/*` 3.81.0 → 3.89.0**（high）。含「已认证用户可重置**其他**账号
  锁定状态」的越权公告。**注意：Payload 子包 peer-depend 精确版本**（`peer payload@"3.89.0"`），
  整个家族必须锁步，因此 package.json 里这几项改为精确版本号而非 caret——用 caret 会导致
  npm ERESOLVE 解析失败。升级需删除 node_modules + package-lock.json 重新解析。
- **`sharp` 0.34.5 → 0.35.4**（high）。libvips / libheif 的 CVE-2026-33327 / 33328 / 35590 / 35591
  及 libheif 两条公告。
- **新增 `overrides: { "dompurify": "^3.4.15" }`**。Payload 传递依赖锁在 3.4.8，而 18 条 XSS 公告
  影响 `<=3.4.12`。这些 XSS 都在 admin 侧（富文本编辑器 + monaco），但**评论是用户提交内容且会
  在后台被管理员打开**，所以路径并非纯理论。等 Payload 自己升上去后可移除此 override。

### 剩余 5 条（均为构建期工具链，无上游修复）

`esbuild` / `@esbuild-kit/*` / `drizzle-kit` / `@payloadcms/db-postgres`(via drizzle-kit)。
esbuild 那条是众所周知的 dev-server CORS 问题，只影响 `esbuild serve` 开发模式；drizzle-kit
仅在跑 migration 时执行，不进生产运行时。

### 验证状态

`npx tsc --noEmit` 零报错；`i18n-check` 通过；`next build` 在无数据库环境下**编译全过**，
一路跑到 `generateStaticParams` 才因 ECONNREFUSED 停止——说明编译层面无 API 破坏。
**完整验证需要 Vercel preview 部署**（真实 DB）。preview 上务必检查：
1. `/admin` 能正常登录（Payload 跨 8 个 minor）
2. 富文本编辑器能正常打开与保存（dompurify override）
3. 媒体上传 / 缩略图生成（sharp 大版本 0.34 → 0.35）
4. 站点各页面正常渲染

## [1.8.0] — 2026-09-11

### Added — 错误边界、加载骨架与跳转链接

- **`src/app/[locale]/error.tsx`**（新建，160 行）：locale 级错误边界。此前任何 Server Component
  抛错都落到 Next.js 默认的白底报错页，完全脱离设计系统，且生产环境只显示一句 "Application error"。
  现在渲染 token 化的错误页，含 `reset()` 重试按钮和 `error.digest` 引用码（Vercel 日志里可直接搜到
  这串 digest 定位具体报错）。
- **`src/app/global-error.tsx`**（新建，78 行）：root layout 自身崩溃时的兜底。它必须自带
  `<html>`/`<body>`，且不能依赖 next-intl（provider 可能就是崩的那个），所以文案是硬编码英文——
  这是 Next.js 的约束，不是遗漏。
- **`src/app/[locale]/blog/loading.tsx` / `projects/loading.tsx` / `tools/loading.tsx`**（新建）：
  三个列表页都是 DB 查询驱动的，冷启动时此前是整页空白。现在走 `<PageSkeleton />`。
- **`src/components/PageSkeleton.tsx`**（新建，61 行）：卡片骨架屏，用 `.ds-skeleton` 的
  token 化微光动画，`prefers-reduced-motion` 下降级为静态。

### Added — 键盘可达性：跳到主内容

- **`src/app/[locale]/layout.tsx`**：body 内第一个可聚焦元素改为 `<a href="#main" class="ds-skip-link">`，
  平时 `translateY(-200%)` 移出视口，`:focus` 时滑下。键盘用户不必每页 Tab 穿过整条导航。
- **全部 8 个页面的 `<main>` 补 `id="main"`**：about / home / blog 各子页 / projects / tools。
- **`src/i18n/messages/*`**：新增 `common.skipToContent` 与 `error.*`（title / message / retry / reference）。

### 已知未验证项

跳转链接的**交互行为未能在本会话验证**——浏览器面板的合成 Tab 按键不驱动真实的顺序焦点导航
（activeElement 不动，页面自行恢复滚动位置），截图也返回全黑。生产环境 CSS 已静态核对：基础规则
在前、`:focus` 覆盖在后且优先级更高、`prefers-reduced-motion` 块只改 `transition` 不影响 transform。
**需要人工按一次 Tab 确认。**

---

## [1.7.0] — 2026-09-11

### Added — 弹窗与 toast 层（自建确认框 + sonner）

选型依据：实测 sweetalert2 打包后 20.6 KB gzip、sonner 14.7 KB，体积差距不足以成为理由；
真正的问题是 sweetalert2 自带 30 KB CSS 与一整套视觉语言（大阴影、居中大号彩色圆形图标、弹跳动画），
与 DESIGN.md 第一条"用亮度层叠做纵深，永不用 box-shadow"直接冲突，且它是命令式 DOM 注入而非
React 组件。Lazyweb 检索的 12 个暗色确认弹窗参考（Flora / Basedash / Okta / Calendly / Medium /
Bonsai 等）无一使用图标前置样式。结论：确认框自建，toast 买 sonner。

- **`src/components/ConfirmDialog.tsx`**（新建，228 行）：基于原生 `<dialog>` + `showModal()`，
  焦点陷阱、Esc 关闭、`::backdrop`、top-layer 层级全部由浏览器提供，永远不会和 sticky Navbar 或
  CommandPalette 打 z-index 官司。支持 `variant="danger"`（confirm 按钮用 `--status-error`）与
  `confirmPhrase`（需手打指定字符串才能确认，即 Basedash / Okta / Calendly / Medium 对不可逆操作
  的通用模式）。附 `useConfirm()` Promise 包装，调用处可写成 `if (await confirm({...}))`。
- **`src/components/Toaster.tsx`**（新建）：sonner `<Toaster />` 的 token 化封装，挂在 locale layout。
- **`src/app/globals.css`**：新增 `.ds-dialog` / `.ds-dialog-panel` / `.ds-dialog-confirm` / `.ds-input`
  与 `[data-sonner-toaster]` / `[data-sonner-toast]` 覆盖，两个 `@keyframes`（`ds-dialog-in` /
  `ds-backdrop-in`）遵循 DESIGN.md「不单独动画颜色，必须配合 transform 或 opacity」。

### Changed — CommentForm 迁移到设计系统；ShareButtons 改用 toast

- **`src/components/CommentForm.tsx`**：提交反馈此前是内联文本，改为 sonner toast。
- **`src/components/ShareButtons.tsx`**：复制链接的 2 秒内联状态改为 toast；`locale === 'zh' ? …` 硬编码
  三元换成 `blog.share` / `blog.copyLink` / `blog.copied` 三个 i18n key。
- **`src/i18n/messages/*`**：新增 `common.typeToConfirm`、`blog.share` / `copyLink` / `copied`。

### Fixed — Footer 重复渲染

v1.6.3 给两个 tools 页面补 `<Footer />` 时没注意到 `[locale]/layout.tsx` 已经全局渲染了一次，
导致 `/en/tools` 出现两个页脚。移除 tools 两页和 blog 详情页里的冗余 `<Footer />`（生产验证：
各页面 copyright 字符串均为 3 处，与其他页面一致）。

---

## [1.6.3] — 2026-09-11

### Changed — Tools 页面接入 i18n（此前是全站唯一没走 next-intl 的公开页面）

- **`src/i18n/messages/en.json` / `zh.json`**：新增 `tools` namespace（`title` / `subtitle` / `noTools` /
  `backToTools` / `comingSoon` / `automation` / `enableJs` / `status.{online,maintenance,offline}`）。
  键数 115 → 119，双语对齐。
- **`src/app/[locale]/tools/page.tsx`**：12 处 `isZh ? '中文' : 'English'` 硬编码三元全部清除；
  `STATUS_BADGE` 里混着中英文标签（`label: '维护中'` 在英文页也显示中文）拆成纯颜色的 `STATUS_COLOR`
  + 渲染时查 i18n 的 `STATUS_LABEL` 静态映射（遵守 i18n 规范"不动态拼接 key"）；`next/link` +
  手拼 `/${locale}/tools/...` 换成 `@/i18n/navigation` 的 `Link`（规范第 4 条）。
- **`src/app/[locale]/tools/[slug]/page.tsx`**：同上；两处 `<a href={\`/${locale}/tools\`}>`（面包屑 +
  返回链接）换成 i18n `Link`；`ScriptEmbed` 的 `<noscript>` 文案此前恒为英文，改为传入 `noScriptText`。
- 两个 tools 页面此前**都没有 `<Footer />`**（全站唯一），补上。

### Fixed — 首页技术栈描述与 About 标题未本地化

- **`src/app/[locale]/page.tsx`**：`TECH_STACK` 四项的 `description` 是硬编码英文，中文访客看到的是
  "ERP & financial data governance"。改为 `descriptionKey` + `home.techStack` namespace 静态映射。
- **`src/app/[locale]/about/page.tsx`**：`generateMetadata` 的 `title: 'About'` 写死，`/zh/about` 的
  浏览器标题也是英文。改用 `nav.about`。

### Added — sitemap 补齐 tools 路由

- **`src/app/sitemap.ts`**：静态条目加 `/tools`；新增 tool 详情页条目，查询条件与
  `[locale]/tools/page.tsx` 的列表过滤完全一致（`online` + `public` + `interactive`），
  避免 sitemap 里出现会 404 的地址。

### 验证方式

`npx tsc --noEmit` 零报错；`node scripts/i18n-check.mjs` 通过（119/119，0 僵尸 key）。
tools 页面的实际渲染需线上验证——本地无 DB 连接，该页依赖 payload 查询。

## [1.6.2] — 2026-09-11

### Fixed — 生产环境根级路由被 next-intl middleware 吞掉（SEO / RSS / OG 全线失效）

- **`src/proxy.ts`**：matcher 从 `'/((?!api|_next/static|_next/image|favicon.ico|admin).*)'` 改为
  `'/((?!api|admin|_next|_vercel|og|.*\\..*).*)'`。

  旧 matcher 只排除了 `_next/static` / `_next/image` / `favicon.ico`，于是所有根级路由都被 next-intl
  当成需要加语言前缀的页面路径，307 重定向到 `/en/<path>`——而那里没有任何路由，最终 404。线上实测：

  | 路径 | 修复前 | 修复后 |
  |------|--------|--------|
  | `/robots.txt`  | 307 → `/en/robots.txt` → 404  | 200（正确输出 Disallow 规则） |
  | `/sitemap.xml` | 307 → 404 | 200 |
  | `/feed.xml`    | 307 → 404（`<head>` 里的 RSS 链接全废） | 200 |
  | `/og?title=…`  | 307 → 404（所有社交分享缩略图全废） | 200，1200×630 PNG |

  也就是说 Google 从来没拿到过 sitemap、没读到过 robots 规则，发到微信 / Twitter / LinkedIn 的链接
  一直没有预览图——`sitemap.ts` / `robots.ts` / `feed.xml` / `og` 这些代码本身早就写好了，只是被
  middleware 拦在门外。v1.1.x 那次"把 resume.pdf 复制进 locale 目录来绕过 307 拦截"撞的是同一个
  根因，当时绕过去了没根治，现在 `public/en/` `public/zh/` 下的副本可以在确认无外链后清理。

  `.*\..*`（任何含点的路径）一并覆盖了 `/public` 下的静态资源，这是 next-intl 官方推荐写法；`og`
  单列是因为它没有扩展名。已验证 `/` → 307 `/en` 的语言重定向行为不受影响。

### Fixed — `/tools` 一发布工具就 500（Server Component 传事件处理器）

- **`src/app/[locale]/tools/page.tsx`**：工具卡片的 `<div>` 上挂了 `onMouseEnter` / `onMouseLeave` 来做
  hover 换色，但这是个 Server Component——React 无法序列化事件处理器，渲染即报
  "Event handlers cannot be passed to Client Component props"。目前页面能打开纯粹因为工具列表是空的、
  `tools.map()` 从未执行；**在 `/admin` 发布第一个工具的那一刻 `/tools` 就会 500**。
  改用 `globals.css` 里既有的 `.ds-card-hover`（注释写着 "safe in Server Components"，
  `HomeProjectCard` 已在用），hover 效果与过渡时长完全一致。顺手删掉未使用的 `getTranslations` import。

### Fixed — 页面标题重复品牌后缀

- `[locale]/layout.tsx` 的 `title.template` 是 `%s — Jack Deng`，但 6 个页面又手动拼了一遍，线上实测
  `/en/projects` → `Projects — Jack Deng — Jack Deng`、`/en/tools` 和 `/en/blog/archive` 同样。
  涉及 `projects/page.tsx`、`projects/[slug]/page.tsx`、`tools/page.tsx`、`tools/[slug]/page.tsx`、
  `blog/archive/page.tsx`、`blog/[slug]/page.tsx`、`blog/category/[slug]/page.tsx`、
  `blog/tag/[slug]/page.tsx`——页面 `title` 交给 template，`openGraph.title` 保留完整品牌（Next.js 不会
  把 template 套到 openGraph 上）。
- **`src/app/[locale]/page.tsx`**：反过来的问题——`title.template` **不作用于定义它的同一路由段**，
  所以首页标题一直是裸的 `Senior Software Engineer | Backend & Data Systems`，SERP 里不带人名。
  改为显式 `Jack Deng — {t('title')}`。

### Added — 站点图标（此前完全缺失，`/favicon.ico` 404）

- **`src/app/icon.svg`**：JD 字母组合标，配色取设计 token 的 `--accent-primary` → `--accent-hover`
  (`#5e6ad2` → `#7170ff`) 渐变。字形用 path 绘制而非 `<text>`，避免依赖光栅化器 / 浏览器的可用字体。
- **`src/app/favicon.ico`**（32×32）+ **`src/app/apple-icon.png`**（180×180）：由同一 SVG 用 sharp 光栅化。
  `.ico` 走 Vista PNG-in-ICO 容器，`file(1)` 校验通过；保留 `favicon.ico` 是为了那些硬编码该路径的
  爬虫与 RSS 阅读器。三个文件让 Next.js 自动注入 `icon` / `apple-touch-icon` link 标签（已验证）。

### Security — Projects slug 规范化

- **`src/collections/Projects.ts`**：`slug` 是自由文本且**完全没有**清洗 hook（Blogs / Categories / Tags /
  Tools 都有）。新增 `beforeValidate` 把输入规范化到 `[a-z0-9-]`。手打一个带点的 slug（如
  `next.js-hub`）会让该 URL 落进上面 matcher 的 `.*\..*` 排除区间，导致不带语言前缀的
  `/projects/next.js-hub` 404 而不是 307 跳转。现有 5 个项目的 slug 均无点号，无数据影响。

### Removed — 入库的垃圾文件

- `git rm --cached` 掉 `.DS_Store`、`public/.DS_Store`、`tsconfig.tsbuildinfo`（657 KB 的 TS 增量编译缓存），
  并在 `.gitignore` 补上 `.DS_Store` / `**/.DS_Store` / `*.tsbuildinfo`。

### 验证方式

`npx tsc --noEmit` 零报错；`node scripts/i18n-check.mjs` 通过（115/115 键对齐）；本地 `next dev` 实测
`/robots.txt` `/favicon.ico` `/icon.svg` `/apple-icon.png` `/og?title=…` `/resume.pdf` 均 200，
`/` 仍 307 → `/en`，`/sitemap.xml` `/feed.xml` 已进入自己的 handler（本地无 DB 故 500，不再是 307）。
`/tools` 的修复由类型检查 + "Server Component 内已无事件处理器" 全量扫描确认，**未**用真实工具数据渲染验证。

## [1.6.1] — 2026-05-25

### Changed — Payload Admin UX P1：dateFormat + 状态 emoji + Tag 调色板提示

- **`src/payload.config.ts`**：`admin.dateFormat` 设为 `yyyy-MM-dd HH:mm`（之前是英文 locale 默认），`admin.meta.titleSuffix` 设 ` — Jack Deng Admin` 让浏览器 tab 一眼可辨。
- **`src/collections/Blogs.ts`**：`status` option labels 加 emoji（📝 草稿 / ✅ 已发布），列表视图一眼区分。
- **`src/collections/Projects.ts`**：同上，🟢 进行中 / 🔵 已完成 / 🟠 挂起。
- **`src/collections/Tags.ts`**：`color` 字段描述补充推荐 7 色色板（蓝/绿/黄/红/紫/粉/青），不需要每次去查 hex 值。

### 说明 — 评论批量审核

Payload 3.x 列表视图已**原生支持 bulk-edit**：勾选多行 → 顶部出现 "Edit" 按钮 → 同时批量改 `status` 字段。计划里的自定义 BulkCommentActions 组件因此不必要，跳过。

---

## [1.6.0] — 2026-05-25

### Changed — Payload Admin UX P0：分组 + 列表搜索 + SEO 侧栏 + 双语提示

- **`src/collections/*.ts`**（全部 9 个 collection）：加 `admin.group`，侧边栏从平铺 9 项变成 4 个分组——内容（Blogs / Categories / Tags / Comments）/ 作品（Projects / Media）/ 工具（Tools / ToolRuns）/ 系统（Users）。
- **`src/collections/Blogs.ts`**：
  - 加 `listSearchableFields: ['title', 'excerpt', 'slug']`——列表搜索框可即时过滤标题/摘要/路径
  - SEO group 加 `admin.position: 'sidebar'`——以前埋在长表单底部，现在右侧 sticky 视野内
  - localized 字段（title / excerpt / content）加 `🌐 多语言字段` 描述，提醒切换顶部 Language 后分别填写
- **`src/collections/Categories.ts` / `Tags.ts` / `Comments.ts` / `Tools.ts` / `ToolRuns.ts` / `Media.ts`**：加 `listSearchableFields` 提升搜索体验
- **`src/collections/Media.ts`**：补充 `admin.useAsTitle`、`defaultColumns`、上传转 WebP 的耗时与尺寸说明
- **`src/collections/Projects.ts`**：加 `defaultColumns` 和 `listSearchableFields`

---

## [1.5.0] — 2026-05-25

### Added — Projects 集合双语化

- **`src/collections/Projects.ts`**：`name` / `shortDescription` / `longDescription` 三个字段加 `localized: true`，同时加 `🌐 多语言字段` 提示，编辑者切换顶部 Language 后可分别填写各语言版本。
- **`src/migrations/20260525_000001_add_projects_localization.ts`**：新建 migration，创建 `projects_locales` 表，把现有 5 个项目的英文内容拷贝到 `_locale='zh'` 槽（defaultLocale 是 zh），最后从 `projects` 主表移除原 3 列。FK + unique index 与 `blogs_locales` 同模式。
- **`src/migrations/index.ts`**：注册新迁移。
- **`scripts/snapshot-projects.ts`** / **`scripts/apply-projects-localization.ts`** / **`scripts/verify-migration.ts`**：辅助脚本。snapshot 用原生 pg 直连导出 projects 表（Payload init 在 Supabase pooler 上总卡住，原生 pg ~2s）；apply 也走 pg 跑原始 SQL + 写入 `payload_migrations` 表（Payload CLI 在本地环境一样卡）。verify 检查表结构 + locale 分布。
- **`.gitignore`**：新增 `backups/` 排除规则。

### Operations log（已执行）

1. ✓ Supabase 编程式 snapshot：`backups/projects_2026-05-26T03-21-48-524Z.json`（5 行数据 + 富文本完整）
2. ✓ Migration 应用：`20260525_000001_add_projects_localization` 已 commit 到生产
3. ✓ 校验：`projects` 表 -3 列；`projects_locales` 表 +5 行（zh 槽）；`payload_migrations` 含新条目
4. ⚠️ **遗留**：5 个项目的英文内容当前在 zh 槽，需登陆 https://www.jackdeng.cc/admin/collections/projects 把每个项目的 zh 字段替换为中文版本，并在 en 槽补充英文版本

---

## [1.4.3] — 2026-05-25

### Added — 导航栏新增 Projects 入口；首页 hero 项目卡片可点击跳转

- **`src/components/Navbar.tsx`**：`NAV_LINKS` 数组顶部新增 `/projects`（放第一位，portfolio 站项目入口比博客优先级更高）。桌面端 + 移动端抽屉菜单都自动渲染。
- **`src/i18n/messages/en.json` / `zh.json`**：`nav` namespace 新增 `projects` 键（"Projects" / "项目"）。i18n-check 通过，键数对齐 109/109。
- **`src/app/[locale]/page.tsx`**：右上角两张倾斜的 hero 浮动项目卡片由 `<div>` 改为 `<Link>`；href 优先 `/projects/${slug}`，无 slug 时回退到 `/projects` 列表页。复用 `ds-card-hover` class 获得 hover 效果。

---

## [1.4.2] — 2026-05-25

### Fixed — Sidebar 跨语言缓存串数据

- **`src/lib/sidebarData.ts`**：`unstable_cache` 包装的 `getCachedSidebarBase` 之前无 locale 入参，en / zh 用户在 1 小时缓存窗口内共用同一份数据；近期文章 `title` 是 localized 字段，导致语言不匹配。改为 `(locale: 'en' | 'zh') => ...`，locale 作为函数参数自动并入缓存键；同时给所有 `payload.find` 加 `locale` 参数。
- **`src/app/[locale]/blog/page.tsx` / `archive/page.tsx` / `category/[slug]/page.tsx` / `[slug]/page.tsx` / `tag/[slug]/page.tsx`**：5 个调用点全部改为 `buildSidebarData({ locale: locale as any, ... })`。

### Changed — sitemap 性能小调整

- **`src/app/sitemap.ts`**：blog 查询 `limit: 1000 → 200`。个人站规模远小于 1000，降低每日 sitemap 重新生成的 DB 负载与函数内存。`select` 投影已存在不变。

### Added — 数据库测试博客清理脚本

- **`scripts/cleanup-blogs.ts`**：新增一次性清理工具，通过 Payload Local API **先删 comments 再删 blogs**（comments.post_id 是 NOT NULL，FK ON DELETE SET NULL 会冲突，必须先删子表）。运行方式：`npx tsx --env-file=.env scripts/cleanup-blogs.ts`（`--env-file` 是必须的——ESM import 提升导致 dotenv 在 payload.config import 后才执行）。`scripts/seed.ts` 保留不动，供未来空环境复现。

---

## [1.4.1] — 2026-04-14

### Added — 博客文章社交分享按钮

- **`src/components/ShareButtons.tsx`**：新增 Twitter/X、LinkedIn、复制链接三个分享按钮，渲染在文章正文结束后、返回列表链接之前。复制成功后显示 2 秒 "已复制！/ Copied!" 状态反馈，支持 zh/en 双语 label。
- **`src/app/[locale]/blog/[slug]/page.tsx`**：引入 `ShareButtons` 并传入文章 `url`、`title`、`locale`。

---

## [1.4.0] — 2026-04-14

### Added — 博客阅读体验增强（TOC + 阅读进度条）

- **`src/lib/extractHeadings.ts`**：新增服务端工具函数，解析 Payload Lexical JSON 提取标题列表（含去重 slug 化 `id`，支持 CJK 字符）。
- **`src/components/TableOfContents.tsx`**：新增客户端目录组件，使用 `IntersectionObserver` 高亮当前可见标题；`sticky` 定位跟随滚动；标题少于 2 个时自动隐藏。
- **`src/components/ReadingProgress.tsx`**：新增客户端阅读进度条，固定在视口顶部，随用户滚动从 0% 填充至 100%，颜色跟随 `--accent-primary` CSS 变量。

### Changed

- **`src/components/LexicalRenderer.tsx`**：新增 `withHeadingIds` prop；启用时使用自定义 `JSXConvertersFunction` 在每个标题节点注入 slug 化的 `id` 属性，与 TOC 锚链接对应。
- **`src/app/[locale]/blog/[slug]/page.tsx`**：集成 `ReadingProgress`（页面顶部进度条）、`extractHeadings`（服务端提取标题）、`TableOfContents`（右侧边栏首位，sticky 定位）；`LexicalRenderer` 启用 `withHeadingIds`。

---

## [1.3.1] — 2026-04-14

### Fixed — Projects 详情页 500 错误（DYNAMIC_SERVER_USAGE）

- **`src/app/[locale]/projects/[slug]/page.tsx`**：移除 `generateStaticParams()` 及 `revalidate = 3600`，改为 `export const dynamic = 'force-dynamic'` + `revalidate = 0`。根因：项目详情页在 Vercel build 时 `generateStaticParams()` 返回 0 条路径（种子数据在 build 之后写入），页面被构建为纯静态（`●`），当实际 slug 请求到来时 Next.js 尝试动态 fallback 渲染，触发 `DYNAMIC_SERVER_USAGE` digest 错误返回 500。改为全动态渲染后所有 `/projects/[slug]` 路径正常响应。

---

## [1.3.0] — 2026-04-13

### Added — Projects 详情页系统

- **`src/collections/Projects.ts`**：新增 `slug`（唯一路径标识）、`techStack`（数组）、`githubLink`、`coverImage` 四个字段，支持项目详情页展示。
- **`src/migrations/20260413_000001_add_projects_slug.ts`**：DB Migration，为 `projects` 表添加 `slug`、`github_link`、`cover_image_id` 列及唯一索引；创建 `projects_tech_stack` 关联表。
- **`src/app/[locale]/projects/page.tsx`**：新增 `/projects` 列表页，网格布局展示所有项目，含状态徽章、技术栈标签、详情页链接。
- **`src/app/[locale]/projects/[slug]/page.tsx`**：新增 `/projects/[slug]` 详情页，含封面图、Logo、技术栈、富文本描述、Live Demo / GitHub 按钮、相关项目推荐、JSON-LD schema、SEO metadata。
- **`src/i18n/messages/en.json` / `zh.json`**：新增 `projects` namespace（8 个翻译 key）。

### Changed

- **`src/app/[locale]/page.tsx`**：首页 `ProjectCard` 升级——卡片整体可点击并链接至 `/projects/[slug]`；显示技术栈标签；新增"Projects →"查看全部链接。
- **`src/app/sitemap.ts`**：sitemap 加入 `/projects` 列表页及各项目详情页路由。

---

## [1.2.7] — 2026-04-13

### Fixed — Admin 后台崩溃（hydration error #418）

- **`AdminHeaderSettings`**：将 `(i18n as any).changeLanguage()` 改为 Payload 原生的 `switchLanguage()`。Payload 的 `i18n` 对象不是 i18next 实例，不含 `changeLanguage` 方法，调用时抛出 `TypeError: c.changeLanguage is not a function`，导致 React hydration error #418，后台白屏 / 无法打开。使用 `useTranslation()` 返回的 `switchLanguage` 函数（设置 cookie + `router.refresh()`）替代。

---

## [1.2.6] — 2026-04-13

### Changed — Admin 语言控件统一为单一入口

- **`AdminHeaderSettings`**：删除自定义 `中|EN` 胶囊按钮；改为监听 Payload 原生 locale 变化（`useLocale()`），自动同步 admin UI 语言（`i18n.changeLanguage()`），切一次等于两者同步。设置齿轮只剩主题 / 账户 / 访问前台。
- **`payload.config.ts`**：覆盖 `general.locale` 翻译，header 显示"语言 ∨"（zh）/ "Language ∨"（en），替代原本不直观的"Locale / 语言环境"。`defaultLocale` 由 `en` 改为 `zh`，与中文作者习惯一致。

---

## [1.2.5] — 2026-04-13

### Changed — Admin header 语言切换重构

- 将界面语言切换从设置齿轮内移至 header 常驻胶囊按钮 `中 | EN`，当前语言高亮，与原生 `Locale` 下拉框并排，两个语言控件位置统一。
- 设置齿轮简化为仅含：主题切换、账户设置、访问前台。

---

## [1.2.4] — 2026-04-11

### Fixed — Admin 后台子页面全白 + 设置 UI 文案修正

- **数据库迁移 `20260411_000001_add_tool_runs_rels`**：`20260410_021800` 手动创建 `tool_runs` 表时漏加 `tool_runs_id` 到 `payload_locked_documents_rels`。Payload 打开任意 collection 详情页（`/admin/collections/X/:id`）时都会查这张关系表做文档锁定检查，缺列导致 SQL 报错，所有详情页白屏。新迁移添加该列、外键约束与索引，部署后自动执行。
- **`AdminHeaderSettings.tsx`**：
  - 移除冗余的"内容语言"按钮（Payload 原生 header 已有 `Locale` 下拉框）。
  - 修正所有标签三元运算符方向错误（`isZh ? 英文 : 中文` → `isZh ? 中文 : 英文`），中文 UI 下不再错误显示英文标签。
  - Language 按钮右侧改为显示目标语言 `EN →` / `中文 →`，语义更清晰。
  - 移除未使用的 `useLocale`、`useRouter`、`usePathname`、`useSearchParams` import。
- **`AdminLogo.tsx`**：将 "Jack Deng" 文字颜色从硬编码 `#ededed`（浅色主题下不可见）改为 `var(--theme-elevation-1000)`，自适应深色/浅色主题。

---

## [1.2.3] — 2026-04-10

### Added — Visa Monitor 前台 Dashboard + Admin detail 展开

- **`VisaMonitorDashboard`** 新组件：前台私有工具页，NextAuth 鉴权保护（未登录显示锁屏 + Google 登录按钮）。展示：状态 header（运行中脉冲动画）、最新 metadata 卡片、重要事件摘要、完整运行记录列表，点击任意行展开 `detail` 日志 + 结构化 metadata。每 30 秒自动刷新。
- **`tools/[slug]/page.tsx`** 更新：automation 工具不再 404，渲染 `VisaMonitorDashboard`；public interactive 工具保持 iframe/script/builtin 嵌入逻辑。
- **`VisaMonitorPanel`** 更新（Admin 版）：补充 `detail` 字段，列表行点击展开，显示 metadata 卡片 + detail 日志文本。

---

## [1.2.2] — 2026-04-10

### Fixed — 添加 next-intl middleware 修复 admin 登录跳转

- 新建 `src/middleware.ts`，配置 next-intl locale 路由拦截，matcher 排除 `/admin`、`/api` 和静态文件。
- 修复：未登录访问 `/admin/tools/create` 返回 404 → 现在正确跳转 `/admin/login`。

---

## [1.2.1] — 2026-04-10

### Added — Tools 前台页面（列表 + 详情）

- **`/[locale]/tools`**: 工具箱列表页，从 Payload 查询 `status=online, accessControl=public, toolType=interactive` 的工具，以卡片网格展示（icon emoji、名称、描述、状态徽章）。
- **`/[locale]/tools/[slug]`**: 工具详情页，支持三种嵌入方式：
  - `iframe`: 将 `embedUrl` 以全宽 iframe 渲染（700px 高），适合独立部署的外部工具。
  - `script`: Web Component / 脚本嵌入，注入 `<script>` 标签并挂载到容器。
  - `builtin` / 无 embedUrl: 显示"建设中"占位页面。
- 非公开工具（automation / private / offline）访问详情页时返回 404。
- 包含面包屑导航、SEO metadata、返回链接，与全站设计语言一致。

---

## [1.2.0] — 2026-04-10

### Added — Phase 8: Automation Tool 基础框架（Visa Monitor 接收侧）

**架构决策**: 小工具（public interactive）独立 repo + iframe/script 微服务嵌入；自动化工具（private automation）后台持久运行，通过 callback API 将状态写入 Payload。

- **ToolRuns 集合**: 新建运行记录表，存储每次工具执行的状态、摘要、详情和元数据（如找到的签证日期）。
- **Tools schema 重构**: 新增 `toolType`（interactive/automation）、`embedUrl`、`embedType`、`cronSchedule`、`config`、`lastRunAt`、`lastRunStatus`、`notifyWebhook`、`icon` 字段；删除无意义的 `apiRoute` 字段。
- **Callback API**: 新建 `POST /api/tools/[slug]/callback`，通过 `x-cron-secret` 鉴权，接收 Python 脚本推送的运行状态，写入 ToolRuns 并更新 Tool 最后运行状态，找到名额时自动转发到 `notifyWebhook`。
- **VisaMonitorPanel 组件**: Admin 后台签证监控面板，展示最新运行状态、元数据卡片、历史记录列表，每 30 秒自动刷新。
- **数据库迁移**: `20260410_021800` 创建 `tool_runs` 表并更新 `tools` 表字段。

---

## [1.1.14] — 2026-04-10

### Added — Taxonomy seed: full-stack engineer edition

- **6 categories**: Frontend / Backend / Database / Algorithms / DevOps & Tools / Career & Thoughts
- **20 tags**: 编程语言（JS/TS/Python/SQL/Go）+ 前端框架 + 后端/数据库 + 算法细分（Data Structures / Dynamic Programming / LeetCode）+ 工具链 + 集成
- 新增 `src/scripts/seed-taxonomy.ts` 与 `verify-taxonomy.ts` 脚本，支持清空重建与验证。

---

## [1.1.13] — 2026-04-10

### Added — Admin 自定义 Logo

- 新建 `AdminLogo.tsx`，包含两个组件：`AdminLogo`（侧边栏展开时显示 JD 徽标 + "Jack Deng" 文字）和 `AdminIcon`（折叠时显示 JD 方形徽标）。
- 通过 `admin.components.graphics.Logo/Icon` 注册，替换 Payload 默认 logo。
- 设计：蓝紫渐变（`#3b82f6 → #6366f1`）圆角方块 + 白色 JD 字样，与前台 accent 色系一致。

---

## [1.1.12] — 2026-04-10

### Removed — 清理无效 2FA 字段与 no-op email adapter

- **删除 MFA 字段**: 移除 `Users` 集合中 `mfaEnabled`、`mfaSecret`、`emailMfaEnabled` 三个无实际作用的字段及相关 `beforeLogin` hook 占位逻辑。
- **数据库迁移**: 生成 `20260410_004448.ts`，执行后 DROP `users` 表中对应三列。
- **No-op email adapter**: 添加最简 email adapter 函数满足 Payload 3.x 要求（CLI migrate 需要），不发送任何邮件。

---

## [1.1.11] — 2026-04-09

### Added — Admin 侧边栏 UI 语言切换器

- 新建 `AdminLangSwitcher.tsx`，通过 Payload `useTranslation` hook 读取当前界面语言并支持一键切换中文/英文，注入到侧边栏 `afterNavLinks`。
- 现在后台有两个独立切换器：侧边栏的"界面语言"（UI 文字）+ 右上角"Locale"（内容编辑语言），互不干扰。

---

## [1.1.10] — 2026-04-09

### Fixed — Admin UI 默认语言改为中文

- 将 `payload.config.ts` 的 `i18n.fallbackLanguage` 从 `en` 改为 `zh`，Admin 界面默认显示中文。
- 说明：右上角 "Locale" 下拉是内容语言（编辑哪个语言版本的内容），UI 界面语言通过 Account → Language 或此处 fallbackLanguage 控制，两者独立。

---

## [1.1.9] — 2026-04-09

### Added — 动态 OG 图（社交分享预览图）

- **OG 图生成路由**: 新建 `src/app/og/route.tsx`（Edge Runtime），接受 `?title=` 和 `?type=blog|default` 参数，使用 `next/og` `ImageResponse` 动态生成 1200×630 暗色风格预览图，包含标题、蓝色 accent 线、作者头像和域名。
- **博客详情页**: `generateMetadata` 新增 `openGraph.images` 和 `twitter.card` 字段。有手动上传 OG 图时使用上传图，否则自动指向 `/og?title=<标题>&type=blog`。
- **全站默认 OG**: `[locale]/layout.tsx` 的 `metadata` 新增默认 `openGraph.images` 和 `twitter` 配置，指向 `/og?title=Jack+Deng`。

---

## [1.1.8] — 2026-04-09

### Added — RSS Feed

- **RSS 路由**: 新建 `src/app/feed.xml/route.ts`，支持 `?locale=en|zh` 参数，查询最新 20 篇已发布博客，返回标准 RSS 2.0 XML，24h 缓存。
- **Footer RSS 链接**: Footer 导航栏新增 "RSS" 链接，自动跟随当前语言（`/feed.xml?locale=en` 或 `zh`）。
- **Autodiscovery**: 在 `[locale]/layout.tsx` 的 `<head>` 注入两个 `<link rel="alternate">` 标签，RSS 阅读器可自动发现订阅源。

---

## [1.1.7] — 2026-04-09

### Added — 前后台互通导航链接

- **前台 Footer → Admin**: 在 `Footer.tsx` 导航栏右侧新增低调的 "Admin" 链接（`--text-tertiary` 颜色），直接跳转 `/admin`。
- **后台 Admin → 前台**: 新建 `AdminViewSiteLink.tsx` 组件，通过 Payload `afterNavLinks` 注入侧边栏底部，显示带外链图标的 "View Site" 按钮，新窗口打开 `jackdeng.cc`。

---

## [1.1.6] — 2026-04-09

### Fixed — 登录页 UI 优化与安全加固

- **GoogleLoginButton 重设计**: 按钮适配 Payload Admin 暗色主题（`rgba` 半透明背景），修复 OR 分隔线使用 `var(--bg-base)` 在 Admin 环境中不生效的问题；新增 hover 态、loading 动画（旋转圈）与禁用态。
- **移除 autoLogin**: 删除 `payload.config.ts` 中的 `autoLogin`（`dev@payloadcms.com / test`），消除生产环境凭证预填安全隐患。
- **双语验证**: 确认全部 8 个 Collection（Blogs/Categories/Comments/Tags/Projects/Tools/Media/Users）均已配置 `en`/`zh` 双语 labels，Admin i18n 切换正常。

---

## [1.1.5] — 2026-04-09

### Fixed — 移除无效的邮箱验证配置，修复构建类型错误

- **构建错误修复**: 删除 `payload.config.ts` 中的 `email.transportOptions` 配置块。Payload CMS 3.0 的 `EmailAdapter` 类型不包含 `transportOptions` 属性，导致 TypeScript 编译失败。
- **邮箱验证移除**: 删除 `src/collections/Users.ts` 中的 `verify: true`。
  - **决策依据**: 站点仅通过 Google OAuth 登录（白名单限制为 `dj3013158@gmail.com`），Google 已在 OAuth 流程中完成邮箱归属验证，Payload 原生邮箱验证对此场景无意义且依赖未配置的 SMTP 服务。

---

## [1.1.4] — 2026-04-09

### Added — 身份验证升级：Google OAuth 集成与安全加固

- **Google 登录集成**: 
  - 引入了 `next-auth` 框架，在后台登录页面新增了 **"Sign in with Google"** 按钮。
  - 实现了基于 OAuth 2.0 的第三方身份验证流程，简化了管理员登录体验。
- **安全白名单 (Email Whitelisting)**:
  - 在 `signIn` 回调中实施了严格的准入控制：**仅允许** `dj3013158@gmail.com` 登录或自动注册后台。
  - 拦截并记录所有非白名单账号的登录尝试，防止未授权访问。
- **邮箱验证功能**:
  - 在 `Users` 集合中开启了 `verify: true` 选项，为原生账号登录增加了邮箱激活环节。
  - 在 `payload.config.ts` 中集成了标准 SMTP 配置接口，支持通过环境变量（`SMTP_HOST`, `SMTP_USER` 等）动态配置邮件服务。
- **移动端访问优化 (UI/UX)**:
  - **响应式导航**: 为移动端新增了带毛玻璃效果的汉堡菜单（Hamburger Menu）。
  - **Hero 区域调整**: 优化了手机端的间距，并将 CTA 按钮（Blog/About）调整为全宽触摸友好布局。
- **后台国际化完善**:
  - 开启了 `Projects`, `Categories`, `Tags`, `Tools` 等集合的字段级多语言支持（`localized: true`）。
  - 优化了管理后台的列表列展示，`Users` 列表现在优先显示姓名并展示 2FA 状态。

---

## [1.1.3] — 2026-04-09

### Fixed — 后台管理登录报错：修复缺失的 MFA 数据库列

- **数据库迁移 (Migration)**: 针对生产环境报错 `column users.mfa_enabled does not exist`，创建并执行了新的迁移文件 `20260409_204519_add_mfa_fields.ts`。
- **Schema 同步**: 在 `users` 表中补齐了以下缺失字段：
  - `mfa_enabled`: 存储 TOTP 开启状态。
  - `mfa_secret`: 存储 TOTP 密钥。
  - `email_mfa_enabled`: 存储邮件验证开启状态。
- **Git 同步**: 迁移文件及更新后的 `payload-types.ts` 已同步推送到远程仓库，触发生产环境自动部署修复。

---

## [1.1.2] — 2026-04-09

### Fixed — Payload CMS 3.0 类型错误修复与构建恢复

- **Collection 配置修复**: 修复了所有 Collection (Blogs, Categories, Comments, Tags, Projects, Tools, Media, Users) 中 `labels` 配置项位置错误的问题。在 Payload CMS 3.0 中，`labels` 必须位于根层级，而非 `admin` 内部。
- **字段验证修复**: 
  - 修复了 `Blogs` 和 `Tags` 集合中 `validate` 函数的返回类型。Payload 要求验证失败时返回字符串而非对象，已统一修改为返回英文错误信息字符串。
- **代码清理**: 
  - 删除了 `Users` 集合中未使用的 `otplib` 引用，解决了因 `otplib` 版本升级导致的导出成员不匹配问题。
- **构建成功**: 经过上述修复，项目已能成功通过 `npm run build` 和 `npx tsc --noEmit` 类型检查。

---

## [1.1.1] — 2026-04-09

### Fixed — 后台管理界面 (Admin UI) 国际化翻译修复

- **Collection 标签双语化**: 为所有核心集合（Blogs, Categories, Comments, Tags, Projects, Tools, Media, Users）添加了 `admin.labels` 配置，支持中英文双语显示。
- **字段标签双语化**:
  - 修复了所有 Collection 字段的 `label` 为对象格式，支持 `en` 和 `zh`（例如 `label: { en: 'Name', zh: '姓名' }`）。
  - 为 `Users` 集合中新加的 MFA 相关字段（Enable 2FA, Enable Email 2FA）添加了对应的中文翻译（启用 2FA (TOTP), 启用邮件 2FA）。
- **描述与验证消息双语化**:
  - 将所有字段的 `admin.description` 修改为双语支持。
  - 将 `Tags` 集合中的颜色校验错误消息修改为双语支持。
- **核心配置引用**: 确保了 Payload CMS 正确引用 `payload.config.ts` 中的 `i18n` 配置，使得后台侧边栏和列表页表头能根据语言切换正确显示。

---

## [1.1.0] — 2026-04-09

### Added — 安全加固：双重验证 (2FA/MFA) 集成

- **MFA 核心集成**: 在 `Users` 集合中启用了基于 TOTP (Time-based One-Time Password) 的双重验证，遵循 Payload CMS 3.0 最佳实践。
- **验证方式支持**:
  - **TOTP**: 支持 Google Authenticator / Microsoft Authenticator / Auth 等令牌应用。
  - **Email 2FA**: 为用户预留了 `emailMfaEnabled` 字段，支持后续扩展邮箱验证码逻辑。
- **兼容性保障**: 
  - **Cloudflare Turnstile**: 保持了与现有 Turnstile 验证逻辑的兼容性。Turnstile 作为 L1 (人机验证) 在登录前触发，MFA 作为 L2 (身份验证) 在登录凭证正确后触发。
  - **Admin UI**: 在用户个人资料页面的侧边栏新增了 "Enable 2FA (TOTP)" 和 "Enable Email 2FA" 控制开关。
- **技术实现**:
  - 安装并集成了 `otplib` 和 `qrcode` 用于 TOTP 密钥生成与验证。
  - 重构了 `src/collections/Users.ts`，将原本在 `payload.config.ts` 中的内联用户配置迁移至独立文件，提高了代码的可维护性。
  - 在 `src/payload.config.ts` 中通过 `mfa: true` 开启了 Payload 内置的 MFA 支持（需配合后续 UI 配置）。

---

## [1.0.0-rc] — 2026-04-09

### Added — Week 2–3 v1.0 冲刺功能（P0–P2 全线完成）

#### 设计系统对齐 (P0)
- **Blog 子页视觉统一**: `archive` / `category/[slug]` / `tag/[slug]` 页面全部迁移至 CSS token inline style，消除 `bg-zinc-*` / `text-zinc-*` / `text-blue-*` 等旧 Tailwind 类
- **CategoryBadge**: 替换 zinc hardcode → `var(--bg-elevated)` / `var(--text-tertiary)` / `var(--border-default)`
- **LexicalRenderer**: `prose prose-zinc dark:prose-invert` → `prose prose-ds max-w-none`；新增 `.prose-ds` utility 覆盖全部 `--tw-prose-*` 变量指向 design token
- **自定义 404**: 新建 `src/app/[locale]/not-found.tsx`（含 Navbar + i18n + accent CTA）与根级 `src/app/not-found.tsx` 兜底
- **CommandPalette**: 20+ 处 zinc className → CSS token inline style；`fetchResults` 追加 `&locale=${locale}`，修复中文模式下搜索结果错语言问题

#### SEO 基础设施 (P1)
- **Sitemap**: 新建 `src/app/sitemap.ts`，动态查询已发布博客 / 分类 / 标签，为 `en` + `zh` 各生成条目并附 `alternates.languages` hreflang，`revalidate = 86400`
- **Robots**: 新建 `src/app/robots.ts`，`Disallow: /admin /admin/ /api/`，指向 `/sitemap.xml`
- **Canonical / hreflang**: 首页、博客列表、博客详情、About 页 `generateMetadata` 全部注入 `alternates.canonical` + `alternates.languages`
- **JSON-LD 结构化数据**: 博客详情页注入 `BlogPosting`（含 `mainEntityOfPage`）+ `BreadcrumbList` 两个 `<script type="application/ld+json">` 块

#### 阅读体验 (P1)
- **Reading time**: 新建 `src/lib/readingTime.ts`，递归遍历 Lexical JSON tree 统计词数 ÷ 200 wpm；BlogCard + 博客详情页均展示 `{n} min read` / `{n} 分钟阅读`
- **Blog 列表分页**: 新建 `src/components/Pagination.tsx`（智能省略号算法，active/disabled/hover 完整状态）；`blog/page.tsx` / `category/[slug]` / `tag/[slug]` 全部接入，统一 12 条/页

#### 代码质量 (P2)
- **Footer 统一**: 新建 `src/components/Footer.tsx`（async Server Component，含双语 nav 链接 + copyright + builtWith），替换首页 / About / blog layout / blog detail 四处冗余内联代码
- **Layout 工具类**: `globals.css` 新增 `.ds-container` / `.ds-section-padding` / `.ds-pagination-item` / `.ds-page-btn`，减少重复 inline style
- **日期格式标准化**: 新建 `src/lib/formatDate.ts`，locale 参数驱动 `en-US` / `zh-CN`；BlogCard / Sidebar / archive / blog detail 等六处硬编码 `'en-US'` 全部替换

### Fixed
- **Vercel Blob private store 报错**: 旧 Blob store 类型为 private，`vercelBlobStorage` 插件默认 public access 导致上传失败；重建 public store 并更新 `BLOB_READ_WRITE_TOKEN`
- **Media URL 404**: 旧 deployment 未读取新 token，图片保存为 `/api/media/file/xxx` 路径（本地路径，Serverless 下 404）；重新部署后 URL 正确写入 Blob CDN

---

## [0.9.5] — 2026-04-08

### Added
- **Production Database Migration**: Ran `npx payload migrate` against the production Supabase PostgreSQL database to sync Schema changes and create `blogs_locales` tables.
- **Data Seeding**: Wrote and executed `scripts/seed.ts` to automatically populate 3 bilingual test blog posts (2 featured) into the production database to verify live UI rendering.
## [0.9.4] — 2026-04-08

### Fixed — `t.rich()` XML tag format → fixes HTTP 500 on homepage + about

**Root cause:** `en.json` / `zh.json` used `{variable}` placeholder syntax in messages that were called via `t.rich()`. `next-intl`'s `t.rich()` requires XML-style `<tag>text</tag>` syntax for component interpolation. When `t.rich()` received a React component factory as a `{variable}` value, it embedded the function into the rendered string, causing React to throw during RSC serialisation → HTTP 500 on every page calling `t.rich()`.

#### Changed in `en.json` and `zh.json`
- `home.bio`: `{netsuite}` / `{boomi}` → `<netsuite>NetSuite</netsuite>` / `<boomi>Boomi</boomi>`
- `about.bio2`: `{nextjs}` / `{payload}` / `{supabase}` → `<nextjs>Next.js</nextjs>` / `<payload>Payload CMS</payload>` / `<supabase>Supabase</supabase>`
- `about.ctaBlogNote`: `{link}` → `<link>writing lately →</link>` (zh: `<link>写什么 →</link>`)

#### Changed in `src/app/[locale]/about/page.tsx`
- `ctaBlogNote` link callback updated from `() => …` to `(chunks) => …` so message content renders correctly through the tag

#### Fixed in `src/app/[locale]/page.tsx`
- Removed duplicate `const tCommon` declaration introduced by a remote hotfix commit (caused TypeScript build error)

**Affected pages now resolved:** `/en`, `/zh`, `/en/about`, `/zh/about`

**OpenClaw v0.9.4 验收结果（全线通过）：**
- `GET /en` → ✅ 200
- `GET /zh` → ✅ 200
- `GET /en/about` → ✅ 200
- `GET /zh/about` → ✅ 200
- `GET /en/blog` → ✅ 200（未回退）
- `GET /zh/blog` → ✅ 200（未回退）

---

## [0.9.3] — 2026-04-08

### Fixed — Event handlers in Server Components → HTTP 500

- Removed all `onMouseEnter` / `onMouseLeave` event handler props from Server Component files (`page.tsx`, `BlogCard.tsx`, `Sidebar.tsx`, `blog/page.tsx`, `blog/[slug]/page.tsx`, `about/page.tsx`)
- RSC payload serialisation fails silently on event handler props even though SSR HTML renders — manifests as 500 on client navigation / full page hydration
- Replaced with CSS-only hover utilities (`.ds-card-hover`, `.ds-accent-btn`, `.ds-ghost-btn`, `.ds-link-pill`, `.ds-breadcrumb`) defined in `globals.css`

**Partially resolved:** `/en/blog`, `/zh/blog` → 200 ✅ (homepage/about remained 500 until v0.9.4)

---

## [0.9.2] — 2026-04-08

### Fixed — 3 项生产环境错误修复

#### 1. `middleware.ts` → `proxy.ts`（Next.js 16 Breaking Change）
- Next.js 16 废弃了 `middleware` 文件约定，要求改用 `proxy`
- 旧文件保留时中间件**静默失效**，`next-intl` 路由中间件不运行
- 结果：`/` 不再重定向至 `/en` / `/zh`，所有 locale 路由失效
- 修复：`src/middleware.ts` → `src/proxy.ts`（内容不变）

#### 2. 首页 + 博客列表：locale 查询 `.catch()` 保护
- `blogs_locales` 表在执行 `npx payload migrate` 之前不存在
- `payload.find({ locale })` 触发 SQL 查询该表 → 抛出未捕获异常 → 500 "A server error occurred"
- 修复：为所有带 `locale` 参数的 `payload.find()` 加 `.catch(() => ({ docs: [] }))`
- 效果：迁移执行前页面正常渲染（博客区块为空），不再崩溃

#### 3. About 页：`force-static` → `generateStaticParams()`
- `[locale]` 动态路由段下使用 `force-static` 但缺少 `generateStaticParams`
- Next.js 16 下产生构建/运行时冲突，导致 `/en/about` 和 `/zh/about` 报错
- 修复：替换为 `generateStaticParams()` 显式返回 `[{ locale: 'en' }, { locale: 'zh' }]`

### Added

#### Vercel Speed Insights（merge PR vercel-bot）
- 安装 `@vercel/speed-insights@2.0.0`
- `[locale]/layout.tsx` 注入 `<SpeedInsights />` 组件
- 部署后自动在 Vercel Dashboard → Speed Insights 收集 Core Web Vitals

#### Cloudflare Turnstile 配置
- `.env.example`：新建，记录所有环境变量（含 `NEXT_PUBLIC_TURNSTILE_SITE_KEY` sitekey）
- `.env.local`（本地，不提交）：写入 `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`
- Vercel 生产环境需手动添加两个变量后评论防护全部激活

---

## [0.9.1] — 2026-04-07

### Added — Geist 字体 + 全站页面设计系统对齐

#### 字体系统
- 安装 `geist@1.7.0`（Vercel 官方开源字体，与 DESIGN.md §2 完全对应）
- `[locale]/layout.tsx`：从 Inter Variable 切换至 `GeistSans` + `GeistMono`，CSS 变量 `--font-geist-sans` / `--font-geist-mono` 全局注入
- `globals.css`：`font-family` 使用 `var(--font-geist-sans)`，代码/数字/日期元素使用 `--font-geist-mono`

#### About 页面完全重构（`src/app/[locale]/about/page.tsx`）
- 个人介绍更新：职位改为 **Senior Database & Integration Administrator**，Bio 内容对齐实际专业方向
- Skills 栈重组为四组：Database（NetSuite、PostgreSQL、SQL Server、Supabase）/ Integration（Boomi、REST APIs、EDI/SFTP、Webhooks）/ Development / Tools
- Timeline：角色和描述更新为数据库与集成管理方向的职业路径
- Avatar：纯 CSS 字母 `JD`，accent 蓝色圆形，替代 emoji 占位
- 竖向时间线：accent 蓝色 dot + 细线连接
- 所有链接样式改为 pill 形，hover 通过 CSS 变量过渡
- i18n key 名全部修正（`ctaBtn`、`skillsHeading`、`experienceHeading`、`findMeHeading` 等与 en.json 对齐）

#### Blog 列表页（`src/app/[locale]/blog/page.tsx`）
- 注入 Navbar，移除对 blog/layout.tsx 的隐式依赖
- 页面 header 使用 CSS token 变量（`var(--bg-base)`、`var(--text-primary)` 等）
- 改用 `auto-fill minmax(280px, 1fr)` 响应式网格，消除固定列数限制

#### Blog 详情页（`src/app/[locale]/blog/[slug]/page.tsx`）
- Hero 图叠加渐变由 `rgba(0,0,0,x)` 改为 `var(--bg-base)` 色调，深/浅双模式自动适配
- Breadcrumb hover 改为 accent 蓝色过渡
- 文章正文字体颜色使用 `var(--text-secondary)`，`excerpt` 使用 `font-weight: 300`
- 返回链接从文字链接改为 SVG 箭头 + accent 色按钮
- 评论区、分割线全部改用 `var(--border-subtle)`

#### BlogCard 组件完全重写（`src/components/BlogCard.tsx`）
- 消除所有 `zinc-*` Tailwind 类，改用 CSS 变量 token
- 卡片边框 radius 12px，hover 通过 `onMouseEnter/Leave` 更新 `var(--border-strong)` + `var(--bg-elevated)`
- 日期使用 `font-family: var(--font-geist-mono, monospace)`
- 文章摘要用 `-webkit-line-clamp: 3` 截断

#### Sidebar 组件完全重写（`src/components/Sidebar.tsx`）
- 消除所有 `zinc-*` Tailwind 类，改用 CSS 变量 token
- 激活分类高亮：`var(--accent-subtle)` 背景 + `var(--accent-primary)` 文字
- 计数徽章使用 Geist Mono 字体
- 最新文章缩略图 border-radius 6px，无图时使用 `var(--bg-elevated)` 占位

#### i18n 更新
- `en.json` / `zh.json` `about` 命名空间：内容更新为 Senior DB & Integration 职位文案，修正所有 key 名

### Changed
- `globals.css` `font-family` 更新为优先使用 `--font-geist-sans`

---

## [0.9.0] — 2026-04-07

### Added — Linear/Vercel 设计系统全站落地

#### globals.css 设计 Token 层（完全重写）
- 基于 `DESIGN.md` 建立完整 CSS 自定义属性系统，Dark 默认、`.light` 覆盖：
  - **背景**：`--bg-base: #0a0a0a` → `--bg-panel: #121212` → `--bg-elevated: #171717`（Deep Tech Black 层级）
  - **文字**：`--text-primary: #ededed` / `--text-secondary: #a1a1aa` / `--text-tertiary: #71717a`
  - **边框**：`rgba(255,255,255,0.10)` 半透明白色叠层，替代实色 border
  - **Accent**：`--accent-primary: #3b82f6`（暗色）/ `#0a72ef`（亮色，Develop Blue）
  - **Motion**：`--duration-fast/base/slow`、`--ease-default`（spring-like）
  - **Light 覆盖**：`.light` 类完整覆盖所有 token，无需额外 Tailwind `dark:` 类
- 新增 utility 类：`.bg-base`、`.bg-panel`、`.card`（12px radius）、`.pill`（9999px）
- 新增字体比例 utility：`.text-display-xl` 到 `.text-body-sm`

#### 首页完全重建（`src/app/[locale]/page.tsx`）
- **Hero 区**：标题改为 `Senior Database & Integration Administrator`，weight-590，字号自适应 `clamp(36px, 5vw, 56px)`；emerald 状态 pill（animate-pulse）；bio 使用 `t.rich()` 高亮 NetSuite/Boomi 关键词；CTA 按钮改为 pill 形（`border-radius: 9999px`）+ scale hover
- **Tech Stack 网格**：NetSuite / Boomi / Supabase / Next.js，含内联 SVG 图标，2 列 → 4 列响应式；hover 提升边框至 `--border-strong`
- **Latest Posts**：保留数据层，全部样式改用 CSS 变量
- **Latest Projects**：新增空状态占位（accent icon + 文字提示），项目卡片改用 token 颜色
- **Footer**：使用 `--border-subtle` 分隔线，`--text-tertiary` 文字

#### Navbar 重写（`src/components/Navbar.tsx`）
- 52px 高度，`backdrop-blur(12px)` 毛玻璃，`rgba(8,9,10,0.80)` 暗色背景
- 亮色模式下自动切换为 `rgba(255,255,255,0.85)` + dark border
- 链接 weight-510，hover 通过 inline style + `onMouseEnter/Leave` 实现 token 过渡
- 搜索按钮改为细边框 ghost 样式

#### ThemeToggle 更新（`src/components/ThemeToggle.tsx`）
- hover 状态改用 CSS 变量（`rgba(255,255,255,0.05)`），消除 Tailwind zinc 依赖

#### i18n 新增（`en.json` / `zh.json`）
- `home` 命名空间新增：`subtitle`、`techStackHeading`、`latestProjects`、`noProjectsYet`、`noProjectsNote`
- `nav` 命名空间新增：`search`（修复 Navbar `t('search')` key 缺失 bug）

---

## [0.6.1] — 2026-04-07

### Added
- **Design System** (`DESIGN.md`) — Added Vercel/Linear inspired UI specs and Tailwind component structures for AI coding agents.
- **Project Roadmap** (`PROJECT_ROADMAP.md`) — Created single source of truth for tracking project phases and requirements.

### Changed
- Removed local Cloudflare Tunnel configurations and transitioned to Vercel global edge routing.

---

## [0.6.0] — 2026-04-06

### Added
- **Vercel 部署配置** (`vercel.json`) — 为自动化部署添加 `buildCommand`、`installCommand` 及 Cron Job 配置。
- **自动化部署支持** — 项目现已支持通过 GitHub 仓库直接接入 Vercel 进行持续集成与发布。

---

## [0.8.0] — 2026-04-07

### Added — i18n 双语支持 `/en` `/zh`（P2 任务）

#### 路由架构
- 所有前端页面迁移至 `src/app/[locale]/` 路由组（`(payload)/` admin 路由不受影响）
- `src/middleware.ts`：基于 `next-intl`，自动检测浏览器语言并重定向 `/` → `/en` 或 `/zh`
- `src/i18n/routing.ts`：locale 配置，支持 `en` / `zh`，默认 `en`，前缀模式 `always`
- `src/i18n/navigation.ts`：typed `<Link>`、`useRouter`、`usePathname`（locale-aware）
- `src/i18n/request.ts`：服务端 `getRequestConfig`，动态加载对应 locale 的 messages

#### 翻译文件
- `src/i18n/messages/en.json`：英文字符串（nav / home / blog / about / search / footer / notFound）
- `src/i18n/messages/zh.json`：中文字符串，全量翻译覆盖

#### 已本地化页面
- 首页（`/[locale]/page.tsx`）：Hero 文案、CTA、Latest Posts、Projects 区块全部接入 `t()`
- About 页（`/[locale]/about/page.tsx`）：Bio、Skills、Timeline（中英双版本描述）、Links、CTA
- Blog 列表（`/[locale]/blog/page.tsx`）：标题、副标题、空状态文案
- Blog 详情、Category、Tag、Archive 页：迁移至 `[locale]` 目录

#### Navbar 语言切换
- 右侧新增语言切换按钮：当前为英文时显示「中文」，当前为中文时显示「EN」
- 使用 `next-intl` 的 `useRouter().replace(pathname, { locale })` 实现原地切换，保留当前路径

#### Payload 字段级本地化
- `payload.config.ts`：新增 `localization` 配置（`en` / `zh`，defaultLocale `en`，fallback `true`）
- `Blogs` collection：`title`、`excerpt`、`content` 字段标记 `localized: true`
- 所有 Payload 查询传入 `locale` 参数，服务端按请求语言返回对应内容

#### 工程配置
- `next.config.mjs`：包裹 `withNextIntl()` 插件
- `src/app/layout.tsx`：精简为 root shell，前端布局移至 `[locale]/layout.tsx`
- `[locale]/layout.tsx`：`<NextIntlClientProvider>` + `<ThemeProvider>` + `<CommandPalette>`

#### 部署踩坑文档
- 新建 `DEPLOY_ISSUES.md`：记录从初始部署到当前所有已知问题及解决方案（共 6 条 issue）

### Fixed
- `vercel.json` buildCommand 移除 `npm run migrate`，防止构建超时（Issue #5）

---

## [0.7.0] — 2026-04-06

### Added — 评论系统（自建数据库 + 三层防 spam）（P2 任务）

#### Comments Collection（`src/collections/Comments.ts`）
- 字段：`authorName`、`authorEmail`（不公开）、`content`（最多 500 字）、`post`（relationship → blogs）、`status`（pending / approved / spam，默认 pending）、`ip`（自动注入）、`turnstileToken`、`honeypot`（存储但不展示）
- **访问控制**：公开可 POST 创建；`status: approved` 的评论公开可读；update / delete 仅 admin
- **三层防 spam**：
  1. **Honeypot**：`beforeChange` hook 检测隐藏字段，机器人填写即丢弃
  2. **IP 频率限制**：同 IP 每小时最多 5 条，超出抛出错误（`beforeChange` 查库实现，无需 Redis）
  3. **Cloudflare Turnstile**：前端集成 invisible captcha，`POST /api/verify-turnstile` 服务端验证；未配置 `TURNSTILE_SECRET_KEY` 时自动跳过（开发模式友好）
- **审核流程**：所有提交默认 `pending`，管理员在 Payload Admin 改为 `approved` 后才公开展示

#### Turnstile 验证 API（`src/app/api/verify-turnstile/route.ts`）
- `POST /api/verify-turnstile`，调用 Cloudflare siteverify 接口
- 未配置 secret 时返回 `{ success: true }`（开发/测试友好）

#### CommentForm（`src/components/CommentForm.tsx`）（新建，客户端组件）
- 字段：Name、Email、Comment（字数计数器）
- 动态加载 Turnstile widget（`onTurnstileLoad` 回调），`NEXT_PUBLIC_TURNSTILE_SITE_KEY` 未设置时跳过
- 提交流程：Turnstile 验证 → POST `/api/comments` → 成功显示确认提示 + 重置表单
- 错误状态展示、loading spinner、disabled 防重复提交

#### CommentList（`src/components/CommentList.tsx`）（新建，服务端组件）
- 直接通过 Payload Local API 查询当前文章 `approved` 评论
- Avatar 组件：从姓名生成首字母 + 确定性 HSL 颜色（无需图片）
- 评论数显示（"0 comments" / "1 comment" / "N comments"）

#### 博客详情页更新（`src/app/blog/[slug]/page.tsx`）
- 文章正文底部追加评论区：`<CommentList>` + 分割线 + `<CommentForm>`
- 审核提示文字："Comments are reviewed before appearing."

#### 配置更新
- `src/payload.config.ts`：注册 `Comments` collection
- `src/payload-types.ts`：新增 `Comment` interface、`CommentsSelect<T>`，注册到 `Config.collections` 和 `Config.collectionsSelect`

#### 新增环境变量（可选，不填则跳过 Turnstile）
- `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile secret（服务端验证用）
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Cloudflare Turnstile site key（前端 widget 用）

---

## [0.5.0] — 2026-04-06

### Added — About 页面 + 全局搜索 Command Palette（P1 任务）

#### About 页面（`src/app/about/page.tsx`）（新建，静态 SSG）
- `export const dynamic = 'force-static'` — 构建时完全静态化，零运行时开销
- **Bio 区**：头像占位符、姓名 + 职业标签、三段介绍（技术栈外链 Next.js / Payload / Supabase）
- **Skills 区**：2×2 响应式卡片网格，四组技能（Languages / Frontend / Backend / Infra）
- **Timeline 区**：竖线时间轴，三条经历条目（含角色、所在地、描述）
- **Links 区**：GitHub / LinkedIn / Email 外链按钮，外链带 svg 箭头图标
- **CTA 区**：圆角卡片，引导发邮件 + 跳转博客

#### 全局搜索 Command Palette（`src/components/CommandPalette.tsx`）（新建）
- **触发方式**：`Cmd+K`（Mac）/ `Ctrl+K`（Win/Linux）全局快捷键 + Navbar 搜索按钮
- **搜索范围**：已发布博客文章（标题 + 摘要）、分类、标签，并行三路 Payload REST API 查询
- **交互**：`↑↓` 键盘导航、`↵` 跳转、`Esc` 关闭；280ms debounce 防止过度请求
- **空状态**：未输入时显示 Home / Blog / About 快捷导航；无结果时显示提示文字
- **无障碍**：`role="dialog" aria-modal`、`role="listbox"`、`aria-selected`、`aria-label`
- **结果类型图标**：post（文件图标）/ category（网格图标）/ tag（标签图标）/ page（房子图标），各有独立色
- 全局状态使用 `useSyncExternalStore` 模式（无额外依赖）

#### 状态管理（`src/store/commandPaletteStore.ts`）（新建）
- 模块级单例，`subscribe / getSnapshot` 实现 `useSyncExternalStore` 接口
- SSR server snapshot 固定返回 `false`，避免 hydration 不匹配

#### 快捷键 Hook（`src/hooks/useCommandPalette.ts`）（新建）
- `window.addEventListener('keydown')` 监听 `Cmd/Ctrl+K` 和 `Esc`，组件 unmount 自动清理

#### Navbar 更新（`src/components/Navbar.tsx`）
- 桌面端：搜索输入样式触发按钮（显示 `⌘K` 提示）
- 移动端：仅显示搜索图标按钮
- 添加 `'use client'` 指令（按钮需要 onClick 事件）

#### Root Layout 更新（`src/app/layout.tsx`）
- 全局挂载 `<CommandPalette />`，使快捷键在所有页面生效

---

## [0.4.1] — 2026-04-06

### Fixed

- **`/api/graphql` → 404**：`payload.config.ts` 中未显式声明 `graphQL` 配置，导致 Payload 3.x 不激活 GraphQL schema 注册；新增 `graphQL: { schemaOutputFile }` 配置项修复。`/api/users` 返回 403 系正常访问控制行为（非 bug），已从验收标准中更正为「期望 403 或 401，非 404/500」。

---

## [0.4.0] — 2026-04-06

### Added — 主页重构 + Dark/Light/System 主题切换（P0 任务）

#### Tailwind CSS v4 + PostCSS 集成（全新）
- 安装 `tailwindcss@^4.2.2`、`@tailwindcss/postcss`、`@tailwindcss/typography`
- 新建 `postcss.config.mjs`（`@tailwindcss/postcss` 插件）
- 新建 `src/app/globals.css`：
  - `@import "tailwindcss"` — Tailwind v4 入口
  - `@variant dark (&:where(.dark, .dark *))` — class-based 暗黑模式（对接 `next-themes`）
  - `@plugin "@tailwindcss/typography"` — prose 排版支持
  - CSS 自定义属性 `--background / --foreground` 适配明暗双主题

#### Root Layout 升级（`src/app/layout.tsx`）
- 引入 `globals.css`
- 包裹 `<ThemeProvider>` 实现全局主题上下文
- 新增 `Metadata` 导出（`title.template`、`description`、`metadataBase`）
- `<html suppressHydrationWarning>` 防止 SSR 主题 hydration 闪烁

#### Dark / Light / System 三态主题切换
- **`src/components/ThemeProvider.tsx`**（新建）
  - 封装 `next-themes` 的 `ThemeProvider`，`attribute="class"`，默认跟随系统（`defaultTheme="system"`）
  - localStorage key：`jd-theme`
- **`src/components/ThemeToggle.tsx`**（新建）
  - 三态循环：Light → Dark → System，SVG 图标随当前态变化
  - `mounted` 检测防止 SSR/客户端渲染不一致
  - `title` + `aria-label` 无障碍支持

#### 导航栏（`src/components/Navbar.tsx`）（新建）
- 粘性顶部（`sticky top-0 z-50`），毛玻璃背景（`backdrop-blur-sm`）
- 左：Logo 链接至 `/`；中：Blog / About 导航；右：ThemeToggle
- 响应式：手机端隐藏中间导航链接

#### 主页完全重构（`src/app/page.tsx`）（ISR `revalidate: 3600`）
- **Hero 区**
  - 状态 pill：绿色脉冲点 + "Available for opportunities"
  - 主标题 `Jack Deng`（56px bold）+ 一句话简介（关键词高亮）
  - 两个 CTA 按钮：Read the blog / About me
- **Latest Posts 区**（最新 3 篇已发布文章，调用 Payload Local API）
  - 复用 `BlogCard` 组件，三列响应式网格
  - "View all →" 链接至 `/blog`
  - 数据库为空时自动隐藏整个区块
- **Projects 区**（最多 2 个 `isPinned: true` 的项目）
  - 内联 `ProjectCard` 组件：名称、状态 badge（active/completed/on-hold 色码）、描述、外链
  - 数据库为空时自动隐藏整个区块
- **Footer**：版权年份动态计算

#### 博客路由 layout（`src/app/blog/layout.tsx`）（新建）
- 为所有 `/blog/*` 页面统一注入 `Navbar` + `Footer`

#### 依赖新增
- `next-themes@^0.4.6`
- `tailwindcss@^4.2.2`
- `@tailwindcss/postcss`
- `@tailwindcss/typography`

---

## [0.3.1] — 2026-04-06

### Fixed — 部署验证与数据库 Migration（OpenClaw）
- 执行 Payload DB migration，在 Supabase 中成功建立 `categories` 和 `tags` 表
- 验证以下端点均返回 HTTP 200：`/admin`、`/api/users/me`、`/blog`、`/blog/archive`
- 为 P0 前端任务完成部署基础准备

---

## [0.3.0] — 2026-04-06

### Added — 博客系统完整实现

#### Payload CMS Collections
- **Categories** (`src/collections/Categories.ts`) — 独立分类集合，含 `name / slug（自动生成）/ description`，公开读权限
- **Tags** (`src/collections/Tags.ts`) — 独立标签集合，含 `name / slug（自动生成）/ color（Hex 颜色，格式校验）/ description`，公开读权限
- **Blogs** 完全重写 (`src/collections/Blogs.ts`)
  - 新增字段：`excerpt`（最大 150 字）、`publishedAt`（发布时自动填充）、`featured`（置顶标记）
  - `category` 从硬编码 `select` 改为关联 `categories` 集合的 `relationship`
  - `tags` 关联 `tags` 集合，`hasMany`，最多 5 个（含 validate 校验）
  - `seo` group：`metaTitle / metaDescription / ogImage`
  - Access control：已发布文章公开可读，草稿仅管理员可见
  - beforeChange Hook：首次发布时自动写入 `publishedAt`

#### Media Collection 升级
- 上传图片自动生成 3 种 WebP 响应式尺寸：
  - `thumbnail` 400×225 WebP q80
  - `card` 800×450 WebP q80
  - `hero` 1600×900 WebP q85

#### 服务端工具库 (`src/lib/`)
- `payload.ts` — 封装 `getPayload()` 单例，服务端专用（`server-only`）
- `sidebarData.ts` — `buildSidebarData()` 一次性聚合：分类列表（含文章计数）、标签云、最新 5 篇、归档统计（最近 12 个月）

#### 前台页面（全部 ISR `revalidate: 3600`）

| 路由 | 功能 |
|---|---|
| `/blog` | 博客列表，双栏布局（文章网格 + 侧边栏） |
| `/blog/[slug]` | 文章详情页，含 Hero 图、面包屑、Lexical 正文、SEO metadata |
| `/blog/category/[slug]` | 按分类筛选的文章列表 |
| `/blog/tag/[slug]` | 按标签筛选的文章列表，展示彩色标签 pill |
| `/blog/archive` | 归档页，按年 → 月展开时间线，支持 `?year=&month=` URL 过滤 |

所有页面实现 `generateStaticParams`（构建期预渲染）+ `generateMetadata`（SEO 动态标签）。

#### 公用组件 (`src/components/`)
- `BlogCard` — 封面图（WebP）、摘要、分类标签、Tag 列表、发布日期、Featured 角标
- `TagBadge` — 彩色 Hex pill，背景色为标签色的 12% 透明度
- `CategoryBadge` — 中性灰 uppercase 标签
- `Sidebar` — 分类列表（含计数）、标签云、最新文章（带缩略图）、归档导航
- `LexicalRenderer` — 封装 `@payloadcms/richtext-lexical/react` 的 `<RichText>`，应用 Tailwind `prose` 排版

#### 类型系统更新
- `payload-types.ts` 新增 `Category`、`Tag` 接口
- `Blog` 接口更新：`category / tags` 改为关联类型，补全 `excerpt / publishedAt / featured / seo`
- 新增 `CategoriesSelect<T>`、`TagsSelect<T>` 泛型 Select 类型

#### 依赖
- 新增 `server-only@^0.0.1`

---

## [0.2.0] — 2026-04-06

### Fixed — Payload CMS 3.x / Next.js 16 路由修复

- **`src/app/(payload)/admin/[[...segments]]/page.tsx`**
  - 补充缺失的 `importMap` import 和 prop（崩溃根因）
  - `generateMetadata` 从直接赋值 `generatePageMetadata` 改为包装函数（注入 `config` 参数）
  - `params / searchParams` 类型从 `any` 修正为 `Promise<...>`（Next.js 16 异步参数要求）

- **`src/app/(payload)/api/graphql/route.ts`** _(新建)_
  - 添加独立 GraphQL 路由处理器
  - `GET /api/graphql` → `GRAPHQL_PLAYGROUND_GET`（GraphQL Playground UI）
  - `POST /api/graphql` → `GRAPHQL_POST`（GraphQL 查询 / 变更）
  - 背景：`handleEndpoints`（被 `REST_POST` 调用）不含 GraphQL 路由逻辑，必须单独声明

- **`src/css.d.ts`** _(新建)_
  - 添加 `declare module '@payloadcms/next/css' {}` 类型声明，解决 `layout.tsx` 中 CSS 副作用导入的 TypeScript 类型报错

---

## [0.1.0] — 2026-04-04

### Added — 项目初始化

- **技术栈**：Next.js 16 (App Router) + Payload CMS 3.0 + PostgreSQL (Supabase) + Tailwind CSS
- **基础 Collections**：`Users`（含鉴权）、`Blogs`（基础版）、`Projects`、`Tools`、`Media`
- **路由结构**：
  - `src/app/(payload)/admin/[[...segments]]/` — Payload Admin UI
  - `src/app/(payload)/api/[...slug]/` — REST API 路由
- **数据库**：接入 Supabase PostgreSQL，通过 Drizzle ORM（内嵌于 Payload）管理 Schema
- **Migration**：初始化迁移 `20260404_175323_init` + `20260404_175721_add_core_collections`
- **部署配置**：`Dockerfile`、`docker-compose.yml`、`AI_DEPLOY.md`

---

## 待办 / 路线图规划 (Roadmap)

按业务价值和依赖关系排序：

### 🔴 P0 — 完成 ✅
- [x] **主页重构** — Hero、最新博客聚合、置顶项目展示（ISR）✅ v0.4.0
- [x] **Dark / Light / System 主题切换** — `next-themes` + Tailwind v4 `dark:` + localStorage ✅ v0.4.0

### 🟡 P1 — 完成 ✅
- [x] **关于我页面（`/about`）** — 静态 SSG，个人简介 / 技能栈 / 工作经历时间线 ✅ v0.5.0
- [x] **全局搜索 — Command Palette** — `Cmd/Ctrl + K`，覆盖博客 / 分类 / 标签 / 工具 ✅ v0.5.0

### 🟢 P2 — 完成 ✅
- [x] **i18n 双语（`/zh` / `/en`）** — next-intl，`[locale]` 子路径路由，TypeScript 类型安全，zombie key 检测 ✅ v0.8.0
- [x] **评论系统** — 自建数据库 + 三层防 spam（Turnstile / IP 限流 / Honeypot）✅ v0.7.0
- [x] **全站设计系统** — Linear/Vercel DESIGN.md token 层 + Geist 字体，全页面覆盖 ✅ v0.9.0–0.9.1

### 🟣 P3 — 待办（功能完善）
- [ ] **TagBadge / CategoryBadge 样式对齐** — 消除残留 zinc 类，改用 CSS token
- [ ] **LexicalRenderer prose 对齐** — 文章正文排版使用 Geist + 设计 token
- [ ] **CommandPalette 样式更新** — 搜索弹窗适配新设计系统
- [ ] **Turnstile 生产配置验收** — 配置 `CLOUDFLARE_TURNSTILE_SECRET`，端对端测试评论提交流程

### ⏳ P4 — 后续扩展（工具引擎 + SEO）
- [ ] **工具引擎 + RBAC** — 公开工具 vs 私有工具动态渲染，Supabase 审计日志
- [ ] **动态 Sitemap 与 Robots.txt**
- [ ] **Metadata / OpenGraph 标签全局自动注入**
- [ ] **Lighthouse 性能审计**（目标全绿）

### Verified — OpenClaw 2026-04-06 (v0.5.0)
- [x] `GET /about` -> 200, 包含 `<h1>Jack Deng</h1>` & Skills
- [x] Navbar 搜索按钮可见 + `⌘K` 提示
- [x] `GET /api/blogs` 搜索接口 -> 200 (Command Palette)
- [x] `npm run build` 无 TypeScript 错误
- [x] 迁移与依赖验证通过 (sharp installed)
