import { FaCircleNotch, FaTriangleExclamation, FaSeedling } from 'react-icons/fa6'
import CardElogio from './CardElogio.jsx'

export default function MuralElogios({ elogios, carregando, erro, idMaisRecente }) {
  if (carregando) {
    return (
      <div className="mural__estado" role="status">
        <FaCircleNotch className="mural__spinner" aria-hidden="true" />
        <p>Carregando elogios...</p>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="mural__estado mural__estado--erro" role="alert">
        <FaTriangleExclamation aria-hidden="true" />
        <p>{erro}</p>
      </div>
    )
  }

  if (!elogios.length) {
    return (
      <div className="mural__estado mural__estado--vazio">
        <FaSeedling className="mural__vazio-icone" aria-hidden="true" />
        <p>Ainda não há elogios por aqui.</p>
        <p className="mural__vazio-dica">Seja a primeira pessoa a espalhar reconhecimento!</p>
      </div>
    )
  }

  return (
    <div className="mural__grade">
      {elogios.map((elogio) => (
        <CardElogio key={elogio.id} elogio={elogio} novo={elogio.id === idMaisRecente} />
      ))}
    </div>
  )
}
