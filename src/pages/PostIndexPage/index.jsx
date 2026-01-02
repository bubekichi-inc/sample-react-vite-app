import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import styles from './PostIndexPage.module.css'
import { API_BASE_URL } from '../../constants'

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const PostIndexPage = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`${API_BASE_URL}/posts`)

        if (!response.ok) throw new Error('Failed to fetch posts')

        const { posts } = await response.json()

        setPosts(posts)
      } catch {
        setError('記事の取得に失敗しました。')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return (
      <div className={styles.wrapper}>
        <p className={styles.status}>記事を読み込み中です...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.wrapper}>
        <p className={styles.status}>{error}</p>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className={styles.wrapper}>
        <h1 className={styles.title}>記事一覧</h1>
        <p className={styles.status}>記事がありません。</p>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>記事一覧</h1>
      <div className={styles.list}>
        {posts.map((post) => (
          <Link to={`/posts/${post.id}`} key={post.id} className={styles.cardLink}>
            <article className={styles.item}>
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
                <div className={styles.postContent} dangerouslySetInnerHTML={{ __html: post.content}} />
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  )
}
