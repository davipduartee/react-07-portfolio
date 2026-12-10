import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const links = [
  { para: '/', texto: 'Início' },
  { para: '/projetos', texto: 'Projetos' },
  { para: '/sobre', texto: 'Sobre' },
  { para: '/contato', texto: 'Contato' },
]

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <NavLink to="/" className="text-lg font-extrabold text-zinc-900 dark:text-white">
          davi<span className="text-blue-600">.dev</span>
        </NavLink>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.para}
              to={l.para}
              end={l.para === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`
              }
            >
              {l.texto}
            </NavLink>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}

export default Header
