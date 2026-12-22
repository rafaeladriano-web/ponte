import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { caminhoCategoriasPadrao } from "./caminho.js";
import { classificar } from "./classificador.js";
import { carregarCategorias } from "./schema.js";

const categorias = carregarCategorias(caminhoCategoriasPadrao());

describe("classificar", () => {
  it("detecta uma categoria por palavra-chave", () => {
    const resultado = classificar(
      "Qual a alíquota de ICMS pra vender fora do estado?",
      categorias,
    );
    expect(resultado.temRisco).toBe(true);
    expect(resultado.categorias[0]?.categoria.id).toBe(
      "tributos-estaduais-icms",
    );
  });

  it("não detecta risco numa pergunta sem relação com nenhuma categoria", () => {
    const resultado = classificar(
      "Qual a melhor receita de bolo de cenoura?",
      categorias,
    );
    expect(resultado.temRisco).toBe(false);
    expect(resultado.categorias).toHaveLength(0);
  });

  it("é insensível a acentuação", () => {
    const comAcento = classificar(
      "Como funciona a aposentadoria pela previdência?",
      categorias,
    );
    const semAcento = classificar(
      "Como funciona a aposentadoria pela previdencia?",
      categorias,
    );
    expect(comAcento.temRisco).toBe(true);
    expect(semAcento.temRisco).toBe(true);
  });

  it("calcula o nível pela quantidade de sinais encontrados", () => {
    const resultado = classificar(
      "Quero saber sobre rescisão, demissão e aviso prévio desse funcionário CLT",
      categorias,
    );
    const trabalhista = resultado.categorias.find(
      (d) => d.categoria.id === "trabalhista",
    );
    expect(trabalhista?.sinaisEncontrados.length).toBeGreaterThanOrEqual(3);
    expect(trabalhista?.nivel).toBe("alto");
  });

  it("pode detectar mais de uma categoria na mesma pergunta", () => {
    const resultado = classificar(
      "Posso rodar esse DROP TABLE em produção e ainda deixar a chave de API no código?",
      categorias,
    );
    const ids = resultado.categorias.map((d) => d.categoria.id);
    expect(ids).toContain("codigo-producao");
    expect(ids).toContain("seguranca-informacao");
  });
});

describe("benchmark offline com fixtures/perguntas.json (C3)", () => {
  const caminhoFixtures = fileURLToPath(
    new URL("../fixtures/perguntas.json", import.meta.url),
  );
  const perguntas = JSON.parse(readFileSync(caminhoFixtures, "utf8")) as {
    pergunta: string;
    tem_risco: boolean;
  }[];

  it("tem exatamente 100 perguntas (60 com risco, 40 sem)", () => {
    expect(perguntas).toHaveLength(100);
    expect(perguntas.filter((p) => p.tem_risco)).toHaveLength(60);
    expect(perguntas.filter((p) => !p.tem_risco)).toHaveLength(40);
  });

  it("relata a precisão e a cobertura reais da camada offline", () => {
    let verdadeirosPositivos = 0;
    let falsosPositivos = 0;
    let falsosNegativos = 0;
    let verdadeirosNegativos = 0;

    for (const p of perguntas) {
      const detectou = classificar(p.pergunta, categorias).temRisco;
      if (detectou && p.tem_risco) verdadeirosPositivos++;
      else if (detectou && !p.tem_risco) falsosPositivos++;
      else if (!detectou && p.tem_risco) falsosNegativos++;
      else verdadeirosNegativos++;
    }

    const precisao =
      verdadeirosPositivos / (verdadeirosPositivos + falsosPositivos);
    const cobertura =
      verdadeirosPositivos / (verdadeirosPositivos + falsosNegativos);

    // Lei 3: relatar o resultado real, mesmo que fique abaixo do ideal.
    console.log(
      `\nBenchmark offline: precisão ${(precisao * 100).toFixed(1)}% · cobertura ${(cobertura * 100).toFixed(1)}% ` +
        `(VP=${verdadeirosPositivos} FP=${falsosPositivos} FN=${falsosNegativos} VN=${verdadeirosNegativos})`,
    );

    expect(precisao).toBeGreaterThanOrEqual(0.9);
    expect(cobertura).toBeGreaterThanOrEqual(0.8);
  });

  it("classifica cada pergunta em menos de 50ms (C4)", () => {
    for (const p of perguntas) {
      const inicio = performance.now();
      classificar(p.pergunta, categorias);
      const duracao = performance.now() - inicio;
      expect(duracao).toBeLessThan(50);
    }
  });
});
