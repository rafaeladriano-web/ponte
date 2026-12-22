# Contrato — Projeto 02: Contrato de Tarefa

**Versão:** 1 · **Data:** 2026-12-22 · **Status:** aprovado (autorização geral do Rafael: "pode dar sequência em todo o projeto Ponte... pode dar seguimento em tudo")

## Objetivo em uma frase
Um arquivo `.contrato.yaml` com critérios verificáveis + um verificador (CLI e MCP) que testa cada um de verdade e gera um relatório ✅/❌ com evidência — para acabar com o "terminei" sem prova.

## Para quem
Quem delega tarefas para agentes de IA e quer confirmar, de forma automática, se o resultado está realmente pronto.

## Decisões de implementação (Lei 1 — técnicas, registradas, não perguntadas)
- **Validação do YAML:** `js-yaml` (já usado no monorepo) para parsear + `zod` (já usado no `treinador-pedidos`) para validar a estrutura. Erros de **sintaxe YAML** usam a linha exata que o `js-yaml` já relata (`YAMLException.mark.line`). Erros de **estrutura** (campo errado/faltando) não têm linha exata vinda do zod — a ferramenta aproxima procurando a primeira ocorrência do nome do campo no texto bruto. É uma heurística, não um mapeamento de AST; registrado aqui para não prometer mais precisão do que existe.
- **Verificador `comando`:** `node:child_process.execSync` com a opção nativa `timeout` (mata o processo sozinho — não precisa gerenciar o processo na mão). Confirmação antes de rodar usa `node:readline`; `--sim` no `contrato verificar` pula a confirmação para todos os critérios `comando` daquela execução.
- **Verificador `numero_igual`:** compara o número (stdout, após `trim`, convertido com `Number()`) de um `comando` contra um `valor_esperado`, com `tolerancia` (padrão 0). O prompt original não detalhava a origem dos dois números — essa é a interpretação registrada.
- **Verificador `http`:** usa o `fetch` nativo do Node (24+), sem dependência nova.
- **Verificador `manual`:** recebe uma função de pergunta injetável (produção usa `node:readline`; testes injetam uma função fake) — permite testar sem esperar input de verdade.
- **CLI:** `contrato criar` (assistente interativo via `readline`), `contrato verificar [caminho] [--sim]` (roda tudo, escreve `RELATORIO.md`, código de saída 0 só se 100% ✅), `contrato status [caminho]` (lê o último `RELATORIO.md` sem re-executar nada — não dispara verificadores `comando` de novo só para mostrar status).
- **Servidor MCP:** `@modelcontextprotocol/sdk@1.32.2` + `zod@4.6.7` (mesmas versões já confirmadas compatíveis no `treinador-pedidos`). `contrato_criar` recebe a estrutura pronta em JSON (não é o assistente interativo — quem usa é um agente, não uma pessoa digitando).

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | Os 7 verificadores (`arquivo_existe`, `contem_texto`, `json_campo`, `numero_igual`, `comando`, `http`, `manual`) têm teste de sucesso e de falha | `vitest run` — relatar contagem real | ✅ |
| C2 | Verificador `comando` pede confirmação por padrão; `--sim` pula a confirmação — os dois caminhos testados | Teste dedicado injetando a função de confirmação | ✅ |
| C3 | Timeout padrão de 60s no `comando`, configurável por critério; testado com um comando que trava | Teste com timeout curto (não espera 60s de verdade) | ✅ |
| C4 | `.contrato.yaml` inválido gera erro em português indicando a linha (sintaxe) ou o campo (estrutura) | Teste com YAML malformado e com campo faltando | ✅ |
| C5 | O relatório traz evidência por critério (trecho da saída, limite 40 linhas) | Teste conferindo truncamento | ✅ |
| C6 | Nunca reporta ✅ quando o verificador dá erro interno (ex.: arquivo de comando não existe) — isso é ❌ com o motivo | Teste dedicado | ✅ |
| C7 | Servidor MCP responde à listagem de ferramentas com as 3 tools, testado com cliente oficial | `servidor-mcp.test.ts` com `InMemoryTransport` | ✅ |
| C8 | Dogfooding: o próprio `.contrato.yaml` deste projeto passa em `contrato verificar` | Rodado manualmente, saída real anexada no RELATORIO-FINAL | ✅ |

Legenda: ⬜ pendente · ✅ comprovado (com evidência) · ❌ não cumprido (com motivo)

## Fora do escopo desta versão
- Interface gráfica.
- Verificadores que dependem de navegador (ex.: abrir uma página e checar um elemento visual) — registrado no prompt original como "fica para depois".

## Riscos e cuidados
- `comando` executa processos arbitrários do `.contrato.yaml` — por isso a confirmação por padrão (`--sim` é opt-in explícito, nunca o padrão).
- A aproximação de linha para erros de estrutura (não sintaxe) é heurística — documentado no README para não gerar falsa confiança.

## Aprovação
- [x] Usuário aprovou em 2026-12-22 (autorização geral, registrado acima)
