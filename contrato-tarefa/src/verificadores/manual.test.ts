import { describe, expect, it } from "vitest";
import type { Criterio, OpcoesVerificacao } from "../tipos.js";
import { verificarManual } from "./manual.js";

const criterio: Criterio = {
  id: "C1",
  descricao: "teste",
  verificador: { tipo: "manual", pergunta: "" },
};

function opcoes(resposta: string): OpcoesVerificacao {
  return {
    confirmar: async () => true,
    perguntar: async () => resposta,
    pular: false,
  };
}

describe("verificarManual", () => {
  it('passa quando a pessoa responde "sim"', async () => {
    const r = await verificarManual(
      criterio,
      { tipo: "manual", pergunta: "Ficou bom?" },
      opcoes("sim"),
    );
    expect(r.passou).toBe(true);
  });

  it('falha quando a pessoa responde "não"', async () => {
    const r = await verificarManual(
      criterio,
      { tipo: "manual", pergunta: "Ficou bom?" },
      opcoes("não"),
    );
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("respondeu que não");
  });

  it("registra a resposta literal na evidência", async () => {
    const r = await verificarManual(
      criterio,
      { tipo: "manual", pergunta: "Ficou bom?" },
      opcoes("s"),
    );
    expect(r.evidencia).toContain("Ficou bom?");
    expect(r.evidencia).toContain('"s"');
  });
});
