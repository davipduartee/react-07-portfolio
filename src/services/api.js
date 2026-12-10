const GITHUB_API = 'https://api.github.com'
export const GITHUB_USER = 'davipduartee'

async function requisitar(url) {
  const resposta = await fetch(url)
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao acessar ${url}`)
  return resposta.json()
}

export async function buscarRepositorios(usuario = GITHUB_USER) {
  const repos = await requisitar(`${GITHUB_API}/users/${usuario}/repos?sort=updated&per_page=12`)
  return repos
    .filter((r) => !r.fork)
    .map((r) => ({
      id: r.id,
      nome: r.name,
      descricao: r.description,
      linguagem: r.language,
      estrelas: r.stargazers_count,
      url: r.html_url,
      atualizado: r.updated_at,
    }))
}

export async function buscarPerfil(usuario = GITHUB_USER) {
  return requisitar(`${GITHUB_API}/users/${usuario}`)
}
