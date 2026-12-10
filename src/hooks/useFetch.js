import { useEffect, useState } from 'react'

// Hook reutilizável: recebe uma função assíncrona e devolve { dados, carregando, erro }
export function useFetch(funcaoBusca) {
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    let ativo = true
    funcaoBusca()
      .then((resultado) => ativo && setDados(resultado))
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false // evita setState depois de desmontar
    }
  }, [funcaoBusca])

  return { dados, carregando, erro }
}
