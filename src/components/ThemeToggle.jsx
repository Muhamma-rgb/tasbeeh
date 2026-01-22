function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      className="btn secondary"
      style={{ marginBottom: '1rem' }}
      onClick={toggleTheme}
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  )
}

export default ThemeToggle
