import { describe, expect, it } from "vitest";
import { caminhoCategoriasPadrao } from "./caminho.js";
import { classificar } from "./classificador.js";
import { montarAvisoHook, montarSaidaHook } from "./hook.js";
import { carregarCategorias } from "./schema.js";

const categorias = carregarCategorias(caminhoCategoriasPadrao());

describe("montarSaidaHook", () => {
  it("devolve null quando não há risco (não deve injetar nada)", () => {
    const resultado = classificar(
      "Qual a melhor receita de bolo de cenoura?",
      categorias,
    );
    expect(montarSaidaHook(resultado)).toBeNull();
  });

  it("devolve o JSON no formato que o UserPromptSubmit do Claude Code espera", () => {
    const resultado = classificar(
      "Qual a alíquota de ICMS nessa venda?",
      categorias,
    );
    const saida = montarSaidaHook(resultado);
    expect(saida).not.toBeNull();

    const json = JSON.parse(saida as string);
    expect(json.hookSpecificOutput.hookEventName).toBe("UserPromptSubmit");
    expect(typeof json.hookSpecificOutput.additionalContext).toBe("string");
    expect(json.hookSpecificOutput.additionalContext).toContain("ICMS");
    expect(json.systemMessage).toContain("ICMS");
  });
});

describe("montarAvisoHook", () => {
  it("inclui o aviso e quem consultar de cada categoria detectada", () => {
    const resultado = classificar(
      "Posso trocar esse disjuntor sozinho e ainda mexer na fiação?",
      categorias,
    );
    const aviso = montarAvisoHook(resultado);
    expect(aviso).toContain("Eletricista");
  });
});
