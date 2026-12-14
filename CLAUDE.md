# jackdeng-hub

个人站 jackdeng.cc：Next.js App Router + Payload CMS 3（Postgres，托管在 Supabase），部署在 Vercel。
中英双语走 next-intl（`/en`、`/zh`），Payload 的 `defaultLocale` 是 `zh`。

## 每个 PR 都要做的事

- **CHANGELOG**：在同一个 PR 里给 `CHANGELOG.md` 加条目。格式照 `AI_DEPLOY.md` 末尾的
  Changelog Protocol（定版本号，按 Added / Changed / Fixed / Removed / Security 分组），
  小节标题带 PR 号，写法照最近的条目。这一步在 #16–#71 断了 55 个 PR，是 #72 事后补上的。
- **Roadmap**：`PROJECT_ROADMAP.md` 是单一事实来源。修掉的问题在「技术债清单」加一行，
  并更新文件末尾的「最后更新」。
- 提交前本地跑 `npm run typecheck && npm test && npm run i18n:check && npm run lint`。
- **Code review 是必须的**：合并前对 PR 跑 `/code-review`（high），确认的问题在同一个 PR 里修掉，
  不另开 PR 拖着。测试和 lint 全绿不等于 review 过了：#134 自测全过，review 仍找出 10 条。
- **测试也是必须的，本地和线上各一遍**：
  - 本地：浏览器能看到的改动，在浏览器里实际操作一遍，中英两种语言、375px 手机宽度都看。
    改了渲染路径的，用 `next build && next start` 验，不只用 `next dev`（见下面 CI 一节，#26）。
  - 线上：部署成功后，到 https://jackdeng.cc 打开改动的页面，把功能实际走一遍。CI 和每日冒烟检查只
    确认页面能打开、链接不 404，不确认功能对不对。需要先写生产库才能出现的内容（比如新工具的记录），
    写完再测。
- 提交信息和 PR 标题用英文 conventional commits（`fix(scope): …`），squash 合并。

## `.env` 指向生产库

- `.env` 里的 `DATABASE_URI` 是**生产 Supabase**。凡是连库的命令（`npm run dev`、
  `tsx` 脚本、`npm run migrate`）打的都是生产。本机只有 `.env`，没有 `.env.local`。
- 两个文件都会读，但同名变量谁优先不一样：脚本的 `loadEnv()`（`scripts/lib/env.ts`）先读 `.env`
  再读 `.env.local`，dotenv 不覆盖已有的值，所以 `.env` 为准；`next dev` / `next build` 和
  `payload migrate` 走 `@next/env`，`.env.local` 为准。shell 里已经设了的变量两边都不覆盖。
  只留一个文件，免得脚本和网站连到不同的库。
- Payload 的 schema 推送默认关闭：`src/payload.config.ts` 的 `push` 只在
  `PAYLOAD_SCHEMA_PUSH=1` 且库在 localhost 时打开，供 CI 的 schema-drift 检查用（#46、#54）。
- `scripts/` 下写库的脚本由 `requireApply()`（`scripts/lib/env.ts`）守着：库不在本机
  （localhost / 127.0.0.1，判断同 schema 推送）时不带 `--apply` 就退出，`DATABASE_URI` 缺失或解析不了也算生产（#159）。
  新脚本照这个写法。
- 写生产库之前先问：跑迁移、改数据、带 `--apply` 都算。只读查询可以直接做。

## 迁移

- Vercel 构建不跑迁移（`build` 就是 `next build`）。新迁移合并后要手动对生产执行
  `npm run migrate`，这一步要人确认。只加列的迁移可以先于部署执行。
- 迁移手写，不用 `payload migrate:create`：它的 schema 快照停在 2026-04-10，会拿旧快照算差异。
- Supabase 的 `anon` / `authenticated` 角色对 `public` 没有任何权限，表上都开了 RLS（#82）：它们是 Data API 用的，
  这个站不用 Data API。新迁移不要 GRANT 给这两个角色；新表不用手动收回权限，默认权限已经不再授出。
  建新表的迁移里要 `ALTER TABLE … ENABLE ROW LEVEL SECURITY`：CI 用 `scripts/check-rls.ts` 查迁移建出的库，
  有表没开 RLS 或这两个角色有权限就失败（#161）。这个脚本只读，也可以对生产跑一遍核对。
- 删列分两步：先加新结构、保留旧列上线，确认后再用单独一条迁移 DROP（#27/#29、#31/#32），
  这样两种部署顺序都不会出现破损窗口。

## CI 与部署

- 分支保护只要求一个 check：`typecheck`。这个 job 里依次跑 typecheck、`npm test`、
  `i18n:check`，再用一次性 Postgres 比对「迁移建出的库」和「代码定义的 schema」
  （`scripts/schema-drift.ts`），最后往这个库里 seed（`scripts/seed.ts`）、`next build`、
  启动并跑 `scripts/smoke.py`。新的检查加进这个 job，另开 job 会跑但拦不住合并。
- `.github/workflows/smoke.yml` 在生产部署成功后和每天一次，用同一个 `scripts/smoke.py`
  请求线上页面，包括应该返回 404 的路径和所有站内链接。
- 每晚 `.github/workflows/backup.yml` 把 `public` schema 用 age 加密后存成 artifact（保留 30 天），
  设置和恢复见 `AI_DEPLOY.md` 的「Backups」。仓库是公开的，备份必须先加密再上传。
- 没有 Preview 部署，PR 的构建验证靠 CI。挡住 Preview 的有两层：`vercel.json` 的 `ignoreCommand`
  （`scripts/vercel-ignore-build.sh`，#80）跳过非 production 构建，但只对带着它的提交有效；
  2026-12-13 起 Vercel 项目设置的 Ignored Build Step 也设成了「Only build production」，
  没有 `ignoreCommand` 的旧分支也会跳过。
- Preview 环境里**有**生产密钥：`DATABASE_URI`、`PAYLOAD_SECRET`、`BLOB_READ_WRITE_TOKEN`、`CRON_SECRET`
  在 Vercel 上是 All Environments，只有 `REVALIDATE_SECRET`、`TURNSTILE_SECRET_KEY`、
  `NEXT_PUBLIC_TURNSTILE_SITE_KEY` 限 Production。真跑起来的 Preview 构建连的就是生产库。
  2026-12-14 03:19 UTC（加州 12-13 晚上）改写 main 历史、强推之后，每个分支都换了哈希，Vercel 当成新推送；
  两个 9 月的分支（`feat/revalidate-on-change` c3b3aa6、`fix/hide-empty-taxonomy` bb6e3b0）的 `vercel.json`
  早于 #80，于是按 Preview 构建，连上生产库，因为 `tools.tool_type` 已经删掉而构建失败。没有写入，
  9 月的 Preview 地址现在返回 410。
- **待办**：把上面四个变量改成只给 Production。这要所有者本人在 Vercel 上操作（会要邮箱验证码、显示变量值），
  还没做。
- 改写历史、强推所有分支之前，要预期 Vercel 和 CI 把每个分支都当成新推送。Vercel 项目的 Ignored Build Step
  保持「Only build production」，不要改回去。
- `next dev` 不做静态渲染，请求期的错误在 dev 里看不到（#26）。改了渲染路径，用
  `next build && next start` 验证。

## 反复踩过的坑

- **`payload.find()` 要传 `locale`**。不传就回落到 `zh`，英文页显示中文（#27、#39、#40 各踩
  一次）。Local API 默认跳过访问控制，公开页面的查询要自己过滤 `status` / `accessControl`（#50）。
- **站内链接用 `@/i18n/navigation` 的 `Link` / `useRouter`**，不用 `next/link`，也不手写
  `/${locale}/` 前缀（#52）。
- **文案写进 `src/i18n/messages/{en,zh}.json`**，不写 `locale === 'zh' ? … : …`。
  `i18n:check` 只核对两份 json 的键，查不出这种写法。
- **查询失败要抛出**，不要 `.catch(() => ({ docs: [] }))`。只有能降级的次要区块用
  `orEmpty(query, context)`（`src/lib/payload.ts`），它会记日志（#42）。
- **`loading.tsx` 会罩住整个子树**，让子路由里的 `notFound()` 先提交 200。列表页的 loading
  放在 `(list)` 路由组里（#34）。
- **Payload 的包必须锁步**：`payload` 和所有 `@payloadcms/*` 用同一个精确版本，一起升级。
  升级时只删 `package-lock.json` 不够，`node_modules` 也要删：npm 会拿残留的旧版本去对新的
  peer，照样 ERESOLVE（#122）。
- **重新生成 lockfile 之后，比对直接依赖的解析版本，不是只看 `package.json`**。整份删掉重解析
  会把每个浮动范围都拉到当时的最新：#122 那次顺带升了 next、react、postcss、vitest 等五个包，
  `package.json` 一个字没变，所以 diff 里看不出来，PR 描述里「不碰 next」的说法也因此成了假话。
  要只动一棵子树，就从 main 的 lockfile 出发、只删那几个包的条目再 `npm install`。
  删完重装后，提交前对删掉的每个包跑一遍 `npm ls <包名>`：被保留的父包的子依赖，第一遍 `npm install`
  不一定补回来（#139 漏了 dompurify 和 fast-uri，第二遍才补上）。
- **Node 大版本只在 `package.json` 的 `engines.node` 里定**（现在是 `26.x`）。CI 的 `setup-node` 用
  `node-version-file: package.json` 读它，Vercel 生产也按它选运行时，项目设置里的 Node 版本会被覆盖。
  不要写成 `>=24` 这种开口范围：Vercel 会跟着新 major 自动升级，包括非 LTS 的版本（#142）。

## 工具与发文

- `/tools` 的内置工具按 slug 注册在 `src/components/tools/registry.tsx`，详情页是
  `src/app/[locale]/tools/[slug]/page.tsx`，是否对外可见由 `Tools` 集合的 `status` 和
  `accessControl` 决定，站上叫 Playground（实验室）。自动化工具已删除（#83、#86），所有工具都是交互式的。加工具的步骤、嵌入外部工具时的 CSP，见
  `AI_DEPLOY.md` 的「Extending the Tools Engine」；部署、环境变量、迁移顺序见同一文件的
  「Deployment」。
- `scripts/publish-drafts.ts` 把 markdown 转成 Lexical 写进数据库（中英双语，建为 draft）。默认只读、打印计划，
  `--apply` 才写；用 `--only <slug>` 只处理一篇，不带它会重写所有已有文章的正文。已有文章的标题和摘要默认不动，
  加 `--meta` 才按 POSTS 条目写（只写不同的字段，预演打印旧 → 新）。
  上传题图需要 `BLOB_READ_WRITE_TOKEN`，没有时脚本会拒绝上传。正文插图写成单独一行的
  `![alt](file.png "图注")`，文件放在 `DRAFTS_DIR`，同样按文件名复用 media、没有 token 不上传。
- 写库脚本带 `--apply` 写完生产库后，会调 `POST /api/revalidate` 让线上缓存立刻失效（`scripts/lib/refreshSite.ts`，#107），
  需要 `.env` 和 Vercel 里有同一个 `REVALIDATE_SECRET`。没配时页面最长一小时后更新；部署不一定刷新侧栏和搜索这两个数据缓存。
