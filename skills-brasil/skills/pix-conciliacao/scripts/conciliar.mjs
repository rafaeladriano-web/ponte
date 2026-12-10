#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

function normalizarCabecalho(cabecalho) {
  return cabecalho.trim().toLowerCase();
}

function paraNumero(valorTexto) {
  if (valorTexto === undefined || valorTexto === null) return 0;
  const texto = String(valorTexto).trim();
  // Aceita tanto "1234.56" quanto o formato brasileiro "1.234,56" / "1234,56".
  const normalizado = texto.includes(",")
    ? texto.replaceAll(".", "").replace(",", ".")
    : texto;
  const n = Number(normalizado);
  return Number.isNaN(n) ? 0 : n;
}

function paraData(valorTexto) {
  const texto = String(valorTexto).trim();
  // Aceita YYYY-MM-DD ou DD/MM/YYYY.
  const isoMatch = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return new Date(Date.UTC(+isoMatch[1], +isoMatch[2] - 1, +isoMatch[3]));
  }
  const brMatch = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (brMatch) {
    return new Date(Date.UTC(+brMatch[3], +brMatch[2] - 1, +brMatch[1]));
  }
  throw new Error(
    `Data "${texto}" não reconhecida — use AAAA-MM-DD ou DD/MM/AAAA.`,
  );
}

function detectarSeparador(primeiraLinha) {
  return primeiraLinha.includes(";") ? ";" : ",";
}

function dividirLinhaCSV(linha, separador) {
  // Suporte simples a campos entre aspas contendo o separador.
  const campos = [];
  let atual = "";
  let dentroAspas = false;
  for (let i = 0; i < linha.length; i++) {
    const c = linha[i];
    if (c === '"') {
      dentroAspas = !dentroAspas;
    } else if (c === separador && !dentroAspas) {
      campos.push(atual);
      atual = "";
    } else {
      atual += c;
    }
  }
  campos.push(atual);
  return campos.map((c) => c.trim().replace(/^"|"$/g, ""));
}

function lerCSVGenerico(texto, colunasEsperadas) {
  const linhas = texto.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (linhas.length === 0) return [];
  const separador = detectarSeparador(linhas[0]);
  const cabecalho = dividirLinhaCSV(linhas[0], separador).map(
    normalizarCabecalho,
  );

  const indices = {};
  for (const [chave, aliases] of Object.entries(colunasEsperadas)) {
    const idx = cabecalho.findIndex((c) => aliases.includes(c));
    if (idx === -1) {
      throw new Error(
        `Não encontrei a coluna "${chave}" no CSV (procurei por: ${aliases.join(", ")}). Cabeçalho encontrado: ${cabecalho.join(", ")}`,
      );
    }
    indices[chave] = idx;
  }

  return linhas.slice(1).map((linha) => {
    const campos = dividirLinhaCSV(linha, separador);
    const registro = {};
    for (const chave of Object.keys(colunasEsperadas)) {
      registro[chave] = campos[indices[chave]];
    }
    return registro;
  });
}

/**
 * Lê um extrato bancário em CSV. Colunas esperadas (nomes flexíveis):
 * data/date, valor/amount, descricao/descrição/historico/memo.
 */
export function parseExtratoCSV(texto) {
  const linhas = lerCSVGenerico(texto, {
    data: ["data", "date", "dtposted"],
    valor: ["valor", "amount", "trnamt"],
    descricao: [
      "descricao",
      "descrição",
      "historico",
      "histórico",
      "memo",
      "name",
    ],
  });
  return linhas.map((l) => ({
    data: paraData(l.data),
    valor: paraNumero(l.valor),
    descricao: l.descricao ?? "",
  }));
}

/** Lê uma lista de vendas em CSV. Colunas esperadas: id, data, valor, descricao. */
export function parseVendasCSV(texto) {
  const linhas = lerCSVGenerico(texto, {
    id: ["id", "venda", "pedido"],
    data: ["data", "date"],
    valor: ["valor", "amount"],
    descricao: ["descricao", "descrição", "cliente"],
  });
  return linhas.map((l) => ({
    id: l.id,
    data: paraData(l.data),
    valor: paraNumero(l.valor),
    descricao: l.descricao ?? "",
  }));
}

/**
 * Lê um extrato em OFX (formato padrão usado por bancos brasileiros),
 * extraindo cada <STMTTRN> (transação) com data, valor e descrição.
 */
export function parseExtratoOFX(texto) {
  const blocos = texto.match(/<STMTTRN>([\s\S]*?)<\/STMTTRN>/gi) ?? [];
  return blocos.map((bloco) => {
    const campo = (tag) => {
      const m = bloco.match(new RegExp(`<${tag}>([^<\\r\\n]*)`, "i"));
      return m ? m[1].trim() : "";
    };
    const dtposted = campo("DTPOSTED").slice(0, 8); // YYYYMMDD, ignora hora/timezone
    const data = new Date(
      Date.UTC(
        +dtposted.slice(0, 4),
        +dtposted.slice(4, 6) - 1,
        +dtposted.slice(6, 8),
      ),
    );
    return {
      data,
      valor: paraNumero(campo("TRNAMT")),
      descricao: campo("MEMO") || campo("NAME"),
    };
  });
}

function diferencaDias(a, b) {
  return Math.abs(a.getTime() - b.getTime()) / 86400000;
}

/**
 * Cruza o extrato bancário com a lista de vendas.
 * @param {Array} extrato - entradas { data, valor, descricao }
 * @param {Array} vendas - vendas { id, data, valor, descricao }
 * @param {{toleranciaValor?: number, toleranciaDias?: number}} opcoes
 */
export function conciliar(extrato, vendas, opcoes = {}) {
  const toleranciaValor = opcoes.toleranciaValor ?? 0.01;
  const toleranciaDias = opcoes.toleranciaDias ?? 0;

  const pool = vendas.map((v) => ({ ...v, usada: false }));
  const bateram = [];
  const duplicados = [];

  const combina = (venda, entrada) =>
    Math.abs(venda.valor - entrada.valor) <= toleranciaValor &&
    diferencaDias(venda.data, entrada.data) <= toleranciaDias;

  for (const entrada of extrato) {
    const candidatos = pool.filter((v) => !v.usada && combina(v, entrada));
    if (candidatos.length > 0) {
      const escolhida = candidatos[0];
      escolhida.usada = true;
      bateram.push({ venda: escolhida, entrada });
      continue;
    }
    const vendaJaUsada = pool.find((v) => v.usada && combina(v, entrada));
    if (vendaJaUsada) {
      duplicados.push({ entrada, venda: vendaJaUsada });
    }
  }

  const faltando = pool
    .filter((v) => !v.usada)
    .map(({ usada, ...venda }) => venda);

  return { bateram, faltando, duplicados };
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(data) {
  return data.toISOString().slice(0, 10);
}

/** Gera um relatório em texto a partir do resultado de conciliar(). */
export function gerarRelatorio({ bateram, faltando, duplicados }) {
  const linhas = [];

  linhas.push(`Bateram (${bateram.length}):`);
  for (const { venda, entrada } of bateram) {
    linhas.push(
      `  ✅ venda ${venda.id} (${formatarData(venda.data)}, ${formatarMoeda(venda.valor)}) ↔ extrato ${formatarData(entrada.data)} ${formatarMoeda(entrada.valor)} "${entrada.descricao}"`,
    );
  }

  linhas.push("", `Faltando (${faltando.length}):`);
  for (const venda of faltando) {
    linhas.push(
      `  ⬜ venda ${venda.id} (${formatarData(venda.data)}, ${formatarMoeda(venda.valor)}) — sem pagamento correspondente no extrato`,
    );
  }

  linhas.push("", `Duplicados (${duplicados.length}):`);
  for (const { entrada, venda } of duplicados) {
    linhas.push(
      `  ⚠️ extrato ${formatarData(entrada.data)} ${formatarMoeda(entrada.valor)} "${entrada.descricao}" — já bateu antes com a venda ${venda.id}, pode ser pagamento em duplicidade`,
    );
  }

  return linhas.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const pegar = (flag) => {
    const i = args.indexOf(flag);
    return i === -1 ? null : args[i + 1];
  };

  const caminhoExtrato = pegar("--extrato");
  const caminhoVendas = pegar("--vendas");
  const toleranciaValor = pegar("--tolerancia-valor");
  const toleranciaDias = pegar("--tolerancia-dias");

  if (!caminhoExtrato || !caminhoVendas) {
    console.error(
      "Uso: node scripts/conciliar.mjs --extrato <extrato.csv|.ofx> --vendas <vendas.csv> [--tolerancia-valor 0.05] [--tolerancia-dias 2]",
    );
    process.exit(1);
  }

  const textoExtrato = readFileSync(caminhoExtrato, "utf8");
  const extrato = caminhoExtrato.toLowerCase().endsWith(".ofx")
    ? parseExtratoOFX(textoExtrato)
    : parseExtratoCSV(textoExtrato);
  const vendas = parseVendasCSV(readFileSync(caminhoVendas, "utf8"));

  const resultado = conciliar(extrato, vendas, {
    toleranciaValor: toleranciaValor ? Number(toleranciaValor) : undefined,
    toleranciaDias: toleranciaDias ? Number(toleranciaDias) : undefined,
  });

  console.log(gerarRelatorio(resultado));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
