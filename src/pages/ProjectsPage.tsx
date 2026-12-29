import { useState } from 'react'
import { ProjectRows } from '../components/Rows'
import { CATEGORIES, PROJECTS, type Category } from '../content/projects'
import { useT } from '../lib/i18n'
import './ProjectsPage.css'

const FILTERS = ['all', ...CATEGORIES] as const

export function ProjectsPage() {
  const t = useT()
  const [filter, setFilter] = useState<'all' | Category>('all')

  return (
    <div className="page page-body">
      <h1 className="h1">{t('nav.projects')}</h1>
      <div className="chips">
        {FILTERS.map((id) => (
          <button key={id} type="button" className="label chip" aria-pressed={id === filter} onClick={() => setFilter(id)}>
            {t(`projects.filter.${id}`)}
          </button>
        ))}
      </div>
      <ProjectRows projects={filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)} />
    </div>
  )
}
