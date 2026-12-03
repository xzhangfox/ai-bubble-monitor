'use client'

import { useEffect, useRef } from 'react'
import ThemePicker, { type Theme } from './ThemeToggle'
import ShareAppButton from './ShareAppButton'
import { EcosystemLinks } from './EcosystemTicker'
import type { Lang } from './useLanguage'

export default function SettingsSheet({ lang, toggleLanguage, theme, selectTheme, onClose }: {
  lang: Lang; toggleLanguage: () => void; theme: Theme;
  selectTheme: (theme: Theme) => void; onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const zh = lang === 'zh'
  useEffect(() => {
    const dialog = dialogRef.current!
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const overflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      opener?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialogRef} className="flux-settings" aria-labelledby="settings-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }} onKeyDown={e => {
    if (e.key !== 'Tab') return
    const controls = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button,a[href],summary')).filter(el => {
      const closed = el.closest('details:not([open])')
      return el.getClientRects().length > 0 && (!closed || el.tagName === 'SUMMARY')
    })
    const first = controls[0], last = controls[controls.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
  }}>
    <div className="settings-panel">
      <header className="settings-header">
        <div><p className="section-label">Flux AI Bubble Monitor</p><h2 id="settings-title">{zh ? '设置' : 'Settings'}</h2></div>
        <button type="button" className="settings-close" aria-label={zh ? '关闭设置' : 'Close settings'} onClick={onClose}>×</button>
      </header>
      <div className="settings-body">
        <section><h3>{zh ? '语言' : 'Language'}</h3><div className="settings-options">{([['en', 'English'], ['zh', '简体中文']] as const).map(([id, name]) => (
          <button type="button" key={id} className="settings-option" lang={id} aria-pressed={lang === id} onClick={() => { if (lang !== id) toggleLanguage() }}>{name}</button>
        ))}</div></section>
        <section><h3>{zh ? '应用主题' : 'App theme'}</h3><ThemePicker theme={theme} onChange={selectTheme}/><p className="settings-note">{zh ? 'Depends 随当地时间呈现不同天空与天气。偏好保存在此设备。' : 'Depends brings a changing sky with your local time. Preferences are saved on this device.'}</p></section>
        <section><h3>{zh ? '分享' : 'Share'}</h3><ShareAppButton label={zh ? '分享 AI Bubble Monitor' : 'Share AI Bubble Monitor'} copiedLabel={zh ? '链接已复制' : 'Link copied'} text={zh ? '一起了解 AI 市场的泡沫指标。' : 'Explore the signals behind the AI market.'}/></section>
        <details><summary>{zh ? '试试其他 Flux 应用' : 'Try our other apps'}</summary><EcosystemLinks/></details>
      </div>
    </div>
  </dialog>
}
