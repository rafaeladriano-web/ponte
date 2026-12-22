import { describe, expect, it } from "vitest";
import { gerarRelatorioHTML } from "./relatorio.js";
import type { ResultadoChecagem } from "./tipos.js";

const resultadoExemplo: ResultadoChecagem = {
  recibos: [
    {
      afirmacao: "O Brasil foi descoberto em 1500.",
      cor: "verde",
      url: "https://exemplo.com/historia",
      trecho: "O Brasil foi descoberto em 1500 pelos portugueses.",
      dominio: "exemplo.com",
    },
    {
      afirmacao: "O céu é verde.",
      cor: "vermelho",
      motivoBusca: 'Buscado: "O céu é verde." — nenhuma fonte encontrada.',
    },
  ],
  chamadasBusca: 2,
  chamadasJulgamento: 1,
  chamadasEmCache: 0,
};

describe("gerarRelatorioHTML", () => {
  it("grifa cada afirmação com a cor do recibo (C7)", () => {
    const html = gerarRelatorioHTML(resultadoExemplo);
    expect(html).toContain("#e6f7e9"); // verde
    expect(html).toContain("#fdecea"); // vermelho
  });

  it("mostra a fonte e o trecho no tooltip de uma afirmação 🟢 (C7)", () => {
    const html = gerarRelatorioHTML(resultadoExemplo);
    expect(html).toContain("exemplo.com");
    expect(html).toContain(
      "O Brasil foi descoberto em 1500 pelos portugueses.",
    );
  });

  it("mostra o motivo da busca no tooltip de uma afirmação 🔴", () => {
    const html = gerarRelatorioHTML(resultadoExemplo);
    expect(html).toContain("nenhuma fonte encontrada");
  });

  it("mostra a contagem de chamadas de API e uma estimativa de custo (C8)", () => {
    const html = gerarRelatorioHTML(resultadoExemplo, {
      custoBuscaPorChamada: 0.01,
      custoJulgamentoPorChamada: 0.002,
    });
    // 2 buscas * 0.01 + 1 julgamento * 0.002 = 0.022
    expect(html).toContain("0.0220");
    expect(html).toContain("Chamadas de API");
  });

  it("não referencia nenhum script ou link externo — abre sem internet", () => {
    const html = gerarRelatorioHTML(resultadoExemplo);
    expect(html).not.toMatch(/<script[^>]+src=/i);
    expect(html).not.toMatch(/<link[^>]+href=/i);
  });

  it("explica no rodapé que 🟢 não é verdade absoluta", () => {
    const html = gerarRelatorioHTML(resultadoExemplo);
    expect(html).toContain("não que ela é uma verdade absoluta");
  });
});
