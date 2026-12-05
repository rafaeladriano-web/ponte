# Projeto 15 — Micro-SaaS em uma noite (com Pix)

**Pasta:** `microsaas-pix/` · **Pilar:** Construir · **Tamanho:** 🔴

## Missão
Um comando que gera um SaaS de nicho pronto para cobrar: login, landing page, cobrança por Pix com confirmação automática e aviso opcional por WhatsApp. A pessoa só cuida da parte do negócio.

## Para quem
Devs iniciantes e intermediários que querem lançar um produto pequeno e cobrar de clientes brasileiros.

## Deve ter
1. **Gerador** `pnpm create microsaas-pix meu-app --modelo agenda-barbearia` que cria um app completo e independente.
2. **Stack do app gerado** (decida e justifique em "Decisões", com preferência por opções com plano gratuito e boa documentação): framework web full-stack em TypeScript, banco de dados, autenticação.
3. **Pagamentos por Pix** atrás de uma interface `ProvedorPagamento` (criar cobrança, consultar, webhook), com implementação para pelo menos um provedor brasileiro com modo sandbox (candidatos: Mercado Pago, Asaas; confira a documentação atual) e um provedor falso para testes.
4. **Webhook seguro:** validação de assinatura, idempotência (o mesmo evento não confirma duas vezes), registro de cada evento.
5. **3 modelos iniciais:** `agenda-barbearia` (horários e serviços), `encomendas-hortifruti` (catálogo, pedido, retirada/entrega), `caderno-fiado` (clientes, débitos, lembrete de pagamento).
6. Landing page simples e editável por um arquivo de configuração.
7. Aviso por WhatsApp opcional, pela API oficial, só para quem autorizou.
8. Guia de publicação passo a passo numa hospedagem com plano gratuito.

## Fora do escopo
- Emissão de nota fiscal, assinaturas recorrentes complexas, multi-empresa.

## Critérios de aceite sugeridos
- O app gerado de cada modelo passa no próprio `pnpm verificar` e sobe com `pnpm dev`.
- Fluxo completo de pagamento no sandbox (ou no provedor falso nos testes automatizados): criar cobrança → webhook → pedido marcado como pago.
- Webhook com assinatura inválida é rejeitado; webhook repetido não duplica a confirmação (testes).
- `.env.example` completo, com comentário explicando onde conseguir cada chave.

## Cuidados
- Nunca guarde dados de cartão; o Pix é processado pelo provedor.
- Deixe claro no README do app gerado que o dono do app é responsável por termos de uso, privacidade e obrigações fiscais; inclua modelos simples marcados para revisão por profissional.

## Fatias sugeridas
1. Decisões de stack + modelo base (login + landing).
2. `ProvedorPagamento` + provedor falso + webhook seguro.
3. Provedor real em sandbox.
4. Gerador de projeto + modelo `agenda-barbearia`.
5. Modelos `encomendas-hortifruti` e `caderno-fiado`.
6. WhatsApp opcional + guia de publicação.
