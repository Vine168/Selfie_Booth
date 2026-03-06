// ============================================================
// FramesPanel — frame picker grid
// ============================================================
import { FRAMES } from '../../data/config'

export default function FramesPanel({ activeFrame, onSelect }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.5rem' }}>
      {FRAMES.map(f => (
        <button
          key={f.id}
          onClick={() => onSelect(f)}
          style={{
            aspectRatio: '4/3', borderRadius: 10, cursor: 'pointer',
            border: activeFrame.id === f.id
              ? '2px solid #f4a7b9'
              : '2px solid rgba(244,167,185,0.3)',
            background: activeFrame.id === f.id ? '#fde8ef' : '#fff',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 3, fontSize: '0.6rem', fontWeight: 500, color: '#c97fa0',
            transition: 'all 0.2s', padding: '0.3rem',
          }}
        >
          <span style={{ fontSize: '1.4rem' }}>{f.icon}</span>
          {f.label}
        </button>
      ))}
    </div>
  )
}
