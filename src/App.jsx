import React, { useState } from 'react'
import Header from './components/Header.jsx'
import StockForm from './components/StockForm.jsx'
import ResultCard from './components/ResultCard.jsx'
import InfoBox from './components/InfoBox.jsx'
import { solve } from './logic/solver.js'

const INITIAL = { massa: '', queijo: '', molho: '', calabresa: '' }

export default function App() {
  const [values, setValues] = useState(INITIAL)
  const [result, setResult] = useState(null)
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(key, val) {
    setValues(v => ({ ...v, [key]: val }))
    setError('')
  }

  function handleCalculate() {
    const { massa, queijo, molho, calabresa } = values
    const nums = [massa, queijo, molho, calabresa]

    if (nums.some(v => v === '' || isNaN(Number(v)))) {
      setError('⚠️ Por favor, preencha todos os campos de estoque com valores válidos.')
      return
    }
    if (nums.some(v => Number(v) < 0)) {
      setError('⚠️ Os valores de estoque devem ser maiores ou iguais a zero.')
      return
    }

    setError('')
    setLoading(true)

    // Small delay for UX feel
    setTimeout(() => {
      const res = solve({
        massa: Number(massa),
        queijo: Number(queijo),
        molho: Number(molho),
        calabresa: Number(calabresa),
      })
      setResult(res)
      setLoading(false)
    }, 350)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleCalculate()
  }

  return (
    <div className="app-wrapper" onKeyDown={handleKeyDown}>
      <Header />

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        width: '100%',
      }}>
        {/* Stock inputs */}
        <StockForm values={values} onChange={handleChange} />

        {/* Error */}
        {error && <p className="error-msg" role="alert">{error}</p>}

        {/* CTA Button */}
        <button
          id="btn-calcular"
          className="btn-primary"
          onClick={handleCalculate}
          disabled={loading}
          aria-label="Calcular lucro máximo"
        >
          {loading ? (
            <>
              <span style={{ animation: 'spin 0.8s linear infinite', display: 'inline-block' }}>🍕</span>
              Calculando…
            </>
          ) : (
            <>
              📐 Calcular Lucro Máximo
            </>
          )}
        </button>

        {/* Result */}
        {result !== null && <ResultCard result={result} />}

        {/* Info box */}
        <InfoBox />

        {/* Footer */}
        <footer style={{
          marginTop: 24,
          color: 'rgba(255,248,240,0.35)',
          fontSize: '0.8rem',
          fontWeight: 600,
          textAlign: 'center',
          letterSpacing: '0.04em',
        }}>
          PizzaRIA 😄 · Programação Linear aplicada à gastronomia
        </footer>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
