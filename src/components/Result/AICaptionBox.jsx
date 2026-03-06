// ============================================================
// AICaptionBox — AI caption generator using Claude API
// ============================================================
import { useState } from 'react'
import { generateCaption } from '../../utils/aiCaption'
import Button from '../UI/Button'

export default function AICaptionBox({ frame, filter, stickers, texts }) {
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied,  setCopied]  = useState(false)

  const handleGenerate = async () => {
    setLoading(true)
    setCaption('')
    const result = await generateCaption({ frame, filter, stickers, texts })
    setCaption(result)
    setLoading(false)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(caption)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg,rgba(212,197,232,0.2),rgba(244,167,185,0.2))',
      border: '1.5px solid rgba(212,197,232,0.5)',
      borderRadius: 14, padding: '0.85rem', marginTop: '0.75rem',
    }}>
      <div style={{ fontSize: '0.75rem', color: '#c97fa0', fontWeight: 500 }}>✦ AI Caption Suggestion</div>

      {/* Loading dots */}
      {loading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 6, height: 6, borderRadius: '50%', background: '#f4a7b9',
              animation: 'pulse 1.2s ease infinite',
              animationDelay: `${i * 0.2}s`,
            }} />
          ))}
          <span style={{ fontSize: '0.8rem', color: '#c97fa0' }}>Generating...</span>
        </div>
      )}

      {/* Caption result */}
      {caption && (
        <p style={{
          fontFamily: "'Caveat', cursive", fontSize: '1rem',
          color: '#8b4f6f', margin: '0.5rem 0', lineHeight: 1.4,
        }}>
          {caption}
        </p>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
        <Button variant="ghost" onClick={handleGenerate} style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>
          {loading ? '⏳' : '✨'} {caption ? 'Regenerate' : 'Generate Caption'}
        </Button>
        {caption && (
          <Button variant="ghost" onClick={handleCopy} style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>
            {copied ? '✅ Copied!' : '📋 Copy'}
          </Button>
        )}
      </div>
    </div>
  )
}
