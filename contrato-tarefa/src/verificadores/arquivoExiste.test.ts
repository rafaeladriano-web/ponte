import { describe, expect, it } from "vitest";
import type { Criterio, CriterioArquivoExiste } from "../tipos.js";
import { verificarArquivoExiste } from "./arquivoExiste.js";

const verificadorOk: CriterioArquivoExiste = {
  tipo: "arquivo_existe",
  caminho: "package.json",
};
const criterio: Criterio = {
  id: "C1",
  descricao: "teste",
  verificador: verificadorOk,
};

describe("verificarArquivoExiste", () => {
  it("passa quando o arquivo existe", async () => {
    const r = await verificarArquivoExiste(criterio, verificadorOk);
    expect(r.passou).toBe(true);
    expect(r.motivo).toBeUndefined();
  });

  it("falha com motivo quando o arquivo não existe", async () => {
    const r = await verificarArquivoExiste(criterio, {
      tipo: "arquivo_existe",
      caminho: "nao-existe-de-verdade.xyz",
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("não existe");
  });
});
