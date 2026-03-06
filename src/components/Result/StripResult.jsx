// ============================================================
// StripResult — displays the completed 4-shot photo strip
// ============================================================
import { buildStripDataURL } from '../../utils/canvasExport'
import { downloadDataURL }   from '../../utils/shareUtils'
import { Card, SectionTitle, Button } from '../UI'

export default function StripResult({ shots, onReset, onToast }) {
  const handleDownload = async () => {
    const url = await buildStripDataURL(shots)
    downloadDataURL(url, 'bloombooth-strip')
    onToast('💾 Strip downloaded!')
  }

  return (
    <Card style={{ marginTop: '0.5rem', animation: 'slideUp 0.4s ease forwards' }}>
      <SectionTitle>🎞️ Your Strip</SectionTitle>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {/* Strip preview */}
        <div style={{
          background: '#fff', borderRadius: 12, padding: '10px 8px',
          boxShadow: '0 8px 24px rgba(180,100,140,0.15)',
          display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 180,
        }}>
          {shots.map((s, i) => (
            <img key={i} src={s} alt={`strip ${i + 1}`}
              style={{ width: '100%', borderRadius: 4, display: 'block' }} />
          ))}
          <p style={{ textAlign: 'center', fontFamily: "'Caveat', cursive", fontSize: '0.75rem', color: '#aaa' }}>
            ✿ Bloom Booth ✿
          </p>
        </div>

        {/* Actions */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 120 }}>
          <Button variant="download" onClick={handleDownload} style={{ width: '100%', justifyContent: 'center' }}>💾 Download Strip</Button>
          <Button variant="strip"    onClick={onReset}        style={{ width: '100%', justifyContent: 'center' }}>🔄 New Strip</Button>
        </div>
      </div>
    </Card>
  )
}
