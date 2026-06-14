// Funções de acesso à API REST de elogios.
// A URL base vem de VITE_API_URL (deploy) ou usa caminho relativo (proxy do Vite em dev).
const BASE_URL = import.meta.env.VITE_API_URL ?? ''

const ENDPOINT = `${BASE_URL}/api/elogios`

// Busca todos os elogios (mais recentes primeiro).
export async function listarElogios() {
  const resp = await fetch(ENDPOINT)
  if (!resp.ok) {
    const corpo = await resp.json().catch(() => ({}))
    throw new Error(corpo.erro || 'Não foi possível carregar os elogios.')
  }
  return resp.json()
}

// Cria um novo elogio anônimo. `dados` = { para, mensagem, emoji }.
export async function criarElogio(dados) {
  const resp = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  })

  const corpo = await resp.json().catch(() => ({}))

  if (!resp.ok) {
    throw new Error(corpo.erro || 'Não foi possível publicar o elogio.')
  }

  return corpo
}
