# Projeto 04 — Roteador de Risco

**Pasta:** `roteador-risco/` · **Pilar:** Confiar · **Tamanho:** 🟢

## Missão
Avisar a pessoa quando a pergunta cai numa área em que a IA costuma errar ou em que o erro custa caro, e dizer quem consultar. Exemplo: "Isto é ICMS estadual. Regras mudam por estado e por ano; confira com um contador antes de agir."

## Para quem
Qualquer pessoa usando IA para assuntos com consequência real: dinheiro, saúde, lei, segurança.

## Deve ter
1. **Dataset aberto** `dados/categorias.json`: `id`, `nome`, `por_que_e_arriscado`, `sinais` (palavras e expressões), `exemplos`, `aviso` (texto curto e simples) e `quem_consultar`.
2. **15 categorias iniciais**, por exemplo: tributos estaduais (ICMS), tributos federais e MEI, trabalhista, previdência, contratos, saúde e medicamentos, investimentos, fatos recentes e notícias, preços atuais, datas e prazos, cálculos financeiros, segurança elétrica e de obra, dados pessoais (LGPD), código que vai para produção, segurança da informação.
3. **Classificador** em duas camadas: palavras e regex (sem dependências, offline) + camada opcional por embeddings ou Claude API.
4. **CLI:** `risco "pergunta"` → categorias detectadas, nível (baixo, médio, alto) e aviso.
5. **Hook para Claude Code** que, ao enviar um pedido, acrescenta o aviso quando há risco. Consulte a documentação oficial atual de hooks do Claude Code antes de escrever (Lei 4).
6. **Guia de contribuição** para a comunidade propor categorias e exemplos por PR, com validador automático do JSON.

## Fora do escopo
- Responder a pergunta. O roteador só avisa.

## Critérios de aceite sugeridos
- 100 perguntas rotuladas em `fixtures/` (60 com risco, 40 sem). Relate precisão e cobertura reais da camada offline.
- Classificação offline em menos de 50 ms por pergunta (teste de desempenho simples).
- O validador recusa categorias sem `aviso` ou sem `quem_consultar`.
- O hook funciona num projeto de exemplo; registre a saída real no relatório.

## Cuidados
- Os avisos não são conselho profissional e não podem soar alarmistas. Linguagem simples e calma.
- Evite falsos positivos irritantes: prefira avisar menos e com precisão.

## Fatias sugeridas
1. Schema + 15 categorias + validador.
2. Classificador offline + fixtures + métricas.
3. CLI.
4. Hook do Claude Code.
5. Camada opcional por IA + guia de contribuição.
