import React from 'react'

export default function Header() {
  return (
    <header style={{
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '48px 16px 32px',
      textAlign: 'center',
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: '3rem', lineHeight: 1 }}>🍕</span>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.4rem, 8vw, 3.6rem)',
          fontWeight: 900,
          color: '#fff',
          letterSpacing: '-0.02em',
          lineHeight: 1,
          textShadow: '0 2px 16px rgba(0,0,0,0.4)',
        }}>
          PizzaRIA
          <span style={{ marginLeft: 10, fontSize: '0.7em', display: 'inline-block' }}>😄</span>
        </h1>
      </div>

      {/* Tagline */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(1rem, 3vw, 1.2rem)',
        fontWeight: 600,
        color: 'rgba(255,248,240,0.78)',
        maxWidth: 420,
        letterSpacing: '0.02em',
      }}>
        Informe seu estoque e descubra como{' '}
        <span style={{ color: 'var(--orange)', fontWeight: 800 }}>maximizar o lucro</span>{' '}
        com programação linear 📐
      </p>

      {/* Decorative divider */}
      <div style={{
        marginTop: 28,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        opacity: 0.4,
      }}>
        <div style={{ height: 1, width: 80, background: 'var(--cream)' }} />
        <span style={{ color: 'var(--cream)', fontSize: '1.1rem' }}>✦</span>
        <div style={{ height: 1, width: 80, background: 'var(--cream)' }} />
      </div>
    </header>
  )
}
