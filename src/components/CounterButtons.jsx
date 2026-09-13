// function CounterButtons({ onIncrement, onReset }) {
//   return (
//     <div className="counter-buttons">
//       <button className="btn primary" onClick={onIncrement}>
//         Count
//       </button>

//       <button className="btn secondary" onClick={onReset}>
//         Reset
//       </button>
//     </div>
//   )
// }

// export default CounterButtons


function CounterButtons({ onIncrement, onReset }) {

  const handleReset = () => {
    const confirmed = window.confirm("Are you sure you want to reset the counter?")
    if (confirmed) {
      onReset()
    }
  }

  return (
    <div className="counter-buttons">
      <button className="btn primary" onClick={onIncrement}>
        Count
      </button>

      <button className="btn secondary" onClick={handleReset}>
        Reset
      </button>
    </div>
  )
}

export default CounterButtons