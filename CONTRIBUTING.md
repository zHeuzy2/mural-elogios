# Guia de Contribuição — Mural de Elogios Anônimos

Obrigado por querer contribuir! 💛 Este projeto valoriza um ambiente acolhedor, então toda ajuda é bem-vinda — de correções de typo a novas funcionalidades. Este guia explica como participar.

## 📋 Sumário

- [Código de conduta](#código-de-conduta)
- [Como posso ajudar?](#como-posso-ajudar)
- [Preparando o ambiente](#preparando-o-ambiente)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Fluxo de contribuição](#fluxo-de-contribuição)
- [Padrões de código](#padrões-de-código)
- [Padrão de commits](#padrão-de-commits)
- [Abrindo um Pull Request](#abrindo-um-pull-request)
- [Reportando bugs e sugerindo ideias](#reportando-bugs-e-sugerindo-ideias)

## Código de conduta

Seja gentil e respeitoso. O projeto é literalmente sobre reconhecimento positivo — esse mesmo espírito vale para issues, PRs e discussões. Comentários ofensivos, assédio ou discriminação não serão tolerados.

## Como posso ajudar?

Existem várias formas, todas valiosas:

- 🐛 **Reportar bugs** — abra uma issue descrevendo o que aconteceu.
- 💡 **Sugerir melhorias** — veja o [Roadmap no README](./README.md#%EF%B8%8F-roadmap) ou proponha algo novo.
- 📝 **Melhorar a documentação** — README, comentários, este guia.
- 🔧 **Resolver issues** — procure as marcadas como `good first issue` ou `help wanted`.
- 🎨 **Aprimorar UI/UX** — acessibilidade, responsividade, novas reações.

Se você está começando no open source, as issues `good first issue` são o melhor ponto de partida.

## Preparando o ambiente

**Pré-requisitos:** [Node.js](https://nodejs.org) **22.5 ou superior** (necessário para o módulo nativo `node:sqlite`).

```bash
# 1. Faça o fork e clone o seu fork
git clone https://github.com/SEU-USUARIO/mural-elogios.git
cd mural-elogios

# 2. Instale as dependências
npm install

# 3. Suba a API (porta 3001)
npm run server

# 4. Em outro terminal, suba o front (porta 5173)
npm run dev
```

Acesse **http://localhost:5173**. O banco `server/elogios.db` é criado automaticamente na primeira execução (e é ignorado pelo git).

## Estrutura do projeto

```
mural-elogios/
├── server/              # Back-end (API REST + SQLite)
│   ├── index.js         # Rotas, validação, filtro de conteúdo, sanitização
│   └── db.js            # Conexão e schema do SQLite (node:sqlite)
├── src/                 # Front-end (React + Vite)
│   ├── api/elogios.js   # Funções de fetch para a API
│   ├── components/      # FormularioElogio, MuralElogios, CardElogio
│   ├── reacoes.jsx      # Catálogo de reações (chaves → ícones)
│   └── App.jsx          # Composição da página e estado
└── vite.config.js       # Proxy de /api para o Express em dev
```

## Fluxo de contribuição

1. **Abra ou comente numa issue** antes de começar algo grande, para alinhar a ideia e evitar trabalho duplicado.
2. **Crie uma branch** a partir da `main` com um nome descritivo:
   ```bash
   git checkout -b feat/busca-por-destinatario
   ```
3. **Faça suas alterações** seguindo os padrões abaixo.
4. **Teste localmente** — garanta que a API e o front sobem sem erros e que o fluxo de criar/listar elogios funciona.
5. **Faça commit** seguindo o padrão de commits.
6. **Abra um Pull Request** para a branch `main`.

## Padrões de código

- **Idioma:** o código usa nomes em **português** (variáveis, funções, componentes). Mantenha a consistência.
- **Estilo:** siga o padrão do código existente — aspas simples, sem ponto e vírgula, indentação de 2 espaços.
- **Componentes:** um componente por arquivo, em PascalCase (ex: `CardElogio.jsx`).
- **Segurança e privacidade (inegociável):**
  - ❌ **Nunca** armazene autor, IP ou qualquer dado que identifique quem envia. O anonimato é o coração do projeto.
  - 🧼 Mantenha a sanitização contra XSS ao lidar com entrada do usuário.
  - ✅ Validação deve existir **no servidor**, mesmo que também exista no front.
- **Reações:** novas reações vão em [`src/reacoes.jsx`](./src/reacoes.jsx) (chave curta + ícone do `react-icons` + rótulo + cor).
- **Sem novas dependências pesadas** sem discutir antes numa issue — o projeto preza por ser enxuto.

## Padrão de commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/). Exemplos:

```
feat: adiciona busca por destinatário no mural
fix: corrige fuso horário na exibição da data
docs: melhora a seção de deploy do README
refactor: extrai validação para módulo separado
```

Prefixos comuns: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

## Abrindo um Pull Request

- Descreva **o que** mudou e **por quê**.
- Referencie a issue relacionada (ex: `Closes #12`).
- Inclua screenshots/GIFs se houver mudança visual.
- Mantenha o PR focado: um assunto por PR facilita a revisão.
- Confirme que rodou o projeto localmente e que nada quebrou.

## Reportando bugs e sugerindo ideias

Ao abrir uma issue de **bug**, inclua:

- O que você esperava que acontecesse e o que de fato aconteceu.
- Passos para reproduzir.
- Versão do Node, sistema operacional e navegador.
- Logs ou prints, se houver.

Para **ideias/funcionalidades**, descreva o problema que ela resolve e, se possível, como imagina a solução.

---

Obrigado por espalhar reconhecimento — inclusive pelo código. 💛
