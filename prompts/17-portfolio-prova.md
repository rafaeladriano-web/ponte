# Projeto 17 — Portfólio que Prova

**Pasta:** `portfolio-prova/` · **Pilar:** Ganhar · **Tamanho:** 🟡

## Missão
Gerar um portfólio verificável a partir do trabalho real da pessoa: estudos de caso com números que têm link para a fonte. Conta muito mais que um currículo para conseguir freela ou emprego.

## Para quem
Devs iniciantes e intermediários, freelancers.

## Deve ter
1. **Análise de repositórios públicos** de um usuário do GitHub (API oficial, token opcional): linguagens, commits, testes existentes, estrelas, README, se tem demo publicada, data da última atividade.
2. **Seleção dos melhores** por sinais explicados (não por "achismo" da IA), com a pessoa podendo incluir ou excluir.
3. **Estudo de caso por projeto** (Claude API opcional para redigir; sem chave, um modelo preenchível): problema, solução, stack, decisões, resultado em números.
4. **Selo de verificação:** cada número no portfólio tem um link para onde pode ser conferido (página do repositório, arquivo de testes, histórico de commits).
5. **Site estático** gerado, com tema limpo e editável, pronto para publicar numa hospedagem gratuita (guia incluído). A ferramenta **não publica** sozinha.
6. Exportação também em PDF de uma página, para anexar em propostas.

## Fora do escopo
- Repositórios privados. Integração com LinkedIn.

## Critérios de aceite sugeridos
- **Nenhum número sem fonte:** teste que percorre o HTML gerado e falha se achar uma métrica sem link.
- Com respostas de API gravadas em `fixtures/`, o portfólio gerado bate com um snapshot de referência.
- Sem chave de IA, o fluxo completo funciona com o modelo preenchível.
- O PDF de uma página é gerado sem erro.

## Cuidados
- A IA nunca inventa resultados, clientes ou métricas. Se a informação não estiver no repositório, o campo fica para a pessoa preencher, marcado como "informado pelo autor".

## Fatias sugeridas
1. Cliente GitHub + análise + fixtures.
2. Seleção com sinais + escolha manual.
3. Estudos de caso (modelo + IA opcional).
4. Site estático + selo de verificação.
5. PDF de uma página + guia de publicação.
