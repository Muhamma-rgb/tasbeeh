function CounterButtons({ onIncrement, onReset }) {
  return (
    <div className="counter-buttons">
      <button className="btn primary" onClick={onIncrement}>
        Count
      </button>

      <button className="btn secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}

export default CounterButtons
