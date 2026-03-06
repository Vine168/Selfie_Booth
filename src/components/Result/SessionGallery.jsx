// ============================================================
// SessionGallery — thumbnail strip of all session photos
// ============================================================
import { Card, SectionTitle } from '../UI'

export default function SessionGallery({ photos, onSelect }) {
  if (!photos.length) return null

  return (
    <Card style={{ marginTop: '0.5rem' }}>
      <SectionTitle>📁 Session Gallery</SectionTitle>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {photos.map((p, i) => (
          <div
            key={i}
            onClick={() => onSelect(p)}
            style={{
              width: 68, height: 50, borderRadius: 8, overflow: 'hidden',
              border: '2px solid rgba(244,167,185,0.4)', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='#f4a7b9'; e.currentTarget.style.transform='scale(1.06)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(244,167,185,0.4)'; e.currentTarget.style.transform='none' }}
          >
            <img src={p} alt={`gallery ${i + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
      </div>
    </Card>
  )
}
