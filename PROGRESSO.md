# Progresso — Projeto 00: Fundação do repositório Ponte

## Próximo passo
Fase 4, fatia 2: configurar o CI no GitHub Actions (C3).

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Esqueleto do workspace pnpm + script `pnpm verificar` (C1, C2) | ✅ | 2026-12-05 |
| 2 | CI no GitHub Actions (C3) | ⬜ | |
| 3 | Documentação principal: README.md, README.en.md, LICENSE, ROADMAP.md (C4, C5, C6, C7) | ⬜ | |
| 4 | Arquivos de comunidade: CONTRIBUTING.md, CODE_OF_CONDUCT.md, templates `.github/` (C8, C9) | ⬜ | |
| 5 | Gerador `pnpm novo-projeto` (C10) | ⬜ | |
| 6 | Pasta `ideias/` com os 22 projetos (C11) | ⬜ | |

## Decisões
- 2026-12-04 — Repositório local criado em `C:\Users\USER\Desktop\ponte` (pasta nova, separada da `aurafarming`) — pasta própria por ser um projeto/metodologia distinto, não faz sentido misturar com o monorepo da aurafarming.
- 2026-12-04 — Conteúdo original do pacote (`README.md`, `CLAUDE.md`, `COMO-USAR.md`, `prompts/`, `templates/`) importado e commitado como está, sem alterações — é a constituição do projeto, não deve ser editada nesta fase.
- 2026-12-04 — `git init` feito localmente; nenhum `git push` nem repositório remoto no GitHub criado ainda — por regra do próprio `CLAUDE.md` ("nunca faça push sem pedir ao usuário").
- 2026-12-04 — Contrato aprovado pelo Rafael no chat ("siga, ok").
- 2026-12-04 — `pnpm` instalado via `npm install -g pnpm` (não via `corepack enable`, que falhou com EPERM por exigir escrita em `C:\Program Files\nodejs` — ambiente sem privilégio de admin). Node local: v24.11.0 (acima do mínimo v20 exigido).

## Pendências e [VERIFICAR]
- [VERIFICAR] Versão atual do Contributor Covenant (CODE_OF_CONDUCT.md) — confirmar na fonte oficial antes de fixar, não assumir de memória (Lei 4).
- [VERIFICAR] Versão atual do `@modelcontextprotocol/sdk` e API relevante, quando chegarmos em projetos que usam MCP (06, outros) — confirmar no registro oficial do pacote antes de usar.
- Não criado ainda: repositório remoto no GitHub (`ponte`). Precisa ser criado (por Rafael, ou com autorização explícita dele) antes do primeiro push, que só acontece ao fim desta fatia/fundação.

## Diário
### 2026-12-04 — Fase 0–2 (ainda sem fatia numerada, pré-construção)
- Feito: lido `CLAUDE.md` e `prompts/00-fundacao.md`; pasta local criada e conteúdo do pacote commitado (`6ad4454`); `CONTRATO.md` escrito a partir do template e apresentado ao Rafael no chat, aguardando aprovação.
- Verificação rodada: nenhuma ainda (não há código para verificar nesta etapa).
- Problemas: nenhum.

### 2026-12-05 — Fatia 1
- Feito: criados `.nvmrc`, `.editorconfig`, `.gitignore`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `package.json` raiz (devDependencies: `@biomejs/biome@2.6.10`, `typescript@7.0.2`, `vitest@5.1.2`, versões confirmadas no registro npm — Lei 4). `biome.json` gerado com `biome init` (não digitado à mão) e ajustado: indentação de 2 espaços e `files.includes` excluindo `**/*.md` (os prompts/templates são prosa, não código formatado por linter).
- Verificação rodada: `pnpm install` → sucesso, 40 pacotes. `pnpm verificar` → `biome check .` (4 arquivos, 0 erros) + `pnpm -r --if-present run verificar` (0 de 1 workspace projects, esperado — ainda não existe nenhum projeto) → **exit code 0**.
- Problemas: `corepack enable` falhou com EPERM (sem admin para escrever em `Program Files\nodejs`); contornado instalando `pnpm` via `npm install -g pnpm` (registrado em Decisões).
