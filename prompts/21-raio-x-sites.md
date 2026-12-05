# Projeto 21 — Raio-X de Sites

**Pasta:** `raio-x-sites/` · **Pilar:** Ganhar · **Roteiro:** Mês 1 · **Tamanho:** 🟡

## Missão
Analisar o site de um comércio e gerar um relatório visual, em linguagem de leigo, com os problemas encontrados e uma proposta de correção já com preço. O iniciante entrega valor **antes** de pedir qualquer coisa, e isso vira cliente.

## Para quem
Freelancers e iniciantes que querem vender serviços de site para negócios locais.

## Deve ter
1. **Análise somente passiva**, como um visitante comum veria o site:
   - Desempenho, acessibilidade, SEO e boas práticas com Lighthouse (confira o pacote e a forma de uso atual).
   - Versão para celular.
   - HTTPS e certificado válido.
   - Presença de política de privacidade e aviso de cookies (verificação heurística, rotulada como "indício", não parecer jurídico sobre LGPD).
   - Links quebrados até 2 níveis de profundidade, com limite de requisições e respeitando o `robots.txt`.
   - Itens básicos de negócio local: telefone/WhatsApp clicável, endereço, horário, mapa.
2. **Relatório HTML e PDF** para o dono do negócio: nota geral de 0 a 10, os 5 problemas mais importantes explicados em uma frase cada ("seu site demora 8 segundos para abrir no celular; muita gente desiste antes"), capturas de tela e comparação antes/depois estimada.
3. **Proposta precificada** gerada a partir de `precos.yaml` editável (cada problema → serviço → preço), com total e prazo.
4. **CLI:** `raio-x analisar https://site.com.br --negocio "Padaria do Zé"`. Depois: uma página web local simples com o mesmo fluxo.
5. Modo lote para os **próprios** sites que a pessoa quer acompanhar (lista local), com limite baixo de requisições.

## Fora do escopo
- Qualquer teste invasivo: varredura de portas, busca de vulnerabilidades, tentativas de login, força bruta.
- Envio de e-mails ou mensagens. O contato com o comerciante é feito pela pessoa, de forma individual.

## Critérios de aceite sugeridos
- 5 sites de exemplo servidos localmente em `fixtures/` (um bom, quatro com problemas diferentes) geram os relatórios esperados (snapshots).
- O verificador de links respeita `robots.txt` e o limite de requisições (testes).
- O relatório usa linguagem simples: nenhum termo técnico sem explicação ao lado (checagem por lista de termos).
- A proposta soma corretamente a partir de `precos.yaml` (testes).
- PDF gerado sem erro.

## Cuidados
- Nada de alarmismo para vender ("seu site vai ser hackeado"). Fatos, impacto e solução.
- Itens de LGPD são indícios para conversa, não acusação nem parecer.

## Fatias sugeridas
1. Lighthouse + celular + HTTPS + fixtures locais.
2. Links quebrados com `robots.txt` e limite + itens de negócio local.
3. Relatório HTML em linguagem simples.
4. Proposta precificada + PDF.
5. Página web local + modo lote.
