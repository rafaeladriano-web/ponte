# Progresso — Roteador de Risco

## Próximo passo
Projeto concluído na parte offline (fatias 1 a 4). Fatia 5 (camada por IA) fica pendente de `ANTHROPIC_API_KEY`, mesma situação do Projeto 03.

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Schema + 15 categorias + validador | ✅ | 2026-12-22 |
| 2 | Classificador offline + fixtures + métricas | ✅ | 2026-12-22 |
| 3 | CLI | ✅ | 2026-12-22 |
| 4 | Hook do Claude Code | ✅ | 2026-12-22 |
| 5 | Camada opcional por IA + guia de contribuição | 🔄 parcial — guia de contribuição pronto (no README); camada por IA bloqueada por chave | — |

## Decisões
- 2026-12-22 — Nível de risco (baixo/médio/alto) calculado pela quantidade de sinais distintos encontrados, não registrado explicitamente no prompt original — decisão própria, documentada no README.
- 2026-12-22 — Hook usa o evento `UserPromptSubmit`, confirmado na documentação oficial atual do Claude Code (`code.claude.com/docs/en/hooks`) antes de implementar, não assumido de memória (Lei 4).
- 2026-12-22 — Camada por embeddings/Claude API não implementada nesta entrega — mesma razão do Projeto 03 (Lei 3: não escrever integração de IA que não consigo testar de verdade).

## Pendências e [VERIFICAR]
- Camada opcional por IA/embeddings — precisa de `ANTHROPIC_API_KEY`.

## Diário
### 2026-12-22 — projeto completo na parte offline
- Feito: `dados/categorias.json` (15 categorias), `schema.ts` (validação zod), `classificador.ts` (palavra-chave/regex offline), `fixtures/perguntas.json` (100 perguntas rotuladas, 60 com risco/40 sem), `cli.ts`, `hook.ts` (evento `UserPromptSubmit`), `exemplo-projeto/` com `.claude/settings.json` configurado.
- Verificação rodada: `tsc --noEmit -p tsconfig.json && vitest run` → 4 arquivos, 18 testes, todos passando. Benchmark real nas 100 perguntas: **precisão 100,0% · cobertura 93,3%** (56 verdadeiros positivos, 0 falsos positivos, 4 falsos negativos, 40 verdadeiros negativos) — número relatado tal como saiu, sem ajustar o gabarito pra melhorar o resultado. CLI e hook rodados manualmente (ver RELATORIO-FINAL.md).
- Problemas: nenhum bug real desta vez — o classificador funcionou como esperado já na primeira rodada completa dos testes.
