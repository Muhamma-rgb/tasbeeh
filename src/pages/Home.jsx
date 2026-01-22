import CounterDisplay from '../components/CounterDisplay'
import CounterButtons from '../components/CounterButtons'
import TargetInput from '../components/TargetInput'
import { useTasbeeh } from '../hooks/useTasbeeh'
import ProgressBar from '../components/ProgressBar'


function Home() {
  const {
    count,
    target,
    setTarget,
    increment,
    reset,
  } = useTasbeeh()

  return (
    <div className="app-container">
      <h1>Tasbeeh Counter</h1>
      <p className="subtitle">Simple, focused dhikr tracking</p>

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
