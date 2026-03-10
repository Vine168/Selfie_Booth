// ============================================================
// StripProgress — thumbnail grid matching chosen layout
// ============================================================
export default function StripProgress({ shots, layout = { cols: 1, rows: 4 } }) {
  const total = layout.cols * layout.rows
  const thumbW = layout.cols > 2 ? 44 : layout.cols > 1 ? 56 : 60
  const thumbH = Math.round(thumbW * 0.75)

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: "'Caveat', cursive", fontSize: '0.9rem', color: '#c97fa0', marginBottom: '0.5rem' }}>
        📸 Shot {shots.length} of {total}
      </div>
      <div style={{
        display: 'inline-grid',
        gridTemplateColumns: `repeat(${layout.cols}, ${thumbW}px)`,
        gap: '0.4rem',
      }}>
        {Array(total).fill(0).map((_, i) => (
          <div key={i} style={{
            width: thumbW, height: thumbH, borderRadius: 6, overflow: 'hidden',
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
