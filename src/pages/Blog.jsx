import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const PURPLE = '#7C3AED'

const styles = {
  hero: {
    padding: '64px 24px 40px',
    background: 'linear-gradient(180deg, #faf9ff 0%, #ffffff 100%)',
    textAlign: 'center',
  },
  badge: {
    display: 'inline-block',
    background: '#EDE9FE',
    color: PURPLE,
    fontSize: 13,
    fontWeight: 600,
    padding: '5px 14px',
    borderRadius: 20,
    marginBottom: 16,
  },
  h1: {
    fontSize: 42,
    fontWeight: 800,
    color: '#0f0818',
    letterSpacing: '-1px',
    marginBottom: 12,
  },
  sub: {
    fontSize: 18,
    color: '#6b7280',
  },
  grid: {
    maxWidth: 1120,
    margin: '0 auto',
    padding: '48px 24px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: 28,
  },
  card: {
    background: '#fff',
    border: '1px solid #f0edfb',
    borderRadius: 16,
    overflow: 'hidden',
    transition: 'box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
  },
  cardImg: {
    width: '100%',
    height: 200,
    objectFit: 'cover',
    background: '#EDE9FE',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 48,
    color: PURPLE,
  },
  cardBody: {
    padding: '20px 24px 24px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  cardDate: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#111827',
    marginBottom: 10,
    lineHeight: 1.3,
  },
  cardExcerpt: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 1.6,
    flex: 1,
    marginBottom: 16,
  },
  cardLink: {
    fontSize: 14,
    fontWeight: 600,
    color: PURPLE,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
  },
  empty: {
    textAlign: 'center',
    padding: '60px 24px',
    color: '#9ca3af',
  },
}

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPosts() {
      const { data, error } = await supabase
        .from('posts')
        .select('id, title, slug, excerpt, published_at, cover_image')
        .eq('published', true)
        .order('published_at', { ascending: false })
      if (!error && data) setPosts(data)
      setLoading(false)
    }
    fetchPosts()
  }, [])

  return (
    <main>
      <div style={styles.hero}>
        <span style={styles.badge}>Jamee Blog</span>
        <h1 style={styles.h1}>Insights for Home Health Leaders</h1>
        <p style={styles.sub}>Practical guidance for agency directors, clinicians, and operations teams.</p>
      </div>

      {loading ? (
        <p style={styles.empty}>Loading posts...</p>
      ) : posts.length === 0 ? (
        <p style={styles.empty}>No posts yet. Check back soon.</p>
      ) : (
        <div style={styles.grid}>
          {posts.map((post) => (
            <div key={post.id} style={styles.card}>
              <div style={styles.cardImg}>
                {post.cover_image
                  ? <img src={post.cover_image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span>✍️</span>
                }
              </div>
              <div style={styles.cardBody}>
                <p style={styles.cardDate}>
                  {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
                </p>
                <h2 style={styles.cardTitle}>{post.title}</h2>
                {post.excerpt && <p style={styles.cardExcerpt}>{post.excerpt}</p>}
                <Link to={`/blog/${post.slug}`} style={styles.cardLink}>
                  Read more →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
