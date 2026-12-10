# Catálogo de skills

Gerado automaticamente por `pnpm --filter skills-brasil catalogo` a partir do frontmatter de cada `SKILL.md`. Não edite à mão — edite a skill e rode o comando de novo.

| Skill | Descrição |
|---|---|
| [`mei-rotina`](skills/mei-rotina/SKILL.md) | Checklist mensal e anual do MEI (DAS, declaração anual DASN-Simei, acompanhamento do limite de faturamento) com uma calculadora de quanto do limite anual já foi usado e projeção simples do faturamento do ano. Use quando o usuário mencionar "MEI", "DAS", "limite do MEI", "declaração anual do MEI" ou "DASN-Simei". Todos os valores fiscais vêm marcados [VERIFICAR] com a fonte — não substitui um contador. |
| [`nfe-leitor`](skills/nfe-leitor/SKILL.md) | Lê um ou mais arquivos XML de Nota Fiscal Eletrônica (NF-e, modelo 55, com ou sem o envelope nfeProc), gera um resumo legível (emitente, destinatário, itens, impostos) e um CSV com uma linha por item. Use quando o usuário mencionar "nota fiscal", "NF-e", "XML de nota", ou pedir para ler, resumir ou exportar notas fiscais eletrônicas brasileiras para CSV. Funciona totalmente offline. |
| [`pix-conciliacao`](skills/pix-conciliacao/SKILL.md) | Cruza um extrato bancário (CSV ou OFX) com uma lista de vendas (CSV) e aponta o que bateu, o que ainda falta receber e quais entradas parecem duplicadas (pagamento em dobro para a mesma venda). Use quando o usuário mencionar "conciliação", "bater extrato", "conferir Pix", "extrato bancário x vendas", ou pedir para cruzar pagamentos recebidos com uma lista de pedidos/vendas. Tolerância de valor e de data configuráveis. Funciona totalmente offline. |
