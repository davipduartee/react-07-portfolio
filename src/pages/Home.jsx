import { Link } from 'react-router-dom'
import Button from '../components/Button'

function Home() {
  return (
    <section className="flex flex-col-reverse items-center gap-10 py-12 md:flex-row md:justify-between">
      <div className="flex flex-col items-start gap-6">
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
      </div>
      <img
        src="/davi.jpg"
        alt="Foto do Davi Duarte"
        className="h-56 w-56 shrink-0 rounded-full object-cover object-top shadow-xl ring-4 ring-blue-600 md:h-80 md:w-80"
      />
    </section>
  )
}

export default Home
