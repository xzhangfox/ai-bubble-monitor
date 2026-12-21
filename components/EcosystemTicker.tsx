'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'

// Shared gold mark used across every Flux surface — same gradient stops as
// Portfolio WebSite/public/logos/*.svg so the family reads as one system.
const EcosystemGoldDefs = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#BF953F" />
      <stop offset="25%" stopColor="#FCF6BA" />
      <stop offset="50%" stopColor="#B38728" />
      <stop offset="75%" stopColor="#FBF5B7" />
      <stop offset="100%" stopColor="#AA771C" />
    </linearGradient>
  </defs>
)

// Every other Flux surface, canonical order, AI Bubble Monitor excluded.
const ECOSYSTEM_APPS = [
  {
    id: 'portfolio',
    name: 'Portfolio Website',
    url: 'https://xzhangfox.github.io',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]">
        <EcosystemGoldDefs id="eco_portfolio" />
        <ellipse cx="50" cy="50" rx="40" ry="16" fill="none" stroke="url(#eco_portfolio)" strokeWidth="5" opacity="0.7" transform="rotate(-24 50 50)" />
        <circle cx="50" cy="50" r="12" fill="url(#eco_portfolio)" />
        <circle cx="83" cy="38" r="6" fill="url(#eco_portfolio)" transform="rotate(-24 50 50)" />
      </svg>
    ),
  },
  {
    id: 'nutrition',
    name: 'Flux Nutrition',
    url: 'https://flux-fox-1121.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]" fill="none">
        <EcosystemGoldDefs id="eco_nutrition" />
        <path d="M 5 45 Q 5 85 50 85 Q 95 85 95 45" stroke="url(#eco_nutrition)" strokeWidth="8" strokeLinecap="round" />
        <line x1="28" y1="72" x2="28" y2="55" stroke="url(#eco_nutrition)" strokeWidth="10" strokeLinecap="round" />
        <line x1="39" y1="78" x2="39" y2="45" stroke="url(#eco_nutrition)" strokeWidth="10" strokeLinecap="round" />
        <line x1="50" y1="80" x2="50" y2="35" stroke="url(#eco_nutrition)" strokeWidth="10" strokeLinecap="round" />
        <line x1="61" y1="78" x2="61" y2="50" stroke="url(#eco_nutrition)" strokeWidth="10" strokeLinecap="round" />
        <line x1="72" y1="72" x2="72" y2="60" stroke="url(#eco_nutrition)" strokeWidth="10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'finance',
    name: 'Flux Finance',
    url: 'https://flux-finance-ivory.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]" fill="none">
        <EcosystemGoldDefs id="eco_finance" />
        <circle cx="50" cy="50" r="38" stroke="url(#eco_finance)" strokeWidth="12" />
        <circle cx="50" cy="50" r="24" stroke="url(#eco_finance)" strokeWidth="2" opacity="0.8" />
      </svg>
    ),
  },
  {
    id: 'career',
    name: 'Flux Career',
    url: 'https://flux-career-cyan.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]" fill="none">
        <EcosystemGoldDefs id="eco_career" />
        <rect x="25" y="25" width="50" height="50" stroke="url(#eco_career)" strokeWidth="7" />
        <rect x="40" y="40" width="20" height="20" stroke="url(#eco_career)" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'path',
    name: 'Flux Path',
    url: 'https://flux-path-fox-1121.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]">
        <EcosystemGoldDefs id="eco_path" />
        <path d="M 82 28 A 38 38 0 1 1 28 82" fill="none" stroke="url(#eco_path)" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d="M50 8 C53 30, 69 46, 92 50 C69 54, 53 70, 50 92 C47 70, 31 54, 8 50 C31 46, 47 30, 50 8 Z" fill="url(#eco_path)" />
      </svg>
    ),
  },
  {
    id: 'glow',
    name: 'Flux Glow',
    url: 'https://flux-glow.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]" fill="none">
        <image href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27100 88 800 800%27 fill=%27none%27%3E %3Cdefs%3E%3ClinearGradient id=%27fgG%27 x1=%27100%27 y1=%2788%27 x2=%27900%27 y2=%27888%27 gradientUnits=%27userSpaceOnUse%27%3E %3Cstop offset=%270.1%27 stop-color=%27%23BF953F%27/%3E%3Cstop offset=%270.3%27 stop-color=%27%23FCF6BA%27/%3E%3Cstop offset=%270.5%27 stop-color=%27%23B38728%27/%3E %3Cstop offset=%270.7%27 stop-color=%27%23FBF5B7%27/%3E%3Cstop offset=%270.9%27 stop-color=%27%23AA771C%27/%3E%3C/linearGradient%3E %3ClinearGradient id=%27fgP%27 x1=%27100%27 y1=%2788%27 x2=%27900%27 y2=%27888%27 gradientUnits=%27userSpaceOnUse%27%3E%3Cstop offset=%270%27 stop-color=%27%23FFFBEA%27/%3E%3Cstop offset=%270.5%27 stop-color=%27%23E9DDB8%27/%3E%3Cstop offset=%271%27 stop-color=%27%23FFF6D6%27/%3E%3C/linearGradient%3E %3ClinearGradient id=%27fgB%27 x1=%27100%27 y1=%2788%27 x2=%27900%27 y2=%27888%27 gradientUnits=%27userSpaceOnUse%27%3E%3Cstop offset=%270%27 stop-color=%27%237A5420%27/%3E%3Cstop offset=%270.5%27 stop-color=%27%23B07A2A%27/%3E%3Cstop offset=%271%27 stop-color=%27%236A4515%27/%3E%3C/linearGradient%3E%3Cmask id=%27fgM%27 maskUnits=%27userSpaceOnUse%27 x=%270%27 y=%270%27 width=%271000%27 height=%271000%27%3E%3Crect width=%271000%27 height=%271000%27 fill=%27%23fff%27/%3E%3Cpath d=%27M192 222 C 230 200 265 194 302 198%27 stroke=%27%23000%27 stroke-width=%2710.5%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M246 432 C 228 350 214 270 214 200%27 stroke=%27%23000%27 stroke-width=%2710.5%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M262 420 L282 354 L302 414%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M376 508 L392 500%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M500 772 L500 798 Q 484 828 452 814%27 stroke=%27%23000%27 stroke-width=%2712.8%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M394 764 Q 396 806 430 822%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M232 640 Q 196 650 176 660%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M234 694 Q 200 712 178 728%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cellipse cx=%27402%27 cy=%27461%27 rx=%2726%27 ry=%2721%27 fill=%27%23000%27/%3E%3Cpath d=%27M 808 222 C 770 200 735 194 698 198%27 stroke=%27%23000%27 stroke-width=%2710.5%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 754 432 C 772 350 786 270 786 200%27 stroke=%27%23000%27 stroke-width=%2710.5%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 738 420 L 718 354 L 698 414%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 624 508 L 608 500%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 500 772 L 500 798 Q 516 828 548 814%27 stroke=%27%23000%27 stroke-width=%2712.8%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 606 764 Q 604 806 570 822%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 768 640 Q 804 650 824 660%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 766 694 Q 800 712 822 728%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cellipse cx=%27598%27 cy=%27461%27 rx=%2726%27 ry=%2721%27 fill=%27%23000%27/%3E%3Cpath d=%27M440 836 Q 500 852 560 836%27 stroke=%27%23000%27 stroke-width=%279.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cdefs%3E%3CclipPath id=%27fgE%27%3E%3Cpath d=%27M270 572 L430 572 L430 700 L270 700Z%27/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%27url(%23fgE)%27%3E%3Cellipse cx=%27368%27 cy=%27616%27 rx=%2738%27 ry=%2758%27 stroke=%27%23000%27 stroke-width=%2710.5%27/%3E%3Cellipse cx=%27372%27 cy=%27620%27 rx=%2717%27 ry=%2742%27 fill=%27%23000%27/%3E%3C/g%3E%3Ccircle cx=%27358%27 cy=%27590%27 r=%2711%27 fill=%27%23fff%27/%3E%3Cpath d=%27M284 570 L414 570%27 stroke=%27%23000%27 stroke-width=%2724.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M290 586 Q 300 668 360 680 Q 400 684 412 640%27 stroke=%27%23000%27 stroke-width=%2712.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M586 600 Q 650 652 716 596%27 stroke=%27%23000%27 stroke-width=%2724.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M716 596 L738 580%27 stroke=%27%23000%27 stroke-width=%2715.0%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M712 608 L738 606%27 stroke=%27%23000%27 stroke-width=%2713.5%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M440 712 Q 500 690 560 712 Q 552 748 500 770 Q 448 748 440 712Z%27 fill=%27%23000%27/%3E%3Cpath d=%27M440 712 Q 500 690 560 712 Q 552 748 500 770 Q 448 748 440 712Z%27 stroke=%27%23000%27 stroke-width=%277.5%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/mask%3E%3C/defs%3E%3Cg mask=%27url(%23fgM)%27%3E%3Cpath d=%27M500 298 L488 296 L476 264 L466 294 Q 440 290 405 292 C 340 228 262 150 216 122 Q 190 110 186 150 C 188 250 204 360 232 442 L194 430 L218 478 L206 520 L176 588 L234 598 L160 628 L236 650 L150 692 L240 700 L160 750 L252 744 L206 790 L282 782 L276 818 Q 340 834 410 836 L428 862 L452 846 L476 864 L500 850Z%27 fill=%27url(%23fgG)%27 stroke=%27url(%23fgG)%27 stroke-width=%2715%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 500 298 L 512 296 L 524 264 L 534 294 Q 560 290 595 292 C 660 228 738 150 784 122 Q 810 110 814 150 C 812 250 796 360 768 442 L 806 430 L 782 478 L 794 520 L 824 588 L 766 598 L 840 628 L 764 650 L 850 692 L 760 700 L 840 750 L 748 744 L 794 790 L 718 782 L 724 818 Q 660 834 590 836 L 572 862 L 548 846 L 524 864 L 500 850 Z%27 fill=%27url(%23fgG)%27 stroke=%27url(%23fgG)%27 stroke-width=%2715%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M248 598 L234 598 L160 628 L236 650 L150 692 L240 700 L160 750 L252 744 L206 790 L282 782 L276 818 Q 340 834 410 836 L428 862 L452 846 L476 864 L500 850 L500 708 L440 704 Q 400 692 330 688 Q 272 680 248 598Z%27 fill=%27url(%23fgP)%27 stroke=%27url(%23fgP)%27 stroke-width=%2715%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 752 598 L 766 598 L 840 628 L 764 650 L 850 692 L 760 700 L 840 750 L 748 744 L 794 790 L 718 782 L 724 818 Q 660 834 590 836 L 572 862 L 548 846 L 524 864 L 500 850 L 500 708 L 560 704 Q 600 692 670 688 Q 728 680 752 598 Z%27 fill=%27url(%23fgP)%27 stroke=%27url(%23fgP)%27 stroke-width=%2715%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M246 432 C 228 350 214 270 214 200 C 260 205 300 230 330 270 C 345 330 340 400 320 420 Q 280 432 246 432Z%27 fill=%27url(%23fgP)%27/%3E%3Cpath d=%27M 754 432 C 772 350 786 270 786 200 C 740 205 700 230 670 270 C 655 330 660 400 680 420 Q 720 432 754 432 Z%27 fill=%27url(%23fgP)%27/%3E%3Cellipse cx=%27402%27 cy=%27461%27 rx=%2726%27 ry=%2721%27 fill=%27url(%23fgP)%27/%3E%3Cellipse cx=%27598%27 cy=%27461%27 rx=%2726%27 ry=%2721%27 fill=%27url(%23fgP)%27/%3E%3Cpath d=%27M192 222 C 230 200 265 194 302 198 C 270 170 240 140 216 122 Q 190 110 186 150 C 186 175 188 200 192 222Z%27 fill=%27url(%23fgB)%27 stroke=%27url(%23fgB)%27 stroke-width=%2715%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M 808 222 C 770 200 735 194 698 198 C 730 170 760 140 784 122 Q 810 110 814 150 C 814 175 812 200 808 222 Z%27 fill=%27url(%23fgB)%27 stroke=%27url(%23fgB)%27 stroke-width=%2715%27 stroke-linejoin=%27round%27/%3E%3C/g%3E%3C/svg%3E" x="0" y="0" width="100" height="100" />
      </svg>
    ),
  },
  {
    id: 'scribe',
    name: 'Flux Scribe',
    url: 'https://flux-scribe-otzr.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]" fill="none">
        <EcosystemGoldDefs id="eco_scribe" />
        <circle cx="50" cy="50" r="14.5" stroke="url(#eco_scribe)" strokeWidth="3.5" />
        <path d="M50.0 28.0L50.0 10.3M53.1 28.2L55.6 11.3M56.2 28.9L60.4 14.5M59.1 30.0L65.1 16.9M61.9 31.5L69.9 19.1M64.4 33.4L73.6 22.8M66.6 35.6L75.7 27.7M68.5 38.1L77.9 32.1M70.0 40.9L81.5 35.6M71.1 43.8L84.8 39.8M71.8 46.9L84.4 45.0M72.0 50.0L80.7 50.0M71.8 53.1L77.5 54.0M71.1 56.2L77.7 58.1M70.0 59.1L79.5 63.5M68.5 61.9L79.7 69.1M66.6 64.4L77.5 73.8M64.4 66.6L74.4 78.2M61.9 68.5L71.1 82.8M59.1 70.0L66.6 86.3M56.2 71.1L60.6 86.2M53.1 71.8L54.8 83.6M50.0 72.0L50.0 82.1M46.9 71.8L45.2 83.6M43.8 71.1L39.4 86.2M40.9 70.0L33.4 86.3M38.1 68.5L28.9 82.8M35.6 66.6L25.6 78.2M33.4 64.4L22.5 73.8M31.5 61.9L20.3 69.1M30.0 59.1L20.5 63.5M28.9 56.2L22.3 58.1M28.2 53.1L22.5 54.0M28.0 50.0L19.3 50.0M28.2 46.9L15.6 45.0M28.9 43.8L15.2 39.8M30.0 40.9L18.5 35.6M31.5 38.1L22.1 32.1M33.4 35.6L24.3 27.7M35.6 33.4L26.4 22.8M38.1 31.5L30.1 19.1M40.9 30.0L34.9 16.9M43.8 28.9L39.6 14.5M46.9 28.2L44.4 11.3" stroke="url(#eco_scribe)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'trends',
    name: 'Flux Trends',
    url: 'https://trend-board-flax.vercel.app/',
    logo: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(191,149,63,0.4)]" fill="none">
        <EcosystemGoldDefs id="eco_trends" />
        <circle cx="50" cy="50" r="40" stroke="url(#eco_trends)" strokeWidth="3.5" opacity="0.45" />
        <polyline points="24,66 39,52 51,59 70,36" stroke="url(#eco_trends)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="74" cy="31" r="7.5" fill="url(#eco_trends)" />
      </svg>
    ),
  },
] as const

export function EcosystemLinks() {
  return <div className="settings-apps">{ECOSYSTEM_APPS.map(app => (
    <a key={app.id} href={app.url} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">{app.logo}</span><span>{app.name}</span>
      <span aria-hidden="true">↗</span>
    </a>
  ))}</div>
}

export default function EcosystemTicker() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)
  const hasMoved = useRef(false)
  const displayApps = [...ECOSYSTEM_APPS, ...ECOSYSTEM_APPS, ...ECOSYSTEM_APPS]

  useEffect(() => {
    let animationId: number
    const animate = () => {
      if (scrollRef.current && !isPaused && !isDragging) {
        scrollRef.current.scrollLeft += 0.5
        const container = scrollRef.current
        const setWidth = container.scrollWidth / 3
        if (container.scrollLeft >= setWidth * 2) {
          container.scrollLeft -= setWidth
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft += setWidth
        }
      }
      animationId = requestAnimationFrame(animate)
    }
    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [isPaused, isDragging])

  const handleAppClick = (url: string, e: MouseEvent) => {
    if (hasMoved.current) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    if (!url) return
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const onMouseDown = (e: MouseEvent) => {
    setIsDragging(true)
    setIsPaused(true)
    hasMoved.current = false
    startX.current = e.pageX - scrollRef.current!.offsetLeft
    scrollLeft.current = scrollRef.current!.scrollLeft
  }
  const onMouseLeave = () => {
    setIsDragging(false)
    setIsPaused(false)
  }
  const onMouseUp = () => {
    setIsDragging(false)
    setIsPaused(false)
  }
  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current!.offsetLeft
    const walk = (x - startX.current) * 1.5
    if (Math.abs(walk) > 5) hasMoved.current = true
    scrollRef.current!.scrollLeft = scrollLeft.current - walk
  }

  return (
    <div className="mt-12 pt-6 border-t border-white/5">
      <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-4">More from Flux</p>
      <div
        className="w-full overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing"
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div className="flex w-max">
          {displayApps.map((app, idx) => (
            <div key={`${app.id}-${idx}`} className="mx-3 py-2">
              <button
                onClick={(e) => handleAppClick(app.url, e)}
                className="w-20 h-20 rounded-2xl bg-surface-card border border-white/5 flex flex-col items-center justify-center gap-1 transition-transform duration-300 hover:scale-110 group/item relative hover:border-gold/50 hover:bg-gold/5 cursor-pointer shadow-lg shadow-black/50"
              >
                <div className="w-9 h-9 flex items-center justify-center transition-transform duration-300 group-hover/item:-translate-y-1">
                  {app.logo}
                </div>
                <span className="text-[6px] font-bold uppercase tracking-wider opacity-0 group-hover/item:opacity-100 transition-opacity absolute bottom-2 w-full text-center px-1 leading-tight text-gold">
                  {app.name}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
