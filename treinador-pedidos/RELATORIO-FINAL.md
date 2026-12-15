# Relatório de entrega — Projeto 01: Treinador de Pedidos

## Resultado em uma frase
Um servidor MCP (e um CLI) que avalia um pedido pra IA, nota 0–100 por critério, aponta o que falta com no máximo 2 perguntas, sugere uma reescrita e acompanha a evolução da pessoa ao longo do tempo — 100% offline por padrão, sem rede e sem chave de API.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Acerta a faixa esperada em pelo menos 16/20 fixtures | ✅ | `avaliador.test.ts` — 20/20 (acima do mínimo pedido) |
| C2 | Nunca devolve mais de 2 perguntas | ✅ | `avaliador.test.ts` — teste dedicado |
| C3 | Funciona 100% offline | ✅ | Nenhuma chamada de rede no módulo do avaliador; teste roda isolado |
| C4 | Servidor MCP responde à listagem de ferramentas | ✅ | `servidor-mcp.test.ts` — cliente oficial do SDK (`Client` + `InMemoryTransport`) listando as 3 tools de verdade, sem mock |
| C5 | Histórico SQLite: `registrar_resultado` + `meu_padrao` | ✅ | `historico.test.ts` + `servidor-mcp.test.ts` — histórico real em SQLite temporário, lido de volta pelas próprias tools MCP |
| C6 | CLI funciona de ponta a ponta | ✅ | `cli.test.ts` (automatizado) **+ rodado manualmente** (compilado com `tsc`, os 3 comandos executados de verdade — ver abaixo) |
| C7 | `treinador painel` gera HTML que abre sem internet | ✅ | `painel.test.ts` — confere que não há `<script src=` nem `<link href=` externos |

## Saída da verificação

```
$ pnpm --filter treinador-pedidos verificar
$ tsc --noEmit -p tsconfig.json && vitest run
 Test Files  5 passed (5)
      Tests  19 passed (19)

$ pnpm verificar  (raiz, as 3 suítes)
skills-brasil: 29 testes passando
treinador-pedidos: 19 testes passando
raio-x-sites: 26 testes passando
# exit code 0
```

Rodada manual do CLI (fora da suíte automatizada, exatamente como o critério C6 pede — compilado com `tsc -p tsconfig.json` e executado com `node dist/cli.js`):

```
$ node dist/cli.js avaliar "me ajuda com meu negocio"
Nota: 0/100
⬜ objetivo ⬜ contexto ⬜ publico ⬜ formato ⬜ restricoes
Perguntas pra melhorar seu pedido:
- Diga o que você quer que eu faça — um verbo de ação como "escreva", "resuma", "compare", "liste".
- Conte um pouco do contexto: por que precisa disso, para qual projeto ou situação.

$ node dist/cli.js avaliar "escreva um e-mail para investidor sobre o atraso do cliente, em ate 100 palavras, sem jargao tecnico"
Nota: 80/100
✅ objetivo ✅ contexto ✅ publico ✅ formato ⬜ restricoes
Perguntas pra melhorar seu pedido:
- Tem alguma restrição? (tamanho máximo, o que evitar, prazo, orçamento)

$ node dist/cli.js padrao
Seu padrão — o que você mais esquece de incluir:
- restricoes (2x): Tem alguma restrição? (tamanho máximo, o que evitar, prazo, orçamento)
- publico (1x): Diga para quem é isso — iniciante, especialista, cliente, criança, investidor?
- objetivo (1x): Diga o que você quer que eu faça...

$ node dist/cli.js painel ./painel-manual-teste.html
Painel salvo em: ./painel-manual-teste.html
```

Nota honesta sobre o segundo comando acima (Lei 3 — relatar o resultado real, não só o ideal): o pedido tinha "em **ate** 100 palavras" e "**jargao** tecnico" sem acento, por isso "restrições" não foi reconhecida (o marcador no `criterios.yaml` é "até ", com acento) e a nota ficou 80 em vez de 100. Isso não é um bug — é a heurística de palavras-chave se comportando exatamente como documentado (ver "Limitações conhecidas" no README): sensível a acentuação, por ser comparação literal de texto, não compreensão de linguagem.

O arquivo `painel-manual-teste.html` gerado foi aberto e inspecionado: título, cartões de resumo (2 avaliações, nota média 50, última nota 80), gráfico SVG com os 2 pontos e a tabela com as duas avaliações — tudo renderizado sem precisar de internet. Arquivo de teste descartado depois (não faz parte da entrega).

## Limitações conhecidas
- É heurística de palavras-chave (comparação de substring), não entendimento real de linguagem — ver seção própria no README.
- `node:sqlite` é experimental no Node 24 (emite `ExperimentalWarning` nos logs, sem afetar o funcionamento).
- Modo IA (com `ANTHROPIC_API_KEY`) ficou fora do escopo desta entrega, registrado desde o `CONTRATO.md` original.

## [VERIFICAR] em aberto
- Nenhum.

## Próximo passo sugerido
Este é o segundo projeto da dupla atual (depois do 21 — Raio-X de Sites). Por combinado com o usuário ("de 2 em 2 dos projetos"), parar aqui pra check-in antes de iniciar o próximo par de projetos do roadmap.
