import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { Criterio } from "../tipos.js";
import { verificarJsonCampo } from "./jsonCampo.js";

describe("verificarJsonCampo", () => {
  let pasta: string;
  let caminho: string;
  const criterio: Criterio = {
    id: "C1",
    descricao: "teste",
    verificador: {
      tipo: "json_campo",
      caminho: "",
      campo: "",
      valor_esperado: null,
    },
  };

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), "json-campo-"));
    caminho = join(pasta, "dados.json");
    writeFileSync(
      caminho,
      JSON.stringify({ nome: "ponte", config: { versao: 2 } }),
    );
  });

  afterEach(() => {
    rmSync(pasta, { recursive: true, force: true });
  });

  it("passa quando o campo aninhado bate com o valor esperado", async () => {
    const r = await verificarJsonCampo(criterio, {
      tipo: "json_campo",
      caminho,
      campo: "config.versao",
      valor_esperado: 2,
    });
    expect(r.passou).toBe(true);
  });

  it("falha com motivo quando o valor é diferente", async () => {
    const r = await verificarJsonCampo(criterio, {
      tipo: "json_campo",
      caminho,
      campo: "nome",
      valor_esperado: "outro-nome",
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("outro-nome");
  });

  it("falha quando o arquivo não é JSON válido", async () => {
    const caminhoRuim = join(pasta, "ruim.json");
    writeFileSync(caminhoRuim, "{ nao fecha");
    const r = await verificarJsonCampo(criterio, {
      tipo: "json_campo",
      caminho: caminhoRuim,
      campo: "x",
      valor_esperado: 1,
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("não é um JSON válido");
  });
});
