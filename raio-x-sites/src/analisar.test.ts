import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
import { analisarLote, analisarSite, lerListaDeSites } from "./analisar.js";
import { type ServidorFixture, servirFixture } from "./servidor-fixtures.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixtures = join(__dirname, "..", "fixtures");

describe("lerListaDeSites", () => {
  it("lê URL e nome do negócio separados por vírgula", () => {
    const sites = lerListaDeSites(
      "https://a.com.br,Padaria A\nhttps://b.com.br,Mercado B\n",
    );
    expect(sites).toEqual([
      { url: "https://a.com.br", negocio: "Padaria A" },
      { url: "https://b.com.br", negocio: "Mercado B" },
    ]);
  });

  it("usa a própria URL como nome quando não há nome, e ignora linhas vazias e comentários", () => {
    const sites = lerListaDeSites("\n# comentário\nhttps://a.com.br\n\n");
    expect(sites).toEqual([
      { url: "https://a.com.br", negocio: "https://a.com.br" },
    ]);
  });
});

describe("analisarSite (ponta a ponta contra uma fixture local)", () => {
  let servidor: ServidorFixture;
  const pastaSaida = mkdtempSync(join(tmpdir(), "raio-x-teste-"));

  afterAll(async () => {
    await servidor?.fechar();
    rmSync(pastaSaida, { recursive: true, force: true });
  });

  it("gera relatório HTML e PDF de verdade para o site-bom", async () => {
    servidor = await servirFixture(join(fixtures, "site-bom"));
    const resultado = await analisarSite(
      `${servidor.url}/index.html`,
      "Padaria do Zé",
      { pastaSaida },
    );

    expect(resultado.relatorio.nota).toBeGreaterThan(0);
    expect(existsSync(resultado.caminhoHtml)).toBe(true);
    expect(readFileSync(resultado.caminhoHtml, "utf8")).toContain(
      "Padaria do Zé",
    );
    expect(resultado.caminhoPdf).not.toBeNull();
    if (resultado.caminhoPdf) {
      expect(existsSync(resultado.caminhoPdf)).toBe(true);
    }
  }, 60000);
});

describe("analisarLote", () => {
  let servidorBom: ServidorFixture;
  let servidorSemMobile: ServidorFixture;
  const pastaSaida = mkdtempSync(join(tmpdir(), "raio-x-lote-teste-"));

  afterAll(async () => {
    await servidorBom?.fechar();
    await servidorSemMobile?.fechar();
    rmSync(pastaSaida, { recursive: true, force: true });
  });

  it("analisa 2 sites em sequência e devolve um resultado para cada", async () => {
    servidorBom = await servirFixture(join(fixtures, "site-bom"));
    servidorSemMobile = await servirFixture(join(fixtures, "site-sem-mobile"));

    const resultados = await analisarLote(
      [
        { url: `${servidorBom.url}/index.html`, negocio: "Padaria do Zé" },
        {
          url: `${servidorSemMobile.url}/index.html`,
          negocio: "Oficina do João",
        },
      ],
      { pastaSaida, gerarPdf: false },
    );

    expect(resultados).toHaveLength(2);
    expect(resultados.every((r) => r.resultado && !r.erro)).toBe(true);
    expect(resultados[1]?.resultado?.relatorio.heuristicas.mobileFriendly).toBe(
      false,
    );
  }, 90000);
});
