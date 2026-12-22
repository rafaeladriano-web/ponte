# Progresso — Livro Executável

## Próximo passo
Esperar o Rafael revisar a Lição 1 (tom, formato, desafio) antes de escrever as Lições 2 a 7 — decisão registrada no `CONTRATO.md` pra não escrever 7 lições no mesmo estilo sem validar o primeiro exemplo.

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Estrutura + validador + lição 1 completa | ✅ | 2026-12-22 |
| 2 | Avaliador (offline e IA) | 🔄 parcial — offline pronto; modo IA bloqueado por chave | 2026-12-22 |
| 3 | Lições 2 a 4 | ⬜ pendente de revisão da Lição 1 | — |
| 4 | Lições 5 a 7 | ⬜ pendente de revisão da Lição 1 | — |
| 5 | Site estático | ⬜ pendente de conteúdo completo | — |
| 6 | Build do ebook + roteiros | ⬜ pendente de conteúdo completo | — |

## Decisões
- 2026-12-22 — Esta entrega escreve só a Lição 1, de propósito, pra servir de amostra do tom antes de escrever as outras 6 — projeto é "vitrine do ecossistema" e pode virar infoproduto, então vale o Rafael aprovar o estilo antes de escalar.
- 2026-12-22 — Avaliador offline mostra a rubrica como checklist, não tenta dar nota sozinho — diferente do padrão dos Projetos 03/04, aqui "offline" não é uma versão mais fraca da IA, é um formato diferente (autoavaliação guiada).
- 2026-12-22 — `desafio.yaml` com `zod`, mesma biblioteca do resto do monorepo; `.superRefine()` pra validar que os pesos da rubrica somam 100 (API confirmada lendo os `.d.ts` instalados do zod 4.6.7, não assumida de memória).

## Pendências e [VERIFICAR]
- Lições 2 a 7 — aguardando revisão da Lição 1 pelo Rafael.
- Avaliador em modo IA — aguardando `ANTHROPIC_API_KEY`.
- Site estático, ebook, roteiros — aguardando conteúdo completo.

## Diário
### 2026-12-22 — Lição 1 + infraestrutura completa
- Feito: `tipos.ts`, `schema.ts` (validação zod + contagem de palavras), `avaliador.ts` (checklist offline), `licao.ts` (carregador), `cli.ts` (`avaliar --licao N`), Lição 1 completa (`licao.md` com 710 palavras, `desafio.yaml` com rubrica de 4 critérios somando 100).
- Verificação rodada: `tsc --noEmit -p tsconfig.json && vitest run` → 3 arquivos, 11 testes, todos passando. CLI rodado manualmente em modo offline.
- Problemas: dois bugs reais achados só na rodada manual do CLI (não pegos pelos testes automatizados, que não cobriam o parsing de argumentos da CLI inteira): (1) o título aparecia duplicado ("Lição 1 — Lição 1 — ...") porque o `cli.ts` prefixava "Lição N —" de novo em cima de um título que já vinha com esse prefixo do `licao.md`; (2) o parser de argumentos pegava "avaliar" (o próprio nome do comando) como se fosse o caminho do arquivo de resposta. Os dois corrigidos e reconferidos manualmente depois do fix.
