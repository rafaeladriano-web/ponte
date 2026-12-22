# Contrato — Projeto 03: Recibos

**Versão:** 1 · **Data:** 2026-12-22 · **Status:** aprovado parcialmente — ver "Bloqueado por chaves" abaixo

## Objetivo em uma frase
Separar uma resposta de IA em afirmações e dar a cada uma um "recibo" (🟢 comprovada / 🟡 provável / 🔴 sem fonte), pra pessoa ver onde confiar e onde conferir.

## Para quem
Quem usa IA pra pesquisa, estudo, conteúdo ou decisões e não tem tempo de checar tudo.

## Bloqueado por chaves (Lei 1 — decisão registrada com o Rafael)
Este projeto, diferente dos anteriores (01, 02), **não é 100% offline por natureza**: o prompt original pede um provedor de busca real com API oficial e a API da Claude pra julgar se uma fonte sustenta uma afirmação. O Rafael não tinha essas chaves prontas nesta sessão e pediu pra eu seguir com a parte offline primeiro ("pode seguir no offline").

Por isso, **esta entrega cobre as Fatias 1 a 4 com implementações que funcionam de verdade sem nenhuma chave** (extração por heurística, provedor de busca falso pra teste, leitura real de página via HTTP, cache local, julgamento por sobreposição de palavras-chave). As duas peças que exigem conta/chave de terceiro ficam registradas como pendência, não como ❌:
- **Provedor de busca real** (ex.: Brave Search ou Tavily) — precisa de conta e chave que só o Rafael pode criar.
- **Julgador com a API da Claude** — precisa de `ANTHROPIC_API_KEY`.
- **Fatia 5 (extensão Chrome)** — depende da pipeline real (busca + julgamento por IA) pra fazer sentido demonstrar; fica para quando as chaves existirem.

## Decisões de implementação (Lei 1)
- **Extração de afirmações**: heurística offline (divide em frases, descarta saudações/perguntas/frases muito curtas) — não é IA. Dá pra trocar por um extrator baseado em Claude depois, mas aí sim precisa da chave pra eu conseguir provar que funciona (Lei 3 — não escrevo código de IA que não consigo rodar e verificar de verdade).
- **Julgamento**: interface `Julgador` plugável, com `JulgadorPalavrasChave` (offline: mede sobreposição de palavras entre a afirmação e o trecho da fonte) como implementação padrão disponível agora. `JulgadorClaude` fica como interface definida mas não implementada, aguardando a chave.
- **Busca**: interface `ProvedorBusca` plugável, com `ProvedorBuscaFalso` (fixo, para teste) implementado. Provedor real (Brave/Tavily) não implementado ainda — mesma razão.
- **Leitura de página**: `lerPagina(url)` usa `fetch` nativo + remoção simples de tags HTML — isso **não depende de nenhuma chave**, só de rede, e é testável de verdade contra um servidor HTTP local de teste.
- **Cache**: `node:sqlite` (mesmo padrão do `treinador-pedidos`), chave = hash da URL (páginas) ou hash de afirmação+trecho (julgamentos).
- **Contador de custo**: conta chamadas ao `ProvedorBusca` e ao `Julgador` — funciona com qualquer implementação (falsa ou real), então já fica pronto pra quando as reais existirem.

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | Extrator de afirmações descarta saudações/perguntas e separa frases factuais | Teste com texto de exemplo | ✅ |
| C2 | `ProvedorBusca` é plugável; `ProvedorBuscaFalso` funciona nos testes | Teste usando o pipeline inteiro com o provedor falso | ✅ |
| C3 | `lerPagina` busca uma URL de verdade e extrai texto (sem tags HTML) | Teste contra servidor HTTP local | ✅ |
| C4 | Nenhum trecho citado passa de 25 palavras | Teste dedicado | ✅ |
| C5 | Toda afirmação 🟢 tem URL e trecho; toda 🔴 explica o que foi buscado | Teste conferindo os campos por classificação | ✅ |
| C6 | Cache evita repetir a mesma leitura de página ou julgamento numa segunda execução | Teste contando chamadas ao provedor/julgador | ✅ |
| C7 | Relatório HTML grifa cada frase na cor do recibo, com tooltip (fonte + trecho) | Teste conferindo cor e atributos no HTML gerado | ✅ |
| C8 | Relatório mostra quantas chamadas de API foram feitas e uma estimativa de custo | Teste dedicado | ✅ |
| C9 | `recibos checar arquivo.md` funciona de ponta a ponta (modo heurístico, sem chaves) | Rodado manualmente, saída conferida | ✅ |
| C10 *(bloqueado)* | Benchmark real com as 30 afirmações do prompt original, taxa de acerto relatada sem ajustar o gabarito | Precisa de busca real + Claude — fica pendente até o Rafael fornecer as chaves | 🔒 pendente de chave |
| C11 *(bloqueado)* | Extensão Chrome (Manifest V3) | Depende da pipeline real | 🔒 pendente de chave |

Legenda: ⬜ pendente · ✅ comprovado (com evidência) · ❌ não cumprido (com motivo) · 🔒 bloqueado por dependência externa (registrado, não é falha)

## Fora do escopo desta versão
- Checagem de imagens, áudio ou vídeo (já fora de escopo no prompt original).
- C10 e C11 (ver "Bloqueado por chaves").

## Riscos e cuidados
- Direitos autorais: trechos citados sempre ≤25 palavras, nunca a página inteira guardada no relatório (só no cache local da própria pessoa).
- 🟢 quer dizer "uma fonte sustenta", não "é verdade absoluta" — isso é explicado no README e no rodapé do relatório.
- O `JulgadorPalavrasChave` (heurístico) é deliberadamente mais fraco que um julgador com IA — é um ponto de partida honesto, não uma promessa de precisão alta. Documentado no README.

## Aprovação
- [x] Usuário aprovou em 2026-12-22 (seguir com a parte offline; chaves ficam para depois)
