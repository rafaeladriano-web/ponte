# Relatório de entrega — Projeto 05: Livro Executável (entrega parcial, por desenho)

## Resultado em uma frase
A infraestrutura inteira do curso (schema, validador, avaliador, CLI) está pronta e testada, e a Lição 1 está escrita por completo como amostra do tom e do formato — as outras 6 lições, o site, o ebook e os roteiros ficam para depois da revisão do Rafael.

## Por que esta entrega é parcial (e está registrada assim desde o contrato)
Este é o maior projeto do roadmap (🔴), e a maior parte do trabalho é conteúdo pedagógico, não código — é a "vitrine do ecossistema Ponte" e pode virar infoproduto. Escrever 7 lições completas antes de qualquer revisão de tom seria caro de desfazer se o estilo não for o que o Rafael quer. Por isso, entreguei a Lição 1 como amostra e registrei o resto como pendente de revisão — ver `CONTRATO.md`.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Lição 1 válida pelo schema | ✅ | `schema.test.ts`, `licao.test.ts` |
| C2 | Validador recusa pesos que não somam 100 | ✅ | `schema.test.ts` |
| C3 | Lição 1 com no máximo 1.200 palavras | ✅ | `licao.test.ts` — **710 palavras reais** |
| C4 | Avaliador offline mostra a rubrica como checklist | ✅ | `avaliador.test.ts` |
| C5 | CLI funciona de ponta a ponta no modo offline | ✅ | Rodado manualmente — ver abaixo |
| C6 | Lições 2 a 7 | 🔒 pendente | Aguardando revisão da Lição 1 |
| C7 | Avaliador em modo IA | 🔒 pendente | Precisa de `ANTHROPIC_API_KEY` |
| C8 | Site, ebook, roteiros | 🔒 pendente | Dependem das 7 lições completas |

## Saída da verificação

```
$ pnpm --filter livro-executavel verificar
$ tsc --noEmit -p tsconfig.json && vitest run
 Test Files  3 passed (3)
      Tests  11 passed (11)

$ pnpm verificar  (raiz, as 7 suítes)
skills-brasil: 29 · recibos: 34 · contrato-tarefa: 43 · roteador-risco: 18 ·
livro-executavel: 11 · treinador-pedidos: 19 · raio-x-sites: 26
# 180 testes, exit code 0
```

Rodada manual do CLI (C5), compilado com `tsc -p tsconfig.json`:

```
$ node dist/cli.js avaliar --licao 1 minha-resposta.md
Lição 1 — O que a IA faz bem e onde ela erra

Objetivo: Aplicar a regra "confiança não é prova" ...

Sem chave de IA configurada — avalie sua resposta você mesmo com esta rubrica:

[ ] Conversa real e específica (25 pontos)
    ...
[ ] Acerto identificado com clareza (25 pontos)
    ...
[ ] Ponto de conferência justificado (25 pontos)
    ...
[ ] Linguagem clara (25 pontos)
    ...

(Modo offline — a resposta em "minha-resposta.md" não é lida nem enviada a lugar nenhum.)
```

## Bugs reais encontrados no teste manual (não pegos pelos testes automatizados)

1. **Título duplicado**: o `cli.ts` prefixava "Lição N —" na frente de um título que já vinha com esse prefixo do `licao.md` (ex.: "Lição 1 — Lição 1 — O que a IA..."). Os testes automatizados não pegaram porque testavam `licao.titulo` isoladamente, não a saída formatada da CLI inteira.
2. **Parser de argumentos pegava o próprio comando como caminho de resposta**: `avaliar --licao 1 resposta.md` identificava "avaliar" como se fosse o arquivo, porque a lógica de exclusão não considerava a posição 0. Corrigido fatiando os argumentos a partir da posição 1.

Os dois só apareceram rodando o CLI de verdade — reforça a mesma lição dos Projetos 01/02 desta sessão: teste automatizado com função isolada prova a lógica, mas não prova a integração de ponta a ponta.

## Limitações conhecidas
- Só 1 de 7 lições escrita — decisão deliberada, não uma limitação técnica.
- Avaliador em modo IA não implementado — sem chave pra testar de verdade.
- Site, ebook e roteiros dependem do conteúdo completo.

## [VERIFICAR] em aberto
- Tom e formato da Lição 1 — aguardando aprovação do Rafael antes de escrever as Lições 2 a 7.
- `ANTHROPIC_API_KEY` — pendente pro modo IA do avaliador.

## Próximo passo sugerido
Rafael revisa a Lição 1 (`licoes/01-o-que-a-ia-faz-bem-e-onde-erra/licao.md` e `desafio.yaml`). Com aprovação ou ajustes, sigo para as Lições 2 a 7 no mesmo formato.
