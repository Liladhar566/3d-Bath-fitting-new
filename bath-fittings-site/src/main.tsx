import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { siteConfig } from '@/config/site'
import type { ClientConfig } from '@/clients/types'

const THEME_VARS: Record<keyof NonNullable<ClientConfig['theme']>, string> = {
  ivory: '--color-ivory',
  charcoal: '--color-charcoal',
  charcoalSoft: '--color-charcoal-soft',
  metal: '--color-metal',
  bronze: '--color-bronze',
  line: '--color-line',
}

const theme = (siteConfig as ClientConfig).theme
if (theme) {
  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    const value = theme[key as keyof NonNullable<ClientConfig['theme']>]
    if (value) {
      document.documentElement.style.setProperty(cssVar, value)
    }
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
