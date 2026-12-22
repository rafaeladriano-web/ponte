import { describe, expect, it } from "vitest";
import { JulgadorPalavrasChave } from "./julgador.js";

describe("JulgadorPalavrasChave", () => {
  it("dá confiança alta quando as palavras-chave da afirmação aparecem na fonte", async () => {
    const julgador = new JulgadorPalavrasChave();
    const confianca = await julgador.julgar(
      "O Brasil foi descoberto em 1500",
      "Em 1500 o Brasil foi oficialmente descoberto pelos portugueses.",
    );
    expect(confianca).toBeGreaterThan(0.7);
  });

  it("dá confiança baixa quando a fonte não tem relação com a afirmação", async () => {
    const julgador = new JulgadorPalavrasChave();
    const confianca = await julgador.julgar(
      "O Brasil foi descoberto em 1500",
      "Receita de bolo de chocolate com cobertura de morango.",
    );
    expect(confianca).toBeLessThan(0.3);
  });

  it("conta as chamadas feitas", async () => {
    const julgador = new JulgadorPalavrasChave();
    await julgador.julgar("a", "b");
    await julgador.julgar("c", "d");
    expect(julgador.chamadas).toBe(2);
  });
});
