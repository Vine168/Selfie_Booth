// ============================================================
// Card — frosted-glass card container
// ============================================================
export default function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.78)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(244,167,185,0.3)',
      borderRadius: 24,
      padding: '1.4rem',
      boxShadow: '0 8px 32px rgba(180,100,140,0.13)',
      ...style,
    }}>
      {children}
    </div>
  )
}
