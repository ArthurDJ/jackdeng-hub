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
// page shows per role; About, the résumé and the printed home page show every
// bullet. A summary only compresses its bullets — no new claims, and the same
// numbers in the same words — so change it whenever a bullet changes.
export const TIMELINE = [
  {
    year: { en: '01/2024 – present', zh: '01/2024 – 至今' },
    role: { en: 'ERP Specialist — Software Engineering (Backend & Data)', zh: 'ERP 专员 — 软件工程（后端与数据）' },
    place: 'Value Windows & Doors',
    location: 'Duarte, CA',
    summary: {
      en: 'Built three .NET apps on the company ERP, two open to customers; moved core documents to NetSuite; own 60+ dbt models on Databricks.',
      zh: '做了三个接公司 ERP 的 .NET 应用，两个已对客户开放；核心单据迁到 NetSuite；负责 60 多个 dbt 模型。',
    },
    bullets: {
      en: [
        'Built and run three .NET 10 apps on the ERP: a data hub six departments use, and two portals open to customers.',
        'Rebuilt the data hub as one system and cut over in 7 days; it flags discrepancies daily and blocks duplicate orders.',
        'Moved core documents (orders, POs, receipts, items) from the legacy ERP to NetSuite in four months, in C#/Python.',
        'Helped build a Databricks + dbt platform; in 2026 took over its NetSuite purchasing domain: 60+ dbt models.',
        'Built a Vue component library shared by three web products, and an AI plug-in for the IT team with 25 skills.',
      ],
      zh: [
        '搭了三个接公司 ERP 的 .NET 10 应用并负责维护：六个部门在用的数据中台，和两个已对客户开放的门户。',
        '把数据中台从三个旧服务重建成一个系统，7 天完成切换；每天自动出差异报告，重复订单提交前就拦下。',
        '用 C# 和 Python 写脚本，四个月把核心单据（销售单、采购单、收货、物料）从旧 ERP 迁到 NetSuite。',
        '参与设计 Databricks + dbt 数据平台并搭了其中一部分；2026 年起负责其中 NetSuite 的采购和供应链（60 多个 dbt 模型）。',
        '做了一套给三个 Web 产品共用的 Vue 组件库；还给 IT 团队做了一个 AI 插件，25 个 skill 管数据结构和排障。',
      ],
    },
    tech: ['C#', '.NET', 'ASP.NET Core', 'NetSuite', 'Databricks', 'dbt', 'Python', 'React', 'Vue'],
  },
  {
    year: { en: '07/2022 – 01/2024', zh: '07/2022 – 01/2024' },
    role: { en: 'Software Engineer Intern', zh: '软件开发实习生' },
    place: 'APEXUS-TECH',
    location: 'New Brunswick, NJ',
    summary: {
      en: 'Built Python + MySQL market-data services, ETL pipelines (40% more efficient batch processing) and a strategy-analysis visualization tool.',
      zh: '用 Python + MySQL 写行情数据服务和 ETL 管道，批处理效率提升 40%；还做了一个策略分析的可视化工具。',
    },
    bullets: {
      en: [
        'Built a data-visualization tool that made quantitative strategy analysis simpler for the operations desk, so decisions came faster.',
        'Wrote Python + MySQL backend services that pulled in and stored financial-market data automatically, so analyses stayed up to date.',
        'Designed ETL pipelines that lifted batch-processing efficiency by 40%, and built internal monitoring dashboards with the product team.',
      ],
      zh: [
        '开发了一个数据可视化工具，运营部门做量化策略分析更省事，决策也更快。',
        '用 Python + MySQL 写后端服务，自动接入并存储金融市场数据，分析用的数据一直是最新的。',
        '设计 ETL 管道，批处理效率提升 40%；和产品团队一起做了内部监控看板。',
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
        'Tutored students in the graduate data warehousing and SQL course (ALY6030) on SQL performance tuning, indexing strategies and reading execution plans.',
      ],
      zh: [
        '研究生数据仓库与 SQL 课程（ALY6030）的助教，带学生做 SQL 性能调优、设计索引策略、分析执行计划。',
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
