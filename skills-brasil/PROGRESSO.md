# Progresso — Projeto 08: Skills Brasil

## Próximo passo
Projeto 08 (Skills Brasil) **entregue** — ver `RELATORIO-FINAL.md`, todos os 8 critérios ✅. Próximo projeto do roadmap: 21-raio-x-sites (ou 19/01, por `ROADMAP.md` da raiz).

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Estrutura da coleção + validador + modelo de skill (C1) | ✅ | 2026-12-05 |
| 2 | `nfe-leitor` (C2) | ✅ | 2026-12-09 |
| 3 | `pix-conciliacao` (C3) | ✅ | 2026-12-09 |
| 4 | `mei-rotina` (C4) | ✅ | 2026-12-09 |
| 5 | Catálogo + guia de contribuição + issues do backlog (C5, C6, C7, C8) | ✅ | 2026-12-09 |
| 3 | `pix-conciliacao` (C3) | ⬜ | |
| 4 | `mei-rotina` (C4) | ⬜ | |
| 5 | Catálogo + guia de contribuição + issues do backlog (C5, C6, C7, C8) | ⬜ | |

## Decisões
- 2026-12-05 — Scripts de cada skill em JavaScript puro (`.mjs`), não TypeScript — justificativa completa no `CONTRATO.md` ("Decisão de implementação").
- 2026-12-05 — `js-yaml@5.5.0` adicionado como dependência (não dev) de `skills-brasil`, porque o validador e o gerador de catálogo rodam em produção (quando um agente real valida/cataloga skills), não só em teste. Versão confirmada no registro npm (Lei 4).
- 2026-12-05 — `js-yaml` 5.x só exporta nomeado (`import { load } from "js-yaml"`), não tem mais `export default` — descoberto rodando o teste (Lei 3: a falha real revelou isso, não assumi).
- 2026-12-05 — Fixtures do validador (`scripts/__fixtures__/skill-boa`, `skill-quebrada`) ficam dentro de `scripts/`, fora de `skills/`, pra não aparecerem no catálogo nem serem validadas como skills reais.

## Pendências e [VERIFICAR]
- Fonte oficial do formato Agent Skills usada: https://agentskills.io/specification (buscada e lida em 2026-12-05, Lei 4 — não assumida de memória).
- MEI (fatia 4): limite de faturamento e prazo da DASN-Simei confirmados em fonte .gov.br (Receita Federal); valores exatos do DAS em centavos ficam `[VERIFICAR]` dentro da própria skill — podem mudar por decreto.
- "Cada skill foi testada carregada num agente real" (critério sugerido do prompt original) — fica fora do escopo desta entrega automatizada; registrado em "Fora do escopo" no `CONTRATO.md`.

## Diário
### 2026-12-05 — Fatia 1
- Feito: `skills/` (vazio, pronto para receber as skills), `modelo-de-skill/` completo (SKILL.md, exemplos/, scripts/ com teste, README), `scripts/lib-skill.mjs` (parsing de frontmatter + validação), `scripts/validar-skill.mjs` (CLI), `scripts/gerar-catalogo.mjs` (CLI), `COMO-CRIAR-UMA-SKILL.md`.
- Verificação rodada: `vitest run` → 3 arquivos de teste, 4 testes, todos passando (inclui o teste que prova que o validador acusa uma skill quebrada de propósito sem description/exemplos/teste/README, e aprova uma skill bem formada). `pnpm verificar` da raiz → biome 0 erros, exit code 0.
- Problemas: import de `js-yaml` com `import yaml from "js-yaml"` falhou (`yaml.load` undefined) porque a v5 só exporta nomeado — corrigido para `import { load } from "js-yaml"`. Também precisei rodar `biome check --write .` uma vez para ajustar quebras de linha do meu próprio código.

### 2026-12-09 — Fatia 2
- Feito: skill `nfe-leitor` completa — `SKILL.md`, `README.md`, `scripts/ler-nfe.mjs` (`lerNFe`, `gerarResumo`, `gerarCSV` + CLI), `scripts/ler-nfe.test.mjs`, dois XMLs fictícios em `exemplos/` (um com `nfeProc` e 2 itens, outro sem envelope e 1 item só, pra testar a normalização de `det` único-vs-array). Dependência nova: `fast-xml-parser@5.12.1` (versão confirmada no npm — Lei 4), escolhida em vez de parsing manual por regex, que seria frágil para XML.
- Verificação rodada: `vitest run` → 10 testes, todos passando. CLI rodado manualmente de ponta a ponta (`node scripts/ler-nfe.mjs exemplos/*.xml --csv saida.csv`) → resumo e CSV corretos. `pnpm --filter skills-brasil validar skills/nfe-leitor` → ✅. `pnpm --filter skills-brasil catalogo` → `CATALOGO.md` atualizado com a skill. `pnpm verificar` da raiz → exit 0.
- Problemas (real, pego pela prova de ponta a ponta — Lei 3): o padrão `if (import.meta.url === \`file://${process.argv[1]}\`)` usado para detectar "rodando como CLI" **não funciona no Windows** — `process.argv[1]` vem com barras invertidas (`C:\...`) e `import.meta.url` sempre usa barras normais (`file:///C:/...`), então a comparação nunca batia e o CLI não fazia nada (nem erro, nem saída). Corrigido com `pathToFileURL(process.argv[1]).href`, que normaliza certo nos dois sistemas. O mesmo bug existia no `modelo-de-skill/scripts/exemplo.mjs` (o template!) — corrigido lá também, para não propagar o bug pra toda skill futura copiada dele. `scripts/novo-projeto.mjs` (raiz) não tinha esse problema porque não usa esse padrão.

### 2026-12-09 — Fatia 3
- Feito: skill `pix-conciliacao` completa — `SKILL.md`, `README.md`, `scripts/conciliar.mjs` (`parseExtratoCSV`, `parseExtratoOFX`, `parseVendasCSV`, `conciliar`, `gerarRelatorio` + CLI com `--tolerancia-valor`/`--tolerancia-dias`), `scripts/conciliar.test.mjs`, exemplos fictícios (`vendas.csv`, `extrato.csv` com uma duplicata proposital, `extrato.ofx`). CSV e OFX parseados sem dependência nova — regex simples é suficiente e mais barato que adicionar uma lib só para isso (diferente do XML da NF-e, que é hierárquico de verdade).
- Verificação rodada: `vitest run` → 18 testes no total (8 novos desta fatia), todos passando. CLI rodado manualmente 3 vezes (sem tolerância, com `--tolerancia-dias 1`, lendo `.ofx`) com saída conferida à mão. `pnpm --filter skills-brasil validar skills/pix-conciliacao` → ✅. `CATALOGO.md` regenerado com as 2 skills. `pnpm verificar` da raiz → exit 0.
- Problemas: nenhum bug — só precisei rodar `biome check --write .` uma vez para formatação.

### 2026-12-09 — Fatia 4
- Feito: skill `mei-rotina` completa — `SKILL.md` (com tabela de valores e fontes), `README.md`, `scripts/mei.mjs` (`calcularLimiteUsado`, `projetarFaturamentoAnual`, `proximoVencimentoDAS`, `proximoPrazoDASNSimei`, checklists mensal/anual, `gerarRelatorio` + CLI), `scripts/mei.test.mjs`, `exemplos/exemplo-1.md`.
- Pesquisa feita antes de escrever qualquer valor (Lei 4): limite de faturamento (R$ 81.000) e prazo da DASN-Simei (31/05) confirmados numa nota oficial da Receita Federal em gov.br; valores do DAS (R$ 82,05 / 86,05 / 87,05) só encontrados em agregadores contábeis, não em fonte .gov.br direta — por isso ficam explicitamente `[VERIFICAR]` no código e no SKILL.md, com instrução de conferir no App MEI/Portal do Simples Nacional.
- Verificação rodada: `vitest run` → 29 testes no total (11 novos desta fatia), todos passando. CLI rodado manualmente duas vezes (faturamento dentro do limite e estourando a tolerância) com saída conferida à mão, incluindo os próximos prazos calculados a partir da data real de hoje (2026-12-09 → próximo DAS 2026-12-20, próxima DASN-Simei 2027-05-31, ambos corretos). `pnpm --filter skills-brasil validar skills/mei-rotina` → ✅. `CATALOGO.md` regenerado com as 3 skills. `pnpm verificar` da raiz → exit 0.
- Problemas: nenhum.

### 2026-12-09 — Fatia 5 (entrega do Projeto 08)
- Feito: `CATALOGO.md` final conferido (3 skills). `COMO-CRIAR-UMA-SKILL.md` e `modelo-de-skill/` já existiam desde a fatia 1 (C7). Validador já roda como parte de `pnpm verificar` (C6). Criadas as 6 issues de backlog no GitHub (`rafaeladriano-web/ponte`): #1 icms-defesa-roteiro, #2 hotmart-funil, #3 boleto-leitor, #4 simples-nacional-calculo, #5 correios-frete, #6 lgpd-checklist.
- Verificação rodada: `pnpm verificar` da raiz → exit 0 (29 testes). As 6 issues conferidas via `https://github.com/rafaeladriano-web/ponte/issues` → 5 resultados antes de uma correção, 6 depois (ver Problemas).
- Problemas: ao criar as issues em lote (navegar para a URL pré-preenchida + clicar em "Create" várias vezes seguidas), duas submissões não registraram — provavelmente o clique mirou o botão antes da página nova terminar de carregar. Resultado: `correios-frete` e `simples-nacional-calculo` ficaram faltando na primeira checagem (só 3 de 6 existiam). Corrigido refazendo uma por vez, sempre conferindo o resultado antes de seguir para a próxima — lição: não presumir que um clique após `navigate` numa página nova chegou a tempo, sempre confirmar.
