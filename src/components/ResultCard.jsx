import React, { useEffect, useState } from 'react'

const CARD_STYLE = {
  background: 'linear-gradient(135deg, #C0392B 0%, #E67E22 100%)',
  borderRadius: 'var(--radius-lg)',
  padding: '32px 24px',
  width: '100%',
  maxWidth: 540,
  boxShadow: '0 12px 40px rgba(192,57,43,0.4), 0 4px 12px rgba(0,0,0,0.2)',
  color: '#fff',
  position: 'relative',
  overflow: 'hidden',
}

export default function ResultCard({ result }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Trigger animation whenever result changes
    setVisible(false)
    const t = setTimeout(() => setVisible(true), 40)
    return () => clearTimeout(t)
  }, [result])

  const isEmpty = result.lucro === 0 && result.mussarela === 0 && result.calabresa === 0

  return (
    <div
      style={{
        ...CARD_STYLE,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
      aria-live="polite"
    >
      {/* Decorative circle background */}
      <div style={{
        position: 'absolute',
        right: -40,
        top: -40,
        width: 180,
        height: 180,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        left: -20,
        bottom: -30,
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
        pointerEvents: 'none',
      }} />

      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.4rem',
        fontWeight: 700,
        marginBottom: 20,
        letterSpacing: '0.01em',
        textShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }}>
        🎯 Resultado Ótimo
      </h2>

      {isEmpty ? (
        <p style={{
          fontSize: '1.05rem',
          fontWeight: 600,
          opacity: 0.92,
          lineHeight: 1.5,
        }}>
          ⚠️ Estoque insuficiente para produzir pizzas.<br />
          <span style={{ fontSize: '0.9rem', opacity: 0.78, fontWeight: 500 }}>
            Tente aumentar os valores de estoque.
          </span>
        </p>
      ) : (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            marginBottom: 20,
          }}>
            <StatBox
              icon="🍕"
              label="Mussarela"
              value={result.mussarela}
              unit="pizzas"
            />
            <StatBox
              icon="🌶️"
              label="Calabresa"
              value={result.calabresa}
              unit="pizzas"
            />
          </div>

          {/* Lucro total */}
          <div style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(4px)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}>
            <span style={{ fontSize: '1rem', fontWeight: 700, opacity: 0.92 }}>
              💰 Lucro Máximo
            </span>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              textShadow: '0 2px 8px rgba(0,0,0,0.2)',
            }}>
              R$ {result.lucro.toLocaleString('pt-BR')}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

function StatBox({ icon, label, value, unit }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.15)',
      borderRadius: 'var(--radius-md)',
      padding: '14px 16px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '1.8rem', marginBottom: 4 }}>{icon}</div>
      <div style={{ fontWeight: 800, fontSize: '1.7rem', lineHeight: 1, fontFamily: 'var(--font-display)' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.8rem', fontWeight: 700, opacity: 0.82, marginTop: 2 }}>
        {unit} de {label}
      </div>
    </div>
  )
}
