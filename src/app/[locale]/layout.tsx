import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { GeistMono, GeistSans } from '@/lib/fonts'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Footer } from '@/components/Footer'
import { asLocale, routing } from '@/i18n/routing'
import { siteOpenGraph } from '@/lib/siteOpenGraph'
import { ThemeProvider } from '@/components/ThemeProvider'
import { CommandPaletteHost } from '@/components/CommandPaletteHost'
import { SpotlightTracker } from '@/components/SpotlightTracker'
import { SnowHost } from '@/components/SnowHost'
import '../globals.css'

const BASE = process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://jackdeng.cc'

// Tell Next which locales exist. Without this, every page under [locale] that
// did not list its own params (home, the projects and tools lists, a tool's
// page) was rendered on every request despite `revalidate = 3600` — the home
// page, the most visited one, missed the cache every time.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  // asLocale: dotted probes (/wp-login.php) reach this layout as locale
  // "wp-login.php" before it answers 404 (see below).
  const locale = asLocale((await params).locale)
  // The fallback card for pages without their own, with the headline in the
  // page's language: it used to be the English headline on every /zh page.
  const openGraph = await siteOpenGraph(locale)
  const t = await getTranslations({ locale, namespace: 'home' })
  return {
    title: {
      default: 'Jack Deng',
      template: '%s — Jack Deng',
    },
    // The home page's description, in the page's language. It used to be a
    // hard-coded English line, so /zh pages without their own got English.
    description: t('metaDescription'),
    metadataBase: new URL(BASE),
    openGraph,
    twitter: {
      card: 'summary_large_image',
      images: [openGraph.images[0].url],
    },
  }
}

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  // Validate locale. Paths with a dot skip the middleware (see proxy.ts), so
  // /foo.txt, /wp-login.php or /.env arrive here as locale "foo.txt". Seed a
  // real locale before bailing out: otherwise the 404 page's translations
  // fall back to reading request headers, which a statically rendered route
  // may not do, and every such probe answered 500 instead of 404.
  if (!routing.locales.includes(locale as 'en' | 'zh')) {
    setRequestLocale(routing.defaultLocale)
    notFound()
  }

  // Seed next-intl's request locale from the route segment. Without this,
  // getMessages() resolves the locale by reading request headers, which is a
  // dynamic API — and this layout wraps the blog detail page, the one route
  // the build renders statically. The result was DYNAMIC_SERVER_USAGE on every
  // post. Layouts render before pages, so this has to happen here.
  setRequestLocale(locale)

  const messages = await getMessages()

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Jack Deng's Blog (EN)"
          href="/feed.xml?locale=en"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Jack Deng 的博客 (中文)"
          href="/feed.xml?locale=zh"
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            {/* Keyboard-only escape hatch past the nav — visible on focus */}
            <a href="#main" className="ds-skip-link">
              {messages.common.skipToContent as string}
            </a>
            {children}
            <Footer />
            <CommandPaletteHost />
            <SpotlightTracker />
            <SnowHost />
          </ThemeProvider>
        </NextIntlClientProvider>
        {/* Page views, same-origin under /_vercel/insights and cookie-free, so
            neither the CSP nor a consent banner needs to change. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
