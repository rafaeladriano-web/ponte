---
name: mei-rotina
description: Checklist mensal e anual do MEI (DAS, declaração anual DASN-Simei, acompanhamento do limite de faturamento) com uma calculadora de quanto do limite anual já foi usado e projeção simples do faturamento do ano. Use quando o usuário mencionar "MEI", "DAS", "limite do MEI", "declaração anual do MEI" ou "DASN-Simei". Todos os valores fiscais vêm marcados [VERIFICAR] com a fonte — não substitui um contador.
---

# MEI Rotina

Checklist mensal e anual do MEI, mais uma calculadora de quanto do limite de faturamento anual já foi usado.

**Esta skill não substitui um contador.** Valores de imposto e prazos legais mudam; tudo aqui está marcado `[VERIFICAR]` com a fonte usada e a data em que foi conferida — confira o valor vigente antes de decidir qualquer coisa com base nele.

## Como usar

```bash
node scripts/mei.mjs <faturamento-acumulado-no-ano>
```

Exemplo: `node scripts/mei.mjs 40000` (faturamento fictício, você substitui pelo seu número real).

Para usar a lógica num script próprio:

```js
import { calcularLimiteUsado, proximoVencimentoDAS, proximoPrazoDASNSimei, gerarRelatorio } from "./scripts/mei.mjs";

const limite = calcularLimiteUsado(40000);
console.log(gerarRelatorio(40000));
```

## Valores usados (2026) — `[VERIFICAR]` antes de confiar

| Valor | Usado aqui | Fonte conferida em 2026-12-09 |
|---|---|---|
| Limite de faturamento anual | R$ 81.000 | Nota oficial da Receita Federal (gov.br), maio/2026: https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/microempreendedor-individual-mei-tem-ate-31-de-maio-para-entregar-declaracao-anual |
| Tolerância de 20% sobre o limite | 20% | Regra geral do Simples Nacional — **confirme se ainda vigente** antes de usar |
| DAS — Comércio/Indústria | R$ 82,05/mês | Agregadores contábeis (não é fonte .gov.br direta) — **confirme no App MEI ou Portal do Simples Nacional** |
| DAS — Serviços | R$ 86,05/mês | idem — **[VERIFICAR]** |
| DAS — Comércio e Serviços | R$ 87,05/mês | idem — **[VERIFICAR]** |
| Prazo da DASN-Simei (declaração anual) | 31 de maio | Mesma nota oficial da Receita Federal acima |

Esses valores ficam só em `scripts/mei.mjs` (constante `VALORES_MEI_2026`), num lugar só, para facilitar a atualização quando o valor do ano mudar.

## O que a calculadora faz

- `calcularLimiteUsado(faturamento)`: percentual já usado do limite anual, quanto ainda cabe, se já passou do limite normal e se já passou até da tolerância de 20%.
- `projetarFaturamentoAnual(faturamento, mesesDecorridos)`: projeção linear simples (não é previsão real) — útil para avisar cedo se o ritmo atual vai estourar o limite.
- `proximoVencimentoDAS(data)` e `proximoPrazoDASNSimei(data)`: próximos prazos a partir de uma data de referência.

## Limitações conhecidas

- A projeção de faturamento é uma média linear simples — não considera sazonalidade.
- O dia de vencimento do DAS não é ajustado para fins de semana/feriado (fica marcado `[VERIFICAR]` no texto do checklist).
- Não sabe se você já passou para outro regime tributário — assume que você ainda é MEI.
