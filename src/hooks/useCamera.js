// ============================================================
// useCamera — manages webcam stream lifecycle
// ============================================================
import { useState, useRef, useCallback } from 'react'

export function useCamera() {
  const videoRef  = useRef(null)
  const streamRef = useRef(null)
  const [isReady,  setIsReady]  = useState(false)
  const [error,    setError]    = useState(null)
  const [mirrored, setMirrored] = useState(true)

  /** Request camera access and attach stream to <video> */
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 960 }, facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setIsReady(true)
      setError(null)
    } catch (err) {
      setError(err.message || 'Camera access denied')
    }
  }, [])

  /** Stop camera and release media resources */
  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
    setIsReady(false)
  }, [])

  const toggleMirror = useCallback(() => setMirrored(m => !m), [])

  return { videoRef, isReady, error, mirrored, startCamera, stopCamera, toggleMirror }
}
