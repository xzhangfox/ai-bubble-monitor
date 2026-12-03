import {themeBootstrap} from '../flux-ui/bootstrap';
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AI Bubble Monitor',
  description:
    "A daily, rules-based AI bubble risk gauge built on Ray Dalio's bubble framework, Robert Shiller's valuation research, and Hyman Minsky's financial instability hypothesis.",
  appleWebApp: {
    title: 'Bubble Monitor',
    statusBarStyle: 'black-translucent',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="sky" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head><script dangerouslySetInnerHTML={{__html:themeBootstrap}} /></head>
      <body className="font-sans bg-bg text-white antialiased">{children}</body>
    </html>
  )
}
