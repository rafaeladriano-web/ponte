import { describe, expect, it } from "vitest";
import { conduzirCriacaoDeContrato } from "./assistente.js";
import type { FuncaoPerguntar } from "./tipos.js";

function respostasScriptadas(respostas: string[]): FuncaoPerguntar {
  let indice = 0;
  return async () => {
    const resposta = respostas[indice];
    indice++;
    return resposta ?? "";
  };
}

describe("conduzirCriacaoDeContrato", () => {
  it("monta um contrato com um critério do tipo arquivo_existe", async () => {
    const perguntar = respostasScriptadas([
      "Meu Contrato", // título
      "C1", // id
      "README existe", // descrição
      "1", // tipo: arquivo_existe
      "README.md", // caminho
      "n", // não adicionar outro
    ]);

    const contrato = await conduzirCriacaoDeContrato(perguntar);
    expect(contrato.titulo).toBe("Meu Contrato");
    expect(contrato.criterios).toHaveLength(1);
    expect(contrato.criterios[0]).toEqual({
      id: "C1",
      descricao: "README existe",
      verificador: { tipo: "arquivo_existe", caminho: "README.md" },
    });
  });

  it("monta dois critérios quando a pessoa pede para adicionar outro", async () => {
    const perguntar = respostasScriptadas([
      "Contrato duplo",
      "C1",
      "primeiro",
      "1",
      "a.txt",
      "sim", // adicionar outro
      "C2",
      "segundo",
      "7", // tipo: manual
      "Ficou bom?",
      "n",
    ]);

    const contrato = await conduzirCriacaoDeContrato(perguntar);
    expect(contrato.criterios).toHaveLength(2);
    expect(contrato.criterios[1]?.verificador).toEqual({
      tipo: "manual",
      pergunta: "Ficou bom?",
    });
  });

  it("usa 'C<numero>' como id padrão quando a pessoa não digita nada", async () => {
    const perguntar = respostasScriptadas([
      "Contrato",
      "", // id vazio -> usa padrão C1
      "descricao",
      "1",
      "a.txt",
      "n",
    ]);
    const contrato = await conduzirCriacaoDeContrato(perguntar);
    expect(contrato.criterios[0]?.id).toBe("C1");
  });
});
