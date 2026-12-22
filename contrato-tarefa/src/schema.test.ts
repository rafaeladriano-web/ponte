import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { carregarContrato, ErroContrato } from "./schema.js";

describe("carregarContrato", () => {
  let pasta: string;

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), "contrato-teste-"));
  });

  afterEach(() => {
    rmSync(pasta, { recursive: true, force: true });
  });

  it("carrega um contrato válido", () => {
    const caminho = join(pasta, "ok.yaml");
    writeFileSync(
      caminho,
      `titulo: Teste\ncriterios:\n  - id: C1\n    descricao: Existe\n    verificador:\n      tipo: arquivo_existe\n      caminho: package.json\n`,
    );
    const contrato = carregarContrato(caminho);
    expect(contrato.titulo).toBe("Teste");
    expect(contrato.criterios).toHaveLength(1);
    expect(contrato.criterios[0]?.verificador.tipo).toBe("arquivo_existe");
  });

  it("YAML com erro de sintaxe aponta a linha", () => {
    const caminho = join(pasta, "sintaxe-ruim.yaml");
    writeFileSync(
      caminho,
      `titulo: Teste\ncriterios:\n  - id: C1\n  descricao: [sem fechar\n`,
    );
    try {
      carregarContrato(caminho);
      expect.fail("deveria ter lançado ErroContrato");
    } catch (erro) {
      expect(erro).toBeInstanceOf(ErroContrato);
      expect((erro as Error).message).toMatch(/linha \d+/);
    }
  });

  it("campo obrigatório faltando gera erro em português citando o campo", () => {
    const caminho = join(pasta, "sem-titulo.yaml");
    writeFileSync(
      caminho,
      `criterios:\n  - id: C1\n    descricao: Existe\n    verificador:\n      tipo: arquivo_existe\n      caminho: package.json\n`,
    );
    try {
      carregarContrato(caminho);
      expect.fail("deveria ter lançado ErroContrato");
    } catch (erro) {
      expect(erro).toBeInstanceOf(ErroContrato);
      expect((erro as Error).message).toContain("titulo");
    }
  });

  it("tipo de verificador desconhecido gera erro citando o campo", () => {
    const caminho = join(pasta, "tipo-invalido.yaml");
    writeFileSync(
      caminho,
      `titulo: Teste\ncriterios:\n  - id: C1\n    descricao: Existe\n    verificador:\n      tipo: nao_existe\n`,
    );
    try {
      carregarContrato(caminho);
      expect.fail("deveria ter lançado ErroContrato");
    } catch (erro) {
      expect(erro).toBeInstanceOf(ErroContrato);
      expect((erro as Error).message).toContain("verificador");
    }
  });
});
