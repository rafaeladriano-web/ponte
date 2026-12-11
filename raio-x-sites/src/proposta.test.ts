import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { carregarPrecos, gerarProposta } from "./proposta.js";
import type { Problema } from "./tipos.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const caminhoPrecos = join(__dirname, "..", "precos.yaml");

describe("carregarPrecos", () => {
  it("lê o precos.yaml real do projeto e valida o formato", () => {
    const precos = carregarPrecos(caminhoPrecos);
    expect(precos["site-nao-adapta-celular"]).toMatchObject({
      servico: expect.any(String),
      preco: expect.any(Number),
      prazo_dias: expect.any(Number),
    });
    expect(Object.keys(precos).length).toBeGreaterThanOrEqual(8);
  });
});

describe("gerarProposta", () => {
  const precos = carregarPrecos(caminhoPrecos);

  it("soma preço e prazo dos problemas com preço cadastrado", () => {
    const problemas: Problema[] = [
      {
        titulo: "Site não se adapta ao celular",
        explicacao: "x",
        gravidade: "alta",
      },
      { titulo: "Site sem conexão segura", explicacao: "x", gravidade: "alta" },
    ];
    const proposta = gerarProposta(problemas, precos);

    expect(proposta.itens).toHaveLength(2);
    const precoCelular = precos["site-nao-adapta-celular"];
    const precoHttps = precos["site-sem-https"];
    if (!precoCelular || !precoHttps)
      throw new Error(
        "precos.yaml não tem as chaves esperadas para este teste.",
      );
    expect(proposta.total).toBe(precoCelular.preco + precoHttps.preco);
    expect(proposta.prazoTotalDias).toBe(
      precoCelular.prazo_dias + precoHttps.prazo_dias,
    );
  });

  it("não trava com um título sem preço cadastrado — entra em semPreco", () => {
    const problemas: Problema[] = [
      {
        titulo: "Problema inventado sem preço",
        explicacao: "x",
        gravidade: "baixa",
      },
    ];
    const proposta = gerarProposta(problemas, precos);
    expect(proposta.itens).toHaveLength(0);
    expect(proposta.semPreco).toContain("Problema inventado sem preço");
    expect(proposta.total).toBe(0);
  });

  it("proposta vazia (sem problemas) dá total zero", () => {
    const proposta = gerarProposta([], precos);
    expect(proposta.total).toBe(0);
    expect(proposta.prazoTotalDias).toBe(0);
  });
});
