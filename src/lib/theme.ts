import { useSyncExternalStore } from 'react'

// Tema tercihinin localStorage anahtarı — tek kaynak. `public/theme-init.js` (ilk boyamadan önce temayı uygular,
// modül sistemi dışında) aynı değeri yazar; theme.test.ts ikisinin aynı olduğunu denetler.
export const THEME_STORAGE_KEY = 'theme'

export type Theme = 'light' | 'dark'

const DARK_QUERY = '(prefers-color-scheme: dark)'
const listeners = new Set<() => void>()

/** Geçerli tema: elle seçilmişse `<html data-theme>`, yoksa işletim sistemi tercihi. */
export function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme
  if (chosen === 'light' || chosen === 'dark') return chosen
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  listeners.add(onChange)
  return () => {
    media.removeEventListener('change', onChange)
    listeners.delete(onChange)
  }
}

/** Prerender'da tema bilinmez: 'light' çizilir, tarayıcıda gerçek değere geçer (renkler CSS'ten, titreme olmaz). */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, currentTheme, () => 'light')
}

/** Elle seçim: hemen uygulanır ve hatırlanır. Seçim yapılmadıkça işletim sistemi tercihi izlenir. */
export function chooseTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Depolama kapalı: seçim yalnızca bu sayfa açıkken geçerli.
  }
  for (const listener of listeners) listener()
}
