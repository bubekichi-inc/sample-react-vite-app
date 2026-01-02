import { Link, useParams } from 'react-router'
import styles from './PostDetailPage.module.css'
import { posts } from '../../data/posts'

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const PostDetailPage = () => {
  const { id } = useParams()
  const post = posts.find((item) => String(item.id) === id)

  if (!post) {
    return (
      <div className={styles.wrapper}>
        <p className={styles.notFound}>記事が見つかりませんでした。</p>
        <Link to="/" className={styles.backLink}>
          記事一覧へ戻る
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <img
        src={post.thumbnailUrl}
        alt={`${post.title} thumbnail`}
        className={styles.thumbnail}
        loading="lazy"
      />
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
      <h1 className={styles.title}>{post.title}</h1>
      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      <div className={styles.footerNav}>
        <Link to="/" className={styles.backLink}>
          記事一覧へ戻る
        </Link>
      </div>
    </div>
  )
}
