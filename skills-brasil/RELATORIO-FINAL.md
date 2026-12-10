# Relatório de entrega — Projeto 08: Skills Brasil

## Resultado em uma frase
Três skills reais e testadas (`nfe-leitor`, `pix-conciliacao`, `mei-rotina`), um validador e gerador de catálogo que rodam sozinhos, um modelo pronto para a próxima skill, e as 6 ideias de backlog já viraram issues no GitHub.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Estrutura da coleção + validador + modelo de skill | ✅ | `scripts/validar-skill.mjs`, `scripts/gerar-catalogo.mjs`, `modelo-de-skill/`; testes provam que o validador acusa skill quebrada e aprova skill boa |
| C2 | `nfe-leitor` funciona offline | ✅ | 10 testes (`ler-nfe.test.mjs`) + CLI rodado manualmente com 2 XMLs fictícios, resumo e CSV conferidos à mão |
| C3 | `pix-conciliacao` funciona offline | ✅ | 8 testes (`conciliar.test.mjs`) + CLI rodado manualmente 3x (CSV sem tolerância, CSV com tolerância de 1 dia, OFX) |
| C4 | `mei-rotina` com valores/prazos marcados e fonte citada | ✅ | 11 testes (`mei.test.mjs`); limite e prazo da DASN-Simei citam fonte oficial (gov.br/Receita Federal); valores do DAS marcados `[VERIFICAR]` por não terem fonte .gov.br direta |
| C5 | `CATALOGO.md` gerado automaticamente | ✅ | `pnpm --filter skills-brasil catalogo` → lista as 3 skills com descrição extraída do frontmatter |
| C6 | Validador roda no CI | ✅ | Parte do `pnpm verificar` do pacote, que a raiz chama via `pnpm -r --if-present run verificar` (e portanto do CI do repositório, `ci.yml`) |
| C7 | `COMO-CRIAR-UMA-SKILL.md` | ✅ | Presente, com passo a passo e `modelo-de-skill/` pronto para copiar |
| C8 | Backlog em issues | ✅ | 6 issues abertas em `rafaeladriano-web/ponte` (#1 a #6) |

## Saída da verificação

```
$ pnpm verificar
$ biome check . && pnpm -r --if-present run verificar
Checked 20 files in 38ms. No fixes applied.
$ vitest run

 RUN  v5.1.2 C:/Users/USER/Desktop/ponte/skills-brasil

 Test Files  6 passed (6)
      Tests  29 passed (29)
```

CLIs de cada skill também rodados manualmente de ponta a ponta (não só os testes automatizados) — saídas conferidas à mão e batem com o esperado (ver `PROGRESSO.md`, diário de cada fatia).

## Limitações conhecidas
- `nfe-leitor` cobre os campos mais comuns do layout 4.00 da NF-e, não todos os regimes especiais de tributação.
- `pix-conciliacao` não lista entradas do extrato que não batem com nenhuma venda e não são duplicatas (ex.: tarifa bancária) — fora do escopo pedido (só os três grupos: bateram/faltando/duplicados).
- `mei-rotina`: a projeção de faturamento é uma média linear simples, sem sazonalidade; valores do DAS em centavos vêm de agregadores, não de fonte .gov.br direta — marcados `[VERIFICAR]`.
- Nenhuma das três skills foi testada "carregada num agente real" (critério sugerido do prompt original) — ficou fora do escopo desta entrega automatizada, registrado desde o `CONTRATO.md`.
- Durante a criação das issues em lote, dois cliques "Create" não registraram por uma condição de corrida (clique antes da página terminar de carregar) — corrigido manualmente, conferindo cada issue antes de seguir para a próxima. Vale o mesmo cuidado em qualquer automação futura de criação de conteúdo no GitHub.

## [VERIFICAR] em aberto
- Valores exatos do DAS (R$ 82,05 / 86,05 / 87,05) — conferir no App MEI ou Portal do Simples Nacional antes de publicar ou usar para decisão real.
- O e-mail/canal oficial de denúncias do `CODE_OF_CONDUCT.md` da raiz (independente deste projeto, mas ainda pendente).

## Próximo passo sugerido
Escolher o próximo projeto do roadmap (Mês 1, junto com 08: `21-raio-x-sites`) e repetir o fluxo de 7 fases — contrato, fatias, verificação real a cada uma.
