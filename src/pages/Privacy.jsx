const styles = {
  container: {
    maxWidth: 720,
    margin: '0 auto',
    padding: '48px 24px 80px',
  },
  h1: {
    fontSize: 36,
    fontWeight: 800,
    color: '#0f0818',
    marginBottom: 8,
    letterSpacing: '-0.5px',
  },
  updated: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 40,
  },
  h2: {
    fontSize: 20,
    fontWeight: 700,
    color: '#111827',
    marginTop: 36,
    marginBottom: 10,
  },
  p: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 1.7,
    marginBottom: 12,
  },
}

export default function Privacy() {
  return (
    <div style={styles.container}>
      <h1 style={styles.h1}>Privacy Policy</h1>
      <p style={styles.updated}>Last updated: June 2025</p>

      <p style={styles.p}>
        Jamee ("we", "us", or "our") operates the Jamee platform and the jamee.company website. This Privacy Policy describes how we collect, use, and protect information when you use our services.
      </p>

      <h2 style={styles.h2}>Information We Collect</h2>
      <p style={styles.p}>We collect information you provide directly, including your name, email address, agency name, and any content you enter into the platform. We also collect usage data such as pages visited, features used, and device information.</p>

      <h2 style={styles.h2}>How We Use Your Information</h2>
      <p style={styles.p}>We use collected information to provide and improve our services, respond to inquiries, send relevant communications, and analyze platform usage. We do not sell your personal information to third parties.</p>

      <h2 style={styles.h2}>Data Storage and Security</h2>
      <p style={styles.p}>Your data is stored securely using industry-standard encryption. We use Supabase for database services and take reasonable measures to protect against unauthorized access, alteration, or disclosure of your information.</p>

      <h2 style={styles.h2}>Cookies</h2>
      <p style={styles.p}>We use cookies and similar technologies to maintain sessions and improve user experience. You can configure your browser to reject cookies, though some features may not function properly as a result.</p>

      <h2 style={styles.h2}>Third-Party Services</h2>
      <p style={styles.p}>We may use third-party services such as analytics providers. These services have their own privacy policies and we encourage you to review them.</p>

      <h2 style={styles.h2}>Your Rights</h2>
      <p style={styles.p}>You may request access to, correction of, or deletion of your personal data by contacting us at hello@jamee.company. We will respond within a reasonable timeframe.</p>

      <h2 style={styles.h2}>Changes to This Policy</h2>
      <p style={styles.p}>We may update this Privacy Policy from time to time. We will notify users of significant changes via email or a notice on our website.</p>

      <h2 style={styles.h2}>Contact Us</h2>
      <p style={styles.p}>Questions about this policy? Email us at <a href="mailto:hello@jamee.company" style={{ color: '#7C3AED' }}>hello@jamee.company</a>.</p>
    </div>
  )
}
