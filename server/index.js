import express from 'express'
import cors from 'cors'
import db from './db.js'

const app = express()
const PORT = process.env.PORT || 3001

// CORS habilitado para o front em dev.
app.use(cors())
app.use(express.json({ limit: '16kb' }))

// ----- Regras de validação -----
const LIMITE_PARA = 60
const LIMITE_MENSAGEM = 280
const LIMITE_EMOJI = 16

// Lista simples de termos ofensivos (PT-BR). Mantém o mural positivo.
// Mantida propositalmente curta; pode ser expandida conforme necessário.
const PALAVRAS_BLOQUEADAS = [
  'idiota',
  'imbecil',
  'burro',
  'otario',
  'otário',
  'lixo',
  'merda',
  'porra',
  'caralho',
  'desgraca',
  'desgraça',
  'fdp',
  'babaca',
]

// Escapa HTML para evitar XSS ao renderizar o conteúdo no front.
function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function contemConteudoOfensivo(texto) {
  const normalizado = String(texto).toLowerCase()
  return PALAVRAS_BLOQUEADAS.some((palavra) => normalizado.includes(palavra))
}

// Valida e normaliza o corpo de um POST. Retorna { erro } ou { dados }.
function validarElogio(body) {
  const para = typeof body?.para === 'string' ? body.para.trim() : ''
  const mensagem = typeof body?.mensagem === 'string' ? body.mensagem.trim() : ''
  const emoji = typeof body?.emoji === 'string' ? body.emoji.trim() : ''

  if (!para) return { erro: 'O campo "para" é obrigatório.' }
  if (!mensagem) return { erro: 'O campo "mensagem" é obrigatório.' }
  if (para.length > LIMITE_PARA)
    return { erro: `O destinatário deve ter no máximo ${LIMITE_PARA} caracteres.` }
  if (mensagem.length > LIMITE_MENSAGEM)
    return { erro: `A mensagem deve ter no máximo ${LIMITE_MENSAGEM} caracteres.` }
  if (emoji.length > LIMITE_EMOJI)
    return { erro: 'Emoji inválido.' }

  if (contemConteudoOfensivo(para) || contemConteudoOfensivo(mensagem)) {
    return { erro: 'Vamos manter o mural positivo? Reveja o conteúdo enviado.' }
  }

  return {
    dados: {
      // Sanitiza escapando HTML antes de armazenar.
      para: escaparHtml(para),
      mensagem: escaparHtml(mensagem),
      emoji: emoji ? escaparHtml(emoji) : null,
    },
  }
}

// ----- Rotas -----

// GET /api/elogios — lista todos (mais recentes primeiro).
app.get('/api/elogios', (req, res) => {
  try {
    const elogios = db
      .prepare('SELECT id, para, mensagem, emoji, criado_em FROM elogios ORDER BY id DESC')
      .all()
    res.json(elogios)
  } catch (err) {
    console.error('Erro ao listar elogios:', err)
    res.status(500).json({ erro: 'Erro ao carregar os elogios.' })
  }
})

// POST /api/elogios — cria um elogio anônimo.
app.post('/api/elogios', (req, res) => {
  const { erro, dados } = validarElogio(req.body)
  if (erro) {
    return res.status(400).json({ erro })
  }

  try {
    const info = db
      .prepare('INSERT INTO elogios (para, mensagem, emoji) VALUES (?, ?, ?)')
      .run(dados.para, dados.mensagem, dados.emoji)

    const novo = db
      .prepare('SELECT id, para, mensagem, emoji, criado_em FROM elogios WHERE id = ?')
      .get(info.lastInsertRowid)

    res.status(201).json(novo)
  } catch (err) {
    console.error('Erro ao criar elogio:', err)
    res.status(500).json({ erro: 'Erro ao salvar o elogio.' })
  }
})

app.listen(PORT, () => {
  console.log(`🟢 API do Mural de Elogios rodando em http://localhost:${PORT}`)
})
