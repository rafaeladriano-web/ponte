import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { Criterio } from "../tipos.js";
import { verificarContemTexto } from "./contemTexto.js";

describe("verificarContemTexto", () => {
  let pasta: string;
  let caminho: string;

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), "contem-texto-"));
    caminho = join(pasta, "arquivo.txt");
    writeFileSync(caminho, "Comece em 3 passos\n1. rode pnpm install\n");
  });

  afterEach(() => {
    rmSync(pasta, { recursive: true, force: true });
  });

  const criterio: Criterio = {
    id: "C1",
    descricao: "teste",
    verificador: { tipo: "contem_texto", caminho: "", texto: "" },
  };

  it("passa quando o texto está no arquivo", async () => {
    const r = await verificarContemTexto(criterio, {
      tipo: "contem_texto",
      caminho,
      texto: "Comece em 3 passos",
    });
    expect(r.passou).toBe(true);
  });

  it("falha com motivo quando o texto não está no arquivo", async () => {
    const r = await verificarContemTexto(criterio, {
      tipo: "contem_texto",
      caminho,
      texto: "não está aqui",
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("não foi encontrado");
  });

  it("falha quando o arquivo nem existe (erro interno não vira ✅)", async () => {
    const r = await verificarContemTexto(criterio, {
      tipo: "contem_texto",
      caminho: join(pasta, "nao-existe.txt"),
      texto: "qualquer coisa",
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("não existe");
  });
});
