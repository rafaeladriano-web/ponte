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

### 2026-12-09 — Bug real encontrado pelo CI de verdade (não só clone local)
- O Rafael recebeu por e-mail os avisos do GitHub Actions: os runs #3 e #4 do CI falharam nos três sistemas (ubuntu/windows/macos-latest), logo depois que o projeto `raio-x-sites` entrou no monorepo.
- **Causa raiz:** `.nvmrc` dizia "20" (Node 20), mas o Vitest 5.1.2 usa `Map.groupBy` internamente no reporter ao formatar certos erros — método que só existe a partir do **Node 21** (confirmado por pesquisa, não assumido — Lei 4). Isso fazia o próprio Vitest travar com `TypeError: Map.groupBy is not a function` ao tentar reportar que `src/links.test.ts` falhou ao ser coletado (apareceu como "(0 test)" nos logs), mascarando qual era o erro de verdade por trás disso.
- **Corrigido:** `.nvmrc` → `24` (a versão já instalada e testada localmente o tempo todo, v24.11.0 — evita qualquer outra surpresa de compatibilidade), `package.json` raiz `engines.node` → `>=22` (Node 22 é a primeira LTS depois da 20 que já tem `Map.groupBy`), e o próprio `CLAUDE.md` corrigido de "Node 20+" para "Node 22+" com a explicação.
- **Lição (reforça a mesma do bug de CRLF):** clone local limpo prova que o *código* está certo, mas não prova que o *ambiente de CI* está certo — só o CI rodando de verdade (neste caso, avisado por e-mail, não investigado por iniciativa própria antes de rodar) revela isso. Próxima vez: depois de qualquer push, checar o resultado do workflow no GitHub antes de considerar a fatia "verificada", não só confiar no `pnpm verificar` local.
- **Confirmado**: depois do push do commit `6a66bf2` (Node 20 → 24), o run #5 do CI passou **com sucesso nos três sistemas** (ubuntu/windows/macos-latest, 1m8s) — conferido ao vivo no GitHub Actions, não só assumido. Ou seja, o problema do `src/links.test.ts` "(0 test)" era mesmo só um efeito do Node 20 ser velho demais para o resto da cadeia de ferramentas (Vitest 5.1.2 e possivelmente o próprio `linkinator`/dependências) — não um bug separado no código. Resolvido de ponta a ponta.

### 2026-12-12 — TypeScript 7 não achava `@types/node` sozinho + Projeto 01 concluído
- **Bug real encontrado construindo o `treinador-pedidos`:** o `tsc --noEmit` falhava com ~19 erros `TS2591: Cannot find name 'node:xxx'/'process'/'console'`, mesmo com `@types/node` instalado corretamente (symlink conferido em `node_modules/@types/node`). O `raio-x-sites`, por comparação, compilava limpo **sem nenhum** `@types/node` instalado — o typeRoots automático do TypeScript 7.0.2 não está se comportando de forma consistente entre os dois projetos (causa exata não totalmente explicada; registrado como mistério aberto, não inventei uma explicação só pra fechar o assunto — Lei 4).
- **Corrigido de forma preventiva e uniforme** (não só no projeto com o problema): `"types": ["node"]` explícito em `tsconfig.base.json` (todo projeto que estende o base herda a correção), `@types/node@24.19.5` adicionado como devDependency na raiz, no `raio-x-sites` e no `treinador-pedidos`, `pnpm-workspace.yaml` com a versão liberada no `minimumReleaseAgeExclude`, e `scripts/novo-projeto.mjs` atualizado pra incluir `@types/node` automaticamente em todo projeto novo gerado daqui pra frente.
- **Verificação rodada:** `raio-x-sites` recompilado depois da mudança — zero erros novos (a correção não escondeu nenhum bug que já existisse lá). `pnpm verificar` na raiz, as 3 suítes: skills-brasil 29 + treinador-pedidos 19 + raio-x-sites 26 = 74 testes, exit code 0.
- **Projeto 01 (Treinador de Pedidos) concluído nesta mesma sessão:** servidor MCP com as 3 ferramentas (testado com `Client`/`InMemoryTransport` oficiais do SDK, sem mock), CLI (`avaliar`/`padrao`/`painel`) testado automaticamente e rodado manualmente de ponta a ponta, painel HTML em SVG inline (zero dependência externa). Os 7 critérios do `CONTRATO.md` ✅. Ver `treinador-pedidos/RELATORIO-FINAL.md`.
- Problemas: um teste meu em `servidor-mcp.test.ts` assumia uma ordem específica de empate no `meu_padrao` que o SQLite não garante — corrigido desempatando de verdade no teste, não fixando uma ordem que só por sorte batia antes.

### 2026-12-22 — Projetos 02 a 05 (contrato-tarefa, recibos, roteador-risco, livro-executavel) + timeout real no CI Windows
- Sequência de 4 projetos nesta sessão, seguindo autorização geral do Rafael ("pode dar sequência em todo o projeto Ponte... pode dar seguimento em tudo"): **02 — Contrato de Tarefa** (completo, 7 verificadores), **03 — Recibos** (entrega parcial: pipeline offline completa, busca real e julgador com IA pendentes de chave), **04 — Roteador de Risco** (completo: 15 categorias, benchmark real 100% precisão/93,3% cobertura, hook `UserPromptSubmit` do Claude Code), **05 — Livro Executável** (entrega parcial, de propósito: infraestrutura completa + Lição 1 como amostra, aguardando revisão do Rafael antes de escrever as Lições 2-7, já que é a "vitrine do ecossistema" e pode virar infoproduto).
- **Bug real de CI encontrado (run #13, windows-latest):** o teste `servidor-mcp.test.ts > C5` do `treinador-pedidos` (criado na sessão anterior) estourou o timeout padrão de 5s rodando no Windows, dentro do `pnpm verificar` da raiz — com 7 projetos agora, as suítes competem por CPU/disco no runner compartilhado, e esse teste faz 5 chamadas MCP seguidas, cada uma lendo/escrevendo em SQLite via `node:sqlite`. Local e no Ubuntu/macOS do mesmo CI, passou normal. **Corrigido** aumentando o timeout desse teste específico pra 15s — é folga de CI compartilhado, não um bug de lógica (ubuntu-latest e macos-latest da mesma run passaram com os 19/19 testes).
- Também observado neste ciclo: dois runs de CI (contrato-tarefa #11, recibos #12) tiveram o job `macos-latest` cancelado por "capacity constraints" / "job was not acquired by Runner" — confirmado como problema de infraestrutura do GitHub (anotação oficial do próprio GitHub Actions), não do código; resolvido com "Re-run failed jobs" sem precisar investigar nada no repositório.
- Verificação rodada: `pnpm verificar` na raiz, as 7 suítes — skills-brasil 29 + recibos 34 + contrato-tarefa 43 + roteador-risco 18 + livro-executavel 11 + treinador-pedidos 19 + raio-x-sites 26 = **180 testes, exit code 0**.
