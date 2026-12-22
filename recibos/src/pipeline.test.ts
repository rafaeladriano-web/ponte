import { describe, expect, it } from "vitest";
import { ProvedorBuscaFalso } from "./busca.js";
import { CacheEmMemoria } from "./cache.js";
import { JulgadorPalavrasChave } from "./julgador.js";
import { checarAfirmacoes, checarDocumento } from "./pipeline.js";
import type { OpcoesChecagem } from "./tipos.js";

function opcoesBase(busca: ProvedorBuscaFalso): OpcoesChecagem {
  return {
    provedorBusca: busca,
    julgador: new JulgadorPalavrasChave(),
    lerPagina: async () => {
      throw new Error(
        "lerPagina não deveria ser chamada quando o resultado já tem trecho",
      );
    },
  };
}

describe("checarAfirmacoes (C2 — pipeline com provedor plugável)", () => {
  it("afirmação sem nenhum resultado de busca vira 🔴 explicando o que foi buscado (C5)", async () => {
    const busca = new ProvedorBuscaFalso();
    const resultado = await checarAfirmacoes(
      ["O céu é verde"],
      opcoesBase(busca),
    );

    expect(resultado.recibos).toHaveLength(1);
    expect(resultado.recibos[0]?.cor).toBe("vermelho");
    expect(resultado.recibos[0]?.motivoBusca).toContain("O céu é verde");
    expect(resultado.recibos[0]?.url).toBeUndefined();
  });

  it("afirmação com fonte que a sustenta vira 🟢 com URL e trecho (C5)", async () => {
    const busca = new ProvedorBuscaFalso();
    busca.registrar("O Brasil foi descoberto em 1500", [
      {
        url: "https://exemplo.com/historia",
        titulo: "História do Brasil",
        trecho:
          "O Brasil foi descoberto oficialmente em 1500 pelos portugueses.",
      },
    ]);

    const resultado = await checarAfirmacoes(
      ["O Brasil foi descoberto em 1500"],
      opcoesBase(busca),
    );

    const recibo = resultado.recibos[0];
    expect(recibo?.cor).toBe("verde");
    expect(recibo?.url).toBe("https://exemplo.com/historia");
    expect(recibo?.trecho).toBeTruthy();
    expect(recibo?.dominio).toBe("exemplo.com");
  });

  it("afirmação com fonte fraca (pouca sobreposição) vira 🟡 ou 🔴, nunca 🟢 indevido", async () => {
    const busca = new ProvedorBuscaFalso();
    busca.registrar("O Brasil foi descoberto em 1500", [
      {
        url: "https://exemplo.com/outro-assunto",
        titulo: "Outro assunto",
        trecho: "Receita de bolo de chocolate com cobertura de morango.",
      },
    ]);

    const resultado = await checarAfirmacoes(
      ["O Brasil foi descoberto em 1500"],
      opcoesBase(busca),
    );
    expect(resultado.recibos[0]?.cor).not.toBe("verde");
  });

  it("conta as chamadas de busca e de julgamento", async () => {
    const busca = new ProvedorBuscaFalso();
    busca.registrar("afirmação A", [
      {
        url: "https://a.com",
        titulo: "A",
        trecho: "trecho relacionado com afirmação A",
      },
    ]);
    const resultado = await checarAfirmacoes(
      ["afirmação A"],
      opcoesBase(busca),
    );
    expect(resultado.chamadasBusca).toBe(1);
    expect(resultado.chamadasJulgamento).toBe(1);
  });
});

describe("checarDocumento", () => {
  it("extrai as afirmações do texto e roda a pipeline nelas", async () => {
    const busca = new ProvedorBuscaFalso();
    const resultado = await checarDocumento(
      "Oi! O Brasil foi descoberto em 1500. Você gostou?",
      opcoesBase(busca),
    );
    expect(resultado.recibos).toHaveLength(1);
    expect(resultado.recibos[0]?.afirmacao).toBe(
      "O Brasil foi descoberto em 1500.",
    );
  });
});

describe("cache (C6 — segunda execução não repete leitura de página nem julgamento)", () => {
  it("usa o cache de página e de julgamento na segunda checagem do mesmo texto", async () => {
    let chamadasLerPagina = 0;
    const busca = new ProvedorBuscaFalso();
    busca.registrar("O Brasil foi descoberto em 1500", [
      {
        url: "https://exemplo.com/historia",
        titulo: "História",
        trecho: "", // força a pipeline a ir buscar a página de verdade
      },
    ]);

    const cache = new CacheEmMemoria();
    const opcoes: OpcoesChecagem = {
      provedorBusca: busca,
      julgador: new JulgadorPalavrasChave(),
      lerPagina: async () => {
        chamadasLerPagina++;
        return "Em 1500 o Brasil foi oficialmente descoberto pelos portugueses.";
      },
      cache,
    };

    const primeira = await checarAfirmacoes(
      ["O Brasil foi descoberto em 1500"],
      opcoes,
    );
    const segunda = await checarAfirmacoes(
      ["O Brasil foi descoberto em 1500"],
      opcoes,
    );

    expect(chamadasLerPagina).toBe(1); // só a primeira vez leu a página de verdade
    expect(primeira.chamadasJulgamento).toBe(1);
    expect(segunda.chamadasJulgamento).toBe(0); // segunda vez veio do cache
    expect(segunda.chamadasEmCache).toBeGreaterThan(0);
    expect(segunda.recibos[0]?.cor).toBe(primeira.recibos[0]?.cor);
  });
});
