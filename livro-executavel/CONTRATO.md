# Contrato — Projeto 05: Livro Executável "Trabalhando com IA"

**Versão:** 1 · **Data:** 2026-12-22 · **Status:** aprovado parcialmente — ver "Escopo desta entrega" abaixo

## Objetivo em uma frase
Um curso de 7 dias onde cada lição é um desafio corrigido com a tarefa real da própria pessoa — do mesmo conteúdo saem o site, o ebook e roteiros de vídeo.

## Para quem
Pessoas sem experiência técnica que querem usar IA no trabalho ou no próprio negócio.

## Escopo desta entrega (Lei 1 — decisão registrada com o Rafael)
Este é o maior projeto do roadmap (🔴) e, diferente dos anteriores, a maior parte do trabalho não é código — é **conteúdo pedagógico** (até 1.200 palavras por lição, 7 lições, exemplos de resposta fraca/forte calibrados, roteiros de vídeo). Esse conteúdo é a "vitrine do ecossistema Ponte" e pode virar infoproduto — errar o tom ou a abordagem custa caro de desfazer depois de escrito 7 vezes.

Por isso, esta entrega cobre:
- Toda a **infraestrutura técnica** (schema, validador, avaliador offline e com IA, CLI) — testável e reutilizável para as 7 lições.
- **Lição 1 completa**, como exemplo concreto do tom e do formato, pronta para o Rafael revisar antes de escrever as outras 6.

Fica pendente, de propósito, até o Rafael validar a Lição 1:
- Lições 2 a 7 (conteúdo).
- Site estático, build do ebook e roteiros de vídeo (dependem do conteúdo completo das 7 lições para fazer sentido construir).
- Avaliador em modo IA real (precisa de `ANTHROPIC_API_KEY` — mesma situação dos Projetos 03/04).

## Decisões de implementação
- **Formato do desafio**: `desafio.yaml` com `objetivo`, `instrucoes`, `rubrica` (3 a 5 critérios, cada um com `criterio`, `descricao`, `peso`, pesos somando 100), `exemplo_resposta_fraca`, `exemplo_resposta_forte`.
- **Avaliador offline** (sem `ANTHROPIC_API_KEY`): mostra a rubrica como checklist de autoavaliação — não dá nota sozinho, já que isso exigiria entender o texto da resposta (tarefa de IA, não de regra offline). Diferente dos Projetos 03/04: lá o offline fazia uma classificação aproximada; aqui o offline **é** o checklist, não uma aproximação de pior qualidade do modo IA.
- **Validação**: `zod`, mesma biblioteca do resto do monorepo.
- **Contagem de palavras** do `licao.md`: conta palavras separadas por espaço no corpo (sem o título), limite 1.200.

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | `licao.md` e `desafio.yaml` da Lição 1 válidos pelo schema | Teste dedicado | ✅ |
| C2 | Validador recusa rubrica com pesos que não somam 100 | Teste dedicado | ✅ |
| C3 | `licao.md` da Lição 1 tem no máximo 1.200 palavras | Teste dedicado | ✅ |
| C4 | Avaliador offline mostra a rubrica como checklist | Teste + rodado manualmente | ✅ |
| C5 | CLI `avaliar --licao 1 resposta.md` funciona de ponta a ponta no modo offline | Rodado manualmente | ✅ |
| C6 *(bloqueado)* | Lições 2 a 7 | Pendente de revisão da Lição 1 pelo Rafael | 🔒 pendente de revisão |
| C7 *(bloqueado)* | Avaliador em modo IA dá nota mais alta ao exemplo forte que ao fraco | Precisa de `ANTHROPIC_API_KEY` | 🔒 pendente de chave |
| C8 *(bloqueado)* | Site estático, build do ebook, roteiros de vídeo | Dependem das 7 lições completas | 🔒 pendente de conteúdo completo |

Legenda: ⬜ pendente · ✅ comprovado (com evidência) · ❌ não cumprido (com motivo) · 🔒 bloqueado por dependência externa/decisão pendente

## Fora do escopo desta versão
- Plataforma de pagamento, área de membros, certificado (já fora de escopo no prompt original).
- C6, C7, C8 (ver "Escopo desta entrega").

## Riscos e cuidados
- Texto simples, frases curtas, exemplos brasileiros do dia a dia (comércio, MEI, conteúdo, estudo) — sem promessa de ganho financeiro garantido.
- Afirmações sobre produtos de IA que mudam com o tempo (preços, limites) marcadas com `[VERIFICAR]` e a data.

## Aprovação
- [x] Usuário aprovou em 2026-12-22 (autorização geral; escopo desta entrega registrado acima — Lição 1 como amostra antes de escrever as demais)
