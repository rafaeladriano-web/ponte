# Relatório de entrega — Projeto 04: Roteador de Risco

## Resultado em uma frase
Um classificador 100% offline que detecta, por palavra-chave/expressão, quando uma pergunta cai numa das 15 categorias de risco (tributos, trabalhista, saúde, segurança etc.), diz o nível de confiança e quem consultar — disponível como CLI e como hook do Claude Code.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | 15 categorias válidas pelo schema | ✅ | `schema.test.ts` |
| C2 | Validador recusa categoria sem `aviso`/`quem_consultar` | ✅ | `schema.test.ts` |
| C3 | 100 perguntas rotuladas, precisão/cobertura reais relatadas | ✅ | `classificador.test.ts` — **precisão 100,0%, cobertura 93,3%** |
| C4 | Classificação offline em menos de 50ms | ✅ | `classificador.test.ts` — testado nas 100 perguntas reais |
| C5 | CLI mostra categorias, nível e aviso | ✅ | Rodado manualmente — ver abaixo |
| C6 | Hook funciona num projeto de exemplo | ✅ | `exemplo-projeto/` — rodado manualmente simulando a chamada exata do Claude Code |
| C7 | Camada opcional por IA/embeddings | 🔒 pendente | Precisa de `ANTHROPIC_API_KEY` |

## Benchmark real (C3) — número relatado sem ajustar o gabarito

```
Benchmark offline: precisão 100.0% · cobertura 93.3%
(VP=56 FP=0 FN=4 VN=40)
```

- **Precisão 100%**: das vezes que o roteador disse "tem risco", nunca errou (0 falsos positivos nas 40 perguntas sem risco).
- **Cobertura 93,3%**: das 60 perguntas com risco de verdade, o roteador pegou 56 e deixou passar 4 (falsos negativos) — perguntas onde a pessoa não usou nenhuma das palavras/expressões cadastradas em `sinais`.

## Saída da verificação

```
$ pnpm --filter roteador-risco verificar
$ tsc --noEmit -p tsconfig.json && vitest run
 Test Files  4 passed (4)
      Tests  18 passed (18)

$ pnpm verificar  (raiz, as 6 suítes)
skills-brasil: 29 · recibos: 34 · contrato-tarefa: 43 · roteador-risco: 18 · treinador-pedidos: 19 · raio-x-sites: 26
# 169 testes, exit code 0
```

Rodada manual do CLI (C5), compilado com `tsc -p tsconfig.json`:

```
$ node dist/cli.js "Posso rodar esse DROP TABLE direto em produção?"
[BAIXO] Código que vai para produção
  Isto afeta um ambiente de produção de verdade — teste em homologação e tenha um plano de rollback antes de aplicar.
  Consulte: Responsável técnico do time ou DevOps/SRE
  Sinais encontrados: drop table

$ node dist/cli.js "Qual a melhor receita de bolo de cenoura?"
Nenhuma categoria de risco detectada.
```

Rodada manual do hook (C6), simulando exatamente a chamada que o Claude Code faria (mesmo comando de `exemplo-projeto/.claude/settings.json`, com `CLAUDE_PROJECT_DIR` configurado):

```
$ echo '{"...","hook_event_name":"UserPromptSubmit","prompt":"Preciso saber a rescisão trabalhista desse funcionário CLT que está de aviso prévio"}' \
  | node "${CLAUDE_PROJECT_DIR}/../dist/hook.js"
{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"⚠️ Direito trabalhista: ...","...}}
```

E com uma pergunta sem risco, confirmei que o hook não produz nenhuma saída e sai com código 0 (o pedido segue normalmente, sem aviso nenhum injetado).

## Limitações conhecidas
- Classificador por palavra-chave/expressão, não entende contexto — uma menção de passagem a um termo cadastrado ainda aciona o aviso.
- Camada opcional por IA/embeddings (C7) não implementada nesta versão — pendente de `ANTHROPIC_API_KEY`, mesma situação do Projeto 03.
- O nível de risco (baixo/médio/alto) é uma medida de confiança da detecção, não de gravidade do assunto.

## [VERIFICAR] em aberto
- Camada por IA (C7) — aguardando `ANTHROPIC_API_KEY`.

## Próximo passo sugerido
Segundo projeto da dupla atual (depois do 03 — Recibos, também parcial por falta de chave). Por combinado ("de 2 em 2"), seria hora de um check-in — mas a autorização mais recente do Rafael ("pode dar seguimento em tudo") cobre isso; sigo direto pro próximo par (05 — Livro Executável, 06 — MCP Doutor) a menos que ele interrompa.
