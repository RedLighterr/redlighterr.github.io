import { ABOUT } from '../content/about'
import { useLocale } from '../lib/i18n'

export function TechTable({ className = '' }: { className?: string }) {
  const { tech } = ABOUT[useLocale()]
  return (
    <dl className={`facts ${className}`}>
      {tech.map(({ label, items }) => (
        <div key={label}>
          <dt className="label">{label}</dt>
          <dd>{items}</dd>
        </div>
      ))}
    </dl>
  )
}
