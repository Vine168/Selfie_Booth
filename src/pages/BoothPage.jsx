// ============================================================
// BoothPage — main photobooth UI (layout + state orchestration)
// ============================================================
import { useState, useEffect, useCallback } from 'react'
import { FRAMES, FILTERS, TIMER_OPTIONS } from '../data/config'
import { useOverlayCanvas } from '../hooks/useOverlayCanvas'
import { useCountdown }     from '../hooks/useCountdown'

import CameraFeed      from '../components/Camera/CameraFeed'
import CaptureControls from '../components/Camera/CaptureControls'
import StripProgress   from '../components/Camera/StripProgress'
import Sidebar         from '../components/Sidebar/Sidebar'
import QRCard          from '../components/Sidebar/QRCard'
import ResultPhoto     from '../components/Result/ResultPhoto'
import StripResult     from '../components/Result/StripResult'
import SessionGallery  from '../components/Result/SessionGallery'

import { exportPhotoToDataURL } from '../utils/canvasExport'

export default function BoothPage({ videoRef, mirrored, toggleMirror, toast }) {
  // ---- Customization state ----------------------------------
  const [frame,  setFrame]  = useState(FRAMES[0])
  const [filter, setFilter] = useState(FILTERS[0])
  const [stickers, setStickers] = useState([])
  const [texts,    setTexts]    = useState([])

  // ---- Overlay canvas ---------------------------------------
  const {
    canvasRef, resizeCanvas,
    onMouseDown, onMouseMove, onMouseUp, onTouchStart, onTouchMove,
  } = useOverlayCanvas(stickers, texts)

  useEffect(() => {
    resizeCanvas('cam-wrap')
    const handler = () => resizeCanvas('cam-wrap')
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [resizeCanvas])

  // ---- Capture state ----------------------------------------
  const [mode,    setMode]    = useState('photo') // 'photo' | 'strip'
  const [timerIdx, setTimerIdx] = useState(1)
  const [flash,   setFlash]   = useState(false)
  const [captured,    setCaptured]    = useState(null)
  const [stripShots,  setStripShots]  = useState([])
  const [sessionPhotos, setSessionPhotos] = useState([])
  const { count: countdown, start: startCountdown } = useCountdown()

  // ---- Sticker actions --------------------------------------
  const addSticker = useCallback((emoji) => {
    const canvas = canvasRef.current
    const w = canvas?.width || 300, h = canvas?.height || 225
    setStickers(prev => [...prev, {
      emoji, id: Date.now(), size: 40,
      x: w * 0.3 + Math.random() * w * 0.4,
      y: h * 0.3 + Math.random() * h * 0.4,
    }])
    toast(emoji + ' added! Drag to reposition')
  }, [canvasRef, toast])

  const undoSticker  = () => { setStickers(p => p.slice(0, -1)); toast('↩️ Last sticker removed') }
  const clearStickers = () => { setStickers([]);  toast('🗑️ Stickers cleared') }
  const addText      = (t)  => { setTexts(p => [...p, { ...t, id: Date.now() }]); toast('✏️ Text added!') }
  const clearText    = ()   => { setTexts([]);    toast('🗑️ Text cleared') }

  // ---- Mode switch ------------------------------------------
  const switchMode = (m) => {
    setMode(m); setCaptured(null); setStripShots([])
    toast(m === 'strip' ? '🎞️ Strip mode: Take 4 shots!' : '📷 Photo mode')
  }

  // ---- Capture ----------------------------------------------
  const triggerFlash = () => {
    setFlash(true)
    setTimeout(() => setFlash(false), 500)
  }

  const capture = async () => {
    const secs = TIMER_OPTIONS[timerIdx]
    if (secs > 0) await startCountdown(secs)
    triggerFlash()

    const dataUrl = exportPhotoToDataURL(videoRef.current, canvasRef.current, frame, filter, mirrored)

    if (mode === 'strip') {
      const next = [...stripShots, dataUrl]
      setStripShots(next)
      toast(next.length < 4
        ? `✨ Shot ${next.length} done! ${4 - next.length} more to go`
        : '🎞️ Strip complete!')
    } else {
      setCaptured(dataUrl)
      setSessionPhotos(prev => [...prev, dataUrl])
      toast('✨ Photo captured!')
    }
  }

  const retake = () => { setCaptured(null); toast('📸 Ready for another shot!') }

  const cycleTimer = () => {
    const next = (timerIdx + 1) % TIMER_OPTIONS.length
    setTimerIdx(next)
    const s = TIMER_OPTIONS[next]
    toast(s === 0 ? '⏱️ Timer off' : `⏱️ Timer set to ${s}s`)
  }

  const clearAll = () => { setStickers([]); setTexts([]); toast('🗑️ Canvas cleared') }

  // ---- Render -----------------------------------------------
  return (
    <div style={{
      maxWidth: 1280, margin: '0 auto',
      padding: '0 1.2rem 3rem',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) 330px',
      gap: '1.2rem', alignItems: 'start',
    }}>

      {/* ===== LEFT COLUMN ===== */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

        {/* Mode + utility bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          {/* Mode toggle pill */}
          <div style={{ display: 'inline-flex', background: 'rgba(244,167,185,0.15)', borderRadius: 50, padding: 3, border: '1.5px solid rgba(244,167,185,0.3)' }}>
            {['photo', 'strip'].map(m => (
              <button key={m} onClick={() => switchMode(m)} style={{
                padding: '0.4rem 1rem', borderRadius: 50, border: 'none', cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', fontWeight: 500,
                transition: 'all 0.2s',
                background: mode === m ? '#fff' : 'transparent',
                color:      mode === m ? '#8b4f6f' : '#c97fa0',
                boxShadow:  mode === m ? '0 2px 8px rgba(180,100,140,0.12)' : 'none',
              }}>{m === 'photo' ? '📷 Photo' : '🎞️ Strip'}</button>
            ))}
          </div>

          {/* Utility icon buttons */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {[
              { icon: '🪞', title: 'Toggle Mirror', action: () => { toggleMirror(); toast(mirrored ? '🪞 Mirror off' : '🪞 Mirror on') } },
              { icon: '🗑️', title: 'Clear Canvas',  action: clearAll },
            ].map(b => (
              <button key={b.icon} title={b.title} onClick={b.action} style={{
                width: 40, height: 40, borderRadius: '50%',
                border: '1.5px solid rgba(244,167,185,0.5)',
                background: '#fff', cursor: 'pointer', fontSize: '1.1rem',
                boxShadow: '0 2px 8px rgba(180,100,140,0.12)', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform='scale(1.1)'}
              onMouseLeave={e => e.currentTarget.style.transform='none'}
              >{b.icon}</button>
            ))}
          </div>
        </div>

        {/* Camera feed */}
        <CameraFeed
          videoRef={videoRef}
          canvasRef={canvasRef}
          filter={filter}
          frame={frame}
          mirrored={mirrored}
          countdown={countdown}
          flash={flash}
          setStickers={setStickers}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
        />

        {/* Strip progress */}
        {mode === 'strip' && <StripProgress shots={stripShots} />}

        {/* Capture controls */}
        <CaptureControls
          mode={mode}
          stripCount={stripShots.length}
          timerIdx={timerIdx}
          onCapture={capture}
          onRetake={retake}
          onCycleTimer={cycleTimer}
        />

        {/* Single photo result */}
        {captured && mode === 'photo' && (
          <ResultPhoto
            dataUrl={captured}
            frame={frame} filter={filter}
            stickers={stickers} texts={texts}
            onRetake={retake}
            onToast={toast}
          />
        )}

        {/* Strip result */}
        {mode === 'strip' && stripShots.length === 4 && (
          <StripResult
            shots={stripShots}
            onReset={() => { setStripShots([]); toast('🎞️ Ready for a new strip!') }}
            onToast={toast}
          />
        )}

        {/* Session gallery */}
        <SessionGallery
          photos={sessionPhotos}
          onSelect={url => { setCaptured(url); toast('✨ Viewing photo') }}
        />
      </div>

      {/* ===== RIGHT COLUMN ===== */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Sidebar
          frame={frame}       filter={filter}
          onFrame={setFrame}  onFilter={setFilter}
          onAddSticker={addSticker}   onUndoSticker={undoSticker}  onClearStickers={clearStickers}
          onAddText={addText}         onClearText={clearText}
        />
        <QRCard dataUrl={captured} onToast={toast} />
      </div>
    </div>
  )
}
