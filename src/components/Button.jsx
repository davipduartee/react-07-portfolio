const variantes = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-zinc-200 text-zinc-900 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700',
  outline: 'border border-zinc-300 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800',
}

function Button({ children, variant = 'primary', as: Componente = 'button', className = '', ...props }) {
  return (
    <Componente
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold transition-colors ${variantes[variant]} ${className}`}
      {...props}
    >
      {children}
    </Componente>
  )
}

export default Button
