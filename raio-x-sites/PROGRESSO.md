# Progresso — Projeto 21: Raio-X de Sites

## Próximo passo
Projeto 21 (Raio-X de Sites) **entregue** — ver `RELATORIO-FINAL.md`, todos os 6 critérios ✅.

## Fatias
| # | Fatia | Status | Data |
|---|---|---|---|
| 1 | Lighthouse (desktop+mobile) + mobile-friendly + HTTPS + fixtures (C1) | ✅ | 2026-12-09 |
| 2 | Links quebrados (robots.txt + limite) + negócio local (C2) | ✅ | 2026-12-09 |
| 3 | Relatório HTML em linguagem simples (C3) | ✅ | 2026-12-10 |
| 4 | Proposta precificada + PDF (C4) | ✅ | 2026-12-10 |
| 5 | CLI + modo lote (C5, C6) | ✅ | 2026-12-10 |

## Decisões
- 2026-12-09 — Lighthouse roda com o Chrome já instalado na máquina via `chrome-launcher` (encontrado automaticamente), não baixa um Chromium extra — confirmado com um smoke test manual antes de construir em cima disso (Lei 3).
- 2026-12-09 — Modo desktop do Lighthouse: import direto de `lighthouse/core/config/desktop-config.js` (o pacote não tem `exports` restrito no `package.json`, então o subpath funciona) — conferido lendo o código-fonte instalado, não assumido de memória (Lei 4).
- 2026-12-09 — `linkinator` não tem opção nativa de profundidade máxima nem de respeitar `robots.txt` — escrevi a orquestração de profundidade e limite em `links.ts`, e um parser mínimo de `robots.txt` em `robots.ts` (só entende `User-agent: *` e `Disallow:`, documentado como limitação).
- 2026-12-09 — PDF via `puppeteer-core` (sem Chromium embutido) reaproveitando o mesmo Chrome local do Lighthouse — evita o download de ~300MB do `puppeteer` completo.
- 2026-12-09 — Checagens heurísticas (mobile, privacidade, negócio local) são regex simples sobre o HTML, não headless-browser — mais rápido e testável sem rede; só o Lighthouse e o PDF realmente abrem um Chrome.

## Pendências e [VERIFICAR]
- Parser de `robots.txt` não entende `Allow:` nem user-agents específicos (só `*`) — documentar no README como limitação.
- "Página web local simples" (segunda parte do item 4 do prompt) ficou fora do escopo desta versão — registrado no `CONTRATO.md`, "Fora do escopo".

## Diário
### 2026-12-09 — Fatias 1 e 2
- Feito: `src/servidor-fixtures.ts` (servidor HTTP estático mínimo só para testes), 5 fixtures em `fixtures/` (`site-bom`, `site-sem-mobile`, `site-link-quebrado` com `robots.txt`, `site-sem-contato`, `site-sem-privacidade`). `src/tipos.ts` (tipos compartilhados). `src/checagens.ts` (mobile-friendly, HTTPS, indício de privacidade, negócio local — tudo heurística de regex). `src/lighthouse.ts` (auditoria real desktop+mobile via `chrome-launcher`). `src/robots.ts` + `src/links.ts` (verificação de links quebrados, profundidade 2, limite de requisições, respeitando `robots.txt`).
- Verificação rodada: `pnpm --filter raio-x-sites verificar` → `tsc --noEmit` + `vitest run`, 4 arquivos de teste, 8 testes, todos passando (inclui 1 teste real contra o Lighthouse rodando de verdade, ~20s). `pnpm verificar` da raiz → exit 0 (skills-brasil 29 testes + raio-x-sites 8 testes).
- Problemas: `tsc --noEmit` pegou um erro real de tipos em `servidor-fixtures.ts` (`req.url?.split("?")[0]` pode ser `undefined` sob `noUncheckedIndexedAccess` — corrigido com `?? "/"`.

### 2026-12-09 — Fatia 3 (parcial, pausado aqui)
- Feito: `tipos.ts` ganhou `tempoCarregamentoSegundos` e `screenshot` em `ResultadoLighthouse`; `lighthouse.ts` agora extrai o Speed Index (`audits["speed-index"].numericValue`) e o screenshot final (`audits["final-screenshot"].details.data`) de cada auditoria, além das 4 notas.
- Verificação rodada: teste de `lighthouse.test.ts` estendido para confirmar os dois campos novos vêm preenchidos de verdade (não `null`, screenshot bate com `data:image/...`) — passou. `pnpm verificar` da raiz → exit 0 (29 + 8 testes).
- Problemas: nenhum.
- **Para a próxima sessão retomar exatamente daqui**: criar `src/relatorio.ts` (ver "Próximo passo" acima) e seus testes, depois seguir para a fatia 4 (proposta + PDF) e fatia 5 (CLI + lote). Nada commitado ainda além do que está descrito aqui é código real e testado — só falta o relatório, a proposta/PDF e o CLI.

### 2026-12-10 — Fatia 3 (concluída)
- Feito: `src/relatorio.ts` — `calcularNota()` (combina as 8 notas do Lighthouse com penalidades por mobile/HTTPS/privacidade/negócio local/links quebrados, sempre entre 0 e 10), `identificarProblemas()` (até 5, ordenados por gravidade, cada um com explicação em linguagem simples e todo termo técnico — HTTPS, Lighthouse, SEO, viewport — com explicação entre parênteses logo ao lado), `montarRelatorio()` e `gerarRelatorioHTML()` (documento HTML autocontido com nota, screenshot real do Lighthouse, problemas, comparação "hoje vs. se corrigido" estimada a partir do tempo de carregamento, e os números por trás do capô).
- Verificação rodada: `vitest run src/relatorio.test.ts` → 9 testes, incluindo um que varre o HTML gerado procurando cada termo técnico e conferindo que tem "(" nos 6 caracteres seguintes (prova objetiva do critério "nenhum termo técnico sem explicação ao lado", não só uma alegação). `pnpm --filter raio-x-sites verificar` (tsc + vitest) → 17 testes, exit 0. `pnpm verificar` da raiz → exit 0 (29 + 17 testes).
- Problemas: nenhum — passou na primeira tentativa.

### 2026-12-10 — Fatia 4
- Feito: `precos.yaml` (8 serviços, com aviso de que são preços de ponto de partida editáveis, não pesquisa de mercado — Lei 4). `src/proposta.ts` (`carregarPrecos` valida o YAML e dá erro claro se faltar campo; `gerarProposta` soma preço e prazo dos problemas com entrada correspondente, e não trava quando um problema não tem preço cadastrado — entra em `semPreco`). `src/pdf.ts` (`gerarPDF`, via `puppeteer-core` + `chrome-launcher.getChromePath()` — mesmo Chrome local do Lighthouse, sem baixar Chromium). `relatorio.ts` ganhou uma seção de proposta opcional em `gerarRelatorioHTML(relatorio, proposta?)`.
- Verificação rodada: `vitest run` → 5 testes novos (3 de proposta, 1 real de PDF que confere a assinatura binária `%PDF-` do arquivo gerado — não só que ele existe). `pnpm --filter raio-x-sites verificar` (tsc + vitest) → 22 testes, exit 0. `pnpm verificar` da raiz → exit 0 (29 + 22).
- Problemas: nenhum — passou de primeira, incluindo o PDF real gerado pelo Chrome local.

### 2026-12-10 — Fatia 5 (entrega do Projeto 21)
- Feito: `src/analisar.ts` (`analisarSite` — orquestra Lighthouse + fetch do HTML + verificação de links em paralelo, monta o relatório, carrega preços, gera HTML e PDF; `analisarLote` — roda vários sites em sequência, nunca em paralelo, com limite de requisições reduzido por padrão; `lerListaDeSites` — parser do arquivo de lista). `src/cli.ts` (comandos `analisar` e `lote`). `README.md` reescrito com pré-requisito (Chrome instalado), os 3 passos, modo lote e limitações.
- Verificação rodada: `vitest run` → 4 testes novos em `analisar.test.ts`, incluindo dois testes de ponta a ponta de verdade (1 site, depois 2 em lote) que rodam Lighthouse + links + HTML real — nada mockado. `pnpm --filter raio-x-sites verificar` (tsc + vitest) → 26 testes, exit 0. **Além disso, rodei o CLI manualmente** (critério C5 pede isso explicitamente): compilei com `tsc`, subi um servidor de fixture em segundo plano, rodei `node dist/cli.js analisar <url> --negocio "Padaria Manual"` de verdade, conferi que gerou `raio-x-padaria-manual.html` (16KB, com screenshot embutido) e `.pdf` (57KB, assinatura `%PDF-` válida), e li o HTML gerado linha por linha — a nota (8.1/10), o único problema real do ambiente de teste ("Site sem conexão segura", porque o servidor de fixture é HTTP puro) e a proposta (R$150, "Configurar certificado HTTPS") bateram exatamente com o esperado.
- Problemas: um erro real de tipos em `analisar.ts` — passar `{ limiteRequisicoes: undefined }` para `verificarLinks` não é permitido com `exactOptionalPropertyTypes: true` (é diferente de simplesmente omitir a propriedade) — corrigido só passando a chave quando o valor realmente existe.
- Arquivos de teste manual (`raio-x-padaria-manual.html/pdf`, pasta `dist/`, servidor em segundo plano) foram todos apagados/parados depois — não fazem parte do repositório.
