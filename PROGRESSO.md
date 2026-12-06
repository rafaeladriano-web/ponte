# Progresso — Projeto 00: Fundação do repositório Ponte

## Próximo passo
Projeto 00 (Fundação) está **entregue** — ver `RELATORIO-FINAL.md`, todos os 11 critérios ✅. Falta só o Rafael criar o repositório remoto `ponte` no GitHub e fazer o primeiro push (eu não faço isso sozinho, por regra do `CLAUDE.md`). Depois disso, o próximo passo real é escolher o primeiro dos 22 projetos (Mês 1: 08-skills-brasil ou 21-raio-x-sites, por `ROADMAP.md`) e repetir o fluxo de 7 fases para ele.

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Esqueleto do workspace pnpm + script `pnpm verificar` (C1, C2) | ✅ | 2026-12-05 |
| 2 | CI no GitHub Actions (C3) | ✅ | 2026-12-05 |
| 3 | Documentação principal: README.md, README.en.md, LICENSE, ROADMAP.md (C4, C5, C6, C7) | ✅ | 2026-12-05 |
| 4 | Arquivos de comunidade: CONTRIBUTING.md, CODE_OF_CONDUCT.md, templates `.github/` (C8, C9) | ✅ | 2026-12-05 |
| 5 | Gerador `pnpm novo-projeto` (C10) | ✅ | 2026-12-05 |
| 6 | Pasta `ideias/` com os 22 projetos (C11) | ✅ | 2026-12-05 |

## Decisões
- 2026-12-04 — Repositório local criado em `C:\Users\USER\Desktop\ponte` (pasta nova, separada da `aurafarming`) — pasta própria por ser um projeto/metodologia distinto, não faz sentido misturar com o monorepo da aurafarming.
- 2026-12-04 — Conteúdo original do pacote (`README.md`, `CLAUDE.md`, `COMO-USAR.md`, `prompts/`, `templates/`) importado e commitado como está, sem alterações — é a constituição do projeto, não deve ser editada nesta fase.
- 2026-12-04 — `git init` feito localmente; nenhum `git push` nem repositório remoto no GitHub criado ainda — por regra do próprio `CLAUDE.md` ("nunca faça push sem pedir ao usuário").
- 2026-12-04 — Contrato aprovado pelo Rafael no chat ("siga, ok").
- 2026-12-04 — `pnpm` instalado via `npm install -g pnpm` (não via `corepack enable`, que falhou com EPERM por exigir escrita em `C:\Program Files\nodejs` — ambiente sem privilégio de admin). Node local: v24.11.0 (acima do mínimo v20 exigido).

## Pendências e [VERIFICAR]
- [VERIFICAR] Versão atual do `@modelcontextprotocol/sdk` e API relevante, quando chegarmos em projetos que usam MCP (06, outros) — confirmar no registro oficial do pacote antes de usar.
- `[VERIFICAR]` deixado dentro do próprio `CODE_OF_CONDUCT.md`: Rafael precisa definir o e-mail/canal oficial de denúncias antes de considerar esse arquivo definitivo.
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

### 2026-12-05 — Fatias 2, 3 e 4
- Feito: `.github/workflows/ci.yml` (checkout + pnpm/action-setup@v4 + setup-node@v4 lendo `.nvmrc` + `pnpm install --frozen-lockfile` + `pnpm verificar`, matriz ubuntu/windows/macos). `README.md` reescrito (substituindo o rascunho inicial, como o próprio prompt previa), `README.en.md` novo, `LICENSE` MIT (Rafael Teixeira, 2026), `ROADMAP.md`. `CONTRIBUTING.md` e `CODE_OF_CONDUCT.md` (Contributor Covenant **3.0** — a versão em uso mudou para 3.0 desde que o prompt original foi escrito pensando em 2.1; confirmado na fonte oficial, não assumido de memória). Templates `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/project_idea.md`, `.github/PULL_REQUEST_TEMPLATE.md`.
- Verificação rodada: `.github/workflows/ci.yml` parseado com sucesso via `pnpm dlx js-yaml@5.5.0` (saída JSON válida, estrutura confere). `pnpm verificar` → exit code 0 após cada arquivo novo adicionado.
- Problemas: nenhum. Decisão: o e-mail/canal de denúncias do `CODE_OF_CONDUCT.md` ficou marcado `[VERIFICAR]` porque é uma decisão do Rafael (qual canal oficial usar), não algo que eu deveria inventar.

### 2026-12-05 — Fatias 5 e 6
- Feito: `scripts/novo-projeto.mjs` (gerador `pnpm novo-projeto <nome>` — valida nome, cria pasta com `package.json`, `tsconfig.json` estendendo o base, `src/index.ts` + teste Vitest de exemplo, `README.md` "Comece em 3 passos", e copia `CONTRATO.md`/`PROGRESSO.md` de `templates/`). Decisão: o `verificar` de cada sub-projeto roda só `tsc` + `vitest`, não repete `biome check .` (já coberto uma vez pelo `verificar` da raiz) — evita checar lint duas vezes. Pasta `ideias/` criada com os 22 projetos (01 a 22), cada um com nome, missão, pilar e link para o prompt completo.
- Verificação rodada: `pnpm novo-projeto teste-x` → estrutura completa criada; `pnpm install` linkou `tsc`/`vitest` em `teste-x/node_modules/.bin`; `pnpm verificar` → biome 0 erros + `tsc --noEmit` + `vitest run` (1 teste, passou) → **exit code 0**; pasta `teste-x` removida depois e `pnpm verificar` continuou passando (exit 0).
- Problemas: formatação do `scripts/novo-projeto.mjs` e do `tsconfig.json` gerado não batia com o Biome na primeira tentativa — corrigido com `biome check --write .` (o próprio gerador agora produz JSON já no formato que o Biome aceita, porque o biome --write não altera a lógica, só a formatação do arquivo fonte do gerador).

### 2026-12-05 — Verificação final: clone limpo (Fase 5) e dois bugs reais encontrados
- Feito: em vez de só confiar no `pnpm verificar` rodando dentro da própria pasta de trabalho, cloná o repositório para uma pasta temporária limpa (`git clone` para fora do Desktop) e rodei tudo do zero — exatamente o que o critério C1 pede ("pasta recém-clonada") e o que a Lei 3 exige (prova, não suposição).
- **Bug 1 encontrado:** o clone limpo falhou o `pnpm verificar` com vários arquivos "fora de formato" — o Git neste Windows está com `core.autocrlf=true` (global), que converte LF → CRLF no checkout. Os arquivos foram commitados com LF (correto), mas qualquer clone novo nesta máquina (ou em outra com a mesma config) vira CRLF no disco, e o Biome exige LF. **Corrigido** com `.gitattributes` (`* text=auto eol=lf`), forçando LF no checkout independente da config local de quem clona. Reclonado depois da correção: `pnpm install && pnpm verificar` → exit code 0, confirmado.
- **Bug 2 encontrado:** rodando o gerador `pnpm novo-projeto` dentro do clone limpo, o `tsconfig.json` gerado (`"include": ["src"]` impresso em múltiplas linhas pelo `JSON.stringify` puro) não batia com a formatação que o Biome espera (`["src"]` numa linha só) — passava despercebido antes porque eu tinha rodado `biome check --write .` manualmente depois de gerar. **Corrigido**: o próprio `scripts/novo-projeto.mjs` agora roda `pnpm exec biome check --write <pasta>` no fim, formatando os arquivos que acabou de criar antes de devolver o controle — assim o gerador nunca mais entrega algo que falha a própria verificação do repositório.
- Verificação rodada (prova final, de ponta a ponta, numa pasta nunca tocada por mim antes): `git clone` → `pnpm install` → `pnpm verificar` (exit 0) → `pnpm novo-projeto teste-clone` → `pnpm install` → `pnpm verificar` (exit 0, incluindo o teste Vitest do projeto gerado passando) → pasta de teste limpa removida.
- Problemas: nenhum restante. Esses dois bugs são exatamente o tipo de coisa que "funciona na minha máquina" esconde — por isso o critério C1 pedia clone novo, não só rodar local.
