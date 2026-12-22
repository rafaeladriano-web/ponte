import { describe, expect, it } from "vitest";
import { ProvedorBuscaFalso } from "./busca.js";

describe("ProvedorBuscaFalso", () => {
  it("devolve lista vazia pra uma consulta não registrada", async () => {
    const provedor = new ProvedorBuscaFalso();
    expect(await provedor.buscar("nunca registrei isso")).toEqual([]);
  });

  it("devolve os resultados registrados pra uma consulta", async () => {
    const provedor = new ProvedorBuscaFalso();
    provedor.registrar("minha consulta", [
      { url: "https://a.com", titulo: "A", trecho: "trecho" },
    ]);
    expect(await provedor.buscar("minha consulta")).toHaveLength(1);
  });

  it("conta as chamadas feitas", async () => {
    const provedor = new ProvedorBuscaFalso();
    await provedor.buscar("a");
    await provedor.buscar("b");
    expect(provedor.chamadas).toBe(2);
  });
});
