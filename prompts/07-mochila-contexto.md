# Projeto 07 — Mochila de Contexto

**Pasta:** `mochila/` · **Pilar:** Entrar · **Tamanho:** 🟡

## Missão
Um arquivo de contexto pessoal e de projetos que a pessoa leva para qualquer IA. Ela explica quem é, como gosta de trabalhar e no que está trabalhando **uma vez só**, e a Mochila exporta no formato de cada ferramenta.

## Para quem
Quem usa mais de uma IA ou mais de um app e cansa de repetir o mesmo contexto.

## Deve ter
1. **Especificação `mochila.yaml`** com JSON Schema: `perfil`, `preferencias` (como quer as respostas), `projetos[]` (nome, objetivo, stack, status), `fatos[]` (texto + data), e um campo `privacidade` por item: `publico`, `interno` ou `privado`.
2. **CLI:**
   - `mochila entrevistar` → perguntas guiadas no terminal que montam o primeiro arquivo.
   - `mochila exportar --para claude-md | agents-md | texto` → gera o arquivo no formato de destino. Confira os formatos atuais de CLAUDE.md e AGENTS.md antes de implementar.
   - `mochila validar` e `mochila editar <seção>`.
3. **Servidor MCP:** `mochila_contexto(tarefa)` devolve só a parte relevante para a tarefa (pontuação por palavras-chave no modo offline; opcional por embeddings).
4. Versionamento: cada alteração grava um histórico simples (data + diff) em `.mochila/historico/`.

## Fora do escopo
- Sincronização na nuvem. Importação automática de outras IAs.

## Critérios de aceite sugeridos
- Itens `privado` nunca aparecem em nenhuma exportação nem na resposta do MCP (teste para cada formato).
- Exportações comparadas com snapshots de referência.
- `entrevistar` → `validar` → `exportar` funciona de ponta a ponta num teste automatizado com respostas simuladas.
- `mochila_contexto` para uma tarefa sobre um projeto devolve esse projeto e não os outros (teste).

## Cuidados
- Tudo local. Explique no README onde o arquivo fica e lembre a pessoa de não versionar a mochila em repositório público se tiver itens `interno` ou `privado`.

## Fatias sugeridas
1. Schema + validador + exemplo.
2. Exportadores com snapshots.
3. `entrevistar` e `editar`.
4. Servidor MCP + filtro por relevância.
5. Histórico + README.
