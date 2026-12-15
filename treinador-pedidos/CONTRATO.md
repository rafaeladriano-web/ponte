# Contrato — Projeto 01: Treinador de Pedidos

**Versão:** 1 · **Data:** 2026-12-10 · **Status:** aprovado (autorização geral do Rafael: "siga em frente faça todos", pedindo para ir de 2 em 2 projetos)

## Objetivo em uma frase
Um servidor MCP que avalia um pedido para IA (nota 0-100, por critério), aponta o que falta com no máximo 2 perguntas, sugere uma reescrita e acompanha a evolução da pessoa ao longo do tempo — tudo offline por padrão.

## Para quem
Quem usa Claude Desktop ou Claude Code e recebe respostas genéricas porque pede de forma vaga.

## Decisões de implementação (Lei 1 — técnicas, registradas, não perguntadas)
- **Histórico em SQLite via `node:sqlite`** (built-in do Node, sem dependência externa) em vez de `better-sqlite3` — evita compilação nativa (node-gyp) em 3 sistemas operacionais diferentes no CI. É uma API **experimental** do Node (emite aviso) — risco registrado abaixo.
- **Servidor MCP** com `@modelcontextprotocol/sdk@1.32.2` + `zod@4.6.7` (peer compatível: `^3.25 || ^4.0`, conferido no `package.json` instalado — Lei 4), usando `McpServer.registerTool()` (API atual, não a `tool()` depreciada — conferido lendo o `.d.ts` instalado, não de memória).
- **Modo IA opcional**: fica fora desta entrega inicial (ver "Fora do escopo") — o offline já é o padrão e o que prova o valor central.
- **Critérios** em `criterios.yaml`, editável, com heurística de palavras-chave por critério (não é NLP real — é um ponto de partida transparente e ajustável).

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | `avaliar_pedido` com fixtures: acerta a faixa esperada em pelo menos 16/20 | `vitest run` em `avaliador.test.ts` contra `fixtures/pedidos.yaml` — relatar o número real | ✅ |
| C2 | `avaliar_pedido` nunca devolve mais de 2 perguntas | Teste dedicado | ✅ |
| C3 | Funciona 100% offline (sem rede, sem chave) | Nenhuma chamada de rede no módulo do avaliador; teste roda isolado | ✅ |
| C4 | Servidor MCP responde à listagem de ferramentas de um cliente de teste | Teste usando o SDK oficial para listar as tools registradas | ✅ |
| C5 | Histórico SQLite: `registrar_resultado` + `meu_padrao` (3 lacunas mais frequentes) | Teste com histórico simulado | ✅ |
| C6 | CLI `treinador avaliar/padrao/painel` funciona de ponta a ponta | Rodado manualmente, saída conferida | ✅ |
| C7 | `treinador painel` gera HTML que abre sem internet | Teste conferindo que o HTML não tem `<script src=` externo nem `<link href=` externo | ✅ |

## Fora do escopo desta versão
- Modo IA com `ANTHROPIC_API_KEY` (item 3 do prompt original) — o offline já entrega o valor central; fica registrado para uma versão futura.
- Interface web hospedada, contas de usuário, sincronização entre máquinas.

## Riscos e cuidados
- `node:sqlite` é experimental no Node 24 (emite `ExperimentalWarning`) — se isso causar problema real no futuro, a troca para `better-sqlite3` é direta (mesma interface de alto nível).
- A reescrita sugerida é sempre uma sugestão — nunca substitui o pedido da pessoa sem ela aceitar.
- Histórico fica só na máquina da pessoa (pasta de dados do usuário); README explica onde e como apagar.

## Aprovação
- [x] Usuário aprovou em 2026-12-10 (autorização geral, registrado acima)
