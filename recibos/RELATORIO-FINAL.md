# Relatório de entrega — Projeto 03: Recibos (entrega parcial, por desenho)

## Resultado em uma frase
A pipeline completa de "cada afirmação com comprovante" (extrair → buscar → ler → julgar → classificar 🟢/🟡/🔴) funciona de ponta a ponta sem nenhuma chave de API, com busca e julgamento plugáveis prontos para receber implementações reais assim que o Rafael tiver conta num provedor de busca e uma `ANTHROPIC_API_KEY`.

## Por que esta entrega é parcial (e está registrada assim desde o contrato)
Diferente dos projetos 01 e 02, este não é um projeto offline por natureza — o prompt original pede busca real e julgamento com a API da Claude. O Rafael pediu explicitamente para seguir com a parte offline primeiro ("pode seguir no offline"). Por isso, C10 (benchmark real) e C11 (extensão Chrome) ficam registrados como **bloqueados por dependência externa**, não como críticos não cumpridos — ver `CONTRATO.md`.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Extrator descarta saudações/perguntas, separa frases factuais | ✅ | `extrator.test.ts` |
| C2 | `ProvedorBusca` plugável, `ProvedorBuscaFalso` funciona | ✅ | `busca.test.ts`, `pipeline.test.ts` |
| C3 | `lerPagina` busca URL real e extrai texto sem tags | ✅ | `pagina.test.ts` — servidor HTTP local de teste |
| C4 | Nenhum trecho passa de 25 palavras | ✅ | `trecho.test.ts` |
| C5 | 🟢 sempre com URL+trecho; 🔴 sempre explica a busca | ✅ | `pipeline.test.ts` |
| C6 | Cache evita repetir leitura/julgamento na 2ª execução | ✅ | `pipeline.test.ts` — conta chamadas de verdade |
| C7 | Relatório grifa cada frase com tooltip (fonte+trecho) | ✅ | `relatorio.test.ts` |
| C8 | Relatório mostra chamadas de API e custo estimado | ✅ | `relatorio.test.ts` |
| C9 | CLI funciona de ponta a ponta (modo heurístico) | ✅ | Rodado manualmente — ver abaixo |
| C10 | Benchmark real com 30 afirmações | 🔒 pendente | Precisa de busca real + `ANTHROPIC_API_KEY` |
| C11 | Extensão Chrome (Manifest V3) | 🔒 pendente | Depende da pipeline real |

## Saída da verificação

```
$ pnpm --filter recibos verificar
$ tsc --noEmit -p tsconfig.json && vitest run
 Test Files  8 passed (8)
      Tests  34 passed (34)

$ pnpm verificar  (raiz, as 5 suítes)
skills-brasil: 29 · recibos: 34 · contrato-tarefa: 43 · treinador-pedidos: 19 · raio-x-sites: 26
# 151 testes, exit code 0
```

Rodada manual do CLI (critério C9), compilado com `tsc -p tsconfig.json`:

```
$ node dist/cli.js checar teste-recibos.md
Sem provedor de busca real configurado — rodando em modo heurístico. Toda afirmação vai sair 🔴
até um provedor de busca de verdade ser configurado (ver README).
3 afirmações checadas. Relatório salvo em: .../teste-recibos.recibos.html
```

O HTML gerado foi aberto e inspecionado: 3 afirmações extraídas corretamente de um texto com saudação e pergunta misturadas (as duas foram descartadas), cada uma grifada em vermelho com o tooltip explicando "Buscado: ... — nenhuma fonte encontrada" (esperado, já que não há provedor de busca real configurado), e o rodapé explicando o que cada cor significa.

## Bug real encontrado no teste manual

`extrairTrechoRelevante` comparava palavras da fonte (com pontuação colada, ex. `"1500,"`) contra palavras da afirmação já sem pontuação — nunca batiam, então a janela escolhida nem sempre continha a palavra mais relevante. Pego pelo teste automatizado (não só no manual, desta vez) ao conferir que a janela continha "1500" e não continha. Corrigido normalizando (minúsculo + sem pontuação) os dois lados antes de comparar.

## Limitações conhecidas
- `JulgadorPalavrasChave` é deliberadamente mais fraco que um julgador com IA — é sobreposição de palavras, não compreensão de linguagem. Documentado no README.
- Sem um provedor de busca real, `recibos checar` sempre devolve 🔴 para tudo — comportamento correto e esperado nesta fase, não um bug.
- `lerPagina` não trata redirecionamentos complexos nem paywalls — pega o HTML que a URL devolver.

## [VERIFICAR] em aberto
- `ProvedorBusca` real (Brave Search ou Tavily) — aguardando o Rafael criar a conta.
- `JulgadorClaude` — aguardando `ANTHROPIC_API_KEY`.
- C10 (benchmark) e C11 (extensão Chrome) — dependem dos dois itens acima.

## Próximo passo sugerido
Quando o Rafael tiver as chaves: implementar `ProvedorBusca` real e `JulgadorClaude`, rodar o benchmark das 30 afirmações e relatar a taxa de acerto real, depois construir a extensão Chrome (fatia 5). Até lá, o roadmap segue para o próximo par de projetos.
