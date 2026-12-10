# Contrato — Projeto 08: Skills Brasil

**Versão:** 1 · **Data:** 2026-12-05 · **Status:** aprovado (autorização geral do Rafael em 2026-12-05: "siga em frente faça todos" — ver `PROGRESSO.md` da raiz)

## Objetivo em uma frase
Uma coleção aberta de skills (`SKILL.md` + scripts) para a realidade brasileira — nota fiscal, Pix, MEI — que funcionam offline, com testes, e que qualquer agente de IA consegue carregar e usar.

## Para quem
MEIs, pequenos comerciantes, contadores, afiliados e devs que atendem negócios brasileiros.

## Decisão de implementação (Lei 1 — barata de desfazer, registrada e seguindo)
As `scripts/` de cada skill são **JavaScript puro (`.mjs`)**, não TypeScript — elas são executadas diretamente por um agente (Node, sem passo de build), seguindo a convenção da própria especificação de Agent Skills ("scripts/: Contains executable code that agents can run... Common options include Python, Bash, and JavaScript"). `verificar` roda `vitest run` sobre os testes dessas mesmas scripts (Vitest roda `.mjs`/`.test.mjs` sem problema). Isso é uma exceção documentada ao padrão "TypeScript em modo strict" do `CLAUDE.md` raiz, justificada porque aqui o artefato entregue É o script, não um pacote compilado.

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | Estrutura da coleção + validador + modelo de skill | `skills/`, `scripts/validar-skill.mjs`, `modelo-de-skill/` presentes; validador roda e acusa skill quebrada de propósito | ✅ |
| C2 | `nfe-leitor` funciona offline | `vitest run` nos testes da skill, com XMLs de NF-e **fictícios** em `exemplos/` | ✅ |
| C3 | `pix-conciliacao` funciona offline | `vitest run` cruzando extrato (CSV/OFX) fictício com lista de vendas fictícia | ✅ |
| C4 | `mei-rotina` com valores/prazos marcados e fonte citada | Checklist + calculadora; todo valor fiscal com `[VERIFICAR: fonte, data]`; testes da calculadora passando | ✅ |
| C5 | `CATALOGO.md` gerado automaticamente | `pnpm --filter skills-brasil catalogo` regenera e bate com as 3 skills existentes | ⬜ |
| C6 | Validador roda no CI | Chamado a partir do `verificar` do pacote (incluído em C1) e também documentado para rodar manualmente | ⬜ |
| C7 | `COMO-CRIAR-UMA-SKILL.md` | Presente, com modelo pronto (`modelo-de-skill/`) | ⬜ |
| C8 | Backlog em issues | 6 issues abertas no GitHub (`icms-defesa-roteiro`, `hotmart-funil`, `correios-frete`, `lgpd-checklist`, `boleto-leitor`, `simples-nacional-calculo`) — depende do repositório remoto, feito com confirmação do Rafael por ser conteúdo público | ⬜ |

Legenda: ⬜ pendente · ✅ comprovado (com evidência) · ❌ não cumprido (com motivo)

## Fora do escopo desta versão
- As 6 skills do backlog (ICMS, Hotmart, Correios, LGPD, boleto, Simples Nacional) — viram issues, não código, nesta entrega.
- Emitir notas fiscais ou movimentar dinheiro.
- "Testada carregada num agente real" (penúltimo critério sugerido do prompt) fica registrado como teste manual que o próprio Rafael pode fazer depois — não simulo isso sozinho.

## Riscos e cuidados
- Nenhum dado fiscal real em `exemplos/` — tudo fictício, criado para este projeto.
- Nenhuma das skills envia dado para a internet.
- Valores de MEI (DAS, limite) e prazos são confirmados em fonte oficial antes de usar (Lei 4). Fonte: https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/microempreendedor-individual-mei-tem-ate-31-de-maio-para-entregar-declaracao-anual (prazo da DASN-Simei, .gov.br, Receita Federal). Os valores exatos do DAS em centavos ficam marcados `[VERIFICAR]` com instrução de conferir no App MEI/Portal do Simples Nacional antes de confiar cegamente, porque podem mudar por decreto durante o ano.

## Aprovação
- [x] Usuário aprovou em 2026-12-05 (autorização geral, não contrato individual — registrado acima)
