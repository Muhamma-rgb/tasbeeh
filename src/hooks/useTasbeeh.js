import { useEffect, useState } from 'react'

const STORAGE_KEY = 'tasbeeh_state'

const DEFAULT_DHIKR = ['SubhanAllah', 'Alhamdulillah', 'Allahu Akbar']

export function useTasbeeh() {
  const [dhikrList, setDhikrList] = useState(DEFAULT_DHIKR)
  const [activeDhikr, setActiveDhikr] = useState(DEFAULT_DHIKR[0])
  const [counts, setCounts] = useState({})
  const [targets, setTargets] = useState({})

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      setCounts(parsed.counts || {})
      setTargets(parsed.targets || {})
      setActiveDhikr(parsed.activeDhikr || DEFAULT_DHIKR[0])
    }
  }, [])

  // Persist
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ counts, targets, activeDhikr })
    )
  }, [counts, targets, activeDhikr])

  const increment = () => {
    setCounts(prev => {
      const updated = { ...prev }
      updated[activeDhikr] = (updated[activeDhikr] || 0) + 1
      return updated
    })

    // Mobile vibration feedback
    if (navigator.vibrate) navigator.vibrate(50)
  }

  const reset = () => {
    setCounts(prev => ({ ...prev, [activeDhikr]: 0 }))
  }

  const setTarget = (value) => {
    setTargets(prev => ({ ...prev, [activeDhikr]: value }))
  }

  const getCount = () => counts[activeDhikr] || 0
  const getTarget = () => targets[activeDhikr] || null

  return {
    dhikrList,
    activeDhikr,
    setActiveDhikr,
    increment,
    reset,
    setTarget,
    getCount,
    getTarget,
  }
}
