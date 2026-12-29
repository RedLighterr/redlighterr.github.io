import { PostRows } from '../components/Rows'
import { POSTS } from '../content/posts'
import { useT } from '../lib/i18n'
import './BlogPage.css'

export function BlogPage() {
  const t = useT()
  return (
    <div className="page page-body blog">
      <h1 className="h1">{t('nav.blog')}</h1>
      <PostRows posts={POSTS} />
    </div>
  )
}
