import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
// Prerender edilmiş sayfada scripts/prerender.mjs yazar; dev'de ve 404.html'de yoktur (404'ün dili adrese göre değişir).
const prerenderedPath = root.dataset.path

if (prerenderedPath) {
  // Aynı dosya başka adresten de açılabilir (/tr/about.html, /tr/index.html): adres kanonik yola çevrilir.
  if (window.location.pathname !== prerenderedPath)
    window.history.replaceState(null, '', prerenderedPath + window.location.search + window.location.hash)
  hydrateRoot(
    root,
    <StrictMode>
      <App prerenderedPath={prerenderedPath} />
    </StrictMode>,
  )
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
