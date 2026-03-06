// ============================================================
// TextPanel — text overlay control panel
// ============================================================
import { useState } from 'react'
import { FONTS } from '../../data/config'
import Button from '../UI/Button'

export default function TextPanel({ onAdd, onClear }) {
  const [text,  setText]  = useState('')
  const [font,  setFont]  = useState(FONTS[0])
  const [color, setColor] = useState('#8b4f6f')
  const [size,  setSize]  = useState(28)
  const [pos,   setPos]   = useState('bottom')

  const handleAdd = () => {
    if (!text.trim()) return
    onAdd({ text: text.trim(), font: font.id, color, size, pos })
    setText('')
  }

  const inputStyle = {
    width: '100%', padding: '0.6rem 0.9rem',
    border: '1.5px solid rgba(244,167,185,0.4)', borderRadius: 12,
    fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem',
    color: '#3d2035', outline: 'none', background: '#fff',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Text input */}
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleAdd()}
        placeholder="Type something cute... 🌸"
        maxLength={60}
        style={inputStyle}
      />

      {/* Font picker */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {FONTS.map(f => (
          <button key={f.id} onClick={() => setFont(f)} style={{
            padding: '0.25rem 0.6rem', borderRadius: 20, cursor: 'pointer',
            border: '1.5px solid rgba(244,167,185,0.4)',
            background: font.id === f.id ? '#f4a7b9' : '#fff',
            color:      font.id === f.id ? '#fff'    : '#c97fa0',
            fontSize: '0.7rem', fontFamily: f.id, transition: 'all 0.2s',
          }}>{f.label}</button>
        ))}
      </div>

      {/* Color + Size */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <label style={{ fontSize: '0.75rem', color: '#c97fa0' }}>Color</label>
        <input type="color" value={color} onChange={e => setColor(e.target.value)}
          style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid rgba(244,167,185,0.4)', cursor: 'pointer', padding: 0, background: 'none' }} />
        <label style={{ fontSize: '0.75rem', color: '#c97fa0' }}>Size</label>
        <input type="range" min={12} max={64} value={size} onChange={e => setSize(+e.target.value)}
          style={{ flex: 1, accentColor: '#f4a7b9' }} />
        <span style={{ fontSize: '0.7rem', color: '#c97fa0', minWidth: 22 }}>{size}</span>
      </div>

      {/* Position */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <label style={{ fontSize: '0.75rem', color: '#c97fa0', whiteSpace: 'nowrap' }}>Position</label>
        {['top', 'middle', 'bottom'].map(p => (
          <button key={p} onClick={() => setPos(p)} style={{
            padding: '0.25rem 0.6rem', borderRadius: 20, cursor: 'pointer',
            border: '1.5px solid rgba(244,167,185,0.4)',
            background: pos === p ? '#f4a7b9' : '#fff',
            color:      pos === p ? '#fff'    : '#c97fa0',
            fontSize: '0.7rem', textTransform: 'capitalize', transition: 'all 0.2s',
          }}>{p}</button>
        ))}
      </div>

      <Button variant="primary" onClick={handleAdd} style={{ width: '100%', justifyContent: 'center' }}>➕ Add Text</Button>
      <Button variant="danger"  onClick={onClear}   style={{ width: '100%', justifyContent: 'center', padding: '0.5rem' }}>🗑️ Clear Text</Button>
    </div>
  )
}
