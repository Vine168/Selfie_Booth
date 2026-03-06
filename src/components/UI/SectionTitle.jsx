// ============================================================
// SectionTitle — decorative section heading with rule line
// ============================================================
export default function SectionTitle({ children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.5rem',
      fontFamily: "'Playfair Display', serif",
      fontSize: '0.95rem', color: '#8b4f6f', marginBottom: '0.9rem',
    }}>
      {children}
      <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,#f4a7b9,transparent)' }} />
    </div>
  )
}
