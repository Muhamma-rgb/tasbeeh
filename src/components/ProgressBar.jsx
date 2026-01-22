function ProgressBar({ count, target }) {
  if (!target) return null

  const percentage = Math.min(
    (count / target) * 100,
    100
  )

  return (
    <div className="progress">
      <div
        className="progress-bar"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export default ProgressBar
