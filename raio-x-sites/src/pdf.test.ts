import { existsSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { gerarPDF } from "./pdf.js";

describe("gerarPDF", () => {
  it("gera um arquivo PDF de verdade, não vazio, a partir de um HTML", async () => {
    const caminho = join(tmpdir(), `raio-x-teste-${Date.now()}.pdf`);
    try {
      await gerarPDF(
        "<html><body><h1>Teste de PDF</h1></body></html>",
        caminho,
      );
      expect(existsSync(caminho)).toBe(true);
      const conteudo = readFileSync(caminho);
      expect(conteudo.length).toBeGreaterThan(0);
      // Todo PDF de verdade começa com essa assinatura.
      expect(conteudo.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    } finally {
      if (existsSync(caminho)) rmSync(caminho);
    }
  }, 30000);
});
