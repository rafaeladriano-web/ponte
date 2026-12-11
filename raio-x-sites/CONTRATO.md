# Contrato — Projeto 21: Raio-X de Sites

**Versão:** 1 · **Data:** 2026-12-09 · **Status:** aprovado (autorização geral do Rafael: "siga em frente faça todos")

## Objetivo em uma frase
Analisar o site de um comércio local (só como visitante, nada invasivo) e gerar um relatório em linguagem simples com os 5 problemas mais importantes e uma proposta de correção já precificada.

## Para quem
Freelancers e iniciantes que querem vender serviço de site para negócios locais — a análise é a prova de valor antes de pedir qualquer coisa.

## Decisões de implementação (Lei 1 — registradas, não perguntadas por serem técnicas e baratas de mudar depois)
- **Auditoria real com Lighthouse** (`lighthouse@13.8.0` + `chrome-launcher@1.2.3`, versões confirmadas no npm — Lei 4), usando o Chrome **já instalado** nesta máquina (`C:\Program Files\Google\Chrome\Application\chrome.exe`) — evita baixar um Chromium extra (Puppeteer completo baixaria ~300MB).
- **Links quebrados**: `linkinator@8.1.0` (já suporta `robots.txt`, profundidade e concorrência configuráveis) em vez de um crawler feito à mão — menos código, mais testado.
- **PDF do relatório**: `puppeteer-core@26.1.0` (sem Chromium embutido) apontando para o mesmo Chrome local, só para converter o HTML do relatório em PDF — não para rodar a auditoria em si (isso é o Lighthouse).
- **Preços**: `js-yaml@5.6.0` para ler `precos.yaml`.
- Cada site fictício em `fixtures/` é servido por um servidor HTTP estático mínimo (Node puro, sem framework) só durante os testes.

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | Auditoria Lighthouse + mobile + HTTPS rodando contra sites locais fictícios | `vitest run` contra `fixtures/` (um bom, quatro com problema) | ✅ |
| C2 | Verificador de links respeita `robots.txt` e limite de requisições; itens de negócio local (telefone/WhatsApp clicável, endereço, horário, mapa) detectados | Testes com fixtures contendo link quebrado e `robots.txt` restritivo | ✅ |
| C3 | Relatório HTML em linguagem simples (nota 0-10, 5 problemas, sem termo técnico sem explicação) | Teste com lista de termos técnicos proibidos sem explicação ao lado | ✅ |
| C4 | Proposta precificada a partir de `precos.yaml` + PDF gerado sem erro | Teste de soma + teste gerando PDF de verdade e conferindo que o arquivo existe e não está vazio | ✅ |
| C5 | CLI `raio-x analisar <url> --negocio "Nome"` funciona de ponta a ponta contra uma fixture local | Rodado manualmente, saída conferida | ✅ |
| C6 | Modo lote (lista de sites próprios) | Teste com lista de 2+ URLs fictícias | ✅ |

## Fora do escopo desta versão
- Página web local (item 4 do prompt, segunda parte — "depois, uma página web local simples"): fica para uma versão futura: o CLI e o modo lote já entregam o valor central. Registrado aqui para não ser esquecido, não para ser ignorado.
- Qualquer teste invasivo (varredura de portas, busca de vulnerabilidade, login, força bruta) — nunca.
- Envio de e-mail ou mensagem para o comerciante — sempre manual, pela pessoa.

## Riscos e cuidados
- Linguagem do relatório: fatos, impacto, solução — nunca alarmismo para vender.
- Itens de LGPD são indícios para conversa, nunca acusação ou parecer jurídico.
- Lighthouse depende de um Chrome instalado na máquina de quem roda — documentado no README como pré-requisito (diferente das outras skills/projetos até agora, que eram 100% offline sem pré-requisito externo).

## Aprovação
- [x] Usuário aprovou em 2026-12-09 (autorização geral, registrado acima)
