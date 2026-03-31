import { useState, useEffect } from 'react'

const NAV_LINKS = ['Home', 'About', 'Contact']
const SKILLS = ['데이터 분석', 'SQL', 'Python', '데이터 모델링']

const theme = {
  bg: '#03111f',
  card: 'rgba(10,40,75,0.65)',
  border: 'rgba(125,211,252,0.22)',
  accent1: '#7dd3fc',
  accent2: '#38bdf8',
  accent3: '#bae6fd',
  text: '#f0f9ff',
  muted: '#93c5fd',
}

function Section({ id, children, style }) {
  return (
    <section id={id} style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '6rem 1.5rem', ...style
    }}>
      {children}
    </section>
  )
}

function Card({ children, style }) {
  return (
    <div style={{
      background: theme.card, border: `1px solid ${theme.border}`,
      borderRadius: 20, padding: '2rem',
      backdropFilter: 'blur(12px)', ...style
    }}>
      {children}
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <p style={{
      color: theme.accent1, fontWeight: 700, letterSpacing: 4,
      fontSize: '0.78rem', marginBottom: '0.6rem', textTransform: 'uppercase'
    }}>{children}</p>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 100,
      background: scrolled ? 'rgba(3,17,31,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? `1px solid ${theme.border}` : 'none',
      transition: 'all 0.3s', padding: '0 2.5rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60
    }}>
      <span style={{ fontWeight: 800, fontSize: '1.1rem', color: theme.accent1 }}>
        ✦ KJ.dev
      </span>
      <div style={{ display: 'flex', gap: '1.6rem' }}>
        {NAV_LINKS.map(l => (
          <button key={l} onClick={() => scrollTo(l)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: theme.muted, fontSize: '0.9rem', fontWeight: 500,
          }}>{l}</button>
        ))}
      </div>
    </nav>
  )
}

function Hero() {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <Section id="Home" style={{ position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, #0ea5e933, transparent 70%)',
        top: '5%', left: '5%', filter: 'blur(70px)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: 350, height: 350, borderRadius: '50%',
        background: 'radial-gradient(circle, #38bdf833, transparent 70%)',
        bottom: '10%', right: '5%', filter: 'blur(70px)', pointerEvents: 'none'
      }} />
      <div style={{
        width: 118, height: 118, borderRadius: '50%', margin: '0 auto 1.8rem',
        background: `linear-gradient(135deg, ${theme.accent1}, ${theme.accent2})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3rem', boxShadow: `0 0 50px ${theme.accent2}66`,
        border: `3px solid ${theme.accent1}55`
      }}>👤</div>
      <SectionLabel>Hello, World</SectionLabel>
      <h1 style={{
        fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.15,
        marginBottom: '1.1rem',
        background: `linear-gradient(135deg, ${theme.text} 30%, ${theme.accent1})`,
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
      }}>
        안녕하세요,<br />이경준입니다
      </h1>
      <p style={{ color: theme.muted, fontSize: '1.05rem', maxWidth: 460, lineHeight: 1.8, marginBottom: '2.2rem' }}>
        아직 채워나가는 중입니다.<br />
        조금씩 성장하며 이 페이지를 완성해 갈게요. 🚀
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => scrollTo('About')} style={{
          padding: '0.75rem 2rem', borderRadius: 50,
          background: `linear-gradient(135deg, ${theme.accent1}, ${theme.accent2})`,
          border: 'none', color: '#03111f', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem',
          boxShadow: `0 4px 20px ${theme.accent2}55`
        }}>About Me ↓</button>
        <a href="https://github.com/본인GitHub아이디" target="_blank" rel="noopener noreferrer" style={{
          padding: '0.75rem 2rem', borderRadius: 50,
          border: `1.5px solid ${theme.accent1}66`, color: theme.accent1,
          fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem'
        }}>GitHub →</a>
      </div>
    </Section>
  )
}

function About() {
  return (
    <Section id="About">
      <div style={{ maxWidth: 820, width: '100%' }}>
        <SectionLabel>About Me</SectionLabel>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, marginBottom: '2.5rem', color: theme.text }}>
          저를 소개합니다
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <Card>
            <h3 style={{ color: theme.accent1, marginBottom: '1rem', fontSize: '1rem' }}>🙋 Who am I?</h3>
            <p style={{ color: theme.muted, lineHeight: 1.85, fontSize: '0.93rem' }}>
              안녕하세요, <strong style={{ color: theme.text }}>이경준</strong>입니다.<br />
              현재 차근차근 포트폴리오를 채워나가고 있습니다.<br />
              <span style={{ color: theme.accent3 }}>✏️ 내용은 곧 업데이트될 예정이에요!</span>
            </p>
          </Card>
          <Card>
            <h3 style={{ color: theme.accent1, marginBottom: '1rem', fontSize: '1rem' }}>🎓 Education</h3>
            {[
              { year: '곧', text: '학력 업데이트 예정' },
              { year: '곧', text: '경력 업데이트 예정' },
            ].map(({ year, text }, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                <span style={{
                  background: `${theme.accent2}22`, color: theme.accent1,
                  borderRadius: 8, padding: '2px 8px', fontSize: '0.75rem', fontWeight: 700
                }}>{year}</span>
                <span style={{ color: theme.muted, fontSize: '0.88rem' }}>{text}</span>
              </div>
            ))}
          </Card>
          <Card style={{ gridColumn: '1 / -1' }}>
            <h3 style={{ color: theme.accent1, marginBottom: '1.2rem', fontSize: '1rem' }}>⚡ Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
              {SKILLS.map(s => (
                <span key={s} style={{
                  padding: '0.4rem 1.1rem', borderRadius: 50,
                  background: `${theme.accent2}22`, border: `1px solid ${theme.accent2}55`,
                  color: theme.accent1, fontSize: '0.88rem', fontWeight: 600
                }}>{s}</span>
              ))}
              <span style={{
                padding: '0.4rem 1.1rem', borderRadius: 50,
                border: `1px dashed ${theme.muted}44`,
                color: theme.muted, fontSize: '0.88rem', fontStyle: 'italic'
              }}>+ 추가 예정</span>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) { setStatus('success'); setForm({ name: '', email: '', message: '' }) }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: 12,
    background: 'rgba(14,165,233,0.08)', border: `1px solid ${theme.border}`,
    color: theme.text, fontSize: '0.95rem', outline: 'none',
    transition: 'border 0.2s', boxSizing: 'border-box'
  }

  return (
    <Section id="Contact">
      <div style={{ maxWidth: 560, width: '100%' }}>
        <SectionLabel>Contact</SectionLabel>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, marginBottom: '0.6rem', color: theme.text }}>
          문의하기
        </h2>
        <p style={{ color: theme.muted, marginBottom: '2.2rem', fontSize: '0.93rem' }}>
          궁금한 점이 있으시면 편하게 메시지를 남겨주세요!<br />
          <span style={{ color: theme.accent3, fontSize: '0.82rem' }}>
            ※ formspree.io에서 무료 계정 생성 후 YOUR_FORM_ID를 교체하세요.
          </span>
        </p>
        <Card>
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✅</div>
              <p style={{ color: theme.accent1, fontWeight: 700, fontSize: '1.1rem' }}>메시지가 전송되었습니다!</p>
              <p style={{ color: theme.muted, marginTop: '0.5rem', fontSize: '0.9rem' }}>빠른 시일 내에 답변드릴게요.</p>
              <button onClick={() => setStatus('idle')} style={{
                marginTop: '1.5rem', padding: '0.6rem 1.5rem', borderRadius: 50,
                background: `${theme.accent2}33`, border: `1px solid ${theme.accent2}55`,
                color: theme.accent1, cursor: 'pointer', fontSize: '0.9rem'
              }}>다시 보내기</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ color: theme.muted, fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>이름</label>
                <input name="name" value={form.name} onChange={handleChange}
                  placeholder="홍길동" required style={inputStyle}
                  onFocus={e => e.target.style.border = `1px solid ${theme.accent1}`}
                  onBlur={e => e.target.style.border = `1px solid ${theme.border}`} />
              </div>
              <div>
                <label style={{ color: theme.muted, fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>이메일</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="hello@example.com" required style={inputStyle}
                  onFocus={e => e.target.style.border = `1px solid ${theme.accent1}`}
                  onBlur={e => e.target.style.border = `1px solid ${theme.border}`} />
              </div>
              <div>
                <label style={{ color: theme.muted, fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>메시지</label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  placeholder="안녕하세요! 문의 내용을 입력해주세요." required rows={5}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={e => e.target.style.border = `1px solid ${theme.accent1}`}
                  onBlur={e => e.target.style.border = `1px solid ${theme.border}`} />
              </div>
              {status === 'error' && (
                <p style={{ color: '#f87171', fontSize: '0.85rem' }}>전송 실패. 다시 시도해주세요.</p>
              )}
              <button type="submit" disabled={status === 'sending'} style={{
                padding: '0.8rem', borderRadius: 50,
                background: `linear-gradient(135deg, ${theme.accent1}, ${theme.accent2})`,
                border: 'none', color: '#03111f', fontWeight: 700,
                cursor: status === 'sending' ? 'wait' : 'pointer', fontSize: '0.95rem',
                opacity: status === 'sending' ? 0.7 : 1
              }}>
                {status === 'sending' ? '전송 중...' : '메시지 보내기 ✉️'}
              </button>
            </form>
          )}
        </Card>
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: theme.bg, color: theme.text, minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <About />
      <Contact />
      <footer style={{
        textAlign: 'center', padding: '2rem', color: '#2d5a7a',
        borderTop: `1px solid ${theme.border}`, fontSize: '0.82rem'
      }}>
        © 2025 이경준 · Built with React + Vite · Deployed on Cloudflare Pages
      </footer>
    </div>
  )
}