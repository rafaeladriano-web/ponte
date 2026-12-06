# Contrato — Projeto 00: Fundação do repositório Ponte

**Versão:** 1 · **Data:** 2026-12-04 · **Status:** aprovado

## Objetivo em uma frase
Deixar o monorepo Ponte pronto para receber os 22 projetos: padrões de código, verificação automática, documentação e um gerador de novos projetos — qualquer pessoa que chegar ao repositório entende em 30 segundos o que é e como contribuir.

## Para quem
Rafael (e qualquer colaborador futuro) que for abrir o repositório `ponte` pela primeira vez, do leigo ao dev experiente.

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | Workspace pnpm configurado (`pnpm-workspace.yaml`, `package.json` raiz, `tsconfig.base.json` strict, `biome.json`, `.gitignore`, `.editorconfig`, `.nvmrc` Node 20) | `pnpm install` roda sem erro numa pasta recém-clonada | ✅ |
| C2 | Script `pnpm verificar` existe e roda lint + tipos + testes de todos os projetos | Rodar `pnpm verificar` e mostrar a saída | ✅ |
| C3 | CI configurado | `.github/workflows/ci.yml` válido (YAML parseado com sucesso), matriz ubuntu/windows/macos | ✅ |
| C4 | `README.md` (PT-BR) completo | Contém: o que é a Ponte, os 5 pilares, tabela dos 22 projetos com status, "Como contribuir", seção "Por que confiar" (as 7 Leis) | ✅ |
| C5 | `README.en.md` | Mesma estrutura do README.md, em inglês | ✅ |
| C6 | `LICENSE` MIT, titular Rafael Teixeira, 2026 | Arquivo presente na raiz | ✅ |
| C7 | `ROADMAP.md` com as fases de `COMO-USAR.md` | Arquivo presente, fases batem com a tabela "Ordem recomendada" | ✅ |
| C8 | `CONTRIBUTING.md` e `CODE_OF_CONDUCT.md` | Arquivos presentes; CoC é a versão atual do Contributor Covenant (confirmada antes de usar — Lei 4) | ✅ |
| C9 | Templates `.github/` (issue de bug, issue de ideia, PR com checklist) | Arquivos presentes em `.github/ISSUE_TEMPLATE/` e `.github/PULL_REQUEST_TEMPLATE.md` | ✅ |
| C10 | Gerador `pnpm novo-projeto <nome>` funciona | Rodar `pnpm novo-projeto teste-x`, conferir estrutura criada (`package.json`, `src/index.ts`, teste exemplo, README, CONTRATO.md, PROGRESSO.md), `pnpm verificar` continua passando, depois remover a pasta de teste | ✅ |
| C11 | Pasta `ideias/` criada | Um arquivo curto por projeto ainda não iniciado (nome, missão, pilar, link do prompt) — os 21 restantes (01 a 22, exceto o que for iniciado primeiro) | ✅ |

Legenda: ⬜ pendente · ✅ comprovado (com evidência) · ❌ não cumprido (com motivo)

## Fora do escopo desta versão
- Site de documentação.
- Publicação de pacotes no npm.
- Os 22 projetos em si (cada um terá seu próprio contrato).

## Riscos e cuidados
- Não faço `git push`, não crio o repositório remoto no GitHub nem mexo em configurações remotas — ao final, mostro os comandos para você subir.
- CoC e eventuais versões/flags de ferramentas (Biome, Vitest, SDK do MCP) são conferidas na documentação oficial antes de fixar no código (Lei 4), não assumidas de memória.
- Repositório local já criado em `C:\Users\USER\Desktop\ponte` (pasta nova, separada da aurafarming), com o conteúdo do pacote (`CLAUDE.md`, prompts, templates) já commitado.

## Aprovação
- [x] Usuário aprovou em 2026-12-04
