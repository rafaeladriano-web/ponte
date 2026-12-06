# Como criar uma skill nova

Toda skill da coleção segue a [especificação de Agent Skills](https://agentskills.io/specification) (confirmada na fonte oficial em 2026-12-05).

## Passo a passo

1. Copie `modelo-de-skill/` para `skills/<nome-da-skill>/`. O nome da pasta **tem que bater** com o campo `name` do frontmatter.
2. Preencha o `SKILL.md`:
   - `name`: só letras minúsculas, números e hífen, sem hífen duplo, sem hífen no começo/fim, até 64 caracteres, igual ao nome da pasta.
   - `description`: até 1024 caracteres, dizendo **o quê** a skill faz e **quando** usá-la (com palavras-chave).
3. Escreva o script em `scripts/<algo>.mjs` — JavaScript puro (sem passo de build), determinístico sempre que possível, sem chamada de rede a menos que a skill precise disso e isso esteja claro no README.
4. Escreva pelo menos um teste em `scripts/<algo>.test.mjs` (Vitest).
5. Adicione pelo menos um par de entrada/saída em `exemplos/` — **nunca** dado real de uma pessoa ou empresa.
6. Escreva o `README.md` com "Comece em 3 passos".
7. Rode a validação e o catálogo:
   ```bash
   pnpm --filter skills-brasil validar skills/<nome-da-skill>
   pnpm --filter skills-brasil verificar
   pnpm --filter skills-brasil catalogo
   ```

## O que o validador confere

- `SKILL.md` existe e tem frontmatter YAML válido.
- `name` segue as regras da especificação e bate com o nome da pasta.
- `description` existe e não é vazio.
- Existe `exemplos/` com pelo menos um arquivo.
- Existe pelo menos um arquivo de teste em `scripts/` (`*.test.mjs`).
- Existe `README.md`.

## Cuidados (vale para toda skill fiscal/financeira)

- Nenhum dado real de pessoa ou empresa em `exemplos/`.
- Nenhuma chamada de rede escondida — se a skill precisar de internet, isso tem que estar explícito no README.
- Valor de imposto, prazo legal ou regra que muda com frequência: marque `[VERIFICAR: fonte, data]` e cite a fonte oficial. Nunca invente.
- Se o tema for fiscal, jurídico ou financeiro, inclua um aviso de que a skill não substitui um contador/advogado.
