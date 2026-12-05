# Projeto 01 — Treinador de Pedidos

**Pasta:** `treinador-pedidos/` · **Pilar:** Aprender · **Roteiro:** Meses 2–3 · **Tamanho:** 🟢

## Missão
Ensinar a pessoa a pedir melhor para a IA **enquanto ela usa**, em vez de a IA adivinhar em silêncio. O servidor MCP avalia o pedido, aponta o que falta, faz no máximo 2 perguntas e acompanha a evolução da pessoa ao longo do tempo.

## Para quem
Quem usa Claude Desktop ou Claude Code e recebe respostas genéricas porque pede de forma vaga.

## Deve ter
1. **Servidor MCP** com as ferramentas:
   - `avaliar_pedido(texto)` → nota de 0 a 100, nota por critério (objetivo, contexto, público, formato, restrições), lacunas encontradas, até 2 perguntas e uma versão reescrita sugerida.
   - `meu_padrao()` → as 3 lacunas mais frequentes da pessoa e uma dica para cada uma.
   - `registrar_resultado(id, ficou_bom: boolean)` → alimenta o histórico.
2. **Modo offline** (padrão): avaliação por heurísticas e regras em `criterios.yaml`, sem chave de API.
3. **Modo IA** (opcional): com `ANTHROPIC_API_KEY`, refina a avaliação e a reescrita. Confira na documentação oficial o nome atual do modelo e do SDK.
4. **Histórico local** em SQLite, numa pasta de dados do usuário (dependendo do sistema). Nada sai da máquina no modo offline.
5. **CLI:** `treinador avaliar "texto"`, `treinador padrao` e `treinador painel` (gera um HTML autocontido com a evolução da nota).
6. README com a configuração no Claude Desktop e no Claude Code, passo a passo.

## Fora do escopo
- Interface web hospedada, contas de usuário, sincronização.

## Critérios de aceite sugeridos
- Um conjunto de 20 pedidos de exemplo em `fixtures/` com a faixa de nota esperada; o modo offline acerta a faixa em pelo menos 16. Relate o resultado real, mesmo que fique abaixo.
- `avaliar_pedido` nunca devolve mais de 2 perguntas (teste).
- Com a rede desligada e sem chave, tudo funciona (teste).
- O servidor responde corretamente à listagem de ferramentas de um cliente MCP de teste.
- `treinador painel` gera um HTML que abre sem internet.

## Cuidados
- A versão reescrita é uma **sugestão**; a ferramenta nunca substitui o pedido sem a pessoa aceitar.
- Explique no README onde o histórico fica guardado e como apagar.

## Fatias sugeridas
1. Critérios em YAML + avaliador offline + testes com fixtures.
2. Servidor MCP com `avaliar_pedido`.
3. Histórico SQLite + `meu_padrao` + `registrar_resultado`.
4. CLI + painel HTML.
5. Modo IA opcional + README completo.
