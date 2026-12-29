import type { Post } from '../content/posts'
import type { Project } from '../content/projects'
import { useLocale } from '../lib/i18n'
import { pathFor } from '../lib/routes'
import { Link } from './Link'
import './Rows.css'

/** Proje satırları: detay sayfası olan oraya, olmayan deposuna gider. */
export function ProjectRows({ projects }: { projects: readonly Project[] }) {
  const lang = useLocale()
  return (
    <div className="rows">
      {projects.map((project) => {
        const cells = (
          <>
            <span className="label">{project.name[lang]}</span>
            <span className="row-text">{project.summary[lang]}</span>
            <span className="row-tech">{project.tech}</span>
          </>
        )
        return project.slug ? (
          <Link key={project.repo} href={pathFor('project', lang, project.slug)} className="row">
            {cells}
          </Link>
        ) : (
          <a key={project.repo} href={project.repo} className="row">
            {cells}
          </a>
        )
      })}
    </div>
  )
}

export function PostRows({ posts }: { posts: readonly Post[] }) {
  const lang = useLocale()
  return (
    <div className="rows">
      {posts.map((post) => (
        <Link key={post.slug} href={pathFor('post', lang, post.slug)} className="row row-post">
          <span className="row-stack">
            <span className="label">{post.title[lang]}</span>
            <span>{post.summary[lang]}</span>
          </span>
          <span className="row-date">{post.date[lang]}</span>
        </Link>
      ))}
    </div>
  )
}
