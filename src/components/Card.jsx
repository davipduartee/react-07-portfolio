function Card({ titulo, children, rodape }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {titulo && <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{titulo}</h3>}
      <div className="flex-1 text-sm text-zinc-600 dark:text-zinc-400">{children}</div>
      {rodape && <div className="flex items-center justify-between text-xs text-zinc-500">{rodape}</div>}
    </article>
  )
}

export default Card
