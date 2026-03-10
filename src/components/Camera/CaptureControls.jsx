// ============================================================
// CaptureControls — capture button, retake, timer toggle
// ============================================================
import Button from '../UI/Button'
import { TIMER_OPTIONS } from '../../data/config'

export default function CaptureControls({ mode, stripCount, totalShots = 4, timerIdx, onCapture, onRetake, onCycleTimer }) {
  const stripFull = mode === 'strip' && stripCount >= totalShots
  const timerSec  = TIMER_OPTIONS[timerIdx]

  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
      <Button
        variant="primary"
        onClick={onCapture}
        disabled={stripFull}
        style={{ padding: '0.8rem 2.2rem', fontSize: '1rem' }}
      >
        📸 {mode === 'strip' ? `Shoot (${stripCount}/${totalShots})` : 'Capture'}
      </Button>

      <Button variant="secondary" onClick={onRetake}>↩️ Retake</Button>

      <Button variant="ghost" onClick={onCycleTimer}>
        ⏱️ {timerSec === 0 ? 'Timer: Off' : `Timer: ${timerSec}s`}
      </Button>
    </div>
  )
}
