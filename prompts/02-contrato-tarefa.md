# Projeto 02 — Contrato de Tarefa

**Pasta:** `contrato-tarefa/` · **Pilar:** Confiar · **Tamanho:** 🟡

## Missão
Acabar com o "terminei" sem prova. Antes de uma tarefa longa, a pessoa e a IA combinam critérios verificáveis num arquivo. No fim, um verificador testa cada critério e gera um relatório ✅/❌. Este projeto transforma a Lei 2 e a Lei 3 da Metodologia Ponte numa ferramenta que qualquer pessoa pode usar.

## Para quem
Quem delega tarefas para agentes de IA (Claude Code e outros) e quer saber se o resultado está realmente pronto.

## Deve ter
1. **Formato `.contrato.yaml`** com JSON Schema publicado: `titulo`, `criterios[]` com `id`, `descricao` e `verificador`.
2. **Verificadores plugáveis**, cada um num arquivo:
   - `comando` (roda um comando, confere código de saída e/ou texto na saída, com timeout)
   - `arquivo_existe`, `contem_texto`, `json_campo` (valor de um campo num JSON)
   - `http` (status e/ou texto de uma URL)
   - `numero_igual` (compara dois números com tolerância)
   - `manual` (pergunta à pessoa e registra a resposta)
3. **CLI:** `contrato criar` (assistente interativo), `contrato verificar` (gera `RELATORIO.md`; código de saída 0 só se tudo estiver ✅) e `contrato status`.
4. **Servidor MCP:** `contrato_criar`, `contrato_verificar`, `contrato_status`, para o agente verificar o próprio trabalho.
5. **Dogfooding:** o próprio `CONTRATO.md` deste projeto tem um `.contrato.yaml` equivalente que passa em `contrato verificar`.

## Fora do escopo
- Interface gráfica. Verificadores que exigem navegador (ficam para depois).

## Critérios de aceite sugeridos
- Cada verificador tem teste de sucesso e de falha.
- O verificador `comando` mostra o comando e pede confirmação antes de rodar, a menos que se passe `--sim`; teste cobre os dois caminhos.
- Timeout padrão de 60 s, configurável; teste com um comando que trava.
- Um `.contrato.yaml` inválido gera erro em português indicando a linha e o campo.
- O relatório traz, para cada critério, a evidência (trecho da saída, limitado a 40 linhas).

## Cuidados
- Execução de comandos é perigosa: nunca rode nada sem mostrar antes, a não ser que a pessoa tenha passado `--sim`.
- Nunca reporte ✅ quando o verificador der erro interno; isso é ❌ com o motivo.

## Fatias sugeridas
1. Schema + parser + mensagens de erro.
2. Verificadores `arquivo_existe`, `contem_texto`, `json_campo`, `numero_igual`.
3. Verificador `comando` com confirmação e timeout + relatório.
4. `http`, `manual` e o assistente `contrato criar`.
5. Servidor MCP + dogfooding + README.
