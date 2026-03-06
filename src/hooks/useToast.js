// ============================================================
// useToast — lightweight toast notification hook
// ============================================================
import { useState, useRef, useCallback } from 'react'

export function useToast(duration = 3000) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timerRef = useRef(null)

  const show = useCallback((text) => {
    setMessage(text)
    setVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), duration)
  }, [duration])

  const hide = useCallback(() => {
    setVisible(false)
    clearTimeout(timerRef.current)
  }, [])

  return { message, visible, show, hide }
}
