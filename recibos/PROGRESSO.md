# Progresso — Recibos

## Próximo passo
Bloqueado por chave: Rafael precisa criar conta num provedor de busca (Brave Search ou Tavily) e ter uma `ANTHROPIC_API_KEY` disponível pra implementar `ProvedorBusca` real e `JulgadorClaude`, rodar o benchmark de 30 afirmações, e então construir a extensão Chrome (fatia 5).

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Extração de afirmações + testes | ✅ | 2026-12-22 |
| 2 | Provedor de busca (interface + falso) + leitura de página + cache | ✅ | 2026-12-22 |
| 3 | Julgamento (heurístico) e classificação + benchmark com o gabarito | 🔄 parcial — julgamento heurístico pronto; benchmark real bloqueado por chave | 2026-12-22 |
| 4 | Relatório HTML + contador de custo | ✅ | 2026-12-22 |
| 5 | Extensão Chrome | ⬜ bloqueado por chave | — |

## Decisões
- 2026-12-22 — Projeto não é 100% offline por natureza (precisa de busca real + Claude), diferente dos projetos 01 e 02. Rafael aprovou seguir só com a parte offline nesta sessão.
- 2026-12-22 — `Julgador` e `ProvedorBusca` como interfaces plugáveis desde o início, mesmo sem a implementação real ainda — trocar por uma versão com IA/busca real depois não deve exigir mudar a pipeline, só a implementação injetada.
- 2026-12-22 — Não escrevi `JulgadorClaude` nem um provedor de busca real sem poder testá-los de verdade (Lei 3) — ficam como interface definida, implementação pendente.
- 2026-12-22 — Cache com `node:sqlite`, mesmo padrão já usado no `treinador-pedidos`.

## Pendências e [VERIFICAR]
- `ProvedorBusca` real (Brave Search ou Tavily) — precisa de conta do Rafael.
- `JulgadorClaude` — precisa de `ANTHROPIC_API_KEY`.
- Benchmark das 30 afirmações do prompt original (C10) — depende dos dois itens acima.
- Extensão Chrome (C11) — depende da pipeline real.

## Diário
### 2026-12-22 — fatias 1, 2 e 4 completas; fatia 3 parcial
- Feito: `extrator.ts` (heurística), `busca.ts` (`ProvedorBuscaFalso`), `pagina.ts` (`lerPagina` real via `fetch`), `cache.ts` (`CacheSqlite` + `CacheEmMemoria`), `julgador.ts` (`JulgadorPalavrasChave`), `trecho.ts` (corte e janela relevante), `pipeline.ts` (orquestrador com contadores de chamada e cache), `relatorio.ts` (HTML autocontido), `cli.ts` (`recibos checar`).
- Verificação rodada: `tsc --noEmit -p tsconfig.json && vitest run` → 8 arquivos, 34 testes, todos passando. `node dist/cli.js checar` rodado manualmente contra um arquivo `.md` de verdade → relatório HTML gerado e inspecionado, 3 afirmações extraídas corretamente, todas 🔴 (esperado, sem provedor de busca real configurado).
- Problemas: um bug real no algoritmo de `extrairTrechoRelevante` — a pontuação de sobreposição comparava palavras da fonte (com pontuação colada, ex. "1500,") contra palavras da afirmação já normalizadas, então nunca batiam. Só apareceu rodando o teste de verdade (a janela escolhida não continha "1500"). Corrigido normalizando os dois lados (minúsculo + sem pontuação) antes de comparar.
