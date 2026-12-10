---
name: nfe-leitor
description: Lê um ou mais arquivos XML de Nota Fiscal Eletrônica (NF-e, modelo 55, com ou sem o envelope nfeProc), gera um resumo legível (emitente, destinatário, itens, impostos) e um CSV com uma linha por item. Use quando o usuário mencionar "nota fiscal", "NF-e", "XML de nota", ou pedir para ler, resumir ou exportar notas fiscais eletrônicas brasileiras para CSV. Funciona totalmente offline.
---

# NF-e Leitor

Lê XML de NF-e e devolve um resumo em texto e um CSV — sem enviar nada para a internet, sem depender de nenhuma API paga.

## Como usar

```bash
node scripts/ler-nfe.mjs <arquivo1.xml> [arquivo2.xml ...] [--csv saida.csv]
```

- Sem `--csv`, só imprime o resumo de cada nota no terminal.
- Com `--csv saida.csv`, também gera um CSV com uma linha por item (chave da nota, emitente, destinatário, dados do item, totais de impostos da nota).
- Aceita tanto o XML "cru" da NF-e (`<NFe>` na raiz) quanto o XML com o envelope de autorização (`<nfeProc><NFe>...`).

Para usar a lógica num script próprio:

```js
import { lerNFe, gerarResumo, gerarCSV } from "./scripts/ler-nfe.mjs";

const nfe = lerNFe(xmlComoTexto);
console.log(gerarResumo(nfe));
```

## O que ele lê

- **Emitente e destinatário**: CNPJ/CPF e nome.
- **Itens**: código, descrição, NCM, CFOP, quantidade, valor unitário, valor total.
- **Totais da nota**: valor dos produtos, ICMS, PIS, COFINS, IPI e valor total da nota.

## Limitações conhecidas

- Cobre os campos mais comuns do XML de NF-e (modelo 55, layout 4.00) — não lê todos os regimes especiais de tributação (ex.: ICMS-ST detalhado, substituição tributária por item, NF-e de devolução/complementar com regras próprias).
- Não valida assinatura digital nem consulta a situação da nota na SEFAZ — ele só lê o conteúdo do arquivo XML que você já tem.
- Não substitui a análise de um contador para fins fiscais.

## Exemplos

Veja `exemplos/` — dois XMLs fictícios (nenhum dado real de pessoa ou empresa): um com dois itens e envelope `nfeProc`, outro com um único item e sem envelope.
