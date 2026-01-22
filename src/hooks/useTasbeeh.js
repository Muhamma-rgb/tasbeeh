import { useEffect, useState } from 'react'

const STORAGE_KEY = 'tasbeeh_state'

export function useTasbeeh() {
  const [count, setCount] = useState(0)
  const [target, setTarget] = useState(null)

  // Load from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      setCount(parsed.count || 0)
      setTarget(parsed.target || null)
    }
  }, [])

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ count, target })
    )
  }, [count, target])

  const increment = () => {
    setCount(prev => prev + 1)
  }

  const reset = () => {
    setCount(0)
  }

  return {
    count,
    target,
    setTarget,
    increment,
    reset,
  }
}
