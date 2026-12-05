# Projeto 00 — Fundação do repositório Ponte

**Pasta:** raiz do repositório · **Tamanho:** 1–2 sessões

## Missão
Deixar o monorepo pronto para receber os 22 projetos: padrões, verificação automática, documentação e um gerador de novos projetos. Quem chegar ao repositório precisa entender em 30 segundos o que é a Ponte e como contribuir.

## Deve ter
1. `pnpm-workspace.yaml`, `package.json` raiz, `tsconfig.base.json` (strict), `biome.json`, `.gitignore`, `.editorconfig`, `.nvmrc` (Node 20).
2. Script raiz `pnpm verificar` que roda a verificação de todos os projetos.
3. GitHub Actions (`.github/workflows/ci.yml`): lint, tipos e testes em cada push e PR, em matriz ubuntu/windows/macos.
4. `README.md` (PT-BR) e `README.en.md`: o que é a Ponte, os 5 pilares (Entrar, Aprender, Confiar, Construir, Ganhar), tabela dos 22 projetos com status, "Como contribuir", e a seção "Por que confiar" explicando as 7 Leis.
5. `LICENSE` (MIT, titular: Rafael Teixeira, ano atual).
6. `ROADMAP.md` com as fases de `COMO-USAR.md`.
7. `CONTRIBUTING.md` (como abrir issue, como propor projeto, como rodar `pnpm verificar`), `CODE_OF_CONDUCT.md` (Contributor Covenant, versão atual — confira).
8. Templates em `.github/`: issue de bug, issue de ideia, PR (com checklist "rodei `pnpm verificar`" e "atualizei PROGRESSO.md").
9. Gerador `pnpm novo-projeto <nome>`: cria a pasta com `package.json`, `src/index.ts`, um teste de exemplo, `README.md` com "Comece em 3 passos", `CONTRATO.md` e `PROGRESSO.md` copiados de `templates/`.
10. Pasta `ideias/` com um arquivo curto por projeto ainda não iniciado (nome, missão, pilar, link para o prompt).

## Fora do escopo
- Site de documentação (vem depois).
- Publicação de pacotes no npm.

## Critérios de aceite sugeridos
- `pnpm install && pnpm verificar` passa numa pasta recém-clonada.
- `pnpm novo-projeto teste-x` cria a estrutura completa, e `pnpm verificar` continua passando; depois a pasta de teste é removida.
- O CI está definido em YAML válido (valide com uma ferramenta, não só a olho).
- O README tem a tabela dos 22 projetos, com links funcionando para os prompts.

## Cuidados
- Não faça push. Ao terminar, mostre os comandos para o usuário subir.
