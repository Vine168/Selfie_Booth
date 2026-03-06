// ============================================================
// CameraFeed — live video + overlay canvas + countdown + flash
// ============================================================
export default function CameraFeed({
  videoRef,
  canvasRef,
  filter,
  frame,
  mirrored,
  countdown,
  flash,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onTouchStart,
  onTouchMove,
  setStickers,
}) {
  return (
    <div
      id="cam-wrap"
      style={{
        position: 'relative', borderRadius: 20, overflow: 'hidden',
        background: '#1a0a10', aspectRatio: '4/3',
        boxShadow: '0 16px 48px rgba(139,79,111,0.25), inset 0 0 0 3px rgba(244,167,185,0.15)',
      }}
    >
      {/* Live video */}
      <video
        ref={videoRef}
        autoPlay playsInline muted
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', display: 'block',
          transform: mirrored ? 'scaleX(-1)' : 'none',
          filter: filter.css || 'none',
        }}
      />

      {/* Frame overlay (CSS only — baked into canvas on capture) */}
      <div style={{
        position: 'absolute', inset: 0,
        borderRadius: 20, pointerEvents: 'none',
        transition: 'all 0.4s',
        ...frame.overlayStyle,
      }} />

      {/* Mirror badge */}
      {mirrored && (
        <div style={{
          position: 'absolute', top: 10, left: 10, zIndex: 10,
          background: 'rgba(0,0,0,0.4)', color: '#fff',
          fontSize: '0.6rem', padding: '3px 8px', borderRadius: 20,
          pointerEvents: 'none',
        }}>MIRROR ON</div>
      )}

      {/* Sticker / text canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 5 }}
        onMouseDown={e  => onMouseDown(e, setStickers)}
        onMouseMove={e  => onMouseMove(e, setStickers)}
        onMouseUp={onMouseUp}
        onTouchStart={e => onTouchStart(e, setStickers)}
        onTouchMove={e  => onTouchMove(e, setStickers)}
        onTouchEnd={onMouseUp}
      />

      {/* Countdown overlay */}
      {countdown !== null && (
        <div style={{
          position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)',
          zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Playfair Display', serif", fontSize: '8rem', color: '#fff',
          textShadow: '0 0 40px rgba(244,167,185,0.8)',
        }}>
          {countdown}
        </div>
      )}

      {/* Flash effect */}
      {flash && (
        <div style={{
          position: 'absolute', inset: 0, background: '#fff', zIndex: 30,
          animation: 'flash 0.5s ease forwards', pointerEvents: 'none',
        }} />
      )}
    </div>
  )
}
