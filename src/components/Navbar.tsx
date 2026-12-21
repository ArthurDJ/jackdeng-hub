'use client'

import { useTranslations, useLocale } from 'next-intl'
import { useState, useSyncExternalStore } from 'react'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { ThemeToggle } from './ThemeToggle'
import { SnowToggle } from './SnowToggle'
import { commandPaletteStore } from '@/store/commandPaletteStore'

const noopSubscribe = () => () => {}

/** Apple platforms show ⌘K, everything else Ctrl K; the server renders ⌘K. */
function useIsApplePlatform() {
  return useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.platform),
    () => true,
  )
}

export function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const shortcut = t(useIsApplePlatform() ? 'searchShortcut' : 'searchShortcutCtrl')

  const otherLocale = locale === 'en' ? 'zh' : 'en'

  const switchLocale = () => {
    router.replace(pathname, { locale: otherLocale })
  }

  const NAV_LINKS = [
    { href: '/projects' as const, label: t('projects') },
    { href: '/blog'     as const, label: t('blog')     },
    { href: '/tools'    as const, label: t('tools')    },
    { href: '/uses'     as const, label: t('uses')     },
    { href: '/about'    as const, label: t('about')    },
  ]

  const languageOptions = routing.locales.map((l) => {
    const label = t(l === 'zh' ? 'switchToZh' : 'switchToEn')
    return l === locale ? (
      <span key={l} className="ds-seg" aria-current="true" lang={l}>{label}</span>
    ) : (
      <Link key={l} href={pathname} locale={l} className="ds-seg" lang={l} hrefLang={l}>
        {label}
      </Link>
    )
  })

  return (
    <header
      className="ds-nav print:hidden!"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        height: isMenuOpen ? 'auto' : 'var(--nav-h)',
        // Theme tokens, not literals. This used to be a dark literal with a
        // light override keyed on header[data-navbar] — but the attribute sat
        // on <nav>, so the override never matched and light mode got a dark
        // bar with near-black text on it.
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--nav-border)',
        transition: 'height 200ms var(--ease-default)',
      }}
    >
      {/* Sizes are rem so the bar follows the reader's text size; which items
          show at which width is in globals.css (.ds-nav-*), where em media
          queries and a container query on this header fold it into the
          phone layout before it can overflow. */}
      <nav
        className="ds-nav-bar max-w-5xl mx-auto flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontSize: '0.875rem',
            fontWeight: 590,
            color: 'var(--text-primary)',
            textDecoration: 'none',
            letterSpacing: '-0.0125rem',
            whiteSpace: 'nowrap',
            opacity: 1,
            transition: 'opacity 150ms',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
        >
          Jack Deng
        </Link>

        {/* Centre nav */}
        <ul className="ds-nav-wide items-center gap-1" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="ds-nav-link"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  borderRadius: 6,
                  fontSize: '0.875rem',
                  fontWeight: 510,
                  whiteSpace: 'nowrap',
                  color: 'var(--text-tertiary)',
                  textDecoration: 'none',
                  transition: 'color 150ms, background 150ms',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--text-primary)'
                  el.style.background = 'var(--bg-hover)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--text-tertiary)'
                  el.style.background = 'transparent'
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions. `relative` anchors the seasonal snow toggle, which
            sits just left of this group out of flow (SnowToggle.tsx). */}
        <div className="relative flex items-center gap-1">
          <SnowToggle />

          {/* Search — desktop */}
          <button
            onClick={commandPaletteStore.open}
            aria-label={`${t('search')} (${shortcut})`}
            aria-keyshortcuts="Meta+K Control+K"
            className="ds-search-btn ds-nav-wide"
          >
            <svg width="13" height="13" style={{ width: '0.8125rem', height: '0.8125rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <span>{t('search')}</span>
            <kbd className="ds-kbd">{shortcut}</kbd>
          </button>

          {/* Search — mobile */}
          <button
            onClick={commandPaletteStore.open}
            aria-label={t('search')}
            className="ds-nav-narrow ds-nav-t2"
            style={{
              padding: '0.375rem',
              borderRadius: 6,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
              transition: 'background 150ms, color 150ms',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.background = 'var(--bg-hover)'
              el.style.color = 'var(--text-secondary)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.background = 'transparent'
              el.style.color = 'var(--text-tertiary)'
            }}
          >
            <svg width="15" height="15" style={{ width: '0.9375rem', height: '0.9375rem' }} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>

          {/* Language: both options on the wide bar, the current one filled.
              The phone bar keeps the single button that shows the other
              language; when even that has no room it moves to the menu. */}
          <div role="group" aria-label={t('language')} className="ds-seg-group ds-nav-wide">
            {languageOptions}
          </div>
          <button
            onClick={switchLocale}
            aria-label={t('switchLanguage')}
            className="ds-nav-narrow ds-nav-t1"
            style={{
              padding: '0.25rem 0.5625rem',
              borderRadius: 6,
              border: '1px solid var(--border-default)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-tertiary)',
              fontSize: '0.6875rem',
              fontWeight: 510,
              cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            {t(otherLocale === 'zh' ? 'switchToZh' : 'switchToEn')}
          </button>

          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="ds-nav-narrow"
            aria-label={t('menu')}
            aria-expanded={isMenuOpen}
            aria-controls={isMenuOpen ? 'ds-nav-menu' : undefined}
            style={{
              padding: '0.375rem',
              borderRadius: 6,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
            }}
          >
            {isMenuOpen ? (
              <svg width="18" height="18" style={{ width: '1.125rem', height: '1.125rem' }} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="18" height="18" style={{ width: '1.125rem', height: '1.125rem' }} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div id="ds-nav-menu" className="ds-nav-narrow ds-nav-panel px-6 py-4 backdrop-blur-md"
          style={{ borderTop: '1px solid var(--nav-border)', background: 'var(--nav-menu-bg)' }}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0.625rem 0',
                    fontSize: '0.9375rem',
                    fontWeight: 510,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Controls the phone bar had no room for at large text sizes
              (globals.css: .ds-nav-tools shows under 19rem of bar width). */}
          <div className="ds-nav-tools">
            <button
              type="button"
              className="ds-nav-tools-search ds-nav-tools-t2"
              aria-keyshortcuts="Meta+K Control+K"
              onClick={() => { setIsMenuOpen(false); commandPaletteStore.open() }}
            >
              <svg style={{ width: '0.875rem', height: '0.875rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <span>{t('search')}</span>
            </button>
            <SnowToggle className="ds-snow-toggle ds-snow-inline ds-nav-tools-t2" />
            <div role="group" aria-label={t('language')} className="ds-seg-group flex">
              {languageOptions}
            </div>
            <ThemeToggle variant="panel" />
          </div>
        </div>
      )}
    </header>
  )
}
