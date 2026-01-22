const STORAGE_KEY = 'tasbeeh_state'

function getToday() {
  const today = new Date()
  return today.toISOString().split('T')[0] // YYYY-MM-DD
}

export function useTasbeeh() {
  const [dhikrList, setDhikrList] = useState(DEFAULT_DHIKR)
  const [activeDhikr, setActiveDhikr] = useState(DEFAULT_DHIKR[0])
  const [history, setHistory] = useState({}) // { "2026-01-22": { SubhanAllah: 5, ... } }

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) setHistory(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }, [history])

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

  return {
    dhikrList,
    activeDhikr,
    setActiveDhikr,
    increment,
    reset,
    getCount,
    history,
  }
}
