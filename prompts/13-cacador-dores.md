# Projeto 13 — Caçador de Dores

**Pasta:** `cacador-dores/` · **Pilar:** Ganhar · **Tamanho:** 🟡

## Missão
Responder "o que eu construo?" com dados. A ferramenta junta reclamações e pedidos públicos, agrupa os que se repetem e transforma cada grupo numa oportunidade de micro-SaaS ou serviço, com uma nota de demanda.

## Para quem
Devs e empreendedores iniciantes procurando um problema real para resolver e vender.

## Deve ter
1. **Coletores plugáveis, apenas por APIs oficiais ou fontes que permitem uso automatizado.** Candidatos para avaliar (confira termos e limites de cada um antes, e registre em "Decisões"): API do Reddit, API do Stack Exchange, API de busca do Hacker News (Algolia), API de issues do GitHub. **Não** colete de sites cujos termos proíbem coleta automatizada.
2. **Pipeline:** coletar → limpar e anonimizar (remover nomes de usuário, e-mails, links pessoais) → agrupar por similaridade (embeddings) → a Claude API nomeia cada dor, resume e sugere 1–2 produtos → pontuação.
3. **Nota de oportunidade** transparente: frequência, recência, intensidade (linguagem de frustração), sinais de disposição a pagar ("pagaria", "procuro ferramenta"), concorrência citada. Mostre o cálculo, não só o número.
4. **Relatório HTML** com o ranking de dores, 3 exemplos de citação curta e link para cada fonte, e um "próximo passo" para validar a ideia (ex.: landing page de teste).
5. CLI: `cacador buscar "tema" --fontes reddit,github --dias 90`.

## Requisito
A etapa de nomear e sugerir precisa da Claude API. A coleta e o agrupamento básico funcionam sem ela.

## Fora do escopo
- Coleta contínua em servidor. Contato com os autores das reclamações.

## Critérios de aceite sugeridos
- Cada coletor respeita o limite de requisições da fonte (teste com relógio simulado).
- O anonimizador remove nomes de usuário e e-mails dos textos guardados (testes).
- Com um conjunto fixo de 200 textos em `fixtures/`, o agrupamento gera grupos estáveis entre duas execuções (mesma semente).
- O relatório mostra a fórmula da nota e os links das fontes.

## Cuidados
- Citações curtas (até 25 palavras), sempre com link.
- Nada de coletar perfis, seguidores ou dados de pessoas: só o texto público da reclamação.

## Fatias sugeridas
1. Interface de coletor + primeiro coletor + limite de requisições.
2. Limpeza e anonimização.
3. Agrupamento.
4. Nomeação, sugestão e pontuação.
5. Relatório HTML + segundo coletor.
