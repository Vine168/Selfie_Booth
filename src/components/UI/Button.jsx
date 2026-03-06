// ============================================================
// Button — reusable button with design-system variants
// ============================================================
const VARIANTS = {
  primary:  { background: 'linear-gradient(135deg,#f4a7b9,#c97fa0)', color: '#fff', boxShadow: '0 4px 16px rgba(201,127,160,0.4)' },
  secondary:{ background: '#fff', color: '#8b4f6f', border: '1.5px solid rgba(244,167,185,0.5)', boxShadow: '0 2px 8px rgba(180,100,140,0.12)' },
  ghost:    { background: 'transparent', color: '#c97fa0', border: '1.5px solid rgba(244,167,185,0.4)' },
  danger:   { background: '#fff0f5', color: '#c0395f', border: '1.5px solid rgba(192,57,95,0.2)' },
  download: { background: 'linear-gradient(135deg,#b8d4c8,#7fb5a0)', color: '#fff', boxShadow: '0 4px 16px rgba(127,181,160,0.35)' },
  share:    { background: 'linear-gradient(135deg,#e8c96a,#d4a840)', color: '#fff', boxShadow: '0 4px 16px rgba(232,201,106,0.35)' },
  ai:       { background: 'linear-gradient(135deg,#d4c5e8,#c0afd8)', color: '#8b4f6f' },
  strip:    { background: 'linear-gradient(135deg,#d4c5e8,#b8a8d8)', color: '#8b4f6f' },
}

export default function Button({ children, onClick, variant = 'secondary', style = {}, disabled = false, title = '' }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        padding: '0.65rem 1.3rem', borderRadius: '50px',
        border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', fontWeight: 500,
        transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
        whiteSpace: 'nowrap', opacity: disabled ? 0.55 : 1,
        ...VARIANTS[variant],
        ...style,
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
      onMouseDown={e  => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)' }}
      onMouseUp={e    => { if (!disabled) e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)' }}
    >
      {children}
    </button>
  )
}
