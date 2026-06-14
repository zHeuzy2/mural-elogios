import { useEffect, useState } from 'react'
import { FaThumbtack } from 'react-icons/fa6'
import FormularioElogio from './components/FormularioElogio.jsx'
import MuralElogios from './components/MuralElogios.jsx'
import { listarElogios, criarElogio } from './api/elogios.js'

export default function App() {
  const [elogios, setElogios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [idMaisRecente, setIdMaisRecente] = useState(null)

  // Carrega os elogios ao montar.
  useEffect(() => {
    async function carregar() {
      try {
        setCarregando(true)
        setErro('')
        const dados = await listarElogios()
        setElogios(dados)
      } catch (err) {
        setErro(err.message || 'Erro ao carregar os elogios.')
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [])

  async function handleEnviar(dados) {
    setEnviando(true)
    try {
      const novo = await criarElogio(dados)
      // Insere no topo (mais recente primeiro) sem recarregar a página.
      setElogios((atuais) => [novo, ...atuais])
      setIdMaisRecente(novo.id)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="app">
      <header className="cabecalho">
        <span className="cabecalho__selo" aria-hidden="true">
          <FaThumbtack />
        </span>
        <div>
          <h1 className="cabecalho__titulo">Mural de Elogios</h1>
          <p className="cabecalho__subtitulo">
            Um cantinho anônimo pra reconhecer quem faz a diferença no time.
          </p>
        </div>
      </header>

      <main className="conteudo">
        <section className="coluna-formulario" aria-label="Enviar um elogio">
          <FormularioElogio onEnviar={handleEnviar} enviando={enviando} />
        </section>

        <section className="coluna-mural" aria-label="Mural de elogios">
          <MuralElogios
            elogios={elogios}
            carregando={carregando}
            erro={erro}
            idMaisRecente={idMaisRecente}
          />
        </section>
      </main>

      <footer className="rodape-app">
        <p>Anônimo por design — nenhum dado de autor é armazenado.</p>
      </footer>
    </div>
  )
}
