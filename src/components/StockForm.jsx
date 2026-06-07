import React from 'react'

const fields = [
  { key: 'massa',     label: 'Massa',     icon: '🌾', placeholder: 'ex: 10', hint: 'kg' },
  { key: 'queijo',    label: 'Queijo',    icon: '🧀', placeholder: 'ex: 5',  hint: 'kg' },
  { key: 'molho',     label: 'Molho',     icon: '🍅', placeholder: 'ex: 4',  hint: 'kg' },
  { key: 'calabresa', label: 'Calabresa', icon: '🌶️', placeholder: 'ex: 3',  hint: 'kg' },
]

export default function StockForm({ values, onChange }) {
  return (
    <div className="card">
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.5rem',
        fontWeight: 700,
        color: 'var(--brown)',
        marginBottom: 6,
      }}>
        📦 Estoque de Ingredientes
      </h2>
      <p style={{
        fontSize: '0.9rem',
        color: 'var(--text-muted)',
        marginBottom: 24,
        fontWeight: 500,
      }}>
        Informe as quantidades disponíveis em quilogramas (kg)
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: 16,
      }}>
        {fields.map(({ key, label, icon, placeholder, hint }) => (
          <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label
              htmlFor={`input-${key}`}
              style={{
                fontWeight: 700,
                fontSize: '0.92rem',
                color: 'var(--brown-mid)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{icon}</span>
              {label}
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id={`input-${key}`}
                type="number"
                min="0"
                step="0.1"
                placeholder={placeholder}
                value={values[key]}
                onChange={(e) => onChange(key, e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 44px 12px 14px',
                  fontSize: '1rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  color: 'var(--brown)',
                  background: 'rgba(62,28,0,0.05)',
                  border: '2px solid rgba(62,28,0,0.14)',
                  borderRadius: 'var(--radius-sm)',
                  outline: 'none',
                  transition: 'border-color 0.18s, box-shadow 0.18s, background 0.18s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--red)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(192,57,43,0.14)'
                  e.target.style.background = '#fff'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(62,28,0,0.14)'
                  e.target.style.boxShadow = 'none'
                  e.target.style.background = 'rgba(62,28,0,0.05)'
                }}
              />
              <span style={{
                position: 'absolute',
                right: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--text-muted)',
                pointerEvents: 'none',
              }}>
                {hint}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
