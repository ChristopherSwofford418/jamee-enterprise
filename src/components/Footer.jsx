import { Link } from 'react-router-dom'

const styles = {
  footer: {
    background: '#faf9ff',
    borderTop: '1px solid #f0edfb',
    padding: '48px 24px 32px',
    marginTop: 80,
  },
  inner: {
    maxWidth: 1120,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: 40,
  },
  brand: {
    gridColumn: '1 / 2',
  },
  logo: {
    fontSize: 20,
    fontWeight: 700,
    color: '#7C3AED',
    display: 'block',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 1.5,
  },
  colTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 12,
  },
  colLink: {
    display: 'block',
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    transition: 'color 0.15s',
  },
  bottom: {
    maxWidth: 1120,
    margin: '32px auto 0',
    paddingTop: 24,
    borderTop: '1px solid #f0edfb',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  copy: {
    fontSize: 13,
    color: '#9ca3af',
  },
}

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.brand}>
          <span style={styles.logo}>Jamee</span>
          <p style={styles.tagline}>AI-powered assistants for home health clinicians.</p>
        </div>
        <div>
          <p style={styles.colTitle}>Product</p>
          <a href="/#features" style={styles.colLink}>Features</a>
          <a href="/#pricing" style={styles.colLink}>Pricing</a>
          <a href="https://jamee.io" target="_blank" rel="noopener noreferrer" style={styles.colLink}>Sign Up</a>
        </div>
        <div>
          <p style={styles.colTitle}>Company</p>
          <Link to="/blog" style={styles.colLink}>Blog</Link>
          <Link to="/privacy" style={styles.colLink}>Privacy Policy</Link>
          <Link to="/terms" style={styles.colLink}>Terms of Service</Link>
        </div>
        <div>
          <p style={styles.colTitle}>Contact</p>
          <a href="mailto:hello@jamee.company" style={styles.colLink}>hello@jamee.company</a>
        </div>
      </div>
      <div style={styles.bottom}>
        <span style={styles.copy}>© {new Date().getFullYear()} Jamee. All rights reserved.</span>
        <span style={styles.copy}>
          <Link to="/privacy" style={{ color: '#9ca3af' }}>Privacy</Link>
          {' · '}
          <Link to="/terms" style={{ color: '#9ca3af' }}>Terms</Link>
        </span>
      </div>
    </footer>
  )
}
