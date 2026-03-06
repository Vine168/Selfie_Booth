// ============================================================
// FiltersPanel — filter picker grid with live preview
// ============================================================
import { FILTERS } from '../../data/config'

export default function FiltersPanel({ activeFilter, onSelect }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.5rem' }}>
      {FILTERS.map(f => (
        <button
          key={f.id}
          onClick={() => onSelect(f)}
          style={{
            borderRadius: 10, cursor: 'pointer', overflow: 'hidden',
            border: activeFilter.id === f.id
              ? '2px solid #f4a7b9'
              : '2px solid rgba(244,167,185,0.3)',
            background: '#fff', aspectRatio: '1',
            position: 'relative', transition: 'all 0.2s', padding: 0,
          }}
        >
          {/* Color swatch with filter applied */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg,#f4a7b9,#d4c5e8)',
            filter: f.css,
          }} />
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(255,255,255,0.88)',
            fontSize: '0.6rem', fontWeight: 500, color: '#8b4f6f',
            textAlign: 'center', padding: '2px 0',
          }}>
            {f.label}
          </div>
        </button>
      ))}
    </div>
  )
}
