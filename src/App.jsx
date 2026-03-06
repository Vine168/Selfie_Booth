// ============================================================
// App — root component: handles camera init + page routing
// ============================================================
import { useEffect } from 'react'
import { useCamera } from './hooks/useCamera'
import { useToast }  from './hooks/useToast'

import PermissionPage from './pages/PermissionPage'
import BoothPage      from './pages/BoothPage'
import Toast          from './components/UI/Toast'

export default function App() {
  const { isReady, error, startCamera, videoRef, mirrored, toggleMirror } = useCamera()
  const { message, visible, show } = useToast()

  // Expose videoRef and mirrored to BoothPage via props (passed down)
  // App owns the camera hook so it can control when to start

  return (
    <>
      {/* Background blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '50%', height: '60%', background: 'radial-gradient(ellipse,rgba(244,167,185,0.18) 0%,transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '50%', height: '60%', background: 'radial-gradient(ellipse,rgba(212,197,232,0.18) 0%,transparent 70%)' }} />
      </div>

      {/* Gate: show permission screen until camera is ready */}
      {!isReady
        ? <PermissionPage onAllow={startCamera} error={error} />
        : (
          <div style={{ position: 'relative', zIndex: 5 }}>
            {/* App Header */}
            <header style={{ textAlign: 'center', padding: '2rem 1rem 1.2rem' }}>
              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontSize: 'clamp(1.8rem,5vw,3rem)',
                color: '#8b4f6f', lineHeight: 1,
              }}>
                Bloom <span style={{ color: '#f4a7b9' }}>Booth</span>
              </h1>
              <p style={{ fontFamily: "'Caveat', cursive", fontSize: '1.05rem', color: '#c97fa0', marginTop: '0.3rem' }}>
                ✿ your personal photobooth ✿
              </p>
            </header>

            {/* Main content */}
            <BoothPage
              videoRef={videoRef}
              mirrored={mirrored}
              toggleMirror={toggleMirror}
              toast={show}
            />
          </div>
        )
      }

      {/* Global toast */}
      <Toast message={message} visible={visible} />
    </>
  )
}
