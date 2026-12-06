# Como contribuir

Obrigado por querer contribuir com a Ponte! Este guia cobre como abrir uma issue, como propor um projeto novo e como rodar a verificação antes de um PR.

## Antes de começar

- Leia o [`CLAUDE.md`](CLAUDE.md) — é a constituição do repositório, vale para todo projeto que você construir aqui.
- Leia o [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
- Dê uma olhada no [`ROADMAP.md`](ROADMAP.md) para ver a ordem recomendada e o que já está em andamento.

## Como abrir uma issue

- **Bug**: use o template "Relatar um bug" (`.github/ISSUE_TEMPLATE/bug_report.md`). Descreva o que você esperava, o que aconteceu e como reproduzir.
- **Ideia de projeto novo**: use o template "Propor um projeto" (`.github/ISSUE_TEMPLATE/project_idea.md`). Abra a issue **antes** de começar a construir, para não duplicar trabalho — alguém pode já estar numa fatia do mesmo projeto.

## Como propor um projeto novo (além dos 22 do backlog)

1. Abra uma issue com o template "ideia de projeto" explicando a missão em 1-2 frases e qual dos 5 pilares ele serve.
2. Espere um retorno antes de escrever o prompt completo — isso evita trabalho perdido se o projeto não se encaixar na metodologia.
3. Se aprovado, o prompt vai para `prompts/NN-nome-do-projeto.md`, seguindo o mesmo formato dos prompts existentes (Missão, Deve ter, Fora do escopo, Critérios de aceite sugeridos, Cuidados).

## Como contribuir com um projeto já no backlog

1. Comente na issue correspondente (ou abra uma, se não existir) dizendo que vai começar — evita duas pessoas trabalhando no mesmo projeto.
2. Siga o fluxo de 7 fases do `CLAUDE.md`: leitura → entendimento → contrato → plano → construção → verificação → documentação → entrega.
3. Escreva o `CONTRATO.md` do projeto a partir de `templates/CONTRATO.md` antes de qualquer código.
4. Construa em fatias finas (Lei 7): cada fatia com teste, `pnpm verificar` passando e `PROGRESSO.md` atualizado antes de seguir para a próxima.

## Rodando a verificação localmente

```bash
pnpm install
pnpm verificar
```

Isso roda o lint/formatação (Biome) e, recursivamente, o script `verificar` de cada projeto do workspace (lint + tipos + testes). Um PR só é aceito com `pnpm verificar` passando.

Para criar a estrutura de um projeto novo automaticamente:

```bash
pnpm novo-projeto <nome-do-projeto>
```

## Abrindo o Pull Request

- Use o template de PR (`.github/PULL_REQUEST_TEMPLATE.md`) e marque o checklist: `pnpm verificar` rodado e `PROGRESSO.md` atualizado.
- Commits pequenos, no padrão [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `test:`, `chore:`), com a mensagem em português.
- Descreva no PR qual critério do `CONTRATO.md` cada mudança cobre.

## Dúvidas

Abra uma issue com a tag `pergunta`, ou comente na issue do projeto relacionado.
