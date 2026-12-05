# Projeto 12 — Galeria Antes × Depois

**Pasta:** `galeria/` · **Pilar:** Aprender · **Tamanho:** 🟢

## Missão
Um acervo pesquisável em português de pedidos reais: a versão fraca, a versão forte, os dois resultados lado a lado e o porquê da diferença. Aprender vendo, não lendo teoria.

## Para quem
Iniciantes em IA e quem ensina IA para outras pessoas.

## Deve ter
1. **Formato de exemplo** em `exemplos/<categoria>/<slug>.md` com frontmatter: `titulo`, `categoria`, `nivel`, `modelo_usado`, `data`, `autor`, e seções fixas: Pedido fraco · Resultado fraco · Pedido forte · Resultado forte · Por que funcionou (3 a 5 itens).
2. **20 exemplos iniciais**, em categorias como: marketing e redes sociais, atendimento ao cliente, planilhas, código, estudo, documentos simples, vendas, organização pessoal. Os resultados devem ser **gerados de verdade** (com o modelo e a data registrados), não inventados.
3. **Site estático** com busca, filtro por categoria e nível, e visualização lado a lado.
4. **Validador** rodando no CI para PRs: frontmatter completo, todas as seções presentes, sem dados pessoais óbvios (e-mail, telefone, CPF).
5. `COMO-CONTRIBUIR.md` com modelo pronto.

## Fora do escopo
- Avaliação automática de qualidade dos exemplos enviados.

## Critérios de aceite sugeridos
- Os 20 exemplos passam no validador.
- Um exemplo com seção faltando ou com CPF falha no validador (teste).
- O site gera sem erro e a busca encontra um exemplo pelo título e pelo conteúdo.

## Cuidados
- Sem exemplos que envolvam pessoas reais identificáveis ou marcas em situação negativa.
- Rotule claramente que os resultados variam entre modelos e datas.

## Fatias sugeridas
1. Formato + validador + 3 exemplos.
2. Site com listagem e visualização lado a lado.
3. Busca e filtros.
4. Os 17 exemplos restantes + guia de contribuição.
