// ============================================================
// StripProgress — shows 4 thumbnail slots while shooting a strip
// ============================================================
export default function StripProgress({ shots }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: "'Caveat', cursive", fontSize: '0.9rem', color: '#c97fa0', marginBottom: '0.5rem' }}>
        📸 Shot {shots.length} of 4
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{
            width: 60, height: 44, borderRadius: 8, overflow: 'hidden',
            border: shots[i]
              ? '2px solid #f4a7b9'
              : '2px dashed rgba(244,167,185,0.4)',
            background: 'rgba(244,167,185,0.08)',
          }}>
            {shots[i] && (
              <img src={shots[i]} alt={`shot ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
