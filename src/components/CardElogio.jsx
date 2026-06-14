import { FaUserSecret } from 'react-icons/fa6'
import { obterReacao } from '../reacoes.jsx'

// Decodifica as entidades HTML que o servidor armazena (escapadas contra XSS),
// para exibir o texto original. Como o React renderiza isto como texto (e não
// como HTML), o conteúdo permanece seguro contra XSS.
function decodificarEntidades(texto) {
  if (!texto) return ''
  return String(texto)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function formatarData(criadoEm) {
  if (!criadoEm) return ''
  // O SQLite guarda em UTC (CURRENT_TIMESTAMP). Adicionamos 'Z' para interpretar como UTC.
  const data = new Date(criadoEm.replace(' ', 'T') + 'Z')
  if (Number.isNaN(data.getTime())) return ''
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Tons de papel para as notas, escolhidos de forma determinística pelo id,
// para um mural variado mas estável entre renders.
const TONS = ['nota--manteiga', 'nota--pessego', 'nota--menta', 'nota--ceu', 'nota--lavanda']

export default function CardElogio({ elogio, novo = false }) {
  const para = decodificarEntidades(elogio.para)
  const mensagem = decodificarEntidades(elogio.mensagem)
  const reacao = obterReacao(decodificarEntidades(elogio.emoji))
  const Icone = reacao.Icone

  // Variações sutis por id: tom de papel e leve inclinação.
  const id = Number(elogio.id) || 0
  const tom = TONS[id % TONS.length]
  const giro = ((id % 5) - 2) * 0.7 // entre -1.4° e +1.4°

  return (
    <article
      className={`nota ${tom} ${novo ? 'nota--nova' : ''}`}
      style={{ '--giro': `${giro}deg` }}
    >
      <span className="nota__pino" aria-hidden="true" />

      <div className="nota__cabecalho">
        <span className="nota__reacao" style={{ color: reacao.cor }} title={reacao.rotulo}>
          <Icone aria-hidden="true" />
        </span>
        <p className="nota__para">
          Para <strong>{para}</strong>
        </p>
      </div>

      <p className="nota__mensagem">{mensagem}</p>

      <footer className="nota__rodape">
        <span className="nota__anonimo">
          <FaUserSecret aria-hidden="true" /> anônimo
        </span>
        <time dateTime={elogio.criado_em}>{formatarData(elogio.criado_em)}</time>
      </footer>
    </article>
  )
}
