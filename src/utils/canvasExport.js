// ============================================================
// CANVAS EXPORT UTILITIES
// Handles compositing video + stickers + text + frame → PNG
// ============================================================

/**
 * Exports the current camera frame with all overlays to a data URL.
 * @param {HTMLVideoElement} videoEl
 * @param {HTMLCanvasElement} stickerCanvasEl
 * @param {Object} frame  - from FRAMES config
 * @param {Object} filter - from FILTERS config
 * @param {boolean} mirrored
 * @returns {string} PNG data URL
 */
export function exportPhotoToDataURL(videoEl, stickerCanvasEl, frame, filter, mirrored) {
  const W = videoEl.videoWidth  || 1280
  const H = videoEl.videoHeight || 960
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // 1. Draw video with CSS filter
  ctx.filter = filter.css || 'none'
  if (mirrored) {
    ctx.save()
    ctx.translate(W, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(videoEl, 0, 0, W, H)
    ctx.restore()
  } else {
    ctx.drawImage(videoEl, 0, 0, W, H)
  }
  ctx.filter = 'none'

  // 2. Composite sticker/text canvas (scaled to export size)
  const sw = stickerCanvasEl.width
  const sh = stickerCanvasEl.height
  if (sw && sh) {
    ctx.save()
    ctx.scale(W / sw, H / sh)
    ctx.drawImage(stickerCanvasEl, 0, 0)
    ctx.restore()
  }

  // 3. Draw frame on top
  applyFrameToCanvas(ctx, W, H, frame.id)

  return canvas.toDataURL('image/png')
}

/**
 * Renders stickers and text onto a canvas element.
 * Called every time stickers/texts change.
 */
export function renderOverlayCanvas(canvas, stickers, texts) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Draw stickers
  stickers.forEach(s => {
    ctx.font = `${s.size}px serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(s.emoji, s.x, s.y)
  })

  // Draw text overlays
  texts.forEach(t => {
    ctx.font = `${t.size}px ${t.font}`
    ctx.fillStyle = t.color
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.shadowColor = 'rgba(0,0,0,0.35)'
    ctx.shadowBlur = 4
    const y = t.pos === 'top'    ? t.size + 12
             : t.pos === 'middle' ? canvas.height / 2
             :                      canvas.height - t.size - 12
    ctx.fillText(t.text, canvas.width / 2, y)
    ctx.shadowBlur = 0
  })
}

/**
 * Builds a vertical photo strip canvas from an array of data URLs.
 * Returns a PNG data URL.
 */
export async function buildStripDataURL(shots, label = '✿ Bloom Booth ✿') {
  const IMG_W = 400, IMG_H = 300, PAD = 12, GAP = 8, FOOTER = 36
  const canvas = document.createElement('canvas')
  canvas.width  = IMG_W + PAD * 2
  canvas.height = IMG_H * shots.length + GAP * (shots.length - 1) + PAD * 2 + FOOTER

  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const imgs = await Promise.all(
    shots.map(src => new Promise((res, rej) => {
      const img = new Image()
      img.onload  = () => res(img)
      img.onerror = rej
      img.src = src
    }))
  )

  imgs.forEach((img, i) => {
    ctx.drawImage(img, PAD, PAD + i * (IMG_H + GAP), IMG_W, IMG_H)
  })

  ctx.fillStyle = '#aaaaaa'
  ctx.font = "13px 'Caveat', cursive"
  ctx.textAlign = 'center'
  ctx.fillText(
    `${label}  ·  ${new Date().toLocaleDateString()}`,
    canvas.width / 2,
    canvas.height - 10
  )

  return canvas.toDataURL('image/png')
}

// ---- Private helpers ----------------------------------------

function applyFrameToCanvas(ctx, W, H, frameId) {
  const bw = Math.round(W * 0.035)
  switch (frameId) {
    case 'polaroid':
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, W, bw)
      ctx.fillRect(0, H - Math.round(H * 0.12), W, Math.round(H * 0.12))
      ctx.fillRect(0, 0, bw, H)
      ctx.fillRect(W - bw, 0, bw, H)
      break
    case 'roses':
      ctx.strokeStyle = '#f4a7b9'; ctx.lineWidth = bw
      ctx.strokeRect(bw / 2, bw / 2, W - bw, H - bw)
      break
    case 'neon':
      ctx.strokeStyle = '#ff6eb4'; ctx.lineWidth = 6
      ctx.shadowColor = '#ff6eb4'; ctx.shadowBlur = 20
      ctx.strokeRect(3, 3, W - 6, H - 6)
      ctx.shadowBlur = 0
      break
    case 'vintage':
      ctx.strokeStyle = '#e8c96a'; ctx.lineWidth = bw
      ctx.strokeRect(bw / 2, bw / 2, W - bw, H - bw)
      break
    case 'film': {
      const fh = Math.round(H * 0.055)
      ctx.fillStyle = '#1a1a1a'
      ctx.fillRect(0, 0, W, fh)
      ctx.fillRect(0, H - fh, W, fh)
      break
    }
    case 'heart':
      ctx.strokeStyle = '#f4a7b9'; ctx.lineWidth = Math.round(W * 0.02)
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, W - ctx.lineWidth, H - ctx.lineWidth)
      break
    default:
      break
  }
}
