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
 * Builds a photo strip / grid canvas.
 * @param {string[]} shots    - photo data URLs
 * @param {string}   styleId  - visual style id
 * @param {Object}   layout   - { cols, rows } grid dimensions
 * @param {string}   label    - footer text
 * @returns {Promise<string>} PNG data URL
 */
export async function buildStripDataURL(shots, styleId = 'classic', layout = { cols: 1, rows: 4 }, label = '✿ Bloom Booth ✿') {
  const imgs = await _loadImages(shots)
  const { cols } = layout
  if (styleId === 'polaroid') return _buildPolaroidLayout(imgs, layout, label)
  if (cols > 1)               return _buildGridLayout(imgs, styleId, layout, label)
  return _buildVerticalStrip(imgs, styleId, label)
}

// ---- Style configs ------------------------------------------
const _VCFG = {
  classic: { bg: '#ffffff', gradient: null,                  border: null,      bw: 0, pad: 12, gap: 8,  footer: '#aaaaaa', fFont: "14px 'Caveat',cursive", r: 0,    glow: false },
  dark:    { bg: '#111111', gradient: null,                  border: '#c8a050', bw: 3, pad: 14, gap: 6,  footer: '#c8a050', fFont: "14px 'Caveat',cursive", r: 0,    glow: false },
  pastel:  { bg: null,      gradient: ['#fce4ec','#f3e5f5'], border: '#f4a7b9', bw: 3, pad: 14, gap: 10, footer: '#c97fa0', fFont: "14px 'Caveat',cursive", r: 6,    glow: false },
  vintage: { bg: '#f5e6c8', gradient: null,                  border: '#c8a050', bw: 3, pad: 20, gap: 8,  footer: '#8b6030', fFont: "13px Georgia,serif",    r: 0,    glow: false },
  neon:    { bg: '#0d0010', gradient: null,                  border: '#ff6eb4', bw: 3, pad: 14, gap: 8,  footer: '#ff6eb4', fFont: "14px 'Caveat',cursive", r: 4,    glow: true  },
  minimal: { bg: '#ffffff', gradient: null,                  border: null,      bw: 0, pad: 4,  gap: 2,  footer: '#dddddd', fFont: "11px Arial,sans-serif", r: 0,    glow: false },
  grid:    { bg: '#fafafa', gradient: null,                  border: null,      bw: 0, pad: 14, gap: 8,  footer: '#aaaaaa', fFont: "13px 'Caveat',cursive", r: 0,    glow: false },
}

// Single-column vertical strip (any number of shots)
function _buildVerticalStrip(imgs, styleId, label) {
  const cfg = _VCFG[styleId] || _VCFG.classic
  const { bg, gradient, border, bw, pad, gap, footer, fFont, r, glow } = cfg
  const IW = 400, IH = 300, FOOT = 40
  const count = imgs.length

  const canvas = document.createElement('canvas')
  canvas.width  = IW + pad * 2
  canvas.height = count * (IH + bw * 2) + (count - 1) * gap + pad * 2 + FOOT
  const ctx = canvas.getContext('2d')

  if (gradient) {
    const g = ctx.createLinearGradient(0, 0, 0, canvas.height)
    g.addColorStop(0, gradient[0]); g.addColorStop(1, gradient[1])
    ctx.fillStyle = g
  } else {
    ctx.fillStyle = bg
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  imgs.forEach((img, i) => {
    const x = pad + bw
    const y = pad + i * (IH + bw * 2 + gap) + bw
    if (border && bw > 0) {
      if (glow) { ctx.shadowColor = border; ctx.shadowBlur = 18 }
      ctx.fillStyle = border
      ctx.fillRect(x - bw, y - bw, IW + bw * 2, IH + bw * 2)
      ctx.shadowBlur = 0
    }
    r > 0 ? _roundImg(ctx, img, x, y, IW, IH, r) : ctx.drawImage(img, x, y, IW, IH)
  })

  ctx.fillStyle = footer
  ctx.font = fFont
  ctx.textAlign = 'center'
  ctx.fillText(`${label}  ·  ${new Date().toLocaleDateString()}`, canvas.width / 2, canvas.height - 12)
  return canvas.toDataURL('image/png')
}

// Multi-column grid (any cols×rows, with visual style)
function _buildGridLayout(imgs, styleId, layout, label) {
  const { cols, rows } = layout
  const cfg = _VCFG[styleId] || _VCFG.classic
  const { bg, gradient, border, bw, pad, gap, footer, fFont, r, glow } = cfg
  const IW = 360, IH = 270, FOOT = 40

  const canvas = document.createElement('canvas')
  canvas.width  = cols * (IW + bw * 2) + (cols - 1) * gap + pad * 2
  canvas.height = rows * (IH + bw * 2) + (rows - 1) * gap + pad * 2 + FOOT
  const ctx = canvas.getContext('2d')

  if (gradient) {
    const g = ctx.createLinearGradient(0, 0, 0, canvas.height)
    g.addColorStop(0, gradient[0]); g.addColorStop(1, gradient[1])
    ctx.fillStyle = g
  } else {
    ctx.fillStyle = bg || '#ffffff'
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  imgs.forEach((img, i) => {
    const col = i % cols, row = Math.floor(i / cols)
    const x = pad + col * (IW + bw * 2 + gap) + bw
    const y = pad + row * (IH + bw * 2 + gap) + bw
    if (border && bw > 0) {
      if (glow) { ctx.shadowColor = border; ctx.shadowBlur = 18 }
      ctx.fillStyle = border
      ctx.fillRect(x - bw, y - bw, IW + bw * 2, IH + bw * 2)
      ctx.shadowBlur = 0
    }
    r > 0 ? _roundImg(ctx, img, x, y, IW, IH, r) : ctx.drawImage(img, x, y, IW, IH)
  })

  ctx.fillStyle = footer
  ctx.font = fFont
  ctx.textAlign = 'center'
  ctx.fillText(`${label}  ·  ${new Date().toLocaleDateString()}`, canvas.width / 2, canvas.height - 12)
  return canvas.toDataURL('image/png')
}

// Polaroid style — any cols×rows
function _buildPolaroidLayout(imgs, layout, label) {
  const { cols, rows } = layout
  const IW = 320, IH = 240, FP = 10, FB = 38
  const PAD = 16, GAP = 10, FOOT = 40
  const FW = IW + FP * 2, FH = IH + FP + FB

  const canvas = document.createElement('canvas')
  canvas.width  = cols * FW + (cols - 1) * GAP + PAD * 2
  canvas.height = rows * FH + (rows - 1) * GAP + PAD * 2 + FOOT
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#e8e5e0'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  imgs.forEach((img, i) => {
    const col = i % cols, row = Math.floor(i / cols)
    const fx = PAD + col * (FW + GAP)
    const fy = PAD + row * (FH + GAP)
    ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 10
    ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 3
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(fx, fy, FW, FH)
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0
    ctx.drawImage(img, fx + FP, fy + FP, IW, IH)
  })

  ctx.fillStyle = '#aaaaaa'
  ctx.font = "13px 'Caveat',cursive"
  ctx.textAlign = 'center'
  ctx.fillText(`${label}  ·  ${new Date().toLocaleDateString()}`, canvas.width / 2, canvas.height - 12)
  return canvas.toDataURL('image/png')
}

function _loadImages(shots) {
  return Promise.all(shots.map(src => new Promise((res, rej) => {
    const img = new Image()
    img.onload = () => res(img)
    img.onerror = rej
    img.src = src
  })))
}

function _roundImg(ctx, img, x, y, w, h, r) {
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y,     x + w, y + r)
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath(); ctx.clip()
  ctx.drawImage(img, x, y, w, h)
  ctx.restore()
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
