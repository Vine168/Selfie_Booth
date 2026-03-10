// ============================================================
// StripResult — completed strip with style + layout pickers
// ============================================================
import { useState } from 'react'
import { STRIP_STYLES, STRIP_LAYOUTS } from '../../data/config'
import { buildStripDataURL } from '../../utils/canvasExport'
import { downloadDataURL }   from '../../utils/shareUtils'
import { Card, SectionTitle, Button } from '../UI'

export default function StripResult({ shots, initStyle, initLayout, onReset, onToast }) {
  const [styleId, setStyleId] = useState(initStyle || 'classic')
  const [layout,  setLayout]  = useState(initLayout || { cols: 1, rows: 4 })
  const selected = STRIP_STYLES.find(s => s.id === styleId)

  // Only show layouts compatible with the number of shots taken
  const compatibleLayouts = STRIP_LAYOUTS.filter(l => l.cols * l.rows === shots.length)

  const handleDownload = async () => {
    const url = await buildStripDataURL(shots, styleId, layout)
    downloadDataURL(url, `bloombooth-${styleId}-${layout.id}`)
    onToast('💾 Strip downloaded!')
  }

  return (
    <Card style={{ marginTop: '0.5rem', animation: 'slideUp 0.4s ease forwards' }}>
      <SectionTitle>🎞️ Your Strip</SectionTitle>

      {/* ── Layout re-picker (compatible only) ── */}
      {compatibleLayouts.length > 1 && (
        <div style={{ marginBottom: '0.8rem' }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: '0.72rem', fontWeight: 600, color: '#c97fa0', marginBottom: '0.4rem' }}>
            ⊞ Re-arrange Layout:
          </p>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {compatibleLayouts.map(l => {
              const active = layout.id === l.id
              const total  = l.cols * l.rows
              return (
                <button key={l.id} onClick={() => setLayout(l)} title={l.desc}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                    padding: '0.35rem 0.5rem', borderRadius: 10, cursor: 'pointer', outline: 'none',
                    background: active ? '#fde8ef' : '#fff',
                    border: active ? '2px solid #f4a7b9' : '1.5px solid rgba(244,167,185,0.35)',
                    boxShadow: active ? '0 2px 10px rgba(180,100,140,0.28)' : '0 1px 4px rgba(180,100,140,0.08)',
                    transform: active ? 'scale(1.06)' : 'none', transition: 'all 0.18s',
                  }}>
                  <div style={{
                    display: 'grid', gridTemplateColumns: `repeat(${l.cols}, 1fr)`,
                    gridTemplateRows: `repeat(${l.rows}, 1fr)`, gap: '2px', width: 26, height: 26,
                  }}>
                    {Array(total).fill(0).map((_, i) => (
                      <div key={i} style={{ background: active ? '#f4a7b9' : '#d4b8c4', borderRadius: 1 }} />
                    ))}
                  </div>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: '0.58rem', fontWeight: 600, color: active ? '#8b4f6f' : '#c97fa0' }}>
                    {l.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ── Style picker ── */}
      <div style={{ marginBottom: '0.8rem' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.72rem', fontWeight: 600, color: '#c97fa0', marginBottom: '0.4rem' }}>
          ✨ Strip Style:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {STRIP_STYLES.map(s => {
            const active = styleId === s.id
            return (
              <button key={s.id} onClick={() => setStyleId(s.id)} title={s.desc}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.3rem',
                  padding: '0.28rem 0.65rem', borderRadius: 20, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif", fontSize: '0.72rem', fontWeight: 500,
                  border: active ? '2px solid #8b4f6f' : '1.5px solid rgba(244,167,185,0.5)',
                  background: active ? s.bgColor : '#fff',
                  color:      active ? s.textColor : '#8b4f6f',
                  transition: 'all 0.18s',
                  boxShadow:  active ? '0 2px 10px rgba(180,100,140,0.22)' : 'none',
                  outline: 'none',
                }}>
                {s.icon} {s.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Preview + Actions ── */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <StripPreview shots={shots} styleId={styleId} styleObj={selected} layout={layout} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 120 }}>
          <Button variant="download" onClick={handleDownload} style={{ width: '100%', justifyContent: 'center' }}>
            💾 Download Strip
          </Button>
          <Button variant="strip" onClick={onReset} style={{ width: '100%', justifyContent: 'center' }}>
            🔄 New Strip
          </Button>
        </div>
      </div>
    </Card>
  )
}

// ── CSS preview — any style × any layout ────────────────────
function StripPreview({ shots, styleId, styleObj, layout }) {
  const { cols } = layout
  const bg   = styleObj?.bgColor   || '#fff'
  const text = styleObj?.textColor || '#aaa'

  const borderStyle = { dark: '2px solid #c8a050', pastel: '2px solid #f4a7b9', vintage: '2px solid #c8a050', neon: '2px solid #ff6eb4' }[styleId] || 'none'
  const imgShadow   = styleId === 'neon' ? '0 0 8px rgba(255,110,180,0.7)' : 'none'
  const wrapShadow  = styleId === 'neon' ? '0 0 24px rgba(255,110,180,0.35)' : '0 6px 20px rgba(180,100,140,0.15)'
  const photoR      = (styleId === 'pastel' || styleId === 'neon') ? 4 : 2
  const pad         = styleId === 'minimal' ? '3px' : styleId === 'vintage' ? '10px 8px' : '8px 6px'

  // Polaroid style: each cell in its own white frame
  if (styleId === 'polaroid') {
    return (
      <div style={{
        background: '#e8e5e0', borderRadius: 10, padding: 8,
        boxShadow: wrapShadow, display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 6,
        maxWidth: cols === 1 ? 130 : cols * 82,
      }}>
        {shots.map((s, i) => (
          <div key={i} style={{ background: '#fff', padding: '4px 4px 14px 4px', boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }}>
            <img src={s} alt={`shot ${i + 1}`} style={{ width: '100%', display: 'block' }} />
          </div>
        ))}
        <div style={{ gridColumn: '1/-1', textAlign: 'center', fontFamily: "'Caveat',cursive", fontSize: '0.6rem', color: '#aaa' }}>✿ Bloom Booth ✿</div>
      </div>
    )
  }

  // All other styles — CSS grid with layout cols
  return (
    <div style={{
      background: bg, borderRadius: 10, padding: pad, boxShadow: wrapShadow,
      display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: styleId === 'minimal' ? 2 : 5,
      maxWidth: cols === 1 ? 130 : cols * 82,
    }}>
      {shots.map((s, i) => (
        <img key={i} src={s} alt={`strip ${i + 1}`}
          style={{ width: '100%', display: 'block', borderRadius: photoR, border: borderStyle, boxShadow: imgShadow }} />
      ))}
      <div style={{ gridColumn: '1/-1', textAlign: 'center', fontFamily: "'Caveat',cursive", fontSize: '0.6rem', color: text, marginTop: 2 }}>
        ✿ Bloom Booth ✿
      </div>
    </div>
  )
}


