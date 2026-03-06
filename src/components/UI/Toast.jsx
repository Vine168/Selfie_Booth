// ============================================================
// Toast — slide-up notification
// ============================================================
export default function Toast({ message, visible }) {
  return (
    <div style={{
      position: 'fixed', bottom: '2rem', left: '50%',
      transform: visible
        ? 'translateX(-50%) translateY(0)'
        : 'translateX(-50%) translateY(120px)',
      background: 'linear-gradient(135deg,#8b4f6f,#c97fa0)',
      color: '#fff', padding: '0.7rem 1.5rem',
      borderRadius: '50px', fontSize: '0.875rem', fontWeight: 500,
      boxShadow: '0 8px 24px rgba(139,79,111,0.35)',
      zIndex: 9999, pointerEvents: 'none', whiteSpace: 'nowrap',
      transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
    }}>
      {message}
    </div>
  )
}
