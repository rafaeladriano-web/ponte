# Projeto 03 — Recibos: cada afirmação com comprovante

**Pasta:** `recibos/` · **Pilar:** Confiar · **Tamanho:** 🔴

## Missão
Separar uma resposta de IA em afirmações individuais e dar a cada uma um "recibo": 🟢 comprovada (com link e trecho curto da fonte), 🟡 provável, 🔴 sem fonte encontrada. A pessoa passa a ver **onde** confiar e **onde** conferir.

## Para quem
Quem usa IA para pesquisa, estudo, conteúdo ou decisões e não tem tempo de checar tudo.

## Deve ter
1. **Biblioteca** `recibos` com o pipeline: extrair afirmações → buscar fontes → ler as páginas → julgar se a fonte sustenta a afirmação → classificar.
2. **Busca plugável:** interface `ProvedorBusca` com pelo menos um provedor real (escolha um com API oficial e plano gratuito; confira os termos e registre em "Decisões") e um provedor falso para testes.
3. **CLI:** `recibos checar arquivo.md` → relatório HTML com cada frase grifada na cor do seu recibo; ao passar o mouse, mostra fonte e trecho.
4. **Custo visível:** o relatório informa quantas chamadas de API foram feitas e uma estimativa de custo.
5. **Cache local** de páginas e julgamentos, para não pagar duas vezes pela mesma checagem.
6. Fatia final: **extensão Chrome (Manifest V3)** que grifa as respostas no navegador, usando a biblioteca por meio de um servidor local.

## Requisito
Precisa de chave da Claude API e de um provedor de busca. Diga isso no topo do README.

## Fora do escopo
- Checagem de imagens, áudio ou vídeo.

## Critérios de aceite sugeridos
- Um conjunto de 30 afirmações com gabarito (10 verdadeiras com fonte fácil, 10 falsas, 10 ambíguas) em `fixtures/`. Rode e **relate a taxa real de acerto**, sem ajustar o gabarito.
- Nenhum trecho citado passa de 25 palavras (teste).
- Toda afirmação 🟢 tem URL e trecho; toda 🔴 explica o que foi buscado.
- Segunda execução do mesmo arquivo usa o cache (teste conta as chamadas).

## Cuidados
- Direitos autorais: trechos curtos, sempre com link. Nunca guarde páginas inteiras no relatório.
- 🟢 quer dizer "uma fonte sustenta", não "é verdade absoluta". Explique isso no README e no rodapé do relatório.
- Prefira fontes primárias (órgãos oficiais, artigos científicos, documentação) e mostre o domínio de cada fonte.

## Fatias sugeridas
1. Extração de afirmações + testes.
2. Provedor de busca + leitura de página + cache.
3. Julgamento e classificação + benchmark com o gabarito.
4. Relatório HTML + contador de custo.
5. Extensão Chrome.
