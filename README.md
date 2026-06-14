# 💛 Mural de Elogios Anônimos

> Uma ferramenta web onde colegas de equipe deixam **reconhecimentos positivos anônimos** uns para os outros, exibidos em um mural acolhedor. Construído para praticar um stack **full-stack enxuto** (React + Express + SQLite) com clima positivo.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/Node-%E2%89%A522.5-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

---

## 📑 Índice

- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#%EF%B8%8F-arquitetura)
- [Modelo de dados](#%EF%B8%8F-modelo-de-dados)
- [Documentação da API](#-documentação-da-api)
- [Como rodar localmente](#-como-rodar-localmente)
- [Tecnologias usadas](#-tecnologias-usadas)
- [Privacidade e anonimato](#-privacidade-e-anonimato)
- [Deploy](#%EF%B8%8F-deploy)
- [Como contribuir](#-como-contribuir)
- [Roadmap](#-roadmap)
- [Licença](#-licença)

---

## 📸 Screenshot

![Mural de Elogios Anônimos](./public/image.png)

---

## ✨ Funcionalidades

- 📝 Formulário com **destinatário**, **mensagem** e **seletor de reação** opcional.
- 🎉 **8 reações** (gratidão, brilhou, mandou bem, aplausos, foguete, ideia, troféu, arrasou) renderizadas como ícones vetoriais.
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
| `emoji`     | TEXT (opcional)           | **Chave da reação** escolhida (ex: `heart`, `star`) |
| `criado_em` | DATETIME (default: agora) | Timestamp de criação                       |

> O autor **não** é armazenado — os elogios são anônimos por design.

> O campo `emoji` guarda a **chave** da reação (não um caractere emoji). As chaves válidas são: `heart`, `star`, `thumb`, `clap`, `rocket`, `bulb`, `trophy`, `fire`. O front resolve cada chave para o ícone correspondente (ver [`src/reacoes.jsx`](./src/reacoes.jsx)). Se nenhuma reação for enviada, o padrão é `heart`.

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
    "emoji": "clap",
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
  "emoji": "clap"
}
```

> `emoji` é opcional e aceita uma das chaves de reação: `heart`, `star`, `thumb`, `clap`, `rocket`, `bulb`, `trophy`, `fire`.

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

## 🤝 Como contribuir

Contribuições são muito bem-vindas! Este projeto foi pensado para ser acolhedor a quem está começando no open source.

- Leia o guia de contribuição em [`CONTRIBUTING.md`](./CONTRIBUTING.md).
- Procure issues marcadas como **`good first issue`** para um bom ponto de partida.
- Dúvidas, ideias ou bugs? Abra uma [issue](../../issues).

---

## 🗺️ Roadmap

Ideias abertas para evolução — ótimas como primeiras contribuições:

- [ ] Reações dos visitantes nos elogios (👍, ❤️) com **contagem** (hoje a reação é escolhida só por quem envia).
- [ ] Filtro/busca por destinatário.
- [ ] Salas/equipes separadas por código de acesso.
- [ ] Moderação: fila de aprovação antes de publicar.
- [ ] Migrar SQLite → Postgres para produção.
- [ ] Modo escuro.
- [ ] Exportar mural como imagem.
- [ ] Testes automatizados da API e dos componentes.
- [ ] Rate limiting por sessão para evitar spam.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](./LICENSE) para mais detalhes.
