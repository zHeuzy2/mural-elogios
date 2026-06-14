# 💛 Mural de Elogios Anônimos

> Uma ferramenta web onde colegas de equipe deixam **reconhecimentos positivos anônimos** uns para os outros, exibidos em um mural acolhedor. Construído para praticar um stack **full-stack enxuto** (React + Express + SQLite) com clima positivo.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

🔗 **Demo ao vivo:** _adicione aqui o link após o deploy_

---

## 📸 Screenshot

![Mural de Elogios Anônimos](./public/image.png)

---

## ✨ Funcionalidades

- 📝 Formulário com **destinatário**, **mensagem** e **seletor de emoji** opcional.
- 🕵️ **Sem campo de autor** — anônimo por design, reforçado visualmente.
- ⚡ Ao enviar, o elogio é salvo via `POST` e o mural atualiza **sem recarregar**.
- 🧱 Mural em **cards** estilo post-it, do mais recente para o mais antigo.
- 🔢 **Contador de caracteres** no campo de mensagem (limite de 280).
- ✅ **Validação no front e no back** (campos obrigatórios e limite de tamanho).
- ⏳ Estados de **carregamento**, **erro** e **vazio** tratados.
- 🎞️ Microanimação ao publicar um novo elogio (fade-in).
- 📱 Layout **responsivo** (funciona bem a partir de ~360px).

---

## 🏛️ Arquitetura

```
┌─────────────┐      HTTP/JSON      ┌──────────────┐      SQL       ┌──────────────┐
│   Front-end │  ───────────────▶   │   API REST   │  ──────────▶   │   SQLite     │
│ React + Vite│  ◀───────────────   │ Node+Express │  ◀──────────   │ elogios.db   │
└─────────────┘      fetch          └──────────────┘                └──────────────┘
```

- **Front-end** (`/src`): React + Vite. Consome a API via `fetch`.
- **Back-end** (`/server`): Express expõe a API REST e faz validação, filtro de conteúdo e sanitização.
- **Banco** (`/server/elogios.db`): SQLite via módulo nativo `node:sqlite`, gerado em runtime (não versionado).

---

## 🗃️ Modelo de dados

Tabela `elogios`:

| Campo       | Tipo                      | Descrição                                  |
| ----------- | ------------------------- | ------------------------------------------ |
| `id`        | INTEGER PK AUTOINCREMENT  | Identificador                              |
| `para`      | TEXT (obrigatório)        | Nome/apelido de quem recebe o elogio       |
| `mensagem`  | TEXT (obrigatório)        | Texto do reconhecimento (≤ 280 caracteres) |
| `emoji`     | TEXT (opcional)           | Emoji/reação                               |
| `criado_em` | DATETIME (default: agora) | Timestamp de criação                       |

> O autor **não** é armazenado — os elogios são anônimos por design.

---

## 🔌 Documentação da API

Base URL em dev: `http://localhost:3001`

### `GET /api/elogios`

Lista todos os elogios, mais recentes primeiro.

**Resposta `200 OK`:**

```json
[
  {
    "id": 2,
    "para": "Ana",
    "mensagem": "Obrigado pela ajuda no deploy!",
    "emoji": "🙌",
    "criado_em": "2026-06-14 12:30:00"
  }
]
```

### `POST /api/elogios`

Cria um elogio anônimo.

**Body:**

```json
{
  "para": "Ana",
  "mensagem": "Obrigado pela ajuda no deploy!",
  "emoji": "🙌"
}
```

**Respostas:**

| Código             | Quando                                                              |
| ------------------ | ------------------------------------------------------------------- |
| `201 Created`      | Elogio criado — retorna o objeto criado.                            |
| `400 Bad Request`  | `para`/`mensagem` ausentes, texto longo demais ou conteúdo bloqueado. |

**Exemplo de erro `400`:**

```json
{ "erro": "A mensagem deve ter no máximo 280 caracteres." }
```

---

## 🚀 Como rodar localmente

Pré-requisitos: **Node.js 22.5+** (necessário para o módulo nativo `node:sqlite`).

```bash
# 1. Instalar dependências
npm install

# 2. Subir o servidor (API + SQLite) — porta 3001
npm run server

# 3. Em outro terminal, subir o front (Vite) — porta 5173
npm run dev
```

Acesse **http://localhost:5173**. Em dev, o Vite faz proxy de `/api` para o servidor Express, então não há configuração extra de CORS necessária.

> O banco `server/elogios.db` é criado automaticamente na primeira execução.

---

## 🧰 Tecnologias usadas

- **React 18** + **Vite** — front-end e tooling.
- **react-icons** (Font Awesome 6) — iconografia da interface e das reações.
- **Node.js** + **Express** — API REST leve.
- **node:sqlite** — módulo SQLite nativo do Node (22.5+), síncrono e sem dependências para compilar.
- **CORS** — habilitado para o front em dev.
- **CSS puro** — sem framework de UI, tipografia do sistema.

---

## 🔒 Privacidade e anonimato

Este projeto leva o anonimato a sério:

- ❌ **Não** armazenamos autor, IP ou qualquer dado que identifique quem enviou.
- 🧼 Toda entrada é **sanitizada** (escape de HTML) para evitar **XSS** na renderização.
- 🚫 Há um **filtro básico de conteúdo ofensivo** no servidor para manter o mural positivo.
- 🔐 Validação ocorre **no front e no back**.

---

## ☁️ Deploy

- **Front:** Vercel ou Netlify (build do Vite com `npm run build`).
- **Back:** Render, Railway ou Fly.io (Node + SQLite com volume persistente). Para persistência mais robusta, considere migrar para Postgres gerenciado.
- Configure a URL da API no front via variável de ambiente **`VITE_API_URL`** (ex: `https://sua-api.onrender.com`).

---

## 💡 Extensões opcionais (pós-MVP)

- Reações nos elogios (👍, ❤️) com contagem.
- Filtro/busca por destinatário.
- Salas/equipes separadas por código de acesso.
- Moderação: fila de aprovação antes de publicar.
- Migrar SQLite → Postgres para produção.
- Modo escuro.
- Exportar mural como imagem.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](./LICENSE) para mais detalhes.
