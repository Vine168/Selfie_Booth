// ============================================================
// PermissionPage — shown before camera access is granted
// ============================================================
import Button from '../components/UI/Button'

export default function PermissionPage({ onAllow, error }) {
  return (
    <div style={{
      minHeight: '100vh', background: '#fdf0f5',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '1.5rem', textAlign: 'center', padding: '2rem',
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ fontSize: '4rem' }} className="animate-bounce">🌸</div>

      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontStyle: 'italic', fontSize: 'clamp(1.8rem,5vw,2.8rem)',
        color: '#8b4f6f', lineHeight: 1,
      }}>
        Bloom Booth
      </h1>

      <p style={{ color: '#c97fa0', fontSize: '0.95rem', maxWidth: 320, lineHeight: 1.6 }}>
        {error
          ? `❌ ${error}. Please allow camera access in your browser settings and refresh.`
          : 'We need camera access to start your photobooth experience ✨'}
      </p>

      {!error && (
        <Button variant="primary" onClick={onAllow}
          style={{ padding: '0.85rem 2.5rem', fontSize: '1rem' }}>
          📷 Allow Camera
        </Button>
      )}
    </div>
  )
}
