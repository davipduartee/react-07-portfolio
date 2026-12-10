import Button from '../components/Button'
import { GITHUB_USER } from '../services/api'

function Contato() {
  return (
    <section className="flex flex-col items-start gap-4">
      <h1 className="text-3xl font-bold">Contato</h1>
      <p className="text-zinc-600 dark:text-zinc-400">Quer conversar sobre um projeto? Me encontre no GitHub.</p>
      <Button as="a" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">
        github.com/{GITHUB_USER} ↗
      </Button>
      <p className="text-sm text-zinc-500">Formulário de contato chega na próxima entrega.</p>
    </section>
  )
}

export default Contato
