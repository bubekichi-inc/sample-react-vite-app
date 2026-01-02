import styles from './PostIndexPage.module.css'
import { posts } from '../../data/posts'

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const makeExcerpt = (htmlString, length = 120) => {
  const plain = htmlString
    .replace(/<br\s*\/?>(\s*)/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return plain.length > length ? `${plain.slice(0, length)}…` : plain
}

export const PostIndexPage = () => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>記事一覧</h1>
      <div className={styles.list}>
        {posts.map((post) => (
          <article key={post.id} className={styles.item}>
            <img
              src={post.thumbnailUrl}
              alt={`${post.title} thumbnail`}
              className={styles.thumbnail}
              loading="lazy"
            />
            <div className={styles.body}>
              <div className={styles.meta}>
                <time className={styles.date} dateTime={post.createdAt}>
                  {formatDate(post.createdAt)}
                </time>
                <div className={styles.categories}>
                  {post.categories.map((category) => (
                    <span key={category} className={styles.category}>
                      {category}
                    </span>
                  ))}
                </div>
              </div>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <div className={styles.excerpt} dangerouslySetInnerHTML={{ __html: makeExcerpt(post.content) }} />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
