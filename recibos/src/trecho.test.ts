import { describe, expect, it } from "vitest";
import { cortarTrecho, extrairTrechoRelevante } from "./trecho.js";

describe("cortarTrecho", () => {
  it("não mexe em textos com até o limite de palavras", () => {
    const texto = "uma frase curta de verdade";
    expect(cortarTrecho(texto, 25)).toBe(texto);
  });

  it("nunca passa do limite de palavras (C4)", () => {
    const textoLongo = Array.from({ length: 50 }, (_, i) => `palavra${i}`).join(
      " ",
    );
    const resultado = cortarTrecho(textoLongo, 25);
    const palavras = resultado.replace("…", "").trim().split(/\s+/);
    expect(palavras.length).toBeLessThanOrEqual(25);
  });
});

describe("extrairTrechoRelevante", () => {
  it("acha a janela do texto com mais sobreposição com a afirmação", () => {
    const fonte =
      "Esse parágrafo fala sobre culinária italiana e vinhos. " +
      "O Brasil foi descoberto pelos portugueses em abril de 1500, segundo os registros históricos. " +
      "Depois disso o texto muda de assunto completamente para falar de outra coisa qualquer sem relação nenhuma.";
    const trecho = extrairTrechoRelevante(
      fonte,
      "o brasil foi descoberto em 1500",
      12,
    );
    expect(trecho).toContain("Brasil");
    expect(trecho).toContain("1500");
  });

  it("devolve o texto inteiro se já for menor que o limite", () => {
    const fonte = "texto curto";
    expect(extrairTrechoRelevante(fonte, "qualquer coisa", 25)).toBe(fonte);
  });
});
