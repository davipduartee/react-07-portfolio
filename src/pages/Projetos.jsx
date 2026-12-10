import { buscarRepositorios } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import Card from '../components/Card'
import Button from '../components/Button'

function Projetos() {
  const { dados: repos, carregando, erro } = useFetch(buscarRepositorios)

  return (
    <section className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Projetos</h1>
        <p className="text-zinc-500">Repositórios públicos carregados em tempo real da API do GitHub.</p>
      </div>

      {carregando && (
        <div className="flex justify-center py-16">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-300 border-t-blue-600" />
        </div>
      )}

      {erro && (
        <p className="rounded-lg border-l-4 border-red-500 bg-red-50 p-4 text-red-800 dark:bg-red-950 dark:text-red-200">
          Não foi possível carregar os projetos: {erro}
        </p>
      )}

      {repos && repos.length === 0 && <p className="text-zinc-500">Nenhum repositório público ainda.</p>}

      {repos && repos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <Card
              key={repo.id}
              titulo={repo.nome}
              rodape={
                <>
                  <span>{repo.linguagem ?? '—'} · ⭐ {repo.estrelas}</span>
                  <Button as="a" href={repo.url} target="_blank" rel="noreferrer" variant="secondary" className="px-3 py-1 text-xs">
                    GitHub ↗
                  </Button>
                </>
              }
            >
              {repo.descricao ?? 'Sem descrição.'}
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default Projetos
