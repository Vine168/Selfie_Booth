// ============================================================
// ResultPhoto — shows captured photo with download/share/AI
// ============================================================
import { downloadDataURL, shareDataURL } from '../../utils/shareUtils'
import { Card, SectionTitle, Button } from '../UI'
import AICaptionBox from './AICaptionBox'

export default function ResultPhoto({ dataUrl, frame, filter, stickers, texts, onRetake, onToast }) {
  const handleDownload = () => {
    downloadDataURL(dataUrl, 'bloombooth')
    onToast('💾 Photo downloaded!')
  }

  const handleShare = async () => {
    const result = await shareDataURL(dataUrl)
    const messages = {
      shared:      '🔗 Photo shared!',
      copied:      '📋 Copied to clipboard!',
      cancelled:   '💕 Share cancelled',
      unsupported: '🔗 Sharing not supported on this browser',
    }
    onToast(messages[result] ?? '✨ Done!')
  }

  return (
    <Card style={{ marginTop: '0.5rem', animation: 'slideUp 0.4s ease forwards' }}>
      <SectionTitle>✨ Your Photo</SectionTitle>

      <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 12px 40px rgba(180,100,140,0.18)' }}>
        <img src={dataUrl} alt="Captured photo" style={{ width: '100%', display: 'block' }} />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button variant="download" onClick={handleDownload}>💾 Download</Button>
        <Button variant="share"    onClick={handleShare}>🔗 Share</Button>
        <Button variant="secondary" onClick={onRetake}>↩️ Retake</Button>
      </div>

      <AICaptionBox frame={frame} filter={filter} stickers={stickers} texts={texts} />
    </Card>
  )
}
