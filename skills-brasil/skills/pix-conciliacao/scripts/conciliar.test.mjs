import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  conciliar,
  gerarRelatorio,
  parseExtratoCSV,
  parseExtratoOFX,
  parseVendasCSV,
} from "./conciliar.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const exemplos = join(__dirname, "..", "exemplos");

const vendas = () =>
  parseVendasCSV(readFileSync(join(exemplos, "vendas.csv"), "utf8"));
const extrato = () =>
  parseExtratoCSV(readFileSync(join(exemplos, "extrato.csv"), "utf8"));

describe("parseVendasCSV", () => {
  it("lê as 4 vendas de exemplo", () => {
    const v = vendas();
    expect(v).toHaveLength(4);
    expect(v[0]).toMatchObject({ id: "V1", valor: 150 });
    expect(v[0].data.toISOString().slice(0, 10)).toBe("2026-11-01");
  });
});

describe("parseExtratoCSV", () => {
  it("lê as 4 entradas do extrato (incluindo a duplicada)", () => {
    const e = extrato();
    expect(e).toHaveLength(4);
    expect(e[2]).toMatchObject({
      valor: 89.9,
      descricao: "PIX RECEBIDO JOAO SOUZA",
    });
  });

  it("aceita valor em formato brasileiro (vírgula decimal)", () => {
    const e = parseExtratoCSV(
      'data,valor,descricao\n2026-11-01,"1.234,56",teste\n',
    );
    expect(e[0].valor).toBe(1234.56);
  });
});

describe("parseExtratoOFX", () => {
  it("lê as transações do OFX", () => {
    const texto = readFileSync(join(exemplos, "extrato.ofx"), "utf8");
    const e = parseExtratoOFX(texto);
    expect(e).toHaveLength(2);
    expect(e[0].valor).toBe(150);
    expect(e[0].descricao).toBe("PIX RECEBIDO MARIA SILVA");
    expect(e[0].data.toISOString().slice(0, 10)).toBe("2026-11-01");
  });
});

describe("conciliar", () => {
  it("com tolerância padrão (0 dias): bate V1 e V2, acusa a duplicata do PIX do Joao, e deixa V3 (data não bate) e V4 (sem pagamento) como faltando", () => {
    const resultado = conciliar(extrato(), vendas());
    expect(resultado.bateram).toHaveLength(2);
    expect(resultado.bateram.map((b) => b.venda.id).sort()).toEqual([
      "V1",
      "V2",
    ]);

    expect(resultado.duplicados).toHaveLength(1);
    expect(resultado.duplicados[0].venda.id).toBe("V2");

    expect(resultado.faltando.map((v) => v.id).sort()).toEqual(["V3", "V4"]);
  });

  it("com tolerância de 1 dia, V3 também bate com o PIX do Pedro Lima (1 dia de atraso)", () => {
    const resultado = conciliar(extrato(), vendas(), { toleranciaDias: 1 });
    expect(resultado.bateram.map((b) => b.venda.id).sort()).toEqual([
      "V1",
      "V2",
      "V3",
    ]);
    expect(resultado.faltando.map((v) => v.id)).toEqual(["V4"]);
  });

  it("respeita a tolerância de valor", () => {
    const extratoComArredondamento = [
      { data: new Date("2026-11-01"), valor: 150.02, descricao: "x" },
    ];
    const vendasTeste = [
      { id: "V1", data: new Date("2026-11-01"), valor: 150.0, descricao: "x" },
    ];

    expect(
      conciliar(extratoComArredondamento, vendasTeste, { toleranciaValor: 0 })
        .bateram,
    ).toHaveLength(0);
    expect(
      conciliar(extratoComArredondamento, vendasTeste, {
        toleranciaValor: 0.05,
      }).bateram,
    ).toHaveLength(1);
  });
});

describe("gerarRelatorio", () => {
  it("lista as três seções com os totais certos", () => {
    const relatorio = gerarRelatorio(conciliar(extrato(), vendas()));
    expect(relatorio).toContain("Bateram (2):");
    expect(relatorio).toContain("Faltando (2):");
    expect(relatorio).toContain("Duplicados (1):");
    expect(relatorio).toContain("venda V4");
  });
});
