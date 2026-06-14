import { useState } from 'react'
import { FaUserSecret, FaPaperPlane } from 'react-icons/fa6'
import { REACOES, REACAO_PADRAO } from '../reacoes.jsx'

const LIMITE_MENSAGEM = 280
const LIMITE_PARA = 60

export default function FormularioElogio({ onEnviar, enviando }) {
  const [para, setPara] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [reacao, setReacao] = useState(REACAO_PADRAO)
  const [erro, setErro] = useState('')

  const restante = LIMITE_MENSAGEM - mensagem.length

  async function handleSubmit(evento) {
    evento.preventDefault()
    setErro('')

    const paraLimpo = para.trim()
    const mensagemLimpa = mensagem.trim()

    // Validação no front (espelha a do servidor).
    if (!paraLimpo || !mensagemLimpa) {
      setErro('Preencha o destinatário e a mensagem.')
      return
    }
    if (mensagemLimpa.length > LIMITE_MENSAGEM) {
      setErro(`A mensagem deve ter no máximo ${LIMITE_MENSAGEM} caracteres.`)
      return
    }

    try {
      await onEnviar({ para: paraLimpo, mensagem: mensagemLimpa, emoji: reacao })
      // Limpa o formulário após sucesso.
      setPara('')
      setMensagem('')
      setReacao(REACAO_PADRAO)
    } catch (err) {
      setErro(err.message || 'Não foi possível publicar o elogio.')
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <p className="formulario__anonimo-aviso">
        <FaUserSecret aria-hidden="true" /> Totalmente anônimo — não guardamos quem enviou.
      </p>

      <label className="formulario__campo">
        <span>Para quem?</span>
        <input
          type="text"
          value={para}
          onChange={(e) => setPara(e.target.value)}
          placeholder="Nome ou apelido do colega"
          maxLength={LIMITE_PARA}
          disabled={enviando}
        />
      </label>

      <label className="formulario__campo">
        <span>Mensagem de reconhecimento</span>
        <textarea
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Escreva algo gentil e verdadeiro..."
          maxLength={LIMITE_MENSAGEM}
          rows={4}
          disabled={enviando}
        />
        <span
          className={`formulario__contador ${restante < 20 ? 'formulario__contador--alerta' : ''}`}
        >
          {restante} caractere{restante === 1 ? '' : 's'} restante{restante === 1 ? '' : 's'}
        </span>
      </label>

      <fieldset className="formulario__reacoes">
        <legend>Escolha uma reação</legend>
        <div className="formulario__reacoes-lista">
          {REACOES.map(({ chave, Icone, rotulo, cor }) => {
            const ativo = reacao === chave
            return (
              <button
                type="button"
                key={chave}
                className={`formulario__reacao ${ativo ? 'formulario__reacao--ativo' : ''}`}
                style={ativo ? { color: cor, borderColor: cor } : undefined}
                onClick={() => setReacao(chave)}
                disabled={enviando}
                aria-pressed={ativo}
                title={rotulo}
                aria-label={rotulo}
              >
                <Icone aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </fieldset>

      {erro && (
        <p className="formulario__erro" role="alert">
          {erro}
        </p>
      )}

      <button type="submit" className="formulario__enviar" disabled={enviando}>
        <FaPaperPlane aria-hidden="true" />
        {enviando ? 'Publicando...' : 'Publicar elogio'}
      </button>
    </form>
  )
}
