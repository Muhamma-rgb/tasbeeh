import CounterDisplay from '../components/CounterDisplay'
import CounterButtons from '../components/CounterButtons'
import TargetInput from '../components/TargetInput'
import ProgressBar from '../components/ProgressBar'
import DhikrSelector from '../components/DhikrSelector'
import { useTasbeeh } from '../hooks/useTasbeeh'

function Home() {
  const {
    dhikrList,
    activeDhikr,
    setActiveDhikr,
    increment,
    reset,
    setTarget,
    getCount,
    getTarget,
  } = useTasbeeh()

  const count = getCount()
  const target = getTarget()

  return (
    <div className="app-container">
      <h1>Tasbeeh Counter</h1>
      <p className="subtitle">Track multiple dhikr easily</p>

      <DhikrSelector
        dhikrList={dhikrList}
        activeDhikr={activeDhikr}
        setActiveDhikr={setActiveDhikr}
      />

      <CounterDisplay count={count} />

      <ProgressBar count={count} target={target} />

      <CounterButtons
        onIncrement={increment}
        onReset={reset}
      />

      <TargetInput
        target={target}
        setTarget={setTarget}
      />
    </div>
  )
}

export default Home
