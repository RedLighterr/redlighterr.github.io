import type { ComponentType } from 'react'
import { Link } from '../components/Link'
import { POSTS } from '../content/posts'
import * as morseWaterfall from '../content/posts/morse-waterfall'
import type { Localized } from '../content/types'
import { useLocale, useT } from '../lib/i18n'
import { pathFor } from '../lib/routes'
import './PostPage.css'

/** Yazı gövdeleri, `POSTS`'taki slug'a göre. */
const BODIES: Record<string, Localized<ComponentType>> = {
  'morse-waterfall': { tr: morseWaterfall.Tr, en: morseWaterfall.En },
}

export function PostPage({ slug }: { slug: string }) {
  const t = useT()
  const lang = useLocale()
  const post = POSTS.find((p) => p.slug === slug)!
  const Body = BODIES[slug][lang]

  return (
    <div className="page page-body">
      <h1 className="title post-title">{post.title[lang]}</h1>
      <div className="post-columns">
        <aside>
          <p>{post.date[lang]}</p>
          <p>{post.topics[lang]}</p>
          <p className="post-source">
            <a href={post.source}>{t('post.source')}</a>
          </p>
        </aside>
        <div className="post-body">
          <article>
            <Body />
          </article>
          <Link href={pathFor('blog', lang)} className="label button">
            {t('post.all')}
          </Link>
        </div>
      </div>
    </div>
  )
}
