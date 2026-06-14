import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Arquivo do banco local. Gerado em runtime e ignorado pelo git.
// Usamos o módulo nativo `node:sqlite` (Node 22.5+), sem dependências nativas a compilar.
const DB_PATH = process.env.DB_PATH || join(__dirname, 'elogios.db')

const db = new DatabaseSync(DB_PATH)

// Melhora a concorrência de leitura/escrita.
db.exec('PRAGMA journal_mode = WAL')

// Cria a tabela de elogios caso ainda não exista.
// Importante: NÃO há coluna de autor nem de IP — anonimato por design.
db.exec(`
  CREATE TABLE IF NOT EXISTS elogios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    para TEXT NOT NULL,
    mensagem TEXT NOT NULL,
    emoji TEXT,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)

export default db
