import { describe, expect, it } from "vitest";
import {
  calcularNota,
  type DadosParaRelatorio,
  gerarRelatorioHTML,
  identificarProblemas,
  montarRelatorio,
} from "./relatorio.js";
import type { ResultadoLighthouse } from "./tipos.js";

function notaLighthouse(valor: number): ResultadoLighthouse {
  return {
    performance: valor,
    acessibilidade: valor,
    boasPraticas: valor,
    seo: valor,
    tempoCarregamentoSegundos: valor > 0.8 ? 2 : 8,
    screenshot: "data:image/jpeg;base64,AAAA",
  };
}

const dadosBons: DadosParaRelatorio = {
  url: "https://exemplo.com.br",
  negocio: "Padaria Exemplo",
  desktop: notaLighthouse(0.95),
  mobile: notaLighthouse(0.92),
  heuristicas: {
    mobileFriendly: true,
    https: true,
    temIndicioDePrivacidade: true,
    negocioLocal: {
      telefoneClicavel: true,
      endereco: true,
      horario: true,
      mapa: true,
    },
  },
  links: { totalVerificados: 10, quebrados: [], bloqueadosPorRobots: [] },
};

const dadosRuins: DadosParaRelatorio = {
  url: "http://exemplo.com.br",
  negocio: "Loja Exemplo",
  desktop: notaLighthouse(0.3),
  mobile: notaLighthouse(0.25),
  heuristicas: {
    mobileFriendly: false,
    https: false,
    temIndicioDePrivacidade: false,
    negocioLocal: {
      telefoneClicavel: false,
      endereco: false,
      horario: false,
      mapa: false,
    },
  },
  links: {
    totalVerificados: 5,
    quebrados: [
      {
        url: "http://exemplo.com.br/a",
        status: 404,
        encontradoEm: "http://exemplo.com.br",
      },
      {
        url: "http://exemplo.com.br/b",
        status: 404,
        encontradoEm: "http://exemplo.com.br",
      },
      {
        url: "http://exemplo.com.br/c",
        status: 500,
        encontradoEm: "http://exemplo.com.br",
      },
    ],
    bloqueadosPorRobots: [],
  },
};

describe("calcularNota", () => {
  it("dá nota alta para um site bom", () => {
    expect(calcularNota(dadosBons)).toBeGreaterThanOrEqual(8);
  });

  it("dá nota baixa para um site com vários problemas", () => {
    expect(calcularNota(dadosRuins)).toBeLessThanOrEqual(3);
  });

  it("nunca sai do intervalo 0-10", () => {
    expect(calcularNota(dadosBons)).toBeLessThanOrEqual(10);
    expect(calcularNota(dadosRuins)).toBeGreaterThanOrEqual(0);
  });
});

describe("identificarProblemas", () => {
  it("não encontra problemas importantes num site bom", () => {
    expect(identificarProblemas(dadosBons)).toHaveLength(0);
  });

  it("lista no máximo 5 problemas, dos mais graves para os menos graves", () => {
    const problemas = identificarProblemas(dadosRuins);
    expect(problemas.length).toBeGreaterThan(0);
    expect(problemas.length).toBeLessThanOrEqual(5);

    const indices = problemas.map(
      (p) => ({ alta: 0, media: 1, baixa: 2 })[p.gravidade],
    );
    const ordenado = [...indices].sort((a, b) => a - b);
    expect(indices).toEqual(ordenado);
  });

  it("aponta especificamente mobile, HTTPS e links quebrados no site ruim", () => {
    const titulos = identificarProblemas(dadosRuins).map((p) => p.titulo);
    expect(titulos).toContain("Site não se adapta ao celular");
    expect(titulos).toContain("Site sem conexão segura");
    expect(titulos).toContain("Links quebrados no site");
  });
});

describe("gerarRelatorioHTML", () => {
  it("inclui a nota, o negócio e a lista de problemas", () => {
    const html = gerarRelatorioHTML(montarRelatorio(dadosRuins));
    expect(html).toContain("Loja Exemplo");
    expect(html).toContain("Site não se adapta ao celular");
    expect(html).toContain("data:image/jpeg;base64,AAAA");
  });

  it("não deixa nenhum termo técnico sem explicação ao lado (parênteses nos próximos caracteres)", () => {
    const html = gerarRelatorioHTML(montarRelatorio(dadosRuins));
    const termosTecnicos = ["HTTPS", "Lighthouse", "SEO", "viewport"];

    for (const termo of termosTecnicos) {
      let indice = html.indexOf(termo);
      let encontrouAlgumaOcorrencia = false;
      while (indice !== -1) {
        encontrouAlgumaOcorrencia = true;
        const depois = html.slice(
          indice + termo.length,
          indice + termo.length + 6,
        );
        expect(
          depois,
          `"${termo}" em "...${html.slice(indice, indice + 60)}..." deveria ter "(" logo depois`,
        ).toContain("(");
        indice = html.indexOf(termo, indice + termo.length);
      }
      expect(
        encontrouAlgumaOcorrencia,
        `esperava encontrar o termo "${termo}" em algum lugar do relatório de teste`,
      ).toBe(true);
    }
  });

  it("é um documento HTML válido (abre com <!doctype html>)", () => {
    const html = gerarRelatorioHTML(montarRelatorio(dadosBons));
    expect(html.trimStart().toLowerCase().startsWith("<!doctype html>")).toBe(
      true,
    );
  });
});
