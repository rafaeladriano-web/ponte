# Projeto 14 — Radar de Recompensas

**Pasta:** `radar-recompensas/` · **Pilar:** Ganhar · **Tamanho:** 🟢

## Missão
Encontrar trabalho pago acessível para quem está começando e explicar cada oportunidade de um jeito que dá coragem de tentar. É o caminho para o primeiro real ganho com código.

## Para quem
Devs iniciantes e intermediários que querem experiência real e renda extra.

## Deve ter
1. **Fontes por API oficial:** busca de issues do GitHub com rótulos e textos de recompensa (pesquise quais rótulos e plataformas de bounty estão ativos hoje e documente). Outras plataformas só se tiverem API pública e termos que permitam o uso.
2. **Classificação de dificuldade** (iniciante, intermediário, avançado) por sinais: rótulos como "good first issue", linguagem, tamanho do repositório, número de arquivos citados, discussão existente. Mostre os sinais usados.
3. **Explicação por IA** (opcional, Claude API): o que a issue pede em português simples, o que você precisa saber e um plano de ataque em 5 passos.
4. **Filtros:** linguagem, faixa de valor, dificuldade, idade da issue, se já tem alguém trabalhando.
5. **Resumo diário** em Markdown/HTML; envio opcional para Telegram ou e-mail da própria pessoa.
6. CLI: `radar buscar --linguagem typescript --nivel iniciante`.

## Fora do escopo
- Comentar, reivindicar issues ou abrir PR automaticamente. Isso é sempre a pessoa que faz.

## Critérios de aceite sugeridos
- Com respostas de API gravadas em `fixtures/`, a busca, os filtros e a classificação dão resultados estáveis (testes).
- O radar respeita o limite de requisições da API do GitHub e usa token opcional da pessoa.
- Issues já fechadas ou com PR aberto vinculado não aparecem (teste).
- Nenhuma função do projeto escreve no GitHub (verifique: só chamadas de leitura).

## Cuidados
- Aviso no README e no resumo: confira a legitimidade do pagamento e as regras de cada programa antes de trabalhar.
- Não exiba valores como garantidos; mostre "valor anunciado".

## Fatias sugeridas
1. Cliente da API do GitHub + fixtures.
2. Filtros e classificação de dificuldade.
3. Resumo diário em Markdown/HTML.
4. Explicação e plano por IA.
5. Envio opcional para Telegram/e-mail.
