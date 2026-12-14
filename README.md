# Portfólio: Davi Duarte (Projeto Final)

🔗 **Deploy:** https://react-07-portfolio.vercel.app
📦 **Repositório:** https://github.com/davipduartee/react-07-portfolio

Esse é o meu portfólio pessoal. Ele mostra quem eu sou, o que eu sei fazer e os meus projetos. A lista de projetos vem **em tempo real da API pública do GitHub**: quando eu subo um repositório novo, ele já aparece no site. O site tem tema claro e escuro e funciona bem no computador e no celular.

## Prints de tela

| Desktop | Mobile |
|---|---|
| ![Início no desktop](docs/desktop-home.png) | ![Início no celular](docs/mobile-home.png) |
| ![Projetos no desktop](docs/desktop-projetos.png) | ![Projetos no celular](docs/mobile-projetos.png) |

## Tecnologias utilizadas

- **React 19**, com componentes, hooks, Context API e o hook customizado `useFetch`
- **React Router 7**, para as rotas, o `Layout` com `<Outlet />`, o `NavLink` e a página 404
- **Tailwind CSS 4**, para o layout responsivo e o dark mode com `@custom-variant`
- **Vite 8**, para o build e o servidor de desenvolvimento
- **ESLint 9**, com as regras de hooks e de React Refresh
- **API pública do GitHub**, no endpoint `/users/{user}/repos`
- **Vercel**, para o deploy com SPA fallback

## Funcionalidades

| Página | Rota | Conteúdo |
|---|---|---|
| Início | `/` | apresentação e chamadas para ação |
| Projetos | `/projetos` | repositórios do GitHub via API, com os estados de carregando, erro e vazio tratados |
| Sobre | `/sobre` | formação, experiência e habilidades |
| Contato | `/contato` | links de contato |
| 404 | `*` | página não encontrada |

O tema claro/escuro fica salvo no `localStorage`. Na primeira visita, o site segue o tema do sistema operacional.

## Como rodar localmente

Requisito: ter o Node.js 20 ou mais novo instalado.

```bash
git clone https://github.com/davipduartee/react-07-portfolio.git
cd react-07-portfolio
npm install
npm run dev        # abre em http://localhost:5173
```

Outros comandos:

```bash
npm run lint       # roda o ESLint
npm run build      # gera o build de produção na pasta dist/
npm run preview    # serve o build localmente
```

## Estrutura de pastas

```
src/
├── components/   # peças reutilizáveis: Button, Card, Header, Footer, Layout, ThemeToggle
├── pages/        # uma tela por rota: Home, Projetos, Sobre, Contato, NaoEncontrada
├── services/     # comunicação com a API do GitHub (api.js)
├── contexts/     # estado global (ThemeContext)
├── hooks/        # hooks customizados (useFetch)
├── App.jsx       # rotas
└── main.jsx
```

## O que foi feito nesta entrega

- **Parte 1: build e ESLint.** Configurei o ESLint (`eslint.config.js`) e corrigi o único erro que ele apontou, que era a prop `as: Componente` no `Button`. Agora o `npm run lint` e o `npm run build` rodam sem erros e sem avisos.
- **Parte 2: deploy.** O site está publicado na Vercel. O arquivo `vercel.json` reescreve todas as rotas para o `index.html` (SPA fallback), então abrir direto `/projetos`, `/sobre` ou uma rota que não existe não dá 404 no servidor: o React Router assume. Também deixei o `public/_redirects` (`/* /index.html 200`) para o caso de publicar na Netlify. Testei em produção as rotas diretas, a API do GitHub e o layout no desktop e no celular.
- **Parte 3: README.** Este documento.

## Reflexão: qual o impacto de ter um projeto documentado e publicado no portfólio? Por que o README é a primeira coisa que um recrutador lê?

Um projeto que só roda na minha máquina não prova nada para quem está de fora. Já um projeto **publicado** mostra que eu sei levar uma ideia até o fim: escrever o código, corrigir os erros do build, configurar as rotas no servidor e colocar no ar. É o ciclo completo de desenvolvimento. O recrutador clica no link e vê funcionando na hora, sem precisar instalar nada. Isso passa muito mais confiança do que uma lista de tecnologias no currículo.

O **README** é a porta de entrada do repositório. É a primeira coisa que aparece no GitHub, e um recrutador tem poucos minutos para avaliar cada candidato, então ele não vai abrir arquivo por arquivo. Em poucos segundos, o README responde o que importa: o que o projeto faz, que tecnologias usa, como rodar e onde ver funcionando. Ele também mostra como eu me comunico. Um README claro e organizado mostra que eu penso em quem vai usar ou manter o código, e isso é essencial para trabalhar em equipe. Um projeto bom sem documentação passa despercebido. Um projeto documentado e publicado vira prova concreta do que eu sei fazer.
