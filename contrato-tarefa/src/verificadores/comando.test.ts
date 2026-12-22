import { describe, expect, it } from "vitest";
import type { Criterio, OpcoesVerificacao } from "../tipos.js";
import { verificarComando } from "./comando.js";

const criterio: Criterio = {
  id: "C1",
  descricao: "teste",
  verificador: { tipo: "comando", comando: "" },
};

function opcoes(parciais: Partial<OpcoesVerificacao> = {}): OpcoesVerificacao {
  return {
    confirmar: async () => true,
    perguntar: async () => "",
    pular: false,
    ...parciais,
  };
}

describe("verificarComando", () => {
  it("pede confirmação por padrão, e roda se a pessoa autorizar", async () => {
    let perguntouCom = "";
    const r = await verificarComando(
      criterio,
      { tipo: "comando", comando: "node -e \"console.log('ok')\"" },
      opcoes({
        confirmar: async (cmd) => {
          perguntouCom = cmd;
          return true;
        },
      }),
    );
    expect(perguntouCom).toContain("node");
    expect(r.passou).toBe(true);
    expect(r.evidencia).toContain("ok");
  });

  it("não roda e falha quando a pessoa recusa a confirmação", async () => {
    const r = await verificarComando(
      criterio,
      { tipo: "comando", comando: 'node -e "process.exit(1)"' },
      opcoes({ confirmar: async () => false }),
    );
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("não foi autorizado");
  });

  it("com --sim (pular=true) roda sem perguntar nada", async () => {
    let perguntou = false;
    const r = await verificarComando(
      criterio,
      { tipo: "comando", comando: 'node -e "console.log(1)"' },
      opcoes({ pular: true, confirmar: async () => (perguntou = true) }),
    );
    expect(perguntou).toBe(false);
    expect(r.passou).toBe(true);
  });

  it("falha quando o código de saída é diferente do esperado", async () => {
    const r = await verificarComando(
      criterio,
      {
        tipo: "comando",
        comando: 'node -e "process.exit(2)"',
        codigo_saida_esperado: 0,
      },
      opcoes({ pular: true }),
    );
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("código de saída 2");
  });

  it("aceita um código de saída esperado diferente de 0", async () => {
    const r = await verificarComando(
      criterio,
      {
        tipo: "comando",
        comando: 'node -e "process.exit(3)"',
        codigo_saida_esperado: 3,
      },
      opcoes({ pular: true }),
    );
    expect(r.passou).toBe(true);
  });

  it("confere contem_texto na saída", async () => {
    const r = await verificarComando(
      criterio,
      {
        tipo: "comando",
        comando: "node -e \"console.log('tudo certo por aqui')\"",
        contem_texto: "tudo certo",
      },
      opcoes({ pular: true }),
    );
    expect(r.passou).toBe(true);
  });

  it("estoura o timeout configurado num comando que trava", async () => {
    const r = await verificarComando(
      criterio,
      {
        tipo: "comando",
        comando: 'node -e "setTimeout(() => {}, 5000)"',
        timeout_segundos: 0.3,
      },
      opcoes({ pular: true }),
    );
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("Timeout");
  }, 10_000);
});
