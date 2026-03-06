// ============================================================
// useOverlayCanvas — manages sticker & text overlay canvas
// ============================================================
import { useRef, useEffect, useCallback } from 'react'
import { renderOverlayCanvas } from '../utils/canvasExport'

export function useOverlayCanvas(stickers, texts) {
  const canvasRef   = useRef(null)
  const draggingRef = useRef(null)

  // Re-render whenever stickers or texts change
  useEffect(() => {
    if (canvasRef.current) {
      renderOverlayCanvas(canvasRef.current, stickers, texts)
    }
  }, [stickers, texts])

  // Resize canvas to match wrapper element
  const resizeCanvas = useCallback((wrapperId = 'cam-wrap') => {
    const wrap   = document.getElementById(wrapperId)
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    canvas.width  = wrap.offsetWidth
    canvas.height = wrap.offsetHeight
    renderOverlayCanvas(canvas, stickers, texts)
  }, [stickers, texts])

  // ---- Drag helpers -----------------------------------------
  const getPos = (canvas, clientX, clientY) => {
    const r = canvas.getBoundingClientRect()
    return {
      x: (clientX - r.left)  * (canvas.width  / r.width),
      y: (clientY - r.top)   * (canvas.height / r.height),
    }
  }

  const findStickerAt = useCallback((x, y) => {
    for (let i = stickers.length - 1; i >= 0; i--) {
      const s = stickers[i]
      if (Math.abs(x - s.x) < s.size && Math.abs(y - s.y) < s.size) return i
    }
    return -1
  }, [stickers])

  // Mouse events
  const onMouseDown = useCallback((e, setStickers) => {
    const pos = getPos(canvasRef.current, e.clientX, e.clientY)
    const idx = findStickerAt(pos.x, pos.y)
    if (idx >= 0) draggingRef.current = { idx, ox: pos.x - stickers[idx].x, oy: pos.y - stickers[idx].y }
  }, [findStickerAt, stickers])

  const onMouseMove = useCallback((e, setStickers) => {
    if (!draggingRef.current) return
    const pos = getPos(canvasRef.current, e.clientX, e.clientY)
    setStickers(prev => prev.map((s, i) =>
      i === draggingRef.current.idx
        ? { ...s, x: pos.x - draggingRef.current.ox, y: pos.y - draggingRef.current.oy }
        : s
    ))
  }, [])

  const onMouseUp = useCallback(() => { draggingRef.current = null }, [])

  // Touch events
  const onTouchStart = useCallback((e, setStickers) => {
    e.preventDefault()
    const t = e.touches[0]
    onMouseDown({ clientX: t.clientX, clientY: t.clientY }, setStickers)
  }, [onMouseDown])

  const onTouchMove = useCallback((e, setStickers) => {
    e.preventDefault()
    const t = e.touches[0]
    onMouseMove({ clientX: t.clientX, clientY: t.clientY }, setStickers)
  }, [onMouseMove])

  return {
    canvasRef,
    resizeCanvas,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onTouchStart,
    onTouchMove,
  }
}
