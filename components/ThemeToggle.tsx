'use client'

import { useEffect, useState } from 'react'
import { SkyLayers } from './sky/SkyBackdrop'

// Bubble Monitor's look is Flux's Dark Luxury (black and gold); Depends is
// the Flux family's daylight theme: a live sky that follows the local time
// and weather, behind frosted glass. Same storage key as every Flux app.
// Theme names are English in every language.
type Theme = 'dark' | 'sky'
const NAMES: Record<Theme, string> = { dark: 'Dark Luxury', sky: 'Depends' }
const KEY = 'flux_theme'

function apply(theme: Theme) {
  if (theme === 'sky') document.documentElement.setAttribute('data-theme', 'sky')
  else document.documentElement.removeAttribute('data-theme')
}

export default function ThemeToggle({ label }: { label: string }) {
  const [theme, setTheme] = useState<Theme>('dark')
  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch {}
    if (saved === 'sky') { setTheme('sky'); apply('sky') }
  }, [])
  const next: Theme = theme === 'sky' ? 'dark' : 'sky'
  const toggle = () => {
    setTheme(next)
    apply(next)
    try { localStorage.setItem(KEY, next) } catch {}
  }
  return (
    <>
      {theme === 'sky' && <SkyLayers />}
      <button
        type="button"
        onClick={toggle}
        aria-label={`${label}: ${NAMES[theme]}`}
        title={`${label}: ${NAMES[theme]}`}
        className="mr-2 flex items-center gap-1.5 rounded-md border border-gold/30 px-2.5 py-1.5 text-xs text-gold/80 hover:bg-gold/10 hover:text-gold transition-all duration-200 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {theme === 'sky' ? (
            <>
              <circle cx="16.5" cy="7.5" r="2.6" />
              <path d="M7 19a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 11.5a3.75 3.75 0 0 1 .25 7.5z" />
            </>
          ) : (
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
          )}
        </svg>
        {NAMES[theme]}
      </button>
    </>
  )
}
