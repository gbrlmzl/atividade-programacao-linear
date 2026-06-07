import React, { useState } from 'react'

const CONSTRAINTS = [
  { label: '🌾 Massa', expr: '0.5x + 0.5y ≤ M', desc: 'Cada pizza usa 0,5 kg de massa' },
  { label: '🧀 Queijo', expr: '0.3x + 0.2y ≤ Q', desc: 'Mussarela usa mais queijo' },
  { label: '🍅 Molho', expr: '0.2x + 0.2y ≤ Mo', desc: 'Ambas usam a mesma quantidade' },
  { label: '🌶️ Calabresa', expr: '0.15y ≤ C', desc: 'Só a calabresa usa este insumo' },
]

export default function InfoBox() {
  const [open, setOpen] = useState(false)

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Accordion header */}
      <button
        id="infobox-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          fontFamily: 'var(--font-body)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            //background: 'linear-gradient(135deg, var(--red), var(--orange))',
            borderRadius: 8,
            padding: '4px 10px',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}>
            ℹ️
          </span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.1rem',
            color: 'var(--brown)',
          }}>
            Como calculamos?
          </span>
        </div>
        <span style={{
          fontSize: '1.2rem',
          color: 'var(--red)',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          display: 'inline-block',
        }}>
          ▾
        </span>
      </button>

      {/* Accordion body */}
      <div style={{
        maxHeight: open ? 600 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.4s ease',
      }}>
        <div style={{ padding: '0 24px 24px' }}>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
            lineHeight: 1.7,
            marginBottom: 20,
          }}>
            Usamos <strong style={{ color: 'var(--brown)' }}>Programação Linear Inteira</strong> para
            encontrar a combinação ótima. O algoritmo varre todos os valores inteiros viáveis de{' '}
            <code style={{ background: 'rgba(62,28,0,0.08)', padding: '1px 5px', borderRadius: 4, fontSize: '0.88em', fontWeight: 700 }}>x</code> (mussarela) e calcula
            o máximo de{' '}
            <code style={{ background: 'rgba(62,28,0,0.08)', padding: '1px 5px', borderRadius: 4, fontSize: '0.88em', fontWeight: 700 }}>y</code> (calabresa) que respeita todas as restrições de estoque. <br></br>
            <br></br>
            A restrição de valores inteiros é necessária pois <strong>não é possível produzir ou vender meia pizza</strong>.
          </p>

          {/* Objective function */}
          <div style={{
            background: 'rgba(62,28,0,0.06)',
            borderLeft: '4px solid var(--red)',
            borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
            padding: '14px 16px',
            marginBottom: 16,
            fontFamily: 'monospace',
            fontSize: '1rem',
            fontWeight: 700,
            color: 'var(--brown)',
          }}>
            Maximizar: <span style={{ color: 'var(--red)' }}>Lucro = 20x + 25y</span>
          </div>

          {/* Constraints table */}
          <p style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--brown-mid)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Sujeito às restrições:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CONSTRAINTS.map(({ label, expr, desc }) => (
              <div key={label} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                background: 'rgba(62,28,0,0.04)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 14px',
              }}>
                <span style={{ fontSize: '0.85rem', minWidth: 90, fontWeight: 700, color: 'var(--brown-mid)' }}>{label}</span>
                <div style={{ flex: 1 }}>
                  <code style={{ display: 'block', fontWeight: 800, color: 'var(--brown)', fontSize: '0.88rem' }}>{expr}</code>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 16,
            padding: '10px 14px',
            background: 'rgba(230, 126, 34, 0.08)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.82rem',
            color: 'var(--brown-mid)',
            fontWeight: 600,
          }}>
            💡 Preço de venda: Mussarela <strong>R$ 20</strong> · Calabresa <strong>R$ 25</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
