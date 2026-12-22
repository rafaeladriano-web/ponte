import { describe, expect, it } from "vitest";
import { caminhoCategoriasPadrao } from "./caminho.js";
import { carregarCategorias, ErroDataset, validarDataset } from "./schema.js";

const categoriaValida = {
  id: "teste",
  nome: "Teste",
  por_que_e_arriscado: "motivo",
  sinais: ["sinal"],
  exemplos: ["exemplo"],
  aviso: "aviso",
  quem_consultar: "alguém",
};

describe("validarDataset", () => {
  it("aceita uma categoria completa", () => {
    expect(validarDataset([categoriaValida])).toHaveLength(1);
  });

  it("recusa categoria sem aviso (C2)", () => {
    const { aviso, ...semAviso } = categoriaValida;
    expect(() => validarDataset([semAviso])).toThrow(ErroDataset);
  });

  it("recusa categoria sem quem_consultar (C2)", () => {
    const { quem_consultar, ...semQuemConsultar } = categoriaValida;
    expect(() => validarDataset([semQuemConsultar])).toThrow(ErroDataset);
  });

  it("recusa IDs duplicados", () => {
    expect(() => validarDataset([categoriaValida, categoriaValida])).toThrow(
      /duplicad/,
    );
  });
});

describe("dados/categorias.json (C1)", () => {
  it("tem as 15 categorias, todas válidas pelo schema", () => {
    const categorias = carregarCategorias(caminhoCategoriasPadrao());
    expect(categorias).toHaveLength(15);
  });
});
