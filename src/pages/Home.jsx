// import CounterDisplay from '../components/CounterDisplay'
// import CounterButtons from '../components/CounterButtons'
// import TargetInput from '../components/TargetInput'
// import ProgressBar from '../components/ProgressBar'
// import DhikrSelector from '../components/DhikrSelector'
// import HistoryChart from '../components/HistoryChart'
// import ThemeToggle from '../components/ThemeToggle'
// import { useTasbeeh } from '../hooks/useTasbeeh'
// import { useTheme } from '../hooks/useTheme'

// function Home() {
//   const {
//     dhikrList,
//     activeDhikr,
//     setActiveDhikr,
//     increment,
//     reset,
//     getCount,
//     getTarget,
//     setTarget,
//     history,
//   } = useTasbeeh()

//   const count = getCount()
//   const target = getTarget()

//   const { theme, toggleTheme } = useTheme()

//   return (
//     <div className="app-container">
//       {/* Theme toggle */}
//       <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

//       <h1>Tasbeeh Counter</h1>
//       <p className="subtitle">Track multiple dhikr easily</p>

//       <DhikrSelector
//         dhikrList={dhikrList}
//         activeDhikr={activeDhikr}
//         setActiveDhikr={setActiveDhikr}
//       />

//       <CounterDisplay count={count} />

//       <ProgressBar count={count} target={target} />
//       <HistoryChart history={history} dhikr={activeDhikr} />

//       <CounterButtons
//         onIncrement={increment}
//         onReset={reset}
//       />

//       <TargetInput target={target} setTarget={setTarget} />
//     </div>
//   )
// }

// export default Home



import { useEffect } from 'react'

import CounterDisplay from '../components/CounterDisplay'
import CounterButtons from '../components/CounterButtons'
import TargetInput from '../components/TargetInput'
import ProgressBar from '../components/ProgressBar'
import DhikrSelector from '../components/DhikrSelector'
import HistoryChart from '../components/HistoryChart'
import ThemeToggle from '../components/ThemeToggle'
import { useTasbeeh } from '../hooks/useTasbeeh'
import { useTheme } from '../hooks/useTheme'

function Home() {
  const {
    dhikrList,
    activeDhikr,
    setActiveDhikr,
    increment,
    reset,
    getCount,
    getTarget,
    setTarget,
    history,
  } = useTasbeeh()

  const count = getCount()
  const target = getTarget()

  const { theme, toggleTheme } = useTheme()

  // ✅ Target completion popup
  useEffect(() => {
    if (target && count === target) {
      alert(`🎉 Target Completed!\n\nYou reached ${target}`)
    }
  }, [count, target])

  return (
    <div className="app-container">
      {/* Theme toggle */}
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      <h1>Tasbeeh Counter</h1>
      <p className="subtitle">Track multiple dhikr easily</p>

      <DhikrSelector
        dhikrList={dhikrList}
        activeDhikr={activeDhikr}
        setActiveDhikr={setActiveDhikr}
      />

      <CounterDisplay count={count} />

      <ProgressBar count={count} target={target} />

      <HistoryChart history={history} dhikr={activeDhikr} />

      <CounterButtons
        onIncrement={increment}
        onReset={reset}
      />

      <TargetInput target={target} setTarget={setTarget} />
    </div>
  )
}

export default Home