# Projeto 10 — Caixa-Preta das Sessões

**Pasta:** `caixa-preta/` · **Pilar:** Aprender · **Tamanho:** 🟡

## Missão
Mostrar, numa linha do tempo, o que aconteceu numa sessão com um agente de IA: o que ele fez, onde travou, quanto consumiu e onde a pessoa precisou corrigir. No fim, um "pós-morte" com lições para pedir melhor da próxima vez. Ferramentas de observabilidade existem para desenvolvedores; esta é para o usuário comum.

## Para quem
Quem usa Claude Code (e depois outros agentes) e quer entender por que uma sessão deu certo ou errado.

## Deve ter
1. **Leitor de sessões do Claude Code.** Descubra onde e em que formato as sessões ficam guardadas consultando a documentação e inspecionando arquivos reais na máquina do usuário (com permissão). **Não presuma** o formato; documente o que encontrou e trate versões diferentes com cuidado.
2. **Modelo interno neutro** (`Evento`: tipo, horário, ferramenta, entrada resumida, resultado, erro, tokens se houver), para aceitar outros agentes no futuro.
3. **Métricas:** duração, chamadas de ferramenta, erros, repetições da mesma ação, correções da pessoa ("não, não é isso"), tokens quando disponíveis.
4. **Relatório HTML autocontido** com linha do tempo clicável, filtros e destaque dos momentos de erro e de correção.
5. **Pós-morte** em Markdown: 3 a 5 lições objetivas (heurísticas no modo offline; opcional Claude API para lições mais ricas).
6. CLI: `caixa-preta listar`, `caixa-preta abrir <sessao>`, `caixa-preta posmortem <sessao>`.

## Fora do escopo
- Coletar sessões de outras pessoas, enviar dados para servidor.

## Critérios de aceite sugeridos
- 3 sessões de exemplo **anonimizadas** em `fixtures/`, cada uma gerando relatório sem erro.
- Repetições e correções detectadas em uma sessão de teste montada para isso.
- Um arquivo de sessão em formato desconhecido gera uma mensagem clara, não um erro técnico.
- O HTML abre sem internet.

## Cuidados
- Sessões podem conter segredos e dados pessoais: antes de gerar o relatório, mascare padrões de chaves, tokens, e-mails e CPFs (testes para cada padrão).
- Somente leitura: nunca altere os arquivos originais das sessões.

## Fatias sugeridas
1. Investigação do formato + modelo `Evento` + leitor.
2. Mascaramento de dados sensíveis.
3. Métricas.
4. Relatório HTML.
5. Pós-morte.
