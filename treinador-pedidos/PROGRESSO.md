# Progresso — Treinador de Pedidos

## Próximo passo
Projeto concluído (todas as fatias e os 7 critérios de aceite comprovados). Próximo passo é do usuário: usar no dia a dia e, se quiser, ativar o Modo IA opcional numa versão futura.

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Critérios em YAML + avaliador offline + testes com fixtures (20/20 na calibração) | ✅ | 2026-12-10 |
| 2 | Servidor MCP com `avaliar_pedido`, `meu_padrao`, `registrar_resultado` | ✅ | 2026-12-12 |
| 3 | Histórico SQLite (`node:sqlite`) + `meu_padrao` + `registrar_resultado` | ✅ | 2026-12-10 |
| 4 | CLI (`avaliar`/`padrao`/`painel`) + painel HTML autocontido | ✅ | 2026-12-12 |
| 5 | Modo IA opcional | Fora do escopo desta versão (ver CONTRATO.md) | — |

## Decisões
- 2026-12-10 — Histórico em `node:sqlite` em vez de `better-sqlite3` — evita compilação nativa em 3 SOs no CI.
- 2026-12-10 — Critérios por heurística de palavras-chave em YAML, não NLP — ponto de partida transparente e editável.
- 2026-12-12 — `McpServer.registerTool()` (API atual do SDK), testado com `InMemoryTransport` + `Client` oficiais em vez de mocks.
- 2026-12-12 — Painel em SVG inline (sem biblioteca de gráfico) pra garantir zero dependência externa e abrir sem internet.

## Pendências e [VERIFICAR]
- Nenhuma pendência conhecida. Modo IA (opcional) fica registrado como possível versão futura.

## Diário
### 2026-12-10 — fatias 1 e 3
- Feito: `criterios.yaml`, `avaliador.ts`, `historico.ts` (node:sqlite) e os testes de cada um.
- Verificação rodada: `vitest run` → calibração 20/20 nos pedidos de exemplo (acima do mínimo de 16/20 pedido no prompt original).
- Problemas: uma expectativa errada minha num fixture (`faixa: media` quando deveria ser `baixa`) — corrigida depois de rodar o teste de verdade e ver a nota real.

### 2026-12-12 — fatias 2 e 4 (conclusão do projeto)
- Feito: `servidor-mcp.ts` (3 tools) + teste com cliente MCP oficial via `InMemoryTransport`; `cli.ts` (`avaliar`/`padrao`/`painel`) + testes; `painel.ts` (SVG inline) + testes; README com onde fica o histórico e como apagar; CONTRATO.md com os 7 critérios ✅.
- Verificação rodada: `tsc --noEmit -p tsconfig.json && vitest run` → 19/19 testes passando. `tsc -p tsconfig.json` (com emit) + `node dist/cli.js avaliar/padrao/painel` rodados manualmente — saída real conferida (ver RELATORIO-FINAL.md).
- Problemas: um teste meu (`servidor-mcp.test.ts`) assumia que, com um único "oi" avaliado, a primeira lacuna do `meu_padrao` seria sempre "objetivo" — mas com 1 ocorrência cada, as 5 lacunas empatam e a ordem não é garantida. Corrigido registrando mais avaliações pra desempatar de verdade, em vez de travar numa ordem que o SQLite não promete.
