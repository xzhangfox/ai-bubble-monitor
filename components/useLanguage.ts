'use client'

import { useEffect, useState } from 'react'

export type Lang = 'en' | 'zh'
const STORAGE_KEY = 'ai-bubble-monitor-language'

function preference(): Lang | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh') return saved
    // A language chosen in any Flux app's Settings (shared by the family).
    const shared = JSON.parse(localStorage.getItem('flux_ambient_v2') || 'null')?.language
    return shared === 'en' || shared === 'zh' ? shared : null
  } catch {
    return null
  }
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>('en')

  useEffect(() => {
    const followSystem = () => setLang(preference() ?? ((navigator.languages[0] || navigator.language).toLowerCase().startsWith('zh') ? 'zh' : 'en'))
    followSystem()
    window.addEventListener('languagechange', followSystem)
    return () => window.removeEventListener('languagechange', followSystem)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [lang])

  const toggleLanguage = () => {
    const next = lang === 'en' ? 'zh' : 'en'
    setLang(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
  }

  return { lang, toggleLanguage }
}
