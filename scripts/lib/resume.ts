import {
  CONTACT_EMAIL,
  EDUCATION,
  PROFILE_LINKS,
  TIMELINE,
  printableUrl,
} from '../../src/lib/profile'

/**
 * The résumé, rendered from the same data as the home and About pages so the
 * PDF cannot drift from the site again. The April 2026 PDF was printed from a
 * one-off page that was never committed; by October it still said "0-to-1",
 * Drizzle ORM and edge routing, all of which the site had since corrected.
 *
 * Projects are the one part the site keeps in the database, so their résumé
 * lines live here. Keep them in step with the project pages, but vaguer about
 * the employer: no vendor or supplier names, no go-live months.
 */
/**
 * The skills line on paper: a short pick per group, chosen for the words a
 * reader scans for. The site shows the full list (SKILLS in
 * src/lib/profile.ts); this one stays short so the résumé keeps to a page.
 */
export const RESUME_SKILLS = [
  { group: 'Backend', items: ['Python', 'C#', 'ASP.NET Core', 'TypeScript', 'SQL'] },
  { group: 'Data', items: ['SQL Server', 'PostgreSQL', 'Databricks', 'dbt', 'Power BI'] },
  { group: 'Web', items: ['React', 'Vue', 'Next.js'] },
  { group: 'Integration', items: ['NetSuite / SuiteQL', 'Boomi', 'EDI', 'OAuth 2.0'] },
  { group: 'Cloud & tools', items: ['AWS', 'Azure', 'Linux', 'Docker', 'GitHub Actions'] },
]

export const RESUME_PROJECTS = [
  {
    name: 'DataHub',
    tech: 'C#, .NET 10, ASP.NET Core, Hangfire, Vue 3',
    year: '2026',
    bullets: [
      'Consolidated a 3-service legacy integration platform into one ASP.NET Core app with 345 API endpoints, cut over only after an automated reconciliation harness diffed every endpoint; 130+ releases in under 6 weeks.',
      'Built a supplier EDI file exchange that fails closed: all 9 export paths are gated, the archive is append-only at 3 layers, and a missed pickup raises an alert; tests grew from about 2,200 to 5,100+.',
    ],
  },
  {
    name: 'B2B Customer Portal',
    tech: 'C#, .NET 10, EF Core, React 19, ERP integration',
    year: '2026',
    bullets: [
      'Built a B2B ordering portal on the company ERP with real-time stock and quote-to-order; 60+ releases in a month.',
      "ERP writes are idempotent, keyed by the portal's order number, and dry-run first; 1,800+ tests (1,411 .NET, 393 client).",
    ],
  },
  {
    name: 'Order Tracking Portal',
    tech: 'C#, .NET 10, Vue 3, Playwright',
    year: '2026',
    bullets: [
      "Read-only portal for B2B customers' orders, per-unit production status and invoices; 36 releases in its first 2 months.",
      'CI blocks internal system names in customer-facing code; 424 backend tests; 47 UI components spun out as a shared kit.',
    ],
  },
  {
    name: 'jackdeng.cc',
    tech: 'Next.js, Payload CMS, PostgreSQL, Vercel',
    year: '2026',
    bullets: [
      'Next.js 16 + Payload CMS 3, bilingual; 138 merged PRs; CI now runs 425 tests, a schema-drift check and a smoke test.',
    ],
  },
]

/**
 * The English bullets a role prints on the résumé: the ones its
 * `resumeBullets` picks, in that order, or all of them when it picks none.
 */
export function resumeBullets(job: {
  bullets: { en: readonly string[] }
  resumeBullets?: readonly number[]
}): string[] {
  const all = job.bullets.en
  if (!job.resumeBullets) return [...all]
  return job.resumeBullets.map((i) => {
    const b = all[i]
    if (b === undefined) throw new Error(`resumeBullets: no bullet ${i} (there are ${all.length})`)
    return b
  })
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The résumé as one self-contained HTML page, sized for US Letter. */
export function renderResumeHtml(): string {
  // Spelled out, since paper cannot be clicked; the PDF keeps them as links.
  const contacts = [
    { href: `mailto:${CONTACT_EMAIL}` },
    ...PROFILE_LINKS.filter((l) => l.href.startsWith('https://')),
    { href: 'https://jackdeng.cc' },
  ]
    .map(({ href }) => `<a href="${esc(href)}">${esc(printableUrl(href))}</a>`)
    .join('<span class="sep">·</span>')

  const skills = RESUME_SKILLS.map(
    ({ group, items }) => `<li><b>${esc(group)}:</b> ${esc(items.join(', '))}</li>`,
  ).join('')

  const experience = TIMELINE.map(
    (job) => `
      <div class="entry">
        <div class="row"><span><b>${esc(job.place)}</b></span><span>${esc(job.location)}</span></div>
        <div class="row sub"><span>${esc(job.role.en)}</span><span>${esc(job.year.en.replace('present', 'Present'))}</span></div>
        <ul>${resumeBullets(job).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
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
      `<div class="row edu"><span><b>${esc(school)}</b> | ${esc(degree.en)}</span><span>${esc(year.en.replace('present', 'Present'))}</span></div>`,
  ).join('')

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Jie (Jack) Deng - Resume</title>
<style>
  /* Top/bottom cut from 0.45in to keep the résumé on one page after the longer
     Sussex school line wrapped to two. Checked with Chrome on Windows (Arial);
     a Mac render (Helvetica Neue) may need re-checking. */
  @page { size: Letter; margin: 0.42in 0.55in; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 9.5pt/1.3 "Helvetica Neue", Helvetica, Arial, sans-serif; color: #111; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 19pt; font-weight: 600; text-align: center; margin: 0 0 3pt; letter-spacing: 0.2pt; }
  .contact { text-align: center; font-size: 9pt; color: #333; }
  .sep { margin: 0 5pt; color: #999; }
  h2 { font-size: 10.5pt; font-weight: 700; letter-spacing: 0.6pt; text-transform: uppercase;
       border-bottom: 0.75pt solid #111; margin: 9pt 0 4pt; padding-bottom: 1.5pt; }
  ul { margin: 2pt 0 0; padding-left: 13pt; }
  li { margin: 1pt 0; }
  .skills { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; column-gap: 16pt; }
  .skills li { margin: 1pt 0; }
  .entry { margin-bottom: 5pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; }
  .row > span:last-child { white-space: nowrap; }
  .sub { font-style: italic; }
  .tech { font-weight: 400; color: #444; font-style: italic; margin-left: 4pt; }
  .edu { margin: 1.5pt 0; }
</style>
</head>
<body>
  <h1>Jie (Jack) Deng</h1>
  <div class="contact">${contacts}</div>

  <h2>Skills</h2>
  <ul class="skills">${skills}</ul>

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
