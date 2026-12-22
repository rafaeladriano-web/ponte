import { describe, expect, it } from "vitest";
import { pastaLicoesPadrao } from "./licao.js";
import {
  carregarDesafio,
  contarPalavras,
  ErroDesafio,
  validarDesafio,
} from "./schema.js";

const desafioValido = {
  objetivo: "obj",
  instrucoes: "faça isso",
  rubrica: [
    { criterio: "a", descricao: "x", peso: 40 },
    { criterio: "b", descricao: "y", peso: 30 },
    { criterio: "c", descricao: "z", peso: 30 },
  ],
  exemplo_resposta_fraca: "fraco",
  exemplo_resposta_forte: "forte",
};

describe("validarDesafio", () => {
  it("aceita um desafio válido com pesos somando 100", () => {
    expect(validarDesafio(desafioValido)).toBeTruthy();
  });

  it("recusa rubrica com menos de 3 critérios", () => {
    expect(() =>
      validarDesafio({
        ...desafioValido,
        rubrica: [{ criterio: "a", descricao: "x", peso: 100 }],
      }),
    ).toThrow(ErroDesafio);
  });

  it("recusa pesos que não somam 100 (C2)", () => {
    expect(() =>
      validarDesafio({
        ...desafioValido,
        rubrica: [
          { criterio: "a", descricao: "x", peso: 50 },
          { criterio: "b", descricao: "y", peso: 30 },
          { criterio: "c", descricao: "z", peso: 10 },
        ],
      }),
    ).toThrow(/somam 90/);
  });
});

describe("contarPalavras", () => {
  it("não conta o título", () => {
    expect(contarPalavras("# Título Grande Aqui\n\numa duas tres")).toBe(3);
  });

  it("conta corretamente um corpo sem título", () => {
    expect(contarPalavras("uma duas tres quatro")).toBe(4);
  });
});

describe("Lição 1 — dados/desafio.yaml (C1)", () => {
  const caminho = `${pastaLicoesPadrao()}/01-o-que-a-ia-faz-bem-e-onde-erra/desafio.yaml`;

  it("é um desafio válido pelo schema", () => {
    const desafio = carregarDesafio(caminho);
    expect(desafio.rubrica.length).toBeGreaterThanOrEqual(3);
    expect(desafio.rubrica.length).toBeLessThanOrEqual(5);
  });
});
