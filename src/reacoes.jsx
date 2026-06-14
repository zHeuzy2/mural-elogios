import {
  FaHeart,
  FaStar,
  FaThumbsUp,
  FaHandsClapping,
  FaRocket,
  FaLightbulb,
  FaTrophy,
  FaFire,
} from 'react-icons/fa6'

// Reações disponíveis. A `chave` (curta) é o que vai persistido no banco
// no campo `emoji`; o ícone correspondente é resolvido na renderização.
export const REACOES = [
  { chave: 'heart', Icone: FaHeart, rotulo: 'Gratidão', cor: '#e05a6b' },
  { chave: 'star', Icone: FaStar, rotulo: 'Brilhou', cor: '#e0a32e' },
  { chave: 'thumb', Icone: FaThumbsUp, rotulo: 'Mandou bem', cor: '#3a8fb7' },
  { chave: 'clap', Icone: FaHandsClapping, rotulo: 'Aplausos', cor: '#cf7e3a' },
  { chave: 'rocket', Icone: FaRocket, rotulo: 'Foguete', cor: '#7d6bd4' },
  { chave: 'bulb', Icone: FaLightbulb, rotulo: 'Ideia', cor: '#d4a72e' },
  { chave: 'trophy', Icone: FaTrophy, rotulo: 'Troféu', cor: '#cf9b2e' },
  { chave: 'fire', Icone: FaFire, rotulo: 'Arrasou', cor: '#e0612e' },
]

export const REACAO_PADRAO = 'heart'

const PORE_CHAVE = Object.fromEntries(REACOES.map((r) => [r.chave, r]))

// Resolve uma chave para a reação correspondente, com fallback no padrão.
export function obterReacao(chave) {
  return PORE_CHAVE[chave] || PORE_CHAVE[REACAO_PADRAO]
}
