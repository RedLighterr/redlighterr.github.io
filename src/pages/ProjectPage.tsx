import { Link } from '../components/Link'
import { PROJECTS } from '../content/projects'
import { useLocale, useT } from '../lib/i18n'
import { pathFor } from '../lib/routes'
import './ProjectPage.css'

export function ProjectPage({ slug }: { slug: string }) {
  const t = useT()
  const lang = useLocale()
  const project = PROJECTS.find((p) => p.slug === slug)!
  const detail = project.detail!

  return (
    <div className="page page-body">
      <p className="project-back">
        <Link href={pathFor('projects', lang)}>{t('projects.all')}</Link>
      </p>
      <h1 className="title">{project.name[lang]}</h1>
      <p className="lead project-lead">{detail.lead[lang]}</p>
      <div className="project-columns">
        <aside>
          <dl className="facts project-facts">
            {detail.facts.map(({ label, value }) => (
              <div key={value}>
                <dt className="label">{label[lang]}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a href={project.repo} className="label button">
            {t('project.openRepo')}
          </a>
        </aside>
        <div className="project-body">
          <p>{detail.body[lang]}</p>
          <h2 className="label">{t('project.apps')}</h2>
          <dl className="facts project-apps">
            {detail.apps.map(({ name, text }) => (
              <div key={name}>
                <dt className="label">{name}</dt>
                <dd>{text[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
