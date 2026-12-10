# Portfólio: Davi Duarte (Entregável 7, entrega parcial do projeto final)

Portfólio pessoal em **React + React Router + Tailwind CSS**. Os projetos são carregados em tempo real da **API do GitHub**, e há tema claro/escuro com Context API.

> Status: **entrega parcial**. A navegação, o layout, a integração com a API e o tema estão funcionando. Ficam para as próximas entregas o formulário de contato, as animações, o deploy e a documentação final.

## Como rodar

```bash
npm install
npm run dev
```

## Escopo do projeto

| Página | Rota | Conteúdo |
|---|---|---|
| Início | `/` | apresentação e chamadas para ação |
| Projetos | `/projetos` | repositórios públicos do GitHub, via API (loading, erro e vazio tratados) |
| Sobre | `/sobre` | formação, experiência e habilidades |
| Contato | `/contato` | link para o GitHub (formulário na próxima etapa) |
| 404 | `*` | página não encontrada |

## Estrutura de pastas

```
src/
├── components/   # peças reutilizáveis: Button, Card, Header, Footer, Layout, ThemeToggle
├── pages/        # uma tela por rota: Home, Projetos, Sobre, Contato, NaoEncontrada
├── services/     # comunicação com APIs externas (api.js → GitHub)
├── contexts/     # estado global (ThemeContext)
├── hooks/        # hooks customizados (useFetch)
├── App.jsx       # rotas
└── main.jsx
```

## O que foi feito

- **Parte 1:** estrutura de pastas `components`, `pages`, `services`, `contexts` e `hooks`, com o escopo definido acima.
- **Parte 2:**
  - React Router com `Layout` (Header, Footer e `<Outlet />`) e 4 páginas no menu, que usa `NavLink` para destacar a página ativa.
  - `services/api.js` com as funções de fetch prontas (`buscarRepositorios`, `buscarPerfil`), que checam o `response.ok`.
  - Hook `useFetch` com os estados `dados`, `carregando` e `erro`.
  - Componentes base `Button` (variantes primary, secondary e outline, e prop `as` para virar `Link` ou `<a>`) e `Card`, estilizados com Tailwind.
- **Parte 3 (desafio):** `ThemeContext` com Context API. O `ThemeProvider` guarda o tema, aplica a classe `dark` no `<html>` e **salva a preferência no `localStorage`**. Na primeira visita, segue o tema do sistema operacional. Qualquer componente acessa o tema com o hook `useTheme()`. O Tailwind usa `@custom-variant dark` para ativar as classes `dark:`.

## Reflexão: por que separar pages, components e services?

Quando o projeto cresce, misturar tudo no mesmo arquivo deixa o código difícil de entender, de reaproveitar e de manter. Cada pasta tem **uma responsabilidade**:

- **`components/`**: peças de interface **reutilizáveis e genéricas** (`Button`, `Card`). Não sabem de onde vêm os dados nem em qual página estão. Um ajuste no `Button` vale para o site inteiro, o que mantém a consistência visual e evita duplicar código.
- **`pages/`**: as **telas**, uma por rota. Elas **compõem** os componentes e decidem quais dados cada tela precisa. Olhando a pasta, já dá para entender o mapa do site.
- **`services/`**: a **lógica de comunicação** com APIs (URLs, `fetch`, tratamento de erros HTTP e formatação dos dados). A interface não precisa saber como os dados chegam. Se a API mudar de endereço, se for preciso adicionar um token ou trocar `fetch` por `axios`, a mudança acontece num lugar só, sem mexer nas telas.

Benefícios:
- **Manutenção:** fica fácil saber onde procurar cada coisa e onde fazer cada mudança.
- **Reutilização:** componentes e serviços são usados em várias páginas.
- **Testes:** dá para testar os serviços sem interface e os componentes sem API.
- **Trabalho em equipe:** pessoas diferentes mexem em camadas diferentes com menos conflito.
- **Escalabilidade:** adicionar uma página nova é só criar um arquivo em `pages/` e uma rota.
