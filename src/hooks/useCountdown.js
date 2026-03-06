// ============================================================
// useCountdown — handles capture countdown logic
// ============================================================
import { useState, useRef, useCallback } from 'react'

export function useCountdown() {
  const [count, setCount] = useState(null)  // null = inactive

  /** Returns a Promise that resolves after counting down from `seconds` */
  const start = useCallback((seconds) => {
    if (seconds <= 0) return Promise.resolve()

    return new Promise((resolve) => {
      setCount(seconds)
      let n = seconds
      const interval = setInterval(() => {
        n -= 1
        if (n <= 0) {
          clearInterval(interval)
          setCount(null)
          resolve()
        } else {
          setCount(n)
        }
      }, 1000)
    })
  }, [])

  return { count, isActive: count !== null, start }
}
