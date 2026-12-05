# Projeto 16 — Dados Públicos Mastigados

**Pasta:** `dados-publicos/` · **Pilar:** Construir · **Tamanho:** 🟡

## Missão
Transformar dados abertos brasileiros difíceis de usar em ferramentas simples: um servidor MCP para consultar e um sistema de alertas por assinatura, como "abriu uma licitação de hortifruti na sua cidade".

## Para quem
Pequenas empresas que vendem para o governo, contadores, jornalistas, devs que querem montar um serviço de alertas pago.

## Deve ter
1. **Conectores** para fontes públicas com API (confira a documentação atual de cada uma, limites e termos; registre os links em "Decisões"):
   - Consulta de CNPJ (dados abertos da Receita, diretamente ou por um serviço público que os disponibilize).
   - Licitações e contratos: Portal Nacional de Contratações Públicas (PNCP).
   - Diários oficiais municipais: API do projeto Querido Diário.
   - IBGE (municípios e dados básicos).
2. **Modelo normalizado** para cada tipo de dado, independente da fonte.
3. **Servidor MCP:** `buscar_cnpj`, `buscar_licitacoes(termo, uf, municipio, dias)`, `buscar_diario(termo, municipio, dias)`, `dados_municipio(nome)`.
4. **Alertas:** buscas salvas em SQLite, rodadas por agendamento, que enviam um resumo apenas com o que é novo (e-mail ou Telegram da própria pessoa).
5. **Cache e limite de requisições** por fonte.
6. CLI equivalente às ferramentas do MCP.

## Fora do escopo
- Painel web com contas de usuário e cobrança (é a versão hospedada, para depois).

## Critérios de aceite sugeridos
- Cada conector tem testes com respostas gravadas em `fixtures/` e um teste "ao vivo" opcional (desligado no CI).
- Um alerta rodado duas vezes não reenvia os mesmos itens (teste).
- Fonte fora do ar gera mensagem clara e não derruba as outras (teste).
- Ferramentas MCP listadas e respondendo num cliente de teste.

## Cuidados
- Dados de CNPJ podem incluir nomes de sócios: não crie funções de busca por pessoa física; a busca é por empresa.
- Respeite os limites das APIs públicas: são serviços mantidos com recurso público.

## Fatias sugeridas
1. Modelo normalizado + conector IBGE + cache.
2. Conector PNCP.
3. Conector Querido Diário.
4. Conector CNPJ.
5. Servidor MCP + CLI.
6. Alertas agendados.
