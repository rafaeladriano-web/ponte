# Progresso — Contrato de Tarefa

## Próximo passo
Projeto concluído (todas as fatias e os 8 critérios de aceite comprovados).

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Schema (zod) + parser (js-yaml) + mensagens de erro em português | ✅ | 2026-12-22 |
| 2 | Verificadores `arquivo_existe`, `contem_texto`, `json_campo`, `numero_igual` | ✅ | 2026-12-22 |
| 3 | Verificador `comando` com confirmação e timeout + relatório | ✅ | 2026-12-22 |
| 4 | `http`, `manual` e o assistente `contrato criar` | ✅ | 2026-12-22 |
| 5 | Servidor MCP + dogfooding + README | ✅ | 2026-12-22 |

## Decisões
- 2026-12-22 — Validação com `js-yaml` + `zod` (já usados no monorepo) em vez de um parser próprio.
- 2026-12-22 — Erro de linha é exato para sintaxe YAML (`YAMLException.mark`), e heurístico (busca o nome do campo no texto) para erros de estrutura — não existe mapeamento de AST do zod de volta pro YAML bruto.
- 2026-12-22 — `numero_igual` também executa um comando (pra obter o número), então herda a mesma confirmação/timeout do verificador `comando` — os "Cuidados" do contrato valem pra qualquer execução de processo, não só pro tipo `comando`.
- 2026-12-22 — `contrato_criar` do MCP recebe a estrutura já pronta (JSON), diferente do `contrato criar` do CLI (assistente interativo) — quem chama o MCP é um agente, não uma pessoa respondendo perguntas.

## Pendências e [VERIFICAR]
- Nenhuma.

## Diário
### 2026-12-22 — projeto completo (fatias 1 a 5)
- Feito: schema + parser, os 7 verificadores com teste de sucesso e falha cada, orquestrador (`verificar.ts`), gerador de `RELATORIO.md`, assistente interativo (`contrato criar`), CLI completo (`criar`/`verificar`/`status`), servidor MCP (3 tools, testado com `Client`/`InMemoryTransport` oficiais), `.contrato.yaml` de dogfooding do próprio projeto, README.
- Verificação rodada: `tsc --noEmit -p tsconfig.json && vitest run` → 13 arquivos, 43 testes, todos passando. `node dist/cli.js verificar .contrato.yaml --sim` rodado manualmente → os 4 critérios de dogfooding ✅ de verdade (ver RELATORIO-FINAL.md).
- Problemas (bug real encontrado só no teste manual, não nos testes automatizados): `node:readline/promises` só resolve a primeira `question()` quando o stdin não é um terminal (vem de um pipe) — a segunda pergunta trava, mesmo com a linha já disponível. Os testes automatizados usam uma função `perguntar` fake (por injeção de dependência), então nunca passaram pelo `readline` de verdade e não pegaram isso — só apareceu rodando `contrato criar` de verdade via `printf ... | node dist/cli.js criar`. Isolei o problema num script mínimo fora do projeto pra confirmar que não era bug da minha lógica, e sim do `readline` com stdin não-TTY. Corrigido detectando `process.stdin.isTTY`: em terminal de verdade usa `readline` normalmente; sem TTY, lê todo o stdin de uma vez e serve uma linha por vez de uma fila. Re-testado manualmente depois da correção — funcionou de ponta a ponta.
