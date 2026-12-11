# Relatório de entrega — Projeto 21: Raio-X de Sites

## Resultado em uma frase
Um CLI que analisa o site de um comércio como visitante comum (Lighthouse real, links quebrados, itens de negócio local) e entrega, em minutos, um relatório HTML/PDF em linguagem simples com nota, problemas e proposta já precificada — testado de ponta a ponta, não só nos componentes isolados.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Auditoria Lighthouse + mobile + HTTPS contra fixtures | ✅ | `lighthouse.test.ts`, `checagens.test.ts` — 1 teste real (~20s) rodando o Lighthouse de verdade contra o Chrome local |
| C2 | Links quebrados (robots.txt + limite) + negócio local | ✅ | `links.test.ts`, `robots.test.ts` — fixture com link quebrado e `robots.txt` restritivo |
| C3 | Relatório HTML em linguagem simples | ✅ | `relatorio.test.ts` — teste que varre o HTML procurando cada termo técnico e confere "(" logo depois |
| C4 | Proposta precificada + PDF sem erro | ✅ | `proposta.test.ts`, `pdf.test.ts` — PDF real gerado, assinatura binária `%PDF-` conferida |
| C5 | CLI funciona de ponta a ponta | ✅ | `analisar.test.ts` (automatizado) **+ rodado manualmente** (compilado com `tsc`, executado contra uma fixture real, HTML e PDF conferidos linha por linha) |
| C6 | Modo lote | ✅ | `analisar.test.ts` — 2 fixtures reais analisadas em sequência, cada uma com seu próprio relatório |

## Saída da verificação

```
$ pnpm --filter raio-x-sites verificar
$ tsc --noEmit -p tsconfig.json && vitest run
 Test Files  8 passed (8)
      Tests  26 passed (26)
   Duration  58.53s

$ pnpm verificar  (raiz, as duas suítes)
skills-brasil: 29 testes passando
raio-x-sites: 26 testes passando
# exit code 0
```

Rodada manual do CLI (fora da suíte automatizada, exatamente como o critério C5 pede):
```
$ node dist/cli.js analisar http://127.0.0.1:PORTA/index.html --negocio "Padaria Manual"
Analisando http://127.0.0.1:PORTA/index.html...
Nota: 8.1/10
Relatório HTML: .../raio-x-padaria-manual.html
Relatório PDF: .../raio-x-padaria-manual.pdf
```
HTML conferido linha por linha: nota, screenshot real embutido, o único problema esperado nesse ambiente ("Site sem conexão segura", já que o servidor de teste é HTTP puro) e a proposta certa (R$150, "Configurar certificado HTTPS") — tudo bateu.

## Limitações conhecidas
- Parser de `robots.txt` só entende `User-agent: *` e `Disallow:`.
- Itens de privacidade são indício para conversa, nunca um parecer jurídico de LGPD.
- Preços em `precos.yaml` são ponto de partida editável, não pesquisa de mercado.
- "Página web local simples" (parte do item 4 do prompt original) ficou fora do escopo desta entrega — o CLI e o modo lote já cobrem o uso principal, registrado desde o `CONTRATO.md`.
- Depende de Chrome instalado na máquina (diferente dos outros projetos da Ponte até agora, que eram 100% offline).

## [VERIFICAR] em aberto
- Nenhum valor fiscal ou legal usado neste projeto (diferente do `skills-brasil`) — nada pendente de confirmação externa.

## Próximo passo sugerido
Escolher o próximo projeto do roadmap (Meses 2–3: `19-kit-agencia-bairro` ou `01-treinador-pedidos`) e repetir o fluxo de 7 fases.
