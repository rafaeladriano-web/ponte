import { describe, expect, it } from "vitest";
import type { Contrato, OpcoesVerificacao } from "./tipos.js";
import { verificarContrato } from "./verificar.js";

const opcoes: OpcoesVerificacao = {
  confirmar: async () => true,
  perguntar: async () => "",
  pular: true,
};

describe("verificarContrato", () => {
  it("tudoPassou é true quando todos os critérios passam", async () => {
    const contrato: Contrato = {
      titulo: "Teste",
      criterios: [
        {
          id: "C1",
          descricao: "a",
          verificador: { tipo: "arquivo_existe", caminho: "package.json" },
        },
        {
          id: "C2",
          descricao: "b",
          verificador: {
            tipo: "comando",
            comando: 'node -e "process.exit(0)"',
          },
        },
      ],
    };
    const relatorio = await verificarContrato(contrato, opcoes);
    expect(relatorio.tudoPassou).toBe(true);
    expect(relatorio.resultados).toHaveLength(2);
  });

  it("tudoPassou é false se pelo menos um critério falhar", async () => {
    const contrato: Contrato = {
      titulo: "Teste",
      criterios: [
        {
          id: "C1",
          descricao: "a",
          verificador: { tipo: "arquivo_existe", caminho: "package.json" },
        },
        {
          id: "C2",
          descricao: "b",
          verificador: { tipo: "arquivo_existe", caminho: "nao-existe.xyz" },
        },
      ],
    };
    const relatorio = await verificarContrato(contrato, opcoes);
    expect(relatorio.tudoPassou).toBe(false);
  });

  it("roda os critérios na ordem em que aparecem no contrato", async () => {
    const contrato: Contrato = {
      titulo: "Teste",
      criterios: [
        {
          id: "C1",
          descricao: "primeiro",
          verificador: { tipo: "arquivo_existe", caminho: "package.json" },
        },
        {
          id: "C2",
          descricao: "segundo",
          verificador: { tipo: "arquivo_existe", caminho: "package.json" },
        },
      ],
    };
    const relatorio = await verificarContrato(contrato, opcoes);
    expect(relatorio.resultados.map((r) => r.id)).toEqual(["C1", "C2"]);
  });
});
