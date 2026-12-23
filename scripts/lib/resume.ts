import {
  CONTACT_EMAIL,
  EDUCATION,
  PROFILE_LINKS,
  TIMELINE,
  printableUrl,
} from '../../src/lib/profile'

/**
 * The résumé. Who, where and when come from the same data as the home and
 * About pages (company, role, location, dates, schools, links), so the PDF
 * cannot contradict the site on those. The April 2026 PDF was printed from a
 * one-off page that was never committed; by October it still said "0-to-1",
 * Drizzle ORM and edge routing, all of which the site had since corrected.
 *
 * The skills, experience bullets and projects are the résumé's own text and
 * live here: one page has room for less than About does. When a fact or a
 * number changes in src/lib/profile.ts or on a project page, check it here
 * too. Stay vaguer than the project pages about the employer: no vendor or
 * supplier names, no go-live months.
 */

/**
 * The skills lines on paper, chosen for the words a reader scans for. The site
 * shows the full list (SKILLS in src/lib/profile.ts).
 */
export const RESUME_SKILLS = [
  { group: 'Backend', items: ['C#', 'ASP.NET Core', 'EF Core', 'Python', 'SQL', 'TypeScript', 'REST APIs'] },
  {
    group: 'Data and integration',
    items: ['SQL Server', 'PostgreSQL', 'Databricks', 'dbt', 'NetSuite / SuiteQL', 'Boomi', 'EDI', 'OAuth 2.0'],
  },
  { group: 'Web and tools', items: ['React', 'Vue', 'Next.js', 'Docker', 'GitHub Actions', 'Linux'] },
  { group: 'AI', items: ['Claude Code', 'agent skills', 'evals for LLM behavior'] },
]

/** Follows the LeetCode link on the Algorithms line, which closes the skills. */
export const RESUME_LEETCODE =
  'contest rating 2521 (Guardian, top 0.18% worldwide), 2,000+ problems solved'

/** The experience bullets, keyed by the job's `place` in TIMELINE. */
export const RESUME_BULLETS: Record<string, readonly string[]> = {
  'Value Windows & Doors': [
    'Sole engineer on three production .NET 10 systems, from data model to deployment and operations: an internal data hub used by 30+ staff in six departments, a B2B ordering portal open to ~200 customers, and an order-tracking portal.',
    // The 7 days is the cutover only, not the time the rebuild took.
    'Replaced three legacy services with one ASP.NET Core application in a 7-day cutover, after a reconciliation tool had compared every endpoint between the old and new systems.',
    'Built the integration between NetSuite and SQL Server: sync jobs that cannot overlap, daily cross-system reconciliation, and duplicate-order checks before submission. 2,000+ shipment and invoice lines matched automatically so far.',
    "Made ERP order writes safe to retry. Each one is previewed as a dry run and keyed by the portal's own order number, so a repeated request does not create a second order.",
    'Built an EDI file exchange with a supplier that blocks cancelled or incomplete orders before sending, archives every received file unchanged, and raises an alert when a file is not picked up.',
    "Built the customer portals' sign-in and sessions in house: two-factor, rate limiting, per-customer data isolation.",
    'Set up deploys that back up, smoke-test and roll back on failure, plus 9,000+ automated tests across the systems.',
    'Wrote the C# and Python tooling that moved ~300K orders, receipts, fulfillments and item records from the legacy ERP to NetSuite in four months.',
    "Built 60+ dbt models for purchasing and supply chain on the company's Databricks platform, which the data team leads.",
  ],
  'APEXUS-TECH': [
    'Developed Python and MySQL services that collect and store financial-market data, and a visualization tool the operations desk used to analyze quantitative strategies.',
    'Designed ETL pipelines that improved batch-processing efficiency by 40%, and built internal monitoring dashboards.',
  ],
  'Northeastern University': [
    'Tutored graduate students on query tuning, indexing and execution plans.',
  ],
}

export const RESUME_PROJECTS = [
  {
    name: 'Open-source Claude skills',
    tech: 'flight-trip-planning, rental-search',
    year: '2026',
    bullets: [
      'Published two agent skills with 22 behavior test cases, each compared with the previous version or with no skill at all.',
    ],
  },
  {
    name: 'jackdeng.cc',
    tech: 'Next.js, Payload CMS, PostgreSQL',
    year: '2026',
    bullets: [
      'Bilingual site and blog. Every pull request runs 600+ tests, a database schema check and a smoke test.',
    ],
  },
]

/**
 * Pairs each job with its résumé bullets. Throws when a job has none, or when
 * a key matches no job: either way (a new job, a renamed `place`) the PDF
 * would otherwise come out with something silently missing.
 */
export function withResumeBullets<Job extends { place: string }>(
  jobs: readonly Job[],
  bulletsByPlace: Readonly<Record<string, readonly string[]>>,
): { job: Job; bullets: readonly string[] }[] {
  const places = new Set(jobs.map((j) => j.place))
  for (const key of Object.keys(bulletsByPlace)) {
    if (!places.has(key)) throw new Error(`RESUME_BULLETS: no job in TIMELINE at "${key}"`)
  }
  return jobs.map((job) => {
    const bullets = Object.hasOwn(bulletsByPlace, job.place) ? bulletsByPlace[job.place] : []
    if (bullets.length === 0) throw new Error(`RESUME_BULLETS: no bullets for "${job.place}"`)
    return { job, bullets }
  })
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The résumé as one self-contained HTML page, sized for US Letter. */
export function renderResumeHtml(): string {
  // Spelled out, since paper cannot be clicked; the PDF keeps them as links.
  // LeetCode is left to the Algorithms line below.
  const leetcode = PROFILE_LINKS.find((l) => l.label === 'LeetCode')
  if (!leetcode) throw new Error('PROFILE_LINKS has no LeetCode link for the Algorithms line')
  const contacts = [
    { href: `mailto:${CONTACT_EMAIL}` },
    ...PROFILE_LINKS.filter((l) => l !== leetcode && l.href.startsWith('https://')),
    { href: 'https://jackdeng.cc' },
  ]
    .map(({ href }) => `<a href="${esc(href)}">${esc(printableUrl(href).replace(/^www\./, ''))}</a>`)
    .join('<span class="sep">·</span>')

  const skills = [
    ...RESUME_SKILLS.map(({ group, items }) => `<p><b>${esc(group)}:</b> ${esc(items.join(', '))}</p>`),
    `<p><b>Algorithms:</b> <a href="${esc(leetcode.href)}">${esc(leetcode.label)}</a> ${esc(RESUME_LEETCODE)}</p>`,
  ].join('\n  ')

  const experience = withResumeBullets(TIMELINE, RESUME_BULLETS).map(
    ({ job, bullets }) => `
      <div class="entry">
        <div class="row"><span><b>${esc(job.place)}</b></span><span>${esc(job.location)}</span></div>
        <div class="row sub"><span>${esc(job.role.en)}</span><span>${esc(job.year.en.replace('present', 'Present'))}</span></div>
        <ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>`,
  ).join('')

  const projects = RESUME_PROJECTS.map(
    ({ name, tech, year, bullets }) => `
      <div class="entry">
        <div class="row"><span><b>${esc(name)}</b> <span class="tech">${esc(tech)}</span></span><span>${esc(year)}</span></div>
        <ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>`,
  ).join('')

  const education = EDUCATION.map(
    ({ school, degree, year }) =>
      `<div class="row"><span><b>${esc(school)}</b> | ${esc(degree.en)}</span><span>${esc(year.en.replace('present', 'Present'))}</span></div>`,
  ).join('')

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Jie (Jack) Deng - Resume</title>
<style>
  /* Sized to keep the résumé on one page, with the Sussex school line wrapping
     to two. Checked with Chrome on Windows (Arial);
     a Mac render (Helvetica Neue) may need re-checking. */
  @page { size: Letter; margin: 0.42in 0.55in; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.5pt/1.29 "Helvetica Neue", Helvetica, Arial, sans-serif; color: #111; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 19pt; font-weight: 600; text-align: center; margin: 0 0 3pt; letter-spacing: 0.2pt; }
  .contact { text-align: center; font-size: 9pt; color: #333; }
  .sep { margin: 0 5pt; color: #999; }
  h2 { font-size: 10.5pt; font-weight: 700; letter-spacing: 0.6pt; text-transform: uppercase;
       border-bottom: 0.75pt solid #111; margin: 9pt 0 4pt; padding-bottom: 1.5pt; }
  ul { margin: 2pt 0 0; padding-left: 13pt; }
  li { margin: 1.5pt 0; }
  p { margin: 1.5pt 0; }
  .entry { margin-bottom: 6pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .row > span:last-child { white-space: nowrap; }
  .sub { font-style: italic; }
  .tech { color: #444; font-style: italic; margin-left: 4pt; }
</style>
</head>
<body>
  <h1>Jie (Jack) Deng</h1>
  <div class="contact">${contacts}</div>

  <h2>Skills</h2>
  ${skills}

  <h2>Experience</h2>
  ${experience}

  <h2>Projects</h2>
  ${projects}

  <h2>Education</h2>
  ${education}
</body>
</html>
`
}
