# treinador-pedidos

Um servidor MCP (e um CLI) que avalia um pedido para IA, mostra o que falta com no máximo 2 perguntas, sugere uma reescrita e acompanha sua evolução ao longo do tempo — tudo 100% offline, sem rede e sem chave de API.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd treinador-pedidos`.
3. Rode `pnpm verificar` para checar tipos e testes.

## Usando pelo CLI

```bash
pnpm exec tsc -p tsconfig.json   # compila para dist/
node dist/cli.js avaliar "escreva um resumo do projeto para o cliente"
node dist/cli.js padrao
node dist/cli.js painel meu-painel.html
```

- `avaliar "texto"` — devolve a nota (0–100), o que está faltando e uma versão reescrita sugerida (que você decide se usa ou não).
- `padrao` — mostra as 3 lacunas que mais se repetem nos seus pedidos, com uma dica pra cada uma.
- `painel [caminho.html]` — gera um HTML autocontido (sem internet, sem script externo) com o gráfico da sua evolução. Se não passar o caminho, salva como `painel-treinador.html` na pasta atual.

## Usando como servidor MCP (Claude Desktop ou Claude Code)

Adicione ao seu arquivo de configuração MCP:

```json
{
  "mcpServers": {
    "treinador-pedidos": {
      "command": "node",
      "args": ["/caminho/completo/para/treinador-pedidos/dist/servidor-mcp.js"]
    }
  }
}
```

O servidor expõe 3 ferramentas: `avaliar_pedido`, `meu_padrao` e `registrar_resultado`.

## Onde fica o seu histórico (e como apagar)

O histórico de avaliações é salvo localmente, num banco SQLite, na pasta de dados do seu usuário:

- **Windows:** `%APPDATA%\treinador-pedidos\historico.sqlite`
- **macOS:** `~/Library/Application Support/treinador-pedidos/historico.sqlite`
- **Linux:** `~/.local/share/treinador-pedidos/historico.sqlite` (ou `$XDG_DATA_HOME`, se configurado)

Nada sai da sua máquina. Pra apagar todo o histórico, basta apagar esse arquivo — o servidor cria um novo vazio na próxima vez que for usado.

## Como os critérios funcionam

A avaliação é feita por heurística de palavras-chave (não é IA, é transparente e editável) em `criterios.yaml`. Cada um dos 5 critérios (objetivo, contexto, público, formato, restrições) vale até 20 pontos. Edite as listas de marcadores desse arquivo pra ajustar a sensibilidade.

## Limitações conhecidas

- É heurística de palavras-chave, não entendimento real de linguagem — pedidos bem escritos mas com vocabulário fora das listas de `criterios.yaml` podem receber nota mais baixa do que mereceriam.
- Sem acentuação correta, algumas marcações deixam de bater (ex.: "ate" não conta como "até ").
