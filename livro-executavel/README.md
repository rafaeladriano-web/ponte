# livro-executavel

Um curso de 7 dias onde cada lição é um desafio corrigido com a sua tarefa real — não um exercício genérico. Do mesmo conteúdo saem o site, o ebook e roteiros de vídeo.

> **Status desta versão:** só a Lição 1 está escrita, de propósito — ela serve de amostra do tom e do formato antes de escrever as outras 6 (ver `CONTRATO.md`, "Escopo desta entrega"). Toda a infraestrutura (validador, avaliador, CLI) já está pronta e testada pras 7.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd livro-executavel`.
3. Rode `pnpm verificar` para checar tipos e testes.

## Usando o avaliador

```bash
pnpm exec tsc -p tsconfig.json   # compila para dist/
node dist/cli.js avaliar --licao 1 minha-resposta.md
```

Sem `ANTHROPIC_API_KEY` configurada (o padrão agora), o avaliador mostra a rubrica da lição como checklist de autoavaliação — ele não dá nota sozinho nesse modo, porque julgar se um texto cumpre um critério é tarefa de compreensão de linguagem, não de regra offline. Sua resposta não é lida nem enviada a lugar nenhum nesse modo.

## Formato de uma lição

Cada lição mora em `licoes/NN-nome/` com dois arquivos:

- **`licao.md`**: explicação curta (até 1.200 palavras), em português simples, com exemplos do dia a dia (comércio, MEI, conteúdo, estudo). Termina sempre apontando pro desafio.
- **`desafio.yaml`**: `objetivo`, `instrucoes`, `rubrica` (3 a 5 critérios, cada um com `criterio`, `descricao` e `peso` — os pesos somam 100), `exemplo_resposta_fraca` e `exemplo_resposta_forte`.

## As 7 lições do curso (1 escrita, 6 planejadas)

1. ✅ O que a IA faz bem e onde ela erra
2. ⬜ Anatomia de um bom pedido
3. ⬜ Contexto e exemplos
4. ⬜ Iterar e corrigir sem recomeçar
5. ⬜ Verificar antes de usar (recibos e riscos)
6. ⬜ Automatizar: skills e MCP sem medo
7. ⬜ Projeto final: algo que gera valor ou renda

## Limitações conhecidas

- Modo IA do avaliador (nota automática comparando com a rubrica) ainda não implementado — precisa de `ANTHROPIC_API_KEY` pra testar de verdade antes de escrever o código (ver `CONTRATO.md`).
- Site estático, build do ebook (PDF/EPUB) e roteiros de vídeo dependem das 7 lições estarem completas — fica para depois da Lição 1 ser revisada.
- Nenhuma promessa de ganho financeiro garantido em nenhuma lição — fala em habilidades e resultados possíveis.
