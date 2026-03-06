// ============================================================
// QRCard — QR code generator for mobile photo download
// ============================================================
import { useState, useEffect, useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import Card from '../UI/Card'
import Button from '../UI/Button'

export default function QRCard({ dataUrl, onToast }) {
  const [open, setOpen] = useState(false)

  const toggle = () => {
    if (!dataUrl) { onToast('📸 Take a photo first!'); return }
    setOpen(o => !o)
  }

  return (
    <Card style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#8b4f6f' }}>📱 QR Code Download</span>
        <Button variant="ghost" onClick={toggle} style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>
          {open ? 'Hide' : 'Show'}
        </Button>
      </div>
      <p style={{ fontSize: '0.7rem', color: '#c97fa0', marginTop: '0.3rem' }}>Scan with phone to save photo</p>

      {open && dataUrl && (
        <div style={{
          marginTop: '0.75rem', display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '0.5rem',
          background: '#fff', borderRadius: 12, padding: '1rem',
          boxShadow: '0 4px 16px rgba(180,100,140,0.12)',
        }}>
          <p style={{ fontSize: '0.75rem', color: '#c97fa0', fontFamily: "'Caveat', cursive" }}>
            📱 Scan to download on mobile
          </p>
          <QRCodeCanvas
            value={dataUrl.substring(0, 2000)}
            size={128}
            fgColor="#8b4f6f"
            bgColor="#ffffff"
            style={{ borderRadius: 8 }}
          />
        </div>
      )}
    </Card>
  )
}
