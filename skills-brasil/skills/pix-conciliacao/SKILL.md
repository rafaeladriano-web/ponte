---
name: pix-conciliacao
description: Cruza um extrato bancário (CSV ou OFX) com uma lista de vendas (CSV) e aponta o que bateu, o que ainda falta receber e quais entradas parecem duplicadas (pagamento em dobro para a mesma venda). Use quando o usuário mencionar "conciliação", "bater extrato", "conferir Pix", "extrato bancário x vendas", ou pedir para cruzar pagamentos recebidos com uma lista de pedidos/vendas. Tolerância de valor e de data configuráveis. Funciona totalmente offline.
---

# Pix Conciliação

Cruza o extrato do banco com a lista de vendas e separa em três grupos: bateram, faltando, duplicados.

## Como usar

```bash
node scripts/conciliar.mjs --extrato extrato.csv --vendas vendas.csv [--tolerancia-valor 0.05] [--tolerancia-dias 1]
```

- `--extrato` aceita `.csv` ou `.ofx` (detectado pela extensão do arquivo).
- `--tolerancia-valor` (padrão `0.01`): diferença máxima de valor, em reais, ainda considerada "igual" (cobre arredondamento de taxas).
- `--tolerancia-dias` (padrão `0`): diferença máxima de dias entre a data da venda e a data do pagamento.

Formato esperado do CSV de vendas: colunas `id, data, valor, descricao` (nomes flexíveis — `venda`/`pedido` também valem para `id`). Formato do CSV de extrato: `data, valor, descricao` (`date`/`amount`/`historico`/`memo` também são aceitos).

Para usar a lógica num script próprio:

```js
import { parseExtratoCSV, parseVendasCSV, conciliar, gerarRelatorio } from "./scripts/conciliar.mjs";

const resultado = conciliar(parseExtratoCSV(textoExtrato), parseVendasCSV(textoVendas), {
  toleranciaValor: 0.05,
  toleranciaDias: 1,
});
console.log(gerarRelatorio(resultado));
```

## Como a conciliação decide

1. Para cada entrada do extrato, procura uma venda ainda não usada cujo valor e data fiquem dentro da tolerância.
2. Se achar, marca como **bateu** e consome essa venda (não serve pra outra entrada).
3. Se não achar nenhuma venda livre, mas existir uma venda **já usada** que bateria com essa entrada — é provavelmente um pagamento em **duplicidade**.
4. No final, toda venda que não foi consumida por nenhuma entrada do extrato entra em **faltando**.

## Limitações conhecidas

- Entradas do extrato que não batem com nenhuma venda e também não são duplicatas (ex.: uma tarifa do banco, um estorno) não aparecem em nenhuma das três listas — esta skill cobre só os três grupos pedidos, não um relatório completo do extrato.
- O parser de OFX cobre o formato de transações mais comum (`<STMTTRN>`) dos bancos brasileiros; não cobre todos os campos opcionais da especificação OFX.
- Não substitui a conferência de um contador para fins fiscais.

## Exemplos

Veja `exemplos/`: `vendas.csv`, `extrato.csv` (com uma duplicata proposital) e `extrato.ofx` — todos fictícios.
