# Relatório de entrega — Projeto 02: Contrato de Tarefa

## Resultado em uma frase
Um `.contrato.yaml` com critérios verificáveis + um verificador (CLI e MCP) com 7 tipos de verificação — arquivo, texto, JSON, número, comando, HTTP e manual — que testa cada um de verdade e gera um relatório ✅/❌ com evidência, acabando com o "terminei" sem prova.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Os 7 verificadores têm teste de sucesso e de falha | ✅ | `arquivoExiste.test.ts`, `contemTexto.test.ts`, `jsonCampo.test.ts`, `numeroIgual.test.ts`, `comando.test.ts`, `http.test.ts`, `manual.test.ts` |
| C2 | `comando` pede confirmação por padrão; `--sim` pula | ✅ | `comando.test.ts` — testa confirmação aceita, recusada e pulada |
| C3 | Timeout de 60s, configurável, testado com comando travado | ✅ | `comando.test.ts` — `setTimeout` de 5s com `timeout_segundos: 0.3`, encerrado de verdade |
| C4 | YAML inválido gera erro em português com linha/campo | ✅ | `schema.test.ts` — sintaxe quebrada (linha exata) e campo faltando/inválido (nome do campo) |
| C5 | Relatório traz evidência, limite 40 linhas | ✅ | `util.test.ts` — confere corte e aviso de quantas linhas sobraram |
| C6 | Erro interno nunca vira ✅ | ✅ | `rodarVerificador` com try/catch dedicado; `contemTexto.test.ts`/`jsonCampo.test.ts` cobrem arquivo ausente/JSON quebrado |
| C7 | Servidor MCP responde à listagem de ferramentas | ✅ | `servidor-mcp.test.ts` — cliente oficial do SDK (`Client` + `InMemoryTransport`), sem mock |
| C8 | Dogfooding: `.contrato.yaml` do projeto passa em `contrato verificar` | ✅ | Rodado manualmente — saída real abaixo |

## Saída da verificação

```
$ pnpm --filter contrato-tarefa verificar
$ tsc --noEmit -p tsconfig.json && vitest run
 Test Files  13 passed (13)
      Tests  43 passed (43)

$ pnpm verificar  (raiz, as 4 suítes)
skills-brasil: 29 testes
contrato-tarefa: 43 testes
treinador-pedidos: 19 testes
raio-x-sites: 26 testes
# 117 testes, exit code 0
```

Dogfooding rodado manualmente (critério C8), compilado com `tsc -p tsconfig.json` e executado com `node dist/cli.js`:

```
$ node dist/cli.js verificar .contrato.yaml --sim
Contrato de Tarefa — dogfooding — gerado em 2026-12-22T03:57:10.993Z
Resultado geral: ✅ tudo passou.

✅ C1 — CONTRATO.md existe
✅ C2 — README.md existe
✅ C3 — package.json declara o nome certo do projeto
✅ C4 — TypeScript compila sem erros

Relatório completo em: RELATORIO.md
```

Também rodei manualmente o assistente interativo `contrato criar` (via stdin, simulando uma pessoa respondendo) e o `contrato verificar` no arquivo gerado — os dois funcionaram de ponta a ponta (ver o bug real encontrado e corrigido abaixo).

## Bug real encontrado no teste manual (não nos testes automatizados)

`node:readline/promises` só resolve a primeira `question()` quando o stdin não é um terminal (como num `printf "a\nb\n" | node cli.js`) — a segunda pergunta trava, mesmo com a linha já disponível no pipe. Isolei isso num script de 6 linhas fora deste projeto pra confirmar que era um comportamento do `readline` com stdin não-TTY, não um bug da minha lógica. Os testes automatizados nunca pegaram isso porque usam uma função `perguntar` fake por injeção de dependência (o jeito certo de testar código interativo sem esperar input de verdade) — só apareceu ao rodar o CLI de verdade.

**Corrigido**: `perguntarPadrao` agora detecta `process.stdin.isTTY`. Em terminal de verdade, usa `readline` normalmente. Sem TTY (pipe, automação), lê todo o stdin de uma vez e serve uma linha por vez de uma fila. Re-testado manualmente depois da correção: `contrato criar` via pipe funcionou ponta a ponta, gerando um `.contrato.yaml` correto, que depois passou em `contrato verificar`.

Essa é exatamente a razão pela qual a Lei 3 da Ponte pede "rodar manualmente", não só confiar na suíte automatizada: um teste com função fake prova que a *lógica* está certa, mas não prova que a *integração real* (readline + stdin de verdade) funciona.

## Limitações conhecidas
- A aproximação de linha para erros de **estrutura** (campo errado/faltando) é heurística — procura a primeira ocorrência do nome do campo no texto bruto, não é um mapeamento exato de AST. Documentado no README.
- Sem interface gráfica, sem verificadores que dependem de navegador — fora do escopo, registrado desde o `CONTRATO.md`.

## [VERIFICAR] em aberto
- Nenhum.

## Próximo passo sugerido
Terceiro projeto do roadmap em andamento nesta mesma sessão: 03 — Recibos (mesmo pilar "Confiar").
