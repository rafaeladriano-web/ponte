# Projeto 19 — Kit Agência de Agentes de Bairro

**Pasta:** `kit-agencia-bairro/` · **Pilar:** Ganhar · **Roteiro:** Meses 2–3 · **Tamanho:** 🟡

## Missão
Tudo o que alguém precisa para vender e manter agentes de IA no WhatsApp para comércios do bairro (barbearia, padaria, hortifruti, salão, oficina): o agente configurável, o painel que prova o resultado para o dono e os materiais de venda.

## Para quem
Iniciantes que querem montar uma pequena agência de automação; donos de comércio que querem atendimento fora do horário.

## Antes de começar
Pergunte ao usuário se ele tem o código de um agente anterior (por exemplo, um agente de agendamento para barbearia) para aproveitar como base. Se tiver, leia antes de propor a arquitetura.

## Deve ter
1. **Agente configurado por um arquivo `negocio.yaml`:** nome, horários, serviços e preços, perguntas frequentes, tom de voz, regras ("nunca dar desconto", "encaminhar reclamações para o dono").
2. **Módulos ativáveis:** agenda (horários livres, marcar, remarcar, cancelar, lembrete), pedidos (catálogo e pedido para retirada/entrega), perguntas frequentes.
3. **Passagem para humano:** palavra-chave ou situação definida → avisa o dono e pausa o agente naquela conversa.
4. **API oficial do WhatsApp** (Cloud API da Meta), com modo simulador local para desenvolvimento e demonstração ao cliente.
5. **Painel de resultados para o dono:** mensagens respondidas, agendamentos/pedidos feitos, atendimentos fora do horário, tempo médio de resposta. Relatório mensal em PDF de uma página. É o que faz o cliente renovar.
6. **Materiais de venda** em `materiais/`: roteiro de abordagem presencial, demonstração de 5 minutos usando o simulador, tabela de preços sugerida (implantação + mensalidade) com explicação de custos, modelo de contrato simples marcado "revisar com advogado".
7. Guia de implantação: do zero ao agente funcionando para um cliente em uma tarde.

## Fora do escopo
- Pagamentos dentro do WhatsApp (pode integrar com o projeto 15 depois).

## Critérios de aceite sugeridos
- Três `negocio.yaml` de exemplo (barbearia, padaria, hortifruti) rodando no simulador.
- Agenda não permite dois agendamentos no mesmo horário (teste de concorrência).
- Passagem para humano pausa o agente e só volta quando o dono libera (teste).
- O painel bate com os eventos registrados (teste com dados simulados).
- Validação da assinatura do webhook (teste).

## Cuidados
- O agente se apresenta como assistente virtual. Nunca finge ser humano.
- Só responde a quem escreveu primeiro; lembretes apenas para quem marcou horário e aceitou receber.
- Os dados dos clientes do comércio pertencem ao comércio: explique no contrato modelo e no README como exportar e apagar.

## Fatias sugeridas
1. Leitura do código existente (se houver) + `negocio.yaml` + simulador + FAQ.
2. Módulo agenda.
3. Módulo pedidos + passagem para humano.
4. Painel + relatório mensal.
5. Integração com a Cloud API.
6. Materiais de venda + guia de implantação.
