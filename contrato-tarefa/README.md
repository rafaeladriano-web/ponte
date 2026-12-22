# contrato-tarefa

Acaba com o "terminei" sem prova: você e a IA combinam critérios verificáveis num `.contrato.yaml`, e um verificador (CLI e MCP) testa cada um de verdade, gerando um relatório ✅/❌ com evidência.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd contrato-tarefa`.
3. Rode `pnpm verificar` para checar tipos e testes.

## Usando pelo CLI

```bash
pnpm exec tsc -p tsconfig.json   # compila para dist/

node dist/cli.js criar meu-contrato.yaml      # assistente interativo, passo a passo
node dist/cli.js verificar meu-contrato.yaml  # pede confirmação antes de rodar comandos
node dist/cli.js verificar meu-contrato.yaml --sim  # pula a confirmação (automação/CI)
node dist/cli.js status                        # lê o último RELATORIO.md, sem rodar nada de novo
```

`contrato verificar` grava `RELATORIO.md` na pasta atual e sai com código `0` só quando **todos** os critérios passam — útil para travar um pipeline de CI até a tarefa estar de verdade pronta.

## Os 7 tipos de verificador

| Tipo | O que confere |
|---|---|
| `arquivo_existe` | Um caminho existe no disco |
| `contem_texto` | Um arquivo contém um texto específico |
| `json_campo` | Um campo (`"a.b.c"`) de um JSON tem o valor esperado |
| `numero_igual` | A saída (número) de um comando bate com um valor esperado, com tolerância |
| `comando` | Um comando roda, com código de saída e/ou texto na saída esperados, e timeout |
| `http` | Uma URL responde com o status e/ou texto esperado |
| `manual` | Pergunta algo para a pessoa (s/n) e registra a resposta |

Exemplo de `.contrato.yaml`:

```yaml
titulo: Meu projeto
criterios:
  - id: C1
    descricao: README existe
    verificador:
      tipo: arquivo_existe
      caminho: README.md
  - id: C2
    descricao: Os testes passam
    verificador:
      tipo: comando
      comando: pnpm test
      codigo_saida_esperado: 0
```

## Cuidado: execução de comandos

Os verificadores `comando` e `numero_igual` rodam processos de verdade no seu computador. Por padrão, `contrato verificar` **mostra o comando e pede confirmação** antes de cada um. Use `--sim` só quando confiar no `.contrato.yaml` (ex.: rodando no seu próprio CI) — isso pula a confirmação de todos os critérios daquela execução.

## Usando como servidor MCP (Claude Desktop ou Claude Code)

```json
{
  "mcpServers": {
    "contrato-tarefa": {
      "command": "node",
      "args": ["/caminho/completo/para/contrato-tarefa/dist/servidor-mcp.js"]
    }
  }
}
```

O servidor expõe 3 ferramentas:
- `contrato_criar` — recebe título e critérios já estruturados (quem usa é um agente, não uma pessoa digitando) e salva o `.contrato.yaml`.
- `contrato_verificar` — roda a verificação e devolve o resumo.
- `contrato_status` — lê o último relatório, sem rodar nada de novo.

## Limitações conhecidas

- Erros de **sintaxe** YAML apontam a linha exata. Erros de **estrutura** (campo errado ou faltando) aproximam a linha procurando a primeira ocorrência do nome do campo no texto — é uma heurística, não um mapeamento exato do arquivo.
- Timeout padrão de 60s por comando, configurável por critério (`timeout_segundos`).
- Sem interface gráfica e sem verificadores que dependem de navegador (ficam para uma versão futura).
