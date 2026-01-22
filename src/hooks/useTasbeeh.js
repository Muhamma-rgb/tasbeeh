import { useState, useEffect } from 'react'

const STORAGE_KEY = 'tasbeeh_state'
const DEFAULT_DHIKR = [' حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', 'سَلَامٌ قَوْلًا مِّن رَّبٍّ رَّحِيمٍ', ' صَلَّى ٱللّٰهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ ']

function getToday() {
  return new Date().toISOString().split('T')[0]
}

export function useTasbeeh() {
  const [dhikrList, setDhikrList] = useState(DEFAULT_DHIKR)
  const [activeDhikr, setActiveDhikr] = useState(DEFAULT_DHIKR[0])
  const [history, setHistory] = useState({}) // daily counts
  const [targets, setTargets] = useState({}) // per dhikr target

  // Load stored state
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      setHistory(parsed.history || {})
      setTargets(parsed.targets || {})
      setActiveDhikr(parsed.activeDhikr || DEFAULT_DHIKR[0])
    }
  }, [])

  // Persist state
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ history, targets, activeDhikr })
    )
  }, [history, targets, activeDhikr])

  // Increment
  const increment = () => {
    const today = getToday()
    setHistory(prev => {
      const updated = { ...prev }
      if (!updated[today]) updated[today] = {}
      updated[today][activeDhikr] = (updated[today][activeDhikr] || 0) + 1
      return updated
    })
    if (navigator.vibrate) navigator.vibrate(50)
  }

  // Reset current dhikr today
  const reset = () => {
    const today = getToday()
    setHistory(prev => {
      const updated = { ...prev }
      if (!updated[today]) updated[today] = {}
      updated[today][activeDhikr] = 0
      return updated
    })
  }

  const getCount = () => {
    const today = getToday()
    return history[today]?.[activeDhikr] || 0
  }

  const getTarget = () => targets[activeDhikr] || null

  const setTarget = (value) => {
    setTargets(prev => ({ ...prev, [activeDhikr]: value }))
  }

  return {
    dhikrList,
    activeDhikr,
    setActiveDhikr,
    increment,
    reset,
    getCount,
    getTarget,
    setTarget,
    history,
  }
}
