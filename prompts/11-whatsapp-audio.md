# Projeto 11 — IA por Áudio no WhatsApp

**Pasta:** `whatsapp-audio/` · **Pilar:** Entrar · **Tamanho:** 🟡

## Missão
Levar a IA para quem nunca vai abrir um site de IA: o feirante, a avó, o MEI na correria. A pessoa manda um áudio, o bot entende, confirma em voz o que entendeu e responde em áudio simples.

## Para quem
Pessoas com pouca familiaridade digital ou pouco tempo para digitar.

## Deve ter
1. **Integração pela API oficial do WhatsApp (WhatsApp Business Platform / Cloud API da Meta).** Confira a documentação atual de webhooks, mídia e envio de áudio. Nada de bibliotecas não oficiais que automatizam o WhatsApp Web.
2. **Fluxo:**
   1. Recebe o áudio → transcreve (escolha entre API de transcrição e opção local, registre em "Decisões").
   2. Reescreve como pedido estruturado.
   3. Confirma em áudio curto: "Entendi que você quer X. É isso?" (a pessoa responde sim/não por áudio ou texto).
   4. Gera a resposta com a Claude API em linguagem simples (frases curtas, sem jargão).
   5. Converte em áudio e envia, junto com o texto.
3. **Primeira mensagem** explica em linguagem simples o que é o serviço, que é uma IA, e o que acontece com os áudios (LGPD). A pessoa precisa aceitar.
4. **Limites de custo:** máximo de mensagens por pessoa por dia, configurável.
5. **Modo simulador local:** um endpoint e uma página simples que imitam o WhatsApp, para desenvolver e testar sem conta Meta.
6. Áudios apagados após o processamento; o histórico guarda só o texto, por um prazo configurável.

## Fora do escopo
- Grupos, pagamentos dentro do bot, envio de mensagens não solicitadas.

## Critérios de aceite sugeridos
- Fluxo completo funcionando no simulador com 3 áudios de exemplo gravados para os testes (sem dados de pessoas reais).
- A validação da assinatura do webhook rejeita requisições falsas (teste).
- Ninguém recebe resposta antes de aceitar a mensagem inicial (teste).
- O limite diário bloqueia a mensagem seguinte com aviso educado (teste).
- Áudio não existe mais em disco depois do processamento (teste).

## Cuidados
- Nunca dê respostas médicas, jurídicas ou financeiras definitivas: use o Roteador de Risco (projeto 04) se disponível, ou uma lista mínima de temas que geram aviso.
- O bot só responde a quem escreveu primeiro. Nenhum envio em massa.

## Fatias sugeridas
1. Simulador local + fluxo texto→texto.
2. Transcrição de áudio.
3. Confirmação + resposta em áudio.
4. Consentimento, limites e apagamento.
5. Integração real com a Cloud API + guia de configuração passo a passo.
