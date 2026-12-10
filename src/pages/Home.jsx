import { Link } from 'react-router-dom'
import Button from '../components/Button'

function Home() {
  return (
    <section className="flex flex-col items-start gap-6 py-12">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        Disponível para projetos
      </span>
      <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
        Olá, eu sou o <span className="text-blue-600">Davi</span>.<br />
        Desenvolvedor front-end.
      </h1>
      <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        Estudante de Engenharia de Software e fundador de uma agência de marketing automotivo. Crio interfaces
        rápidas, responsivas e focadas em resultado.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button as={Link} to="/projetos">Ver projetos</Button>
        <Button as={Link} to="/contato" variant="outline">Fale comigo</Button>
      </div>
    </section>
  )
}

export default Home
