import { useState } from 'react'

const PURPLE = '#7C3AED'
const PURPLE_LIGHT = '#EDE9FE'
const PURPLE_MID = '#8B5CF6'

const styles = {
  // Hero
  hero: {
    padding: '96px 24px 80px',
    textAlign: 'center',
    background: 'linear-gradient(180deg, #faf9ff 0%, #ffffff 100%)',
  },
  heroInner: {
    maxWidth: 800,
    margin: '0 auto',
  },
  badge: {
    display: 'inline-block',
    background: PURPLE_LIGHT,
    color: PURPLE,
    fontSize: 13,
    fontWeight: 600,
    padding: '5px 14px',
    borderRadius: 20,
    marginBottom: 24,
    letterSpacing: '0.02em',
  },
  h1: {
    fontSize: 'clamp(36px, 6vw, 64px)',
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-1.5px',
    color: '#0f0818',
    marginBottom: 20,
  },
  heroSub: {
    fontSize: 20,
    color: '#6b7280',
    maxWidth: 560,
    margin: '0 auto 36px',
    lineHeight: 1.6,
  },
  heroBtns: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    background: PURPLE,
    color: '#fff',
    border: 'none',
    padding: '14px 28px',
    borderRadius: 10,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnSecondary: {
    background: '#fff',
    color: PURPLE,
    border: `1.5px solid ${PURPLE}`,
    padding: '14px 28px',
    borderRadius: 10,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },

  // Section
  section: {
    padding: '80px 24px',
  },
  sectionInner: {
    maxWidth: 1120,
    margin: '0 auto',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: PURPLE,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 'clamp(28px, 4vw, 42px)',
    fontWeight: 800,
    color: '#0f0818',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: '-0.5px',
  },
  sectionSub: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    maxWidth: 560,
    margin: '0 auto 56px',
    lineHeight: 1.6,
  },

  // Features grid
  featGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 24,
  },
  featCard: {
    background: '#faf9ff',
    border: '1px solid #f0edfb',
    borderRadius: 16,
    padding: '28px 24px',
  },
  featIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  featTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#111827',
    marginBottom: 8,
  },
  featDesc: {
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 1.6,
  },

  // Pricing
  pricingSection: {
    padding: '80px 24px',
    background: '#faf9ff',
  },
  pricingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 24,
    maxWidth: 900,
    margin: '0 auto',
  },
  pricingCard: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: 16,
    padding: 32,
  },
  pricingCardFeatured: {
    background: PURPLE,
    border: `2px solid ${PURPLE}`,
    borderRadius: 16,
    padding: 32,
    color: '#fff',
  },
  planName: {
    fontSize: 14,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 12,
  },
  price: {
    fontSize: 48,
    fontWeight: 800,
    letterSpacing: '-1px',
    lineHeight: 1,
    marginBottom: 4,
  },
  priceUnit: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 20,
  },
  planDivider: {
    borderColor: '#e5e7eb',
    margin: '20px 0',
  },
  planDividerLight: {
    borderColor: 'rgba(255,255,255,0.3)',
    margin: '20px 0',
  },
  planFeature: {
    fontSize: 15,
    marginBottom: 10,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  planBtn: {
    display: 'block',
    width: '100%',
    marginTop: 24,
    padding: '12px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    textAlign: 'center',
    border: `1.5px solid ${PURPLE}`,
    color: PURPLE,
    background: 'transparent',
    cursor: 'pointer',
  },
  planBtnWhite: {
    display: 'block',
    width: '100%',
    marginTop: 24,
    padding: '12px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    textAlign: 'center',
    border: '1.5px solid rgba(255,255,255,0.6)',
    color: '#fff',
    background: 'rgba(255,255,255,0.15)',
    cursor: 'pointer',
  },

  // FAQ
  faqSection: {
    padding: '80px 24px',
  },
  faqList: {
    maxWidth: 720,
    margin: '0 auto',
  },
  faqItem: {
    borderBottom: '1px solid #f0edfb',
    padding: '20px 0',
  },
  faqQ: {
    fontSize: 17,
    fontWeight: 600,
    color: '#111827',
    marginBottom: 8,
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    userSelect: 'none',
  },
  faqA: {
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 1.7,
  },

  // Contact
  contactSection: {
    padding: '80px 24px',
    background: '#faf9ff',
  },
  contactForm: {
    maxWidth: 600,
    margin: '0 auto',
    background: '#fff',
    borderRadius: 20,
    padding: 40,
    border: '1px solid #f0edfb',
    boxShadow: '0 4px 24px rgba(124,58,237,0.06)',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    display: 'block',
    fontSize: 14,
    fontWeight: 600,
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 15,
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s',
  },
  textarea: {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 15,
    outline: 'none',
    fontFamily: 'inherit',
    resize: 'vertical',
    minHeight: 100,
  },
  submitBtn: {
    width: '100%',
    background: PURPLE,
    color: '#fff',
    border: 'none',
    padding: '13px',
    borderRadius: 8,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 4,
  },
}

const FEATURES = [
  {
    icon: '🤖',
    title: 'AI-Powered Guidance',
    desc: 'Clinicians get real-time answers to clinical, documentation, and workflow questions — right when they need them, on any device.',
  },
  {
    icon: '📋',
    title: 'Documentation Support',
    desc: 'Jamee helps clinicians draft and review OASIS, visit notes, and care plans — reducing time spent on paperwork after hours.',
  },
  {
    icon: '🔒',
    title: 'Privacy-First Design',
    desc: 'Role-based access and data controls keep sensitive patient information protected across your entire care team.',
  },
  {
    icon: '⚡',
    title: 'Instant Onboarding',
    desc: 'New clinicians hit the ground running. Jamee surfaces your agency\'s protocols and answers without IT intervention.',
  },
  {
    icon: '📊',
    title: 'Agency-Level Insights',
    desc: 'Directors get visibility into where clinicians are spending time and what questions arise most — so you can improve training.',
  },
  {
    icon: '🔗',
    title: 'Integrates With Your Workflow',
    desc: 'Works alongside your existing EMR and scheduling tools. No rip-and-replace — just a powerful layer on top.',
  },
]

const FAQS = [
  {
    q: 'How does Jamee work for my agency?',
    a: 'You set up Jamee with your agency\'s protocols, policies, and resources. Each clinician gets a personalized AI assistant they can query for clinical guidance, documentation support, and compliance questions throughout their day.',
  },
  {
    q: 'Is there a minimum team size?',
    a: 'No minimum. Whether you have 5 clinicians or 500, Jamee scales to your agency\'s needs. Pricing is per clinician per month.',
  },
  {
    q: 'How long does it take to set up?',
    a: 'Most agencies are up and running within a few days. We guide you through importing your policies and configuring Jamee for your workflow.',
  },
  {
    q: 'Can I customize what Jamee knows?',
    a: 'Yes. You control the knowledge base — upload your agency\'s protocols, FAQs, and training materials so Jamee reflects your specific workflows.',
  },
  {
    q: 'What devices do clinicians use to access Jamee?',
    a: 'Jamee is accessible via web browser and mobile app — so clinicians can use it from their phone in the field, not just at the office.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={styles.faqItem}>
      <div style={styles.faqQ} onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span style={{ color: PURPLE, fontSize: 20, lineHeight: 1 }}>{open ? '−' : '+'}</span>
      </div>
      {open && <p style={styles.faqA}>{a}</p>}
    </div>
  )
}

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', agency: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <span style={styles.badge}>For Home Health Agencies</span>
          <h1 style={styles.h1}>Give every clinician<br />their own AI assistant.</h1>
          <p style={styles.heroSub}>
            Jamee puts instant clinical support, documentation guidance, and agency knowledge
            in every field clinician's pocket — so your team can focus on patients, not paperwork.
          </p>
          <div style={styles.heroBtns}>
            <a href="#contact">
              <button style={styles.btnPrimary}>Book a Demo</button>
            </a>
            <a href="https://jamee.io" target="_blank" rel="noopener noreferrer">
              <button style={styles.btnSecondary}>Try Jamee Free</button>
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={styles.section}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>What Jamee Does</p>
          <h2 style={styles.sectionTitle}>Everything your clinicians need, always available.</h2>
          <p style={styles.sectionSub}>
            From OASIS documentation to compliance questions, Jamee is the always-on assistant
            your care team has been missing.
          </p>
          <div style={styles.featGrid}>
            {FEATURES.map((f) => (
              <div key={f.title} style={styles.featCard}>
                <div style={styles.featIcon}>{f.icon}</div>
                <h3 style={styles.featTitle}>{f.title}</h3>
                <p style={styles.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={styles.pricingSection}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Pricing</p>
          <h2 style={styles.sectionTitle}>Simple, per-clinician pricing.</h2>
          <p style={styles.sectionSub}>
            No hidden fees. No long-term contracts. Scale up or down as your team changes.
          </p>
          <div style={styles.pricingGrid}>
            <div style={styles.pricingCard}>
              <p style={{ ...styles.planName, color: '#6b7280' }}>Starter</p>
              <p style={styles.price}>Free</p>
              <p style={styles.priceUnit}>for solo clinicians</p>
              <hr style={styles.planDivider} />
              <p style={styles.planFeature}><span>✓</span> 1 clinician</p>
              <p style={styles.planFeature}><span>✓</span> AI assistant access</p>
              <p style={styles.planFeature}><span>✓</span> Basic documentation help</p>
              <p style={styles.planFeature}><span>✓</span> Mobile & web access</p>
              <a href="https://jamee.io" target="_blank" rel="noopener noreferrer">
                <button style={styles.planBtn}>Get Started Free</button>
              </a>
            </div>
            <div style={styles.pricingCardFeatured}>
              <p style={{ ...styles.planName, color: 'rgba(255,255,255,0.8)' }}>Agency</p>
              <p style={styles.price}>$25</p>
              <p style={styles.priceUnit}>per clinician / month</p>
              <hr style={styles.planDividerLight} />
              <p style={styles.planFeature}><span>✓</span> Unlimited clinicians</p>
              <p style={styles.planFeature}><span>✓</span> Custom knowledge base</p>
              <p style={styles.planFeature}><span>✓</span> Agency protocol uploads</p>
              <p style={styles.planFeature}><span>✓</span> Director dashboard</p>
              <p style={styles.planFeature}><span>✓</span> Priority support</p>
              <a href="#contact">
                <button style={styles.planBtnWhite}>Book a Demo</button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={styles.faqSection}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>FAQ</p>
          <h2 style={styles.sectionTitle}>Common questions.</h2>
          <div style={styles.faqList}>
            {FAQS.map((item) => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Demo */}
      <section id="contact" style={styles.contactSection}>
        <div>
          <p style={styles.sectionLabel}>Get in Touch</p>
          <h2 style={styles.sectionTitle}>See Jamee in action.</h2>
          <p style={styles.sectionSub}>
            Book a 20-minute demo and see how Jamee works for your agency.
          </p>
          <div style={styles.contactForm}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>We'll be in touch!</h3>
                <p style={{ color: '#6b7280' }}>Thanks for your interest. We'll reach out within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Your Name</label>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Jane Smith"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Work Email</label>
                  <input
                    style={styles.input}
                    type="email"
                    placeholder="jane@youragency.com"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Agency Name</label>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Sunrise Home Health"
                    value={form.agency}
                    onChange={e => setForm({ ...form, agency: e.target.value })}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Tell us about your team</label>
                  <textarea
                    style={styles.textarea}
                    placeholder="How many clinicians? What's your biggest challenge?"
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button type="submit" style={styles.submitBtn}>Book My Demo →</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
