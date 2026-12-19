import { ogCardUrl } from './ogCard'

// Who the site is about, in one place. The home page and About both read from
// here, so the contact address, the headline and the timeline cannot drift
// apart again (the About page used to offer two different email addresses,
// one of which had no mailbox behind it).

/**
 * Where "email me" goes: Jack's Gmail, by Jack's choice (November 2026). The
 * domain has no MX record, so an @jackdeng.cc address would bounce; don't use
 * one unless forwarding is set up and a test message arrives.
 */
export const CONTACT_EMAIL = 'dj3013158@gmail.com'

export const RESUME_URL = '/resume.pdf'

export const SITE_HOST = 'www.jackdeng.cc'

/** The site is based in California, and Vercel renders in UTC. */
export const SITE_TIME_ZONE = 'America/Los_Angeles'

/**
 * A link as it should read on paper: no scheme, no trailing slash, and an
 * email address rather than a mailto: URL. Printed pages cannot be clicked,
 * so the contact line under the name spells every link out.
 */
export function printableUrl(href: string): string {
  if (href.startsWith('mailto:')) return href.slice('mailto:'.length)
  return href.replace(/^https?:\/\//, '').replace(/\/+$/, '')
}

/** This site's source, which is public. */
export const REPO_URL = 'https://github.com/ArthurDJ/jackdeng-hub'

export const PROFILE_LINKS = [
  { label: 'GitHub',    href: 'https://github.com/ArthurDJ', icon: 'github' },
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/jie-jack-deng', icon: 'linkedin' },
  { label: 'LeetCode',  href: 'https://leetcode.com/u/dj3013158/', icon: 'leetcode' },
  { label: 'Email',     href: `mailto:${CONTACT_EMAIL}`, icon: 'email' },
  { label: 'Resume',    href: RESUME_URL, icon: 'resume' },
] as const

// The full list, for About, the Person JSON-LD and the Playground skills box.
// The résumé prints a shorter pick of its own (RESUME_SKILLS in
// scripts/lib/resume.ts), so a longer list here does not cost it a page.
export const SKILLS = [
  { group: { en: 'Backend', zh: '后端' }, items: ['Python', 'C#', 'ASP.NET Core', 'TypeScript', 'Node.js', 'SQL', 'REST APIs'] },
  { group: { en: 'Data', zh: '数据' }, items: ['SQL Server', 'PostgreSQL', 'MySQL', 'EF Core', 'Databricks', 'dbt', 'ETL', 'Power BI'] },
  { group: { en: 'Web', zh: 'Web 前端' }, items: ['React', 'Vue', 'Next.js', 'Tailwind CSS', 'Payload CMS'] },
  { group: { en: 'Integration', zh: '系统集成' }, items: ['NetSuite / SuiteQL', 'Boomi', 'EDI / SFTP', 'Webhooks', 'OAuth 2.0'] },
  { group: { en: 'Cloud', zh: '云' }, items: ['AWS', 'Azure', 'Vercel'] },
  { group: { en: 'Tooling', zh: '工具链' }, items: ['Linux', 'PowerShell', 'Git', 'GitHub', 'GitHub Actions', 'Docker', 'Playwright'] },
]

// `location` is printed on the résumé only. `summary` is the one line the home
// page shows per role; About and the printed home page show every bullet. The
// résumé shows every bullet too, unless the role has `resumeBullets`: indexes
// into `bullets` (same order in both languages) for the subset that keeps the
// PDF to one page. A summary only compresses its bullets — no new claims, and
// the same numbers in the same words — so change it whenever a bullet changes.
export const TIMELINE = [
  {
    year: { en: '01/2024 – present', zh: '01/2024 – 至今' },
    role: { en: 'Software Engineer, Backend (official title: ERP Specialist)', zh: '后端软件工程师（正式职称：ERP 专员）' },
    place: 'Value Windows & Doors',
    location: 'Duarte, CA',
    summary: {
      en: 'Sole engineer on three production .NET 10 systems used by 30+ staff and ~200 customers; NetSuite integration replaced ~80% of manual work.',
      zh: '独立开发三个 .NET 10 生产系统，供 30 余名员工和约 200 家客户使用；NetSuite 集成替代约 80% 人工作业。',
    },
    bullets: {
      en: [
        'Designed and built three production systems on .NET 10 / ASP.NET Core as the sole engineer, from architecture and data model to deployment and operations: an internal data hub (66 pages, 65 API modules) used by 30+ staff, and two B2B customer portals serving ~200 customers.',
        'Built the integration layer between NetSuite (SuiteQL) and SQL Server: scheduled sync jobs with run locking, daily cross-system reconciliation and pre-submit duplicate-order checks, replacing ~150 hours a month of manual work (~80%).',
        'Rebuilt three legacy services as one system and cut over in 7 days; shipped 540+ production releases through a deploy pipeline that backs up, smoke-tests and rolls back automatically on failure.',
        'Implemented authentication and security for the customer portals: in-house auth and sessions, two-factor sign-in, per-customer data isolation and login rate limiting; migrated legacy password hashes verified against RFC 7914 test vectors.',
        'Maintained 9,000+ automated tests across the three systems, including integration tests against SQL Server and a visual-regression check that compares 15,000+ rendered elements before each CSS release.',
        'Wrote the C# and Python migration and sync tooling that moved ~300K core ERP records (orders, receipts, fulfillments, item master) to NetSuite in four months.',
        'Built a versioned Vue 3 component library (46 components) shared by three web products, and an AI plug-in with 25 skills for the IT team.',
        'Supported colleagues on the Databricks + dbt data platform and the CRM system; built 60+ dbt models for the purchasing and supply-chain domain.',
      ],
      zh: [
        '作为唯一工程师，从架构、数据模型到部署运维，独立设计并开发三个基于 .NET 10 / ASP.NET Core 的生产系统：30 余名员工使用的内部数据中台（66 个页面、65 个 API 模块），以及服务约 200 家客户的两个 B2B 门户。',
        '搭建 NetSuite（SuiteQL）与 SQL Server 之间的集成层：带运行锁的定时同步任务、每日跨系统对账、提交前重复下单校验，替代每月约 150 小时的人工作业（约 80%）。',
        '将三个旧服务重构为一个系统，7 天完成切换；通过自动备份、冒烟测试、失败自动回滚的部署流水线，累计发布 540 余个生产版本。',
        '为客户门户实现认证与安全：自建认证与会话管理、双因素登录、按客户隔离数据、登录限流；迁移旧系统密码哈希并用 RFC 7914 测试向量校验。',
        '维护三个系统共 9,000 余项自动化测试，包括针对 SQL Server 的集成测试，以及每次 CSS 发布前比对 15,000 余个页面元素的视觉回归检查。',
        '用 C# 和 Python 编写迁移与同步工具，四个月内将约 30 万条核心 ERP 数据（订单、收货、发货、物料主数据）迁移至 NetSuite。',
        '开发三个 Web 产品共用、带版本管理的 Vue 3 组件库（46 个组件），以及包含 25 个 skill 的 IT 团队 AI 插件。',
        '协助同事建设 Databricks + dbt 数据平台和 CRM 系统；开发采购与供应链域的 60 余个 dbt 模型。',
      ],
    },
    // The four that fit the one-page résumé: the systems, integration, delivery, security.
    resumeBullets: [0, 1, 2, 3],
    tech: ['C#', '.NET', 'ASP.NET Core', 'NetSuite', 'Databricks', 'dbt', 'Python', 'React', 'Vue'],
  },
  {
    year: { en: '07/2022 – 01/2024', zh: '07/2022 – 01/2024' },
    role: { en: 'Software Engineer Intern', zh: '软件开发实习生' },
    place: 'APEXUS-TECH',
    location: 'New Brunswick, NJ',
    summary: {
      en: 'Built Python + MySQL market-data services and a strategy visualization tool; ETL pipelines improved batch-processing efficiency by 40%.',
      zh: '使用 Python + MySQL 开发行情数据服务和 ETL 管道，批处理效率提升 40%；并开发策略分析可视化工具。',
    },
    bullets: {
      en: [
        'Built a data-visualization tool that streamlined quantitative strategy analysis for the operations desk.',
        'Developed Python + MySQL backend services that ingest and store financial-market data automatically.',
        'Designed ETL pipelines that improved batch-processing efficiency by 40%, and built internal monitoring dashboards with the product team.',
      ],
      zh: [
        '为运营部门开发数据可视化工具，简化量化策略分析流程。',
        '使用 Python + MySQL 开发后端服务，自动采集并存储金融市场数据。',
        '设计 ETL 管道，批处理效率提升 40%；与产品团队合作搭建内部监控看板。',
      ],
    },
    tech: ['Python', 'MySQL', 'ETL', 'JavaScript', 'HTML/CSS'],
  },
  {
    year: { en: '03/2023 – 07/2023', zh: '03/2023 – 07/2023' },
    role: { en: 'Data Warehousing & SQL Tutor', zh: '数据仓库与 SQL 助教' },
    place: 'Northeastern University',
    location: 'Boston, MA',
    summary: {
      en: 'Tutored students in the graduate data warehousing and SQL course on query tuning, indexing and execution plans.',
      zh: '研究生数据仓库与 SQL 课程的助教，带学生做查询调优、索引和执行计划分析。',
    },
    bullets: {
      en: [
        'Tutored graduate students in Data Warehousing & SQL (ALY6030) on query performance tuning, indexing strategy and execution-plan analysis.',
      ],
      zh: [
        '担任研究生课程《数据仓库与 SQL》（ALY6030）助教，指导学生进行 SQL 性能调优、索引设计与执行计划分析。',
      ],
    },
    tech: ['SQL', 'Data Warehousing'],
  },
]

type Education = {
  year: { en: string; zh: string }
  degree: { en: string; zh: string }
  school: string
  completed: boolean
  /** The organisations behind `school`, for JSON-LD, when it names more than one. */
  institutions?: string[]
}

// Newest first, the way the résumé lists them. School names stay in English
// on both pages, as they read on the résumé.
export const EDUCATION: Education[] = [
  {
    year: { en: '07/2026 – present', zh: '07/2026 – 至今' },
    degree: { en: 'M.S. Engineering Management (in progress)', zh: '工程管理硕士（在读）' },
    school: 'Trine University',
    completed: false,
  },
  {
    year: { en: '03/2022 – 07/2023', zh: '03/2022 – 07/2023' },
    degree: { en: 'M.S. Analytics · GPA 3.93/4.0', zh: '分析学硕士 · GPA 3.93/4.0' },
    school: 'Northeastern University',
    completed: true,
  },
  {
    year: { en: '10/2020 – 02/2022', zh: '10/2020 – 02/2022' },
    degree: { en: 'M.S. Artificial Intelligence & Adaptive Systems', zh: '人工智能与自适应系统硕士' },
    // Taught in Hangzhou at the joint institute; the degree is Sussex's and
    // the certificate names both universities.
    school: 'University of Sussex · Sussex AI Institute, Zhejiang Gongshang University (China)',
    completed: true,
    institutions: ['University of Sussex', 'Zhejiang Gongshang University'],
  },
  {
    year: { en: '09/2016 – 06/2020', zh: '09/2016 – 06/2020' },
    degree: { en: 'B.E. Computer Science', zh: '计算机科学工学学士' },
    school: 'Ningbo Tech University (China)',
    completed: true,
  },
]

/**
 * schema.org Person for the home page and /about, so a search engine can tie
 * this site, GitHub and LinkedIn to one person. Built from the same data the
 * pages show — nothing here that a visitor cannot already read on the site.
 *
 * Two omissions on purpose: no `jobTitle` (the headline is the kind of work,
 * not a title held, so it goes in `description`), and no email (the page
 * already links it; structured data would only make it easier to harvest).
 */
export function personJsonLd(base: string, locale: 'en' | 'zh', headline: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${base}/#person`,
    name: 'Jack Deng',
    alternateName: 'Jie Deng',
    url: `${base}/${locale}`,
    description: headline,
    address: { '@type': 'PostalAddress', addressRegion: 'CA', addressCountry: 'US' },
    worksFor: { '@type': 'Organization', name: TIMELINE[0].place },
    // Schools finished, without the "(China)" the résumé adds for readers; a
    // joint programme lists each university on its own.
    alumniOf: EDUCATION.filter((e) => e.completed).flatMap((e) =>
      (e.institutions ?? [e.school.replace(/ \(.*\)$/, '')]).map((name) => ({
        '@type': 'CollegeOrUniversity',
        name,
      })),
    ),
    knowsAbout: SKILLS.flatMap((s) => s.items),
    sameAs: PROFILE_LINKS.filter((l) => l.href.startsWith('https://')).map((l) => l.href),
  }
}

/** The share-card image for pages about the person: name, then the headline. */
export function profileOgImage(base: string, headline: string) {
  return ogCardUrl(base, { title: 'Jack Deng', subtitle: headline })
}
