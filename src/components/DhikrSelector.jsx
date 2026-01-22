function DhikrSelector({ dhikrList, activeDhikr, setActiveDhikr }) {
  return (
    <div className="dhikr-selector">
      {dhikrList.map(d => (
        <button
          key={d}
          className={d === activeDhikr ? 'active' : ''}
          onClick={() => setActiveDhikr(d)}
        >
          {d}
        </button>
      ))}
    </div>
  )
}

export default DhikrSelector
