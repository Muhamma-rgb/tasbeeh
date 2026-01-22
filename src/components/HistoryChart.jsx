import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useState, useEffect } from 'react'

function HistoryChart({ history, dhikr }) {
  const [barColor, setBarColor] = useState('#0f766e')

  useEffect(() => {
    const updateColors = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
      setBarColor(isDark ? '#14b8a6' : '#0f766e')
    }

    updateColors()

    // Listen for theme changes
    const observer = new MutationObserver(updateColors)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => observer.disconnect()
  }, [])

  // Prepare last 7 days
  const today = new Date()
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    return d.toISOString().split('T')[0]
  }).reverse()

  const data = dates.map(date => ({
    date: date.slice(5), // MM-DD
    count: history[date]?.[dhikr] || 0
  }))

  return (
    <div style={{ width: '100%', height: 200, marginTop: '1rem' }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill={barColor} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default HistoryChart
