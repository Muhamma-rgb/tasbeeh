import { useEffect, useState } from 'react'

const THEME_KEY = 'tasbeeh_theme'

export function useTheme() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    // Get stored theme or fallback to system preference
    const stored = localStorage.getItem(THEME_KEY)
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialTheme = stored || (prefersDark ? 'dark' : 'light')

    setTheme(initialTheme)
    document.documentElement.setAttribute('data-theme', initialTheme)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light'
      localStorage.setItem(THEME_KEY, newTheme)
      document.documentElement.setAttribute('data-theme', newTheme)
      return newTheme
    })
  }

  return { theme, toggleTheme }
}
