// ============================================================
// SHARE & DOWNLOAD UTILITIES
// ============================================================

/**
 * Triggers a PNG download from a data URL.
 */
export function downloadDataURL(dataUrl, filename = 'bloombooth') {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = `${filename}-${Date.now()}.png`
  a.click()
}

/**
 * Shares a data URL via Web Share API, falling back to clipboard copy.
 * @returns {Promise<'shared'|'copied'|'unsupported'>}
 */
export async function shareDataURL(dataUrl, title = 'My Bloom Booth Photo ✿') {
  const blob = await dataURLToBlob(dataUrl)

  if (navigator.share && navigator.canShare?.({ files: [new File([blob], 'photo.png', { type: 'image/png' })] })) {
    try {
      await navigator.share({
        files: [new File([blob], 'bloombooth.png', { type: 'image/png' })],
        title,
      })
      return 'shared'
    } catch {
      return 'cancelled'
    }
  }

  // Clipboard fallback
  try {
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob }),
    ])
    return 'copied'
  } catch {
    return 'unsupported'
  }
}

// ---- Private ------------------------------------------------

async function dataURLToBlob(dataUrl) {
  const res = await fetch(dataUrl)
  return res.blob()
}
