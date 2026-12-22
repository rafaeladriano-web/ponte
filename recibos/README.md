# recibos

Separa uma resposta de IA em afirmações e dá a cada uma um "recibo" — 🟢 comprovada, 🟡 provável, 🔴 sem fonte encontrada — pra você ver onde confiar e onde conferir.

> **Status desta versão:** o pipeline inteiro funciona offline, sem nenhuma chave (extração, cache, relatório). As duas peças que dependem de serviço externo — um provedor de busca real e um julgador com a API da Claude — ainda não estão implementadas, porque exigem contas/chaves que só você pode criar. Enquanto isso, o `recibos checar` roda com um julgador heurístico (sobreposição de palavras-chave) e, sem um provedor de busca real configurado, toda afirmação sai 🔴. Ver "Próximos passos" no fim.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd recibos`.
3. Rode `pnpm verificar` para checar tipos e testes.

## Usando pelo CLI

```bash
pnpm exec tsc -p tsconfig.json   # compila para dist/
node dist/cli.js checar meu-documento.md
```

Gera `meu-documento.recibos.html` — abra no navegador pra ver cada frase grifada na cor do seu recibo (passe o mouse pra ver a fonte e o trecho).

## Como a pipeline funciona

```
texto → extrair afirmações → buscar fontes → ler a página → julgar → classificar (🟢/🟡/🔴)
```

- **Extração** (`extrator.ts`): heurística offline — separa frases e descarta saudações, perguntas e frases curtas demais. Não é IA.
- **Busca** (`busca.ts`): interface `ProvedorBusca` plugável. Hoje só existe `ProvedorBuscaFalso` (fixo, para testes). Um provedor real (Brave Search ou Tavily, ambos com API oficial e plano gratuito) pode ser plugado depois sem mudar o resto da pipeline.
- **Leitura de página** (`pagina.ts`): busca a URL de verdade com `fetch` e extrai o texto, sem tags HTML. Isso já funciona de verdade, sem chave nenhuma — só depende de rede.
- **Julgamento** (`julgador.ts`): interface `Julgador` plugável. Hoje só existe `JulgadorPalavrasChave` (offline: mede quantas palavras da afirmação aparecem no trecho da fonte). Um julgador com a API da Claude é mais preciso, mas ainda não foi implementado (ver "Próximos passos").
- **Cache** (`cache.ts`): `node:sqlite` local, guarda páginas lidas e julgamentos já feitos — a segunda checagem do mesmo texto não paga de novo pela mesma leitura ou julgamento.
- **Relatório** (`relatorio.ts`): HTML autocontido, sem internet, com contador de chamadas de API e estimativa de custo.

## Cuidado com direitos autorais

Nenhum trecho citado passa de 25 palavras, e a página inteira nunca aparece no relatório — só no seu cache local, pra evitar reler. Toda afirmação 🟢/🟡 mostra o domínio da fonte e tem um link pra página original.

**Importante:** 🟢 significa que **uma fonte sustenta** a afirmação — não que ela é uma verdade absoluta. Prefira sempre fontes primárias (órgãos oficiais, documentação, artigos científicos) e desconfie de uma afirmação 🟢 sustentada por uma única fonte de baixa qualidade.

## Próximos passos (pendentes de chave)

Pra usar a pipeline real, com busca de verdade e julgamento por IA:

1. **Provedor de busca**: crie uma conta no [Brave Search API](https://brave.com/search/api/) (2.000 buscas grátis/mês) ou no [Tavily](https://tavily.com/) e implemente `ProvedorBusca` chamando a API escolhida.
2. **Julgador com IA**: defina `ANTHROPIC_API_KEY` e implemente `Julgador` chamando a API da Claude pra decidir se o trecho sustenta a afirmação.
3. Com os dois no lugar, rode o benchmark de 30 afirmações (10 verdadeiras, 10 falsas, 10 ambíguas) e relate a taxa de acerto real — sem ajustar o gabarito.
4. Só depois disso a extensão Chrome (Manifest V3) faz sentido — ela usa a mesma pipeline por trás de um servidor local.
