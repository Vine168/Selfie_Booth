// ============================================================
// Sidebar — right-hand panel with tabbed customisation tools
// ============================================================
import { useState } from 'react'
import Card from '../UI/Card'
import FramesPanel   from '../Panels/FramesPanel'
import FiltersPanel  from '../Panels/FiltersPanel'
import StickersPanel from '../Panels/StickersPanel'
import TextPanel     from '../Panels/TextPanel'

const TABS = [
  { id: 'frames',   label: '🖼️ Frame'   },
  { id: 'filters',  label: '🎨 Filter'  },
  { id: 'stickers', label: '✨ Sticker' },
  { id: 'text',     label: '✏️ Text'    },
]

export default function Sidebar({ frame, filter, onFrame, onFilter, onAddSticker, onUndoSticker, onClearStickers, onAddText, onClearText }) {
  const [tab, setTab] = useState('frames')

  return (
    <Card>
      {/* Tab bar */}
      <div style={{
        display: 'flex', background: 'rgba(244,167,185,0.1)',
        borderRadius: 12, padding: 3, gap: 2, marginBottom: '1rem',
      }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: '0.4rem 0.2rem', border: 'none', borderRadius: 10,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.72rem', fontWeight: 500, transition: 'all 0.2s',
            background: tab === t.id ? '#fff' : 'transparent',
            color:      tab === t.id ? '#8b4f6f' : '#c97fa0',
            boxShadow:  tab === t.id ? '0 2px 8px rgba(180,100,140,0.12)' : 'none',
          }}>{t.label}</button>
        ))}
      </div>

      {/* Panel content */}
      {tab === 'frames'   && <FramesPanel   activeFrame={frame}   onSelect={onFrame}   />}
      {tab === 'filters'  && <FiltersPanel  activeFilter={filter} onSelect={onFilter}  />}
      {tab === 'stickers' && <StickersPanel onAdd={onAddSticker}  onUndo={onUndoSticker} onClear={onClearStickers} />}
      {tab === 'text'     && <TextPanel     onAdd={onAddText}     onClear={onClearText} />}
    </Card>
  )
}
