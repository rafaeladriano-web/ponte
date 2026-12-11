# raio-x-sites

Analisa o site de um comércio local (só como visitante — nada invasivo) e gera um relatório em HTML/PDF, em linguagem simples, com nota de 0 a 10, os principais problemas e uma proposta de correção já precificada.

## Pré-requisito

Precisa do **Google Chrome instalado** na máquina (a auditoria usa o Lighthouse, que roda num Chrome local — não baixa nenhum navegador extra).

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd raio-x-sites` e rode `pnpm exec tsc -p tsconfig.json` para compilar.
3. Rode `node dist/cli.js analisar https://exemplo.com.br --negocio "Padaria do Zé"`.

Isso gera `raio-x-padaria-do-ze.html` e `raio-x-padaria-do-ze.pdf` na pasta atual.

## Modo lote

Para analisar vários sites seus (ex.: clientes que você acompanha):

```bash
node dist/cli.js lote lista-de-sites.txt
```

Cada linha do arquivo: `https://site.com.br,Nome do negócio` (ou só a URL, sem vírgula). Linhas começando com `#` são ignoradas. O lote roda um site de cada vez (nunca em paralelo) e com um limite de requisições mais baixo por site, para não sobrecarregar nada.

## O que é analisado

- Desempenho, acessibilidade, SEO e boas práticas (Lighthouse, desktop e mobile).
- Se o site tem a tag de viewport (adaptado para celular).
- Se usa HTTPS.
- Indício de política de privacidade/cookies (heurística simples — não é parecer jurídico sobre LGPD).
- Links quebrados até 2 níveis de profundidade, respeitando `robots.txt` e um limite de requisições.
- Itens básicos de negócio local: telefone/WhatsApp clicável, endereço, horário, mapa.

## Preços da proposta

Editáveis em [`precos.yaml`](precos.yaml) — são preços de ponto de partida, não uma pesquisa de mercado.

## Limitações conhecidas

- O parser de `robots.txt` só entende `User-agent: *` e `Disallow:` (não entende `Allow:` nem regras por user-agent específico).
- Itens de privacidade são indícios para conversa com o dono do site, nunca uma análise jurídica de LGPD.
- Não faz nenhum teste invasivo (sem varredura de portas, sem busca de vulnerabilidade, sem tentativa de login).
- A "página web local simples" mencionada no prompt original ficou fora desta versão — o CLI e o modo lote já cobrem o uso principal.
