# Projeto 08 — Skills Brasil

**Pasta:** `skills-brasil/` · **Pilar:** Construir · **Roteiro:** Mês 1 · **Tamanho:** 🟢 por skill

## Missão
Uma coleção aberta de skills (pastas com `SKILL.md` + scripts) para a realidade brasileira, que quase não existe no ecossistema de IA: nota fiscal, Pix, MEI, ICMS, Hotmart, Correios, LGPD. É o projeto que mais deve atrair estrelas e contribuições.

## Para quem
MEIs, pequenos comerciantes, contadores, afiliados e devs que atendem negócios brasileiros.

## Antes de começar
Leia a documentação oficial atual sobre o formato de Agent Skills (`SKILL.md` com frontmatter `name` e `description`, scripts e arquivos de referência) e siga exatamente o formato. Registre o link usado em "Decisões".

## Deve ter (3 skills iniciais)
1. **`nfe-leitor`**: lê XML de NF-e (uma ou várias), gera um resumo legível e um CSV (emitente, destinatário, itens, valores, impostos destacados). Script determinístico, sem IA, com testes usando XMLs de exemplo **fictícios** (nunca notas reais de pessoas).
2. **`pix-conciliacao`**: cruza o extrato do banco (CSV ou OFX) com uma lista de vendas e aponta o que bateu, o que falta e o que está duplicado. Tolerância de valor e de data configuráveis.
3. **`mei-rotina`**: checklist mensal e anual do MEI (DAS, declaração anual, acompanhamento do limite de faturamento) com uma calculadora de quanto do limite já foi usado. Todos os valores e prazos marcados com `[VERIFICAR]` e link para a fonte oficial do governo, com a data da conferência.

Para cada skill: `SKILL.md`, `scripts/`, `exemplos/` (entrada e saída), testes, `README.md` com "Comece em 3 passos" e um aviso de que não substitui contador.

## Deve ter (coleção)
- `CATALOGO.md` gerado automaticamente a partir dos frontmatters.
- Validador que confere formato, presença de exemplos e testes em cada skill (roda no CI).
- `COMO-CRIAR-UMA-SKILL.md` para a comunidade, com um modelo pronto.
- Backlog em issues: `icms-defesa-roteiro`, `hotmart-funil`, `correios-frete`, `lgpd-checklist`, `boleto-leitor`, `simples-nacional-calculo`.

## Fora do escopo
- Emitir notas fiscais ou movimentar dinheiro. As skills só leem, organizam e calculam.

## Critérios de aceite sugeridos
- Os scripts das 3 skills rodam offline e passam nos testes com os dados de exemplo.
- O validador acusa uma skill sem `description` ou sem exemplos (teste com uma skill quebrada de propósito).
- `CATALOGO.md` é regenerado pelo script e bate com as skills existentes.
- Cada skill foi testada carregada num agente real; registre o resultado no relatório.

## Cuidados
- Dados fiscais são sensíveis: nenhum dado real em `exemplos/`; os scripts não enviam nada para a internet.
- Regras fiscais mudam: datas de conferência visíveis em cada valor.

## Fatias sugeridas
1. Estrutura da coleção + validador + modelo.
2. `nfe-leitor`.
3. `pix-conciliacao`.
4. `mei-rotina`.
5. Catálogo + guia de contribuição + issues do backlog.
