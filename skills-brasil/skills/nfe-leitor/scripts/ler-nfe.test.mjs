import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { gerarCSV, gerarResumo, lerNFe } from "./ler-nfe.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const exemplos = join(__dirname, "..", "exemplos");

describe("lerNFe", () => {
  it("lê uma NF-e com nfeProc e múltiplos itens", () => {
    const xml = readFileSync(join(exemplos, "nota-exemplo-1.xml"), "utf8");
    const nfe = lerNFe(xml);

    expect(nfe.chave).toBe("35260112345678000195550010000000011000000011");
    expect(nfe.emitente).toEqual({
      documento: "12345678000195",
      nome: "Empresa Exemplo Ferragens LTDA",
    });
    expect(nfe.destinatario).toEqual({
      documento: "98765432000110",
      nome: "Cliente Exemplo Comércio LTDA",
    });
    expect(nfe.itens).toHaveLength(2);
    expect(nfe.itens[0]).toMatchObject({
      codigo: "001",
      descricao: "Caixa de parafusos",
      ncm: "73181500",
      cfop: "5102",
      quantidade: 10,
      valorUnitario: 15,
      valorTotal: 150,
    });
    expect(nfe.itens[1].valorTotal).toBe(500);
    expect(nfe.totais).toEqual({
      valorProdutos: 650,
      icms: 117,
      ipi: 0,
      pis: 10.73,
      cofins: 49.53,
      valorNota: 650,
    });
  });

  it("lê uma NF-e sem o envelope nfeProc e com um único item (det não vem como array)", () => {
    const xml = readFileSync(
      join(exemplos, "nota-exemplo-2-item-unico.xml"),
      "utf8",
    );
    const nfe = lerNFe(xml);

    expect(nfe.emitente.nome).toBe("Padaria Exemplo LTDA");
    expect(nfe.destinatario).toEqual({
      documento: "11122233396",
      nome: "Consumidor Exemplo",
    });
    expect(nfe.itens).toHaveLength(1);
    expect(nfe.itens[0].descricao).toBe("Pão francês (kg)");
    expect(nfe.totais.valorNota).toBe(37.5);
  });

  it("recusa um XML que não é uma NF-e, com mensagem clara", () => {
    expect(() => lerNFe("<algumaCoisa><x>1</x></algumaCoisa>")).toThrow(
      /não parece ser uma NF-e/,
    );
  });
});

describe("gerarResumo", () => {
  it("inclui emitente, itens e valor total da nota", () => {
    const xml = readFileSync(join(exemplos, "nota-exemplo-1.xml"), "utf8");
    const resumo = gerarResumo(lerNFe(xml));

    expect(resumo).toContain("Empresa Exemplo Ferragens LTDA");
    expect(resumo).toContain("Caixa de parafusos");
    expect(resumo).toContain("Furadeira elétrica");
    expect(resumo).toMatch(/Valor total da nota: R\$\s?650,00/);
  });
});

describe("gerarCSV", () => {
  it("gera uma linha por item, com cabeçalho", () => {
    const xml1 = readFileSync(join(exemplos, "nota-exemplo-1.xml"), "utf8");
    const xml2 = readFileSync(
      join(exemplos, "nota-exemplo-2-item-unico.xml"),
      "utf8",
    );
    const csv = gerarCSV([lerNFe(xml1), lerNFe(xml2)]);
    const linhas = csv.trim().split("\n");

    expect(linhas[0]).toBe(
      "chave,emitente_documento,emitente_nome,destinatario_documento,destinatario_nome,item,descricao,ncm,cfop,quantidade,valor_unitario,valor_total_item,icms_total_nota,pis_total_nota,cofins_total_nota,valor_total_nota",
    );
    // 2 itens da primeira nota + 1 item da segunda = 3 linhas de dados
    expect(linhas).toHaveLength(4);
    expect(linhas[1]).toContain("Caixa de parafusos");
    expect(linhas[3]).toContain("Pão francês (kg)");
  });

  it("escapa vírgulas e aspas nos campos", () => {
    const nfeFicticia = {
      chave: "x",
      emitente: { documento: "1", nome: 'Loja "A, B" Ltda' },
      destinatario: { documento: "2", nome: "Y" },
      itens: [
        {
          item: 1,
          descricao: "Produto, com vírgula",
          ncm: "0",
          cfop: "0",
          quantidade: 1,
          valorUnitario: 1,
          valorTotal: 1,
        },
      ],
      totais: { icms: 0, pis: 0, cofins: 0, valorNota: 1 },
    };
    const csv = gerarCSV([nfeFicticia]);
    expect(csv).toContain('"Loja ""A, B"" Ltda"');
    expect(csv).toContain('"Produto, com vírgula"');
  });
});
