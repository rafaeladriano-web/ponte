# Progresso — Projeto 08: Skills Brasil

## Próximo passo
Fatia 2: construir a skill `nfe-leitor` (C2).

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Estrutura da coleção + validador + modelo de skill (C1) | ✅ | 2026-12-05 |
| 2 | `nfe-leitor` (C2) | ⬜ | |
| 3 | `pix-conciliacao` (C3) | ⬜ | |
| 4 | `mei-rotina` (C4) | ⬜ | |
| 5 | Catálogo + guia de contribuição + issues do backlog (C5, C6, C7, C8) | ⬜ | |

## Decisões
- 2026-12-05 — Scripts de cada skill em JavaScript puro (`.mjs`), não TypeScript — justificativa completa no `CONTRATO.md` ("Decisão de implementação").
- 2026-12-05 — `js-yaml@5.5.0` adicionado como dependência (não dev) de `skills-brasil`, porque o validador e o gerador de catálogo rodam em produção (quando um agente real valida/cataloga skills), não só em teste. Versão confirmada no registro npm (Lei 4).
- 2026-12-05 — `js-yaml` 5.x só exporta nomeado (`import { load } from "js-yaml"`), não tem mais `export default` — descoberto rodando o teste (Lei 3: a falha real revelou isso, não assumi).
- 2026-12-05 — Fixtures do validador (`scripts/__fixtures__/skill-boa`, `skill-quebrada`) ficam dentro de `scripts/`, fora de `skills/`, pra não aparecerem no catálogo nem serem validadas como skills reais.

## Pendências e [VERIFICAR]
- Fonte oficial do formato Agent Skills usada: https://agentskills.io/specification (buscada e lida em 2026-12-05, Lei 4 — não assumida de memória).
- MEI (fatia 4): limite de faturamento e prazo da DASN-Simei confirmados em fonte .gov.br (Receita Federal); valores exatos do DAS em centavos ficam `[VERIFICAR]` dentro da própria skill — podem mudar por decreto.
- "Cada skill foi testada carregada num agente real" (critério sugerido do prompt original) — fica fora do escopo desta entrega automatizada; registrado em "Fora do escopo" no `CONTRATO.md`.

## Diário
### 2026-12-05 — Fatia 1
- Feito: `skills/` (vazio, pronto para receber as skills), `modelo-de-skill/` completo (SKILL.md, exemplos/, scripts/ com teste, README), `scripts/lib-skill.mjs` (parsing de frontmatter + validação), `scripts/validar-skill.mjs` (CLI), `scripts/gerar-catalogo.mjs` (CLI), `COMO-CRIAR-UMA-SKILL.md`.
- Verificação rodada: `vitest run` → 3 arquivos de teste, 4 testes, todos passando (inclui o teste que prova que o validador acusa uma skill quebrada de propósito sem description/exemplos/teste/README, e aprova uma skill bem formada). `pnpm verificar` da raiz → biome 0 erros, exit code 0.
- Problemas: import de `js-yaml` com `import yaml from "js-yaml"` falhou (`yaml.load` undefined) porque a v5 só exporta nomeado — corrigido para `import { load } from "js-yaml"`. Também precisei rodar `biome check --write .` uma vez para ajustar quebras de linha do meu próprio código.
