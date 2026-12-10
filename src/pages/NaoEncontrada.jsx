import { Link } from 'react-router-dom'
import Button from '../components/Button'

function NaoEncontrada() {
  return (
    <section className="flex flex-col items-center gap-4 py-20 text-center">
      <h1 className="text-7xl font-extrabold text-zinc-300 dark:text-zinc-700">404</h1>
      <p>Essa página não existe.</p>
      <Button as={Link} to="/">Voltar ao início</Button>
    </section>
  )
}

export default NaoEncontrada
