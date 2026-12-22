import { describe, expect, it } from "vitest";
import { caminhoCategoriasPadrao } from "./caminho.js";
import { classificar } from "./classificador.js";
import { formatarResultado } from "./cli.js";
import { carregarCategorias } from "./schema.js";

const categorias = carregarCategorias(caminhoCategoriasPadrao());

describe("formatarResultado", () => {
  it("mostra 'nenhuma categoria' quando não há risco", () => {
    const resultado = classificar(
      "Qual a melhor receita de bolo de cenoura?",
      categorias,
    );
    expect(formatarResultado(resultado)).toBe(
      "Nenhuma categoria de risco detectada.",
    );
  });

  it("mostra nível, aviso e quem consultar quando há risco (C5)", () => {
    const resultado = classificar(
      "Qual a alíquota de ICMS nessa venda interestadual?",
      categorias,
    );
    const texto = formatarResultado(resultado);
    expect(texto).toContain("Tributos estaduais (ICMS)");
    expect(texto).toContain("Confirme com um contador");
    expect(texto).toContain("Consulte:");
  });
});
