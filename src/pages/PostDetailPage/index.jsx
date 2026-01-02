import { Link, useParams } from 'react-router'
import { useEffect, useState } from 'react'
import styles from './PostDetailPage.module.css'
import { API_BASE_URL } from '../../constants'

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const PostDetailPage = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`${API_BASE_URL}/posts/${id}`)

        if (response.status === 404) {
          setPost(null)
          return
        }

        if (!response.ok) throw new Error('Failed to fetch post')

        const { post } = await response.json()

        setPost(post)
      } catch {
        setError('記事の取得に失敗しました。')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [id])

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
        <div className={styles.footerNav}>
          <Link to="/" className={styles.backLink}>
            記事一覧へ戻る
          </Link>
        </div>
      </div>
    )
  }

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

  const categories = Array.isArray(post.categories) ? post.categories : []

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
          {categories.map((category) => (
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
