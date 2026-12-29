import type { ReactNode } from 'react'
import { TechTable } from '../components/TechTable'
import { ABOUT, type Entry } from '../content/about'
import { CV_URL } from '../content/links'
import { useLocale, useT } from '../lib/i18n'
import './AboutPage.css'

export function AboutPage() {
  const t = useT()
  const locale = useLocale()
  const { intro, job, education, events } = ABOUT[locale]

  return (
    <div className="page page-body about">
      <h1 className="h1">{t('nav.about')}</h1>
      <div className="about-intro">
        {intro.map((text) => (
          <p key={text} className="lead">
            {text}
          </p>
        ))}
      </div>
      <p className="about-cv">
        <a href={CV_URL[locale]} download className="label button">
          {t('about.cv')}
        </a>
      </p>

      <section>
        <h2 className="h2">{t('about.experience')}</h2>
        <div className="entries">
          <EntryRow title={job.title} when={job.when}>
            <p>
              <a href={job.url}>{job.company}</a>, {job.kind}
            </p>
            <ul>
              {job.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </EntryRow>
        </div>
      </section>

      <section>
        <h2 className="h2">{t('about.education')}</h2>
        <Entries entries={education} />
      </section>

      <section>
        <h2 className="h2">{t('about.events')}</h2>
        <Entries entries={events} />
      </section>

      <section>
        <h2 className="h2">{t('about.tech')}</h2>
        <TechTable className="facts-wide" />
      </section>
    </div>
  )
}

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <div className="entries">
      {entries.map(({ title, text, when }) => (
        <EntryRow key={title + text} title={title} when={when}>
          <p>{text}</p>
        </EntryRow>
      ))}
    </div>
  )
}

function EntryRow({ title, when, children }: { title: string; when?: string; children: ReactNode }) {
  return (
    <div className="entry">
      <h3 className="label">{title}</h3>
      <div className="entry-text">{children}</div>
      <p className="entry-when">{when}</p>
    </div>
  )
}
