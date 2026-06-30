import { useNavigate } from 'react-router-dom'
import {
  CreditCard, Wallet, PiggyBank, Send, Smartphone, ShieldCheck,
  TrendingUp, Clock, MapPin, ArrowRight, Lock, BadgePercent, Briefcase, Star,
  Gift, Zap, Users, Award,
} from 'lucide-react'
import PublicHeader from '../components/layout/PublicHeader.jsx'
import PublicFooter from '../components/layout/PublicFooter.jsx'

const PRODUCTOS = [
  { icon: PiggyBank, color: '#5C2D91', titulo: 'Cuenta de Ahorros', desc: 'Maneja tu dinero sin costo de mantenimiento y gana intereses todos los días.' },
  { icon: Wallet, color: '#E31E24', titulo: 'Cuenta Sueldo', desc: 'Recibe tu sueldo, retira sin comisiones y accede a beneficios exclusivos.' },
  { icon: BadgePercent, color: '#5C2D91', titulo: 'Crédito de Consumo', desc: 'El efectivo que necesitas con tasas preferenciales y cuotas a tu medida.' },
  { icon: Briefcase, color: '#E31E24', titulo: 'Crédito Microempresa', desc: 'Impulsa tu negocio con financiamiento ágil pensado para emprendedores.' },
  { icon: Send, color: '#5C2D91', titulo: 'Transferencias', desc: 'Mueve tu dinero entre tus cuentas al instante, las 24 horas del día.' },
  { icon: CreditCard, color: '#E31E24', titulo: 'Tarjeta Ripley', desc: 'Paga y compra en todo el país, acumula Puntos GO y accede a descuentos exclusivos.' },
]

const PUNTOS = [
  'Sin membresía anual',
  'Acumulando Puntos GO',
  'Con oportunidades exclusivas en tiendas Ripley',
]

const QUE_NECESITAS = [
  { icon: CreditCard, titulo: 'Tarjeta Ripley', desc: 'Acumula Puntos GO y canjéalos por lo que quieras' },
  { icon: Briefcase, titulo: 'Préstamos', desc: 'Efectivo para tus proyectos, directo en tu cuenta' },
  { icon: PiggyBank, titulo: 'Cuenta Ahorro Plus', desc: 'Tu dinero crece con nuestra Súper Tasa' },
]

const EFECTIVO_STEPS = [
  { num: '01', titulo: 'Solicita en línea', desc: 'Ingresa a tu Banca por Internet y completa el formulario en minutos.' },
  { num: '02', titulo: 'Evaluación al instante', desc: 'Recibe una respuesta inmediata sin papeleos ni colas.' },
  { num: '03', titulo: 'Dinero en tu cuenta', desc: 'El desembolso llega directo a tu cuenta Ripley el mismo día.' },
]

const STATS = [
  { valor: '+20', label: 'Años de experiencia' },
  { valor: '+1M', label: 'Clientes satisfechos' },
  { valor: '24/7', label: 'Disponibilidad' },
  { valor: '100%', label: 'Digital y seguro' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="lp-page">

      {/* ===== BARRA SUPERIOR ===== */}
      <div style={{
        background: '#1a1a2e',
        fontSize: 12,
        padding: '7px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#ccc',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{
            }}></span>
        </span>
        <div style={{ display: 'flex', gap: 24 }}>
          <a href="#footer" style={{ color: '#fff', fontWeight: 600, fontSize: 12 }}>Ripley.com</a>
          <a href="#footer" style={{ color: '#ccc', fontSize: 12 }}>RipleyPuntos Go</a>
          <a href="#footer" style={{ color: '#ccc', fontSize: 12 }}>Seguros Ripley</a>
          <span style={{ color: '#ccc', fontSize: 12 }}>🇵🇪 Perú</span>
        </div>
      </div>

      <PublicHeader />

      {/* ===== BANNER OFERTA ===== */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #eee',
        padding: '10px 20px',
        textAlign: 'center',
        fontSize: 14,
        color: '#333',
      }}>
        ¿Imprevistos? Recibe{' '}
        <strong style={{ color: '#5C2D91' }}>desde S/50 hasta S/20,000</strong>{' '}
        en efectivo{' '}
        <button onClick={() => navigate('/login')} style={{
          background: '#E31E24', color: '#fff', border: 'none',
          borderRadius: 999, padding: '4px 16px',
          fontWeight: 700, fontSize: 13, marginLeft: 8, cursor: 'pointer',
        }}>
          Pídelo aquí
        </button>
      </div>

      {/* ===== HERO ===== */}
      <section style={{
        background: 'linear-gradient(135deg, #3f1d6b 0%, #5C2D91 50%, #E31E24 100%)',
        color: '#fff', position: 'relative', overflow: 'hidden',
        minHeight: 440, display: 'flex', alignItems: 'center',
      }}>
        <div style={{ position: 'absolute', right: -80, top: -80, width: 400, height: 400, background: 'rgba(255,255,255,0.07)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', right: 60, bottom: -60, width: 250, height: 250, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        <div style={{
          maxWidth: 1180, margin: '0 auto', padding: '60px 24px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48,
          alignItems: 'center', width: '100%', position: 'relative', zIndex: 1,
        }}>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, opacity: 0.85 }}>
              Pide tu Tarjeta en 3 min
            </p>
            <h1 style={{ fontSize: 40, fontWeight: 800, margin: '0 0 20px', lineHeight: 1.15 }}>
              Y súmate a un mundo de descuentos increíbles en todas las tiendas Ripley
            </h1> 
            <button onClick={() => navigate('/login')} style={{
              background: '#E31E24', color: '#fff', border: 'none',
              borderRadius: 999, padding: '13px 32px',
              fontWeight: 700, fontSize: 15, cursor: 'pointer',
            }}>
              Hazte cliente
            </button>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.13)', borderRadius: 20,
            padding: '28px 32px', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}>
            <p style={{ fontSize: 13, fontWeight: 700, opacity: 0.85, margin: '0 0 16px' }}>
              Disfruta tu nueva tarjeta:
            </p>
            {PUNTOS.map((p) => (
              <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ color: '#FFD100', fontWeight: 800, fontSize: 20 }}>✓</span>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{p}</span>
              </div>
            ))}
            <p style={{ fontSize: 11, opacity: 0.65, marginTop: 18 }}>
              Sujeto a evaluación crediticia. Ver TYC.
            </p>
          </div>
        </div>
      </section>

      {/* ===== BARRA 20 AÑOS ===== */}
      <div style={{
        background: '#f7f5fb', borderTop: '1px solid #e8e0f0',
        borderBottom: '1px solid #e8e0f0', padding: '18px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
      }}>
        <img src="/src/assets/logo-ripley.png" alt="Banco Ripley" style={{ height: 30 }} />
        <span style={{ color: '#ccc', fontSize: 20 }}>|</span>
        <span style={{ fontSize: 15, color: '#333' }}><strong>Más de 20 años</strong> Simplificando tu vida</span>
      </div>

      {/* ===== QUÉ NECESITAS HOY ===== */}
      <section style={{ maxWidth: 1180, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ border: '2px solid #5C2D91', borderRadius: 18, overflow: 'hidden' }}>
          <h2 style={{
            textAlign: 'center', fontSize: 26, fontWeight: 800,
            color: '#1a1a2e', margin: '32px 0 28px',
          }}>
            ¿Qué necesitas hoy?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: '1px solid #e8e0f0' }}>
            {QUE_NECESITAS.map((p, i) => {
              const Icon = p.icon
              return (
                <button key={p.titulo} onClick={() => navigate('/login')} style={{
                  background: '#fff', border: 'none',
                  borderRight: i < 2 ? '1px solid #e8e0f0' : 'none',
                  padding: '32px 20px', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', textAlign: 'center', gap: 14, cursor: 'pointer',
                  transition: 'background 0.15s',
                }}>
                  <span style={{
                    width: 64, height: 64, border: '2px solid #5C2D91',
                    borderRadius: 14, display: 'grid', placeItems: 'center', color: '#5C2D91',
                  }}>
                    <Icon size={28} />
                  </span>
                  <strong style={{ fontSize: 16, color: '#1a1a2e' }}>{p.titulo}</strong>
                  <span style={{ fontSize: 13, color: '#6b6b7b', lineHeight: 1.55 }}>{p.desc}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== EFECTIVO EXPRESS ===== */}
      <section style={{ background: '#f7f5fb', marginTop: 56, padding: '56px 24px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#1a1a2e', marginBottom: 8 }}>
            Tu Efectivo Express, listo para usarlo en minutos
          </h2>
          <p style={{ textAlign: 'center', color: '#6b6b7b', marginBottom: 40, fontSize: 15 }}>
            Sin papeleos ni colas. 100% en línea.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {EFECTIVO_STEPS.map((s) => (
              <div key={s.num} style={{
                background: '#fff', borderRadius: 16, padding: '28px 24px',
                boxShadow: '0 2px 12px rgba(92,45,145,0.08)',
                borderTop: '4px solid #5C2D91',
              }}>
                <span style={{
                  display: 'inline-block', background: '#5C2D91', color: '#fff',
                  borderRadius: 999, padding: '4px 14px', fontSize: 13,
                  fontWeight: 800, marginBottom: 14,
                }}>
                  {s.num}
                </span>
                <h3 style={{ margin: '0 0 8px', fontSize: 18, color: '#1a1a2e' }}>{s.titulo}</h3>
                <p style={{ margin: 0, color: '#6b6b7b', fontSize: 14, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button onClick={() => navigate('/login')} style={{
              background: '#5C2D91', color: '#fff', border: 'none',
              borderRadius: 999, padding: '13px 36px',
              fontWeight: 700, fontSize: 15, cursor: 'pointer',
            }}>
              Solicitar ahora <ArrowRight size={16} style={{ display: 'inline', marginLeft: 6 }} />
            </button>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{
        background: 'linear-gradient(135deg, #3f1d6b, #5C2D91)',
        padding: '48px 24px', color: '#fff',
      }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, textAlign: 'center',
        }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: 40, fontWeight: 800, color: '#FFD100' }}>{s.valor}</div>
              <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PRODUCTOS ===== */}
      <section className="lp-section" id="productos">
        <div className="lp-section-head">
          <h2>Todos nuestros productos</h2>
          <p>Soluciones financieras simples para cada momento de tu vida.</p>
        </div>
        <div className="lp-products">
          {PRODUCTOS.map((p) => {
            const Icon = p.icon
            return (
              <article className="lp-product" key={p.titulo}>
                <span className="lp-product-icon" style={{ background: `${p.color}1a`, color: p.color }}>
                  <Icon size={26} />
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.desc}</p>
                <button className="lp-product-link" onClick={() => navigate('/login')}>
                  Conócelo <ArrowRight size={15} />
                </button>
              </article>
            )
          })}
        </div>
      </section>

      {/* ===== PROMO ===== */}
      <section className="lp-promo">
        <div className="lp-promo-inner">
          <div>
            <span className="lp-promo-tag"><Star size={15} /> Oferta exclusiva</span>
            <h2>Pide tu Tarjeta Ripley en 3 minutos</h2>
            <p>Sin membresía, acumulando Puntos GO y con oportunidades exclusivas en tiendas Ripley. Sujeto a evaluación crediticia.</p>
          </div>
          <button className="lp-btn lp-btn-light" onClick={() => navigate('/login')}>
            Hazte cliente <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ===== BENEFICIOS ===== */}
      <section className="lp-section" id="beneficios">
        <div className="lp-section-head">
          <h2>¿Por qué Banco Ripley?</h2>
          <p>Más de 20 años simplificando tu vida.</p>
        </div>
        <div className="lp-benefits">
          {[
            { icon: Smartphone, titulo: '100% Digital', desc: 'Abre productos y opera desde tu celular, sin ir a una agencia.' },
            { icon: ShieldCheck, titulo: 'Seguro y protegido', desc: 'Tus operaciones viajan cifradas y bajo supervisión de la SBS.' },
            { icon: Clock, titulo: 'Disponible 24/7', desc: 'Consulta saldos, paga cuotas y transfiere a cualquier hora.' },
            { icon: Gift, titulo: 'Puntos GO', desc: 'Acumula puntos con cada compra y canjéalos por lo que quieras.' },
          ].map((b) => {
            const Icon = b.icon
            return (
              <div className="lp-benefit" key={b.titulo}>
                <span className="lp-benefit-icon"><Icon size={24} /></span>
                <h3>{b.titulo}</h3>
                <p>{b.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}