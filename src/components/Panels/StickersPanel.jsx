// ============================================================
// StickersPanel — emoji sticker picker with categories
// ============================================================
import { useState } from 'react'
import { STICKER_PACKS } from '../../data/config'
import Button from '../UI/Button'

export default function StickersPanel({ onAdd, onUndo, onClear }) {
  const cats = Object.keys(STICKER_PACKS)
  const [activeCat, setActiveCat] = useState(cats[0])

  return (
    <div>
      {/* Category tabs */}
      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        {cats.map(c => (
          <button key={c} onClick={() => setActiveCat(c)} style={{
            padding: '0.25rem 0.6rem', borderRadius: 20, cursor: 'pointer',
            border: '1.5px solid rgba(244,167,185,0.4)',
            background: activeCat === c ? '#f4a7b9' : '#fff',
            color:      activeCat === c ? '#fff'    : '#c97fa0',
            fontSize: '0.7rem', fontWeight: 500, transition: 'all 0.2s',
          }}>{c}</button>
        ))}
      </div>

      {/* Emoji grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '0.4rem' }}>
        {STICKER_PACKS[activeCat].map((emoji, i) => (
          <button
            key={i}
            onClick={() => onAdd(emoji)}
            style={{
              fontSize: '1.5rem', aspectRatio: '1',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 10, cursor: 'pointer',
              background: 'rgba(244,167,185,0.08)',
              border: '1.5px solid transparent',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background='#fde8ef'; e.currentTarget.style.borderColor='#f4a7b9'; e.currentTarget.style.transform='scale(1.2) rotate(5deg)' }}
            onMouseLeave={e => { e.currentTarget.style.background='rgba(244,167,185,0.08)'; e.currentTarget.style.borderColor='transparent'; e.currentTarget.style.transform='none' }}
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
        <Button variant="ghost"  onClick={onUndo}  style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>↩️ Undo</Button>
        <Button variant="danger" onClick={onClear} style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>🗑️ Clear All</Button>
      </div>
      <p style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: '#c97fa0' }}>💡 Drag stickers to reposition</p>
    </div>
  )
}
