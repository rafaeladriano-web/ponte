# modelo-de-skill

Este não é uma skill de verdade — é o modelo que `COMO-CRIAR-UMA-SKILL.md` manda copiar para começar uma nova.

## Comece em 3 passos

1. Copie esta pasta para `skills/<nome-da-sua-skill>` (o nome da pasta vira o `name` no frontmatter).
2. Preencha `SKILL.md` (apague os comentários), escreva o script real em `scripts/`, com teste, e um exemplo real em `exemplos/`.
3. Rode `pnpm --filter skills-brasil validar skills/<nome-da-sua-skill>` para conferir se está tudo certo.
