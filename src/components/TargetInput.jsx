function TargetInput({ target, setTarget }) {
  const handleChange = (e) => {
    const value = parseInt(e.target.value)
    setTarget(isNaN(value) ? null : value)
  }

  return (
    <div className="target-input">
      <label>Target (optional)</label>
      <input
        type="number"
        min="1"
        value={target ?? ''}
        onChange={handleChange}
        placeholder="33, 99, 100..."
      />
    </div>
  )
}

export default TargetInput
