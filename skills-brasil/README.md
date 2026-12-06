# Skills Brasil

Uma coleção aberta de skills ([formato Agent Skills](https://agentskills.io/specification)) para a realidade brasileira — nota fiscal, Pix, MEI — que quase não existe no ecossistema de IA.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Veja o [CATALOGO.md](CATALOGO.md) para a lista de skills disponíveis.
3. Copie a pasta da skill que quiser (ex.: `skills/nfe-leitor`) para o seu agente, ou aponte seu agente direto para `skills/<nome>`.

## Skills disponíveis

Veja [CATALOGO.md](CATALOGO.md) (gerado automaticamente — não edite à mão).

## Quer criar uma skill nova?

Veja [COMO-CRIAR-UMA-SKILL.md](COMO-CRIAR-UMA-SKILL.md).

## Comandos deste pacote

```bash
pnpm --filter skills-brasil verificar   # roda os testes de todas as skills
pnpm --filter skills-brasil validar     # valida o formato de todas as skills (ou uma só: validar skills/nfe-leitor)
pnpm --filter skills-brasil catalogo    # regenera o CATALOGO.md
```

## Avisos

- Nenhuma skill desta coleção emite nota fiscal ou movimenta dinheiro — elas só leem, organizam e calculam.
- Nenhum dado real de pessoa ou empresa aparece em `exemplos/` — tudo é fictício.
- Skills fiscais (como `mei-rotina`) não substituem um contador.
