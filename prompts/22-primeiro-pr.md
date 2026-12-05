# Projeto 22 — Primeiro PR Guiado

**Pasta:** `primeiro-pr/` · **Pilar:** Entrar · **Tamanho:** 🟡

## Missão
Levar uma pessoa da primeira leitura de um repositório até o pull request aceito, com um guia que explica tudo no caminho. Contribuir com open source dá credibilidade, e credibilidade vira trabalho.

## Para quem
Iniciantes que nunca contribuíram com open source e têm medo de "fazer besteira".

## Deve ter
1. **Mapa do repositório:** `primeiro-pr mapear <url>` clona (ou usa uma pasta local) e gera `GUIA.md` com: o que o projeto faz, estrutura de pastas explicada, como instalar, como rodar os testes, onde fica o ponto de entrada, regras do `CONTRIBUTING.md` resumidas. Claude API opcional para as explicações; sem chave, um guia estrutural mais simples.
2. **Escolha da issue:** busca issues abertas com rótulos para iniciantes (API oficial do GitHub), sem PR vinculado e sem ninguém atribuído, e ordena por facilidade com sinais explicados.
3. **Plano passo a passo** para a issue escolhida: arquivos prováveis, o que entender antes, como testar a mudança.
4. **Checklist antes do PR:** testes passando, padrão de commit do projeto, branch própria, descrição clara.
5. **Rascunho da descrição do PR** e da mensagem de commit, no padrão do projeto.
6. **Roteiro de etiqueta:** como pedir para pegar uma issue, como responder a revisões, o que fazer se ninguém responder.

## Fora do escopo
- Abrir PR, comentar, pedir atribuição ou fazer push automaticamente. Tudo isso é feito pela pessoa, com os comandos prontos para ela copiar.

## Critérios de aceite sugeridos
- `mapear` em 3 repositórios pequenos de exemplo (em `fixtures/` ou clonados de uma lista fixa) gera um `GUIA.md` com todas as seções.
- Nenhuma função escreve no GitHub (só chamadas de leitura, verificadas por teste).
- Issues com PR vinculado ou com responsável não aparecem (teste com fixtures).
- O rascunho de commit segue o padrão detectado no histórico do repositório (teste com dois padrões diferentes).

## Cuidados
- Incentive a pessoa a ler o código e a issue de verdade, não só copiar a sugestão: o guia mostra o "porquê" de cada passo.
- Respeite o código de conduta de cada projeto; mostre-o resumido no guia.

## Fatias sugeridas
1. Clonagem + mapa estrutural (sem IA).
2. Busca e ordenação de issues.
3. Plano passo a passo + explicações por IA.
4. Checklist, rascunhos de PR e commit.
5. Roteiro de etiqueta + README.
