'use client'

import { useTranslations } from 'next-intl'
import { snowStore, useSnow } from '@/store/snowStore'

/** One arm of the flake; the icon is six of them, 60° apart. */
const ARM = 'M12 12V2.5M9.5 4.5 12 7l2.5-2.5'

const SnowflakeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <path key={deg} d={ARM} transform={`rotate(${deg} 12 12)`} />
    ))}
  </svg>
)

/**
 * Navbar switch for the seasonal snowfall. Renders nothing outside the
 * season (or ?snow=1), with reduced motion, on the server and on the first
 * client render; SnowHost decides after mount. The Navbar's right-hand group
 * is `position: relative`, and this sits just left of it out of flow. The
 * menu panel passes `ds-snow-inline` to put it in the panel's row instead.
 */
export function SnowToggle({ className = 'ds-snow-toggle' }: { className?: string }) {
  const t = useTranslations('nav')
  const { available, enabled } = useSnow()
  if (!available) return null

  return (
    <button
      type="button"
      className={className}
      aria-pressed={enabled}
      aria-label={t('snow')}
      title={t(enabled ? 'snowTurnOff' : 'snowTurnOn')}
      onClick={() => snowStore.setEnabled(!enabled)}
    >
      <SnowflakeIcon />
    </button>
  )
}
