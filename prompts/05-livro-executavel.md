# Projeto 05 — Livro Executável "Trabalhando com IA"

**Pasta:** `livro-executavel/` · **Pilar:** Aprender · **Roteiro:** Meses 4–6 · **Tamanho:** 🔴

## Missão
Um curso de 7 dias em que cada lição é um desafio feito com uma **tarefa real** da pessoa (o post do negócio dela, a planilha dela) e corrigido de forma automática. Do mesmo conteúdo saem o site gratuito, o ebook em PDF/EPUB e roteiros para vídeos curtos. É a vitrine do ecossistema Ponte e pode virar infoproduto.

## Para quem
Pessoas sem experiência técnica que querem usar IA no trabalho ou no próprio negócio.

## Deve ter
1. **7 lições** em `licoes/NN-nome/` com `licao.md` (explicação curta, até 1.200 palavras) e `desafio.yaml` (objetivo, instruções, rubrica com 3 a 5 critérios, um exemplo de resposta fraca e um de resposta forte):
   1. O que a IA faz bem e onde ela erra
   2. Anatomia de um bom pedido
   3. Contexto e exemplos
   4. Iterar e corrigir sem recomeçar
   5. Verificar antes de usar (recibos e riscos)
   6. Automatizar: skills e MCP sem medo
   7. Projeto final: algo que gera valor ou renda
2. **Avaliador:** `avaliar --licao 2 resposta.md` → nota por critério da rubrica e o que melhorar. Com Claude API usa a IA; sem chave, mostra a rubrica como checklist de autoavaliação.
3. **Site estático** (escolha um gerador simples e registre em "Decisões") com as lições, os desafios e um campo para colar a resposta (avaliação local, sem enviar nada para servidor nosso).
4. **Build do ebook:** `pnpm build:ebook` gera PDF e EPUB a partir dos mesmos arquivos (escolha uma ferramenta, confira se está instalável em Win/Mac/Linux e documente).
5. **Roteiros de vídeo:** um roteiro de 30–60 s por lição em `roteiros/`.
6. Lições conectadas aos outros projetos da Ponte (Treinador de Pedidos, Roteador de Risco, Skills Brasil) com links.

## Fora do escopo
- Plataforma de pagamento, área de membros, certificado.

## Critérios de aceite sugeridos
- Cada lição tem `licao.md` e `desafio.yaml` válidos (validador com teste).
- O avaliador dá notas mais altas ao exemplo forte do que ao fraco em todas as 7 lições (teste com modo IA, quando houver chave; registre o resultado).
- `pnpm build:ebook` gera PDF e EPUB sem erro; registre o tamanho e o número de páginas.
- O site abre e funciona sem internet depois do build.

## Cuidados
- Texto simples, frases curtas, exemplos brasileiros do dia a dia (comércio, MEI, conteúdo, estudo).
- Nenhuma promessa de ganho financeiro. Fale em habilidades e resultados possíveis, não garantidos.
- Afirmações sobre produtos de IA (preços, limites, recursos) mudam: marque `[VERIFICAR]` com a data.

## Fatias sugeridas
1. Estrutura + validador + lição 1 completa.
2. Avaliador (offline e IA).
3. Lições 2 a 4.
4. Lições 5 a 7.
5. Site estático.
6. Build do ebook + roteiros.
