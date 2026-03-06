// ============================================================
// AI CAPTION — Anthropic Claude API
// ============================================================

const FALLBACK_CAPTIONS = [
  '✨ slay all day 🌸',
  '💕 main character era',
  '🌺 blooming & thriving',
  '💫 soft life forever',
  '🎀 she\'s everything ✨',
  '🌸 living my best life rn',
]

/**
 * Generates a cute caption via Claude API based on photo context.
 * Falls back gracefully if the API is unavailable.
 *
 * @param {{ frame, filter, stickers, texts }} context
 * @returns {Promise<string>}
 */
export async function generateCaption({ frame, filter, stickers, texts }) {
  const emojiList = stickers.map(s => s.emoji).join(' ') || '🌸'
  const textList  = texts.map(t => t.text).join(', ')
  const prompt = [
    `Generate ONE short cute Instagram caption (max 12 words) for a photobooth selfie.`,
    `Photo details — frame: "${frame.id}", filter: "${filter.id}", emojis: ${emojiList}`,
    textList ? `custom text: "${textList}"` : '',
    `Include 1–2 emojis. Output only the caption, nothing else.`,
  ].filter(Boolean).join(' ')

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 80,
        messages: [{ role: 'user', content: prompt }],
      }),
    })
    const data = await res.json()
    return data.content?.[0]?.text?.trim() || randomFallback()
  } catch {
    return randomFallback()
  }
}

function randomFallback() {
  return FALLBACK_CAPTIONS[Math.floor(Math.random() * FALLBACK_CAPTIONS.length)]
}
