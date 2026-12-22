import { describe, expect, it } from "vitest";
import type { Criterio, OpcoesVerificacao } from "../tipos.js";
import { verificarNumeroIgual } from "./numeroIgual.js";

const criterio: Criterio = {
  id: "C1",
  descricao: "teste",
  verificador: { tipo: "numero_igual", comando: "", valor_esperado: 0 },
};

const opcoes: OpcoesVerificacao = {
  confirmar: async () => true,
  perguntar: async () => "",
  pular: true,
};

describe("verificarNumeroIgual", () => {
  it("passa quando o número bate exatamente", async () => {
    const r = await verificarNumeroIgual(
      criterio,
      {
        tipo: "numero_igual",
        comando: 'node -e "console.log(29)"',
        valor_esperado: 29,
      },
      opcoes,
    );
    expect(r.passou).toBe(true);
  });

  it("passa dentro da tolerância", async () => {
    const r = await verificarNumeroIgual(
      criterio,
      {
        tipo: "numero_igual",
        comando: 'node -e "console.log(29.5)"',
        valor_esperado: 29,
        tolerancia: 1,
      },
      opcoes,
    );
    expect(r.passou).toBe(true);
  });

  it("falha fora da tolerância, com motivo", async () => {
    const r = await verificarNumeroIgual(
      criterio,
      {
        tipo: "numero_igual",
        comando: 'node -e "console.log(10)"',
        valor_esperado: 29,
        tolerancia: 1,
      },
      opcoes,
    );
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("tolerância");
  });

  it("falha quando a saída não é um número", async () => {
    const r = await verificarNumeroIgual(
      criterio,
      {
        tipo: "numero_igual",
        comando: "node -e \"console.log('abc')\"",
        valor_esperado: 1,
      },
      opcoes,
    );
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("não é um número");
  });
});
