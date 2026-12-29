import './Logo.css'

/** MF monogramı: üstünde işaretçi, altında bant çizgisi. Renkler theme.css'ten; süs, adı saran bağlantı verir. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 19 19" width="38" height="38" shapeRendering="crispEdges" aria-hidden="true">
      <rect className="logo-plate" width="19" height="19" rx="2" />
      <path
        className="logo-ink"
        d="M4 7h1v1h-1zM8 7h1v1h-1zM10 7h5v1h-5zM4 8h2v1h-2zM7 8h2v1h-2zM10 8h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h4v1h-4zM4 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM4 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM4 13h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM0 15h19v1h-19zM1 17h1v1h-1zM3 17h1v1h-1zM5 17h11v1h-11zM17 17h1v1h-1z"
      />
      <path className="logo-mark" d="M6 2h7v1h-7zM7 3h5v1h-5zM8 4h3v1h-3zM9 5h1v1h-1z" />
    </svg>
  )
}
