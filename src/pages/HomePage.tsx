import { ContactLinks } from '../components/ContactLinks'
import { Link } from '../components/Link'
import { Morse } from '../components/Morse'
import { ProjectRows } from '../components/Rows'
import { TechTable } from '../components/TechTable'
import { POSTS } from '../content/posts'
import { PROJECTS } from '../content/projects'
import { useLocale, useT } from '../lib/i18n'
import { pathFor } from '../lib/routes'
import './HomePage.css'

const FEATURED = PROJECTS.filter((project) => project.featured)

export function HomePage() {
  const t = useT()
  const lang = useLocale()
  const [post] = POSTS
  // "… [bağlantı metni] …"
  const [beforeLink, linkText, afterLink] = t('home.radio').split(/[[\]]/)

  return (
    <>
      <section className="page home-about">
        <div>
          <h2 className="h2">{t('nav.about')}</h2>
          <p className="lead">{t('home.about')}</p>
          <p className="lead">
            {beforeLink}
            <Link href={pathFor('project', lang, 'uv-k1')}>{linkText}</Link>
            {afterLink}
          </p>
        </div>
        <TechTable />
      </section>

      <section className="page home-projects">
        <h2 className="h2">{t('nav.projects')}</h2>
        <ProjectRows projects={FEATURED} />
        <p>
          <Link href={pathFor('projects', lang)}>{t('projects.all')}</Link>
        </p>
      </section>

      <section className="home-post">
        <div className="page">
          <Morse />
          <div className="home-post-text">
            <div>
              <h2 className="h2">{post.title[lang]}</h2>
              <p>
                {post.summary[lang]} {t('home.postNote')}
              </p>
            </div>
            <Link href={pathFor('post', lang, post.slug)} className="label button">
              {t('home.readPost')}
            </Link>
          </div>
        </div>
      </section>

      <section className="page home-contact">
        <h2 className="h2">{t('nav.contact')}</h2>
        <ContactLinks />
      </section>
    </>
  )
}
