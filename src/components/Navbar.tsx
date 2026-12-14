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

  return (
    <header
      className="print:hidden!"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        height: isMenuOpen ? 'auto' : 52,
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
      <nav
        className="max-w-5xl mx-auto px-6 h-[52px] flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontSize: 14,
            fontWeight: 590,
            color: 'var(--text-primary)',
            textDecoration: 'none',
            letterSpacing: '-0.2px',
            opacity: 1,
            transition: 'opacity 150ms',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
        >
          Jack Deng
        </Link>

        {/* Centre nav */}
        <ul className="hidden sm:flex items-center gap-1" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="ds-nav-link"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 510,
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
            className="ds-search-btn hidden sm:flex"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <span>{t('search')}</span>
            <kbd className="ds-kbd">{shortcut}</kbd>
          </button>

          {/* Search — mobile */}
          <button
            onClick={commandPaletteStore.open}
            aria-label={t('search')}
            className="sm:hidden"
            style={{
              padding: 6,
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
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>

          {/* Language: both options from sm up, the current one filled. Phones
              keep the single button that shows the other language. */}
          <div role="group" aria-label={t('language')} className="ds-seg-group hidden sm:flex">
            {routing.locales.map((l) => {
              const label = t(l === 'zh' ? 'switchToZh' : 'switchToEn')
              return l === locale ? (
                <span key={l} className="ds-seg" aria-current="true" lang={l}>{label}</span>
              ) : (
                <Link key={l} href={pathname} locale={l} className="ds-seg" lang={l} hrefLang={l}>
                  {label}
                </Link>
              )
            })}
          </div>
          <button
            onClick={switchLocale}
            aria-label={t('switchLanguage')}
            className="sm:hidden"
            style={{
              padding: '4px 9px',
              borderRadius: 6,
              border: '1px solid var(--border-default)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-tertiary)',
              fontSize: 11,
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
            className="sm:hidden"
            aria-label={t('menu')}
            aria-expanded={isMenuOpen}
            style={{
              padding: 6,
              borderRadius: 6,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
            }}
          >
            {isMenuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="sm:hidden px-6 py-4 backdrop-blur-md"
          style={{ borderTop: '1px solid var(--nav-border)', background: 'var(--nav-menu-bg)' }}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px 0',
                    fontSize: 15,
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
        </div>
      )}
    </header>
  )
}
