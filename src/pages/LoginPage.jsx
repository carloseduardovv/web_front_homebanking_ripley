import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { CreditCard, Fingerprint, Lock, LogIn, ArrowLeft } from 'lucide-react'
import { useHBAuth } from '../hooks/useHBAuth.js'
import { extractError } from '../utils/format.js'
import Alert from '../components/ui/Alert.jsx'
import loginHero from '../assets/login-hero.png'

export default function LoginPage() {
  const { login, isAuthenticated } = useHBAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [tarjeta, setTarjeta] = useState(location.state?.tarjeta || '')
  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) navigate('/inicio', { replace: true })
  }, [isAuthenticated, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!/^\d{8}$/.test(dni.trim())) {
      setError('Ingresa un DNI válido de 8 dígitos.')
      return
    }

    setLoading(true)
    try {
      await login(tarjeta.trim(), password)
      navigate('/inicio', { replace: true })
    } catch (err) {
      setError(extractError(err, 'No se pudo iniciar sesión.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: '#fff',
    }}>
      {/* ===== LADO IZQUIERDO: imagen a pantalla completa ===== */}
      <div style={{
        flex: '1 1 45%',
        position: 'relative',
        overflow: 'hidden',
        backgroundImage: `url(${loginHero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        {/* Overlay sutil para que se vea integrada */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(63,29,107,0.15) 0%, rgba(0,0,0,0.05) 50%, rgba(63,29,107,0.25) 100%)',
        }} />
      </div>

      {/* ===== LADO DERECHO: formulario sobre fondo morado/rojo ===== */}
      <div style={{
        flex: '1 1 50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(150deg, #3f1d6b 0%, #5C2D91 55%, #E31E24 100%)',
      }}>
        <div style={{
          position: 'absolute', width: 380, height: 380,
          borderRadius: '50%', right: -130, bottom: -130,
          background: 'rgba(255,209,0,0.1)',
        }} />
        <div style={{
          position: 'absolute', width: 260, height: 260,
          borderRadius: '50%', left: -80, top: -80,
          background: 'rgba(255,255,255,0.08)',
        }} />

        <div style={{
          background: '#fff',
          borderRadius: 18,
          boxShadow: '0 18px 50px rgba(0,0,0,0.3)',
          padding: '40px 40px 36px',
          width: '100%',
          maxWidth: 420,
          position: 'relative',
          zIndex: 1,
        }}>
          <div style={{
            height: 6, borderRadius: 6, marginBottom: 26,
            background: 'linear-gradient(90deg, #E31E24 0% 45%, #FFD100 45% 65%, #9B59B6 65% 100%)',
          }} />

          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#1a1a2e', margin: '0 0 6px' }}>
            Ingresa a tu banca
          </h2>
          <p style={{ color: '#6b6b7b', fontSize: 13.5, margin: '0 0 26px' }}>
            Ingresa con el número de tu tarjeta de ahorros
          </p>

          <Alert tipo="error">{error}</Alert>

          <form onSubmit={onSubmit}>
            <div className="hb-field">
              <label htmlFor="tarjeta">N° de tarjeta de ahorros</label>
              <div style={{ position: 'relative' }}>
                <CreditCard size={18} style={iconStyle} />
                <input
                  id="tarjeta"
                  className="hb-input"
                  style={{ paddingLeft: 40 }}
                  placeholder="Ej. cli000001"
                  autoComplete="username"
                  value={tarjeta}
                  onChange={(e) => setTarjeta(e.target.value)}
                  autoFocus
                  required
                />
              </div>
            </div>

            <div className="hb-field">
              <label htmlFor="dni">DNI</label>
              <div style={{ position: 'relative' }}>
                <Fingerprint size={18} style={iconStyle} />
                <input
                  id="dni"
                  className="hb-input"
                  style={{ paddingLeft: 40 }}
                  placeholder="8 dígitos"
                  inputMode="numeric"
                  maxLength={8}
                  autoComplete="off"
                  value={dni}
                  onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                  required
                />
              </div>
            </div>

            <div className="hb-field">
              <label htmlFor="password">Clave de Internet</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={iconStyle} />
                <input
                  id="password"
                  type="password"
                  className="hb-input"
                  style={{ paddingLeft: 40 }}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="hb-btn" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              <LogIn size={18} />
              {loading ? 'Ingresando…' : 'Ingresar'}
            </button>
          </form>

          <p className="hb-login-hint">
            Prueba: tarjeta <strong>cli000001</strong> · DNI <strong>12345678</strong> · clave <strong>demo1234</strong>
          </p>

          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--hb-muted)', fontSize: 13 }}>
              <ArrowLeft size={15} /> Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

const iconStyle = {
  position: 'absolute',
  left: 12,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#9ca3af',
  pointerEvents: 'none',
}