#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { XMLParser } from "fast-xml-parser";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  parseTagValue: false,
  parseAttributeValue: false,
});

function paraLista(valor) {
  if (valor === undefined || valor === null) return [];
  return Array.isArray(valor) ? valor : [valor];
}

function numero(valor) {
  if (valor === undefined || valor === null || valor === "") return 0;
  const n = Number(valor);
  return Number.isNaN(n) ? 0 : n;
}

/**
 * Lê o XML de uma NF-e (com ou sem o envelope <nfeProc>) e devolve os dados
 * estruturados: emitente, destinatário, itens e totais.
 */
export function lerNFe(xml) {
  const raiz = parser.parse(xml);
  const nfe = raiz.nfeProc?.NFe ?? raiz.NFe;
  if (!nfe) {
    throw new Error(
      "XML não parece ser uma NF-e: faltou a tag <NFe> (direta ou dentro de <nfeProc>).",
    );
  }
  const infNFe = nfe.infNFe;
  if (!infNFe) {
    throw new Error("XML não parece ser uma NF-e: faltou a tag <infNFe>.");
  }

  const chave = (infNFe["@_Id"] ?? "").replace(/^NFe/, "");

  const emit = infNFe.emit ?? {};
  const emitente = {
    documento: emit.CNPJ ?? emit.CPF ?? "",
    nome: emit.xNome ?? "",
  };

  const dest = infNFe.dest ?? {};
  const destinatario = {
    documento: dest.CNPJ ?? dest.CPF ?? "",
    nome: dest.xNome ?? "",
  };

  const itens = paraLista(infNFe.det).map((det) => {
    const prod = det.prod ?? {};
    return {
      item: numero(det["@_nItem"]),
      codigo: prod.cProd ?? "",
      descricao: prod.xProd ?? "",
      ncm: prod.NCM ?? "",
      cfop: prod.CFOP ?? "",
      unidade: prod.uCom ?? "",
      quantidade: numero(prod.qCom),
      valorUnitario: numero(prod.vUnCom),
      valorTotal: numero(prod.vProd),
    };
  });

  const icmsTot = infNFe.total?.ICMSTot ?? {};
  const totais = {
    valorProdutos: numero(icmsTot.vProd),
    icms: numero(icmsTot.vICMS),
    ipi: numero(icmsTot.vIPI),
    pis: numero(icmsTot.vPIS),
    cofins: numero(icmsTot.vCOFINS),
    valorNota: numero(icmsTot.vNF),
  };

  return { chave, emitente, destinatario, itens, totais };
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Gera um resumo em texto, legível por humanos, de uma NF-e já lida com lerNFe(). */
export function gerarResumo(nfe) {
  const linhas = [
    `Nota: ${nfe.chave || "(chave não identificada)"}`,
    `Emitente: ${nfe.emitente.nome} (${nfe.emitente.documento})`,
    `Destinatário: ${nfe.destinatario.nome} (${nfe.destinatario.documento})`,
    `Itens (${nfe.itens.length}):`,
  ];
  for (const item of nfe.itens) {
    linhas.push(
      `  ${item.item}. ${item.descricao} — ${item.quantidade} ${item.unidade} x ${formatarMoeda(item.valorUnitario)} = ${formatarMoeda(item.valorTotal)} (NCM ${item.ncm}, CFOP ${item.cfop})`,
    );
  }
  linhas.push(
    `Total dos produtos: ${formatarMoeda(nfe.totais.valorProdutos)}`,
    `ICMS destacado: ${formatarMoeda(nfe.totais.icms)} · PIS: ${formatarMoeda(nfe.totais.pis)} · COFINS: ${formatarMoeda(nfe.totais.cofins)}${nfe.totais.ipi ? ` · IPI: ${formatarMoeda(nfe.totais.ipi)}` : ""}`,
    `Valor total da nota: ${formatarMoeda(nfe.totais.valorNota)}`,
  );
  return linhas.join("\n");
}

const CABECALHO_CSV = [
  "chave",
  "emitente_documento",
  "emitente_nome",
  "destinatario_documento",
  "destinatario_nome",
  "item",
  "descricao",
  "ncm",
  "cfop",
  "quantidade",
  "valor_unitario",
  "valor_total_item",
  "icms_total_nota",
  "pis_total_nota",
  "cofins_total_nota",
  "valor_total_nota",
];

function escaparCSV(valor) {
  const texto = String(valor ?? "");
  return /[",\n]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto;
}

/** Gera um CSV (uma linha por item) a partir de uma lista de NF-e já lidas com lerNFe(). */
export function gerarCSV(nfeList) {
  const linhas = [CABECALHO_CSV.join(",")];
  for (const nfe of nfeList) {
    for (const item of nfe.itens) {
      linhas.push(
        [
          nfe.chave,
          nfe.emitente.documento,
          nfe.emitente.nome,
          nfe.destinatario.documento,
          nfe.destinatario.nome,
          item.item,
          item.descricao,
          item.ncm,
          item.cfop,
          item.quantidade,
          item.valorUnitario,
          item.valorTotal,
          nfe.totais.icms,
          nfe.totais.pis,
          nfe.totais.cofins,
          nfe.totais.valorNota,
        ]
          .map(escaparCSV)
          .join(","),
      );
    }
  }
  return linhas.join("\n");
}

function main() {
  const argumentos = process.argv.slice(2);
  const indiceCsv = argumentos.indexOf("--csv");
  const caminhoCsv = indiceCsv === -1 ? null : argumentos[indiceCsv + 1];
  const arquivos = argumentos.filter(
    (a, i) => a !== "--csv" && i !== indiceCsv + 1,
  );

  if (arquivos.length === 0) {
    console.error(
      "Uso: node scripts/ler-nfe.mjs <arquivo1.xml> [arquivo2.xml ...] [--csv saida.csv]\nExemplo: node scripts/ler-nfe.mjs exemplos/nota-exemplo-1.xml",
    );
    process.exit(1);
  }

  const notas = [];
  for (const caminho of arquivos) {
    let xml;
    try {
      xml = readFileSync(caminho, "utf8");
    } catch {
      console.error(
        `Não consegui abrir o arquivo "${caminho}". Confira se o caminho está certo.`,
      );
      process.exit(1);
    }
    try {
      notas.push(lerNFe(xml));
    } catch (e) {
      console.error(`Erro lendo "${caminho}": ${e.message}`);
      process.exit(1);
    }
  }

  for (const nota of notas) {
    console.log(gerarResumo(nota));
    console.log("");
  }

  if (caminhoCsv) {
    writeFileSync(caminhoCsv, gerarCSV(notas));
    console.log(`CSV salvo em ${caminhoCsv}`);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
