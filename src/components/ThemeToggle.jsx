import { useTheme } from '../contexts/ThemeContext'

function ThemeToggle() {
  const { tema, alternarTema } = useTheme()
  return (
    <button
      onClick={alternarTema}
      aria-label="Alternar tema"
      className="rounded-lg p-2 text-xl hover:bg-zinc-200 dark:hover:bg-zinc-800"
    >
      {tema === 'escuro' ? '☀️' : '🌙'}
    </button>
  )
}

export default ThemeToggle
