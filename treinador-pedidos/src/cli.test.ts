import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { avaliarPedido } from "./avaliador.js";
import { formatarAvaliacao, formatarPadrao } from "./cli.js";
import { carregarCriterios } from "./criterios.js";

const config = carregarCriterios(
  join(import.meta.dirname, "..", "criterios.yaml"),
);

describe("formatarAvaliacao", () => {
  it("mostra a nota e as perguntas quando faltam coisas", () => {
    const texto = formatarAvaliacao(avaliarPedido("oi", config));
    expect(texto).toContain("Nota: 0/100");
    expect(texto).toContain("Perguntas pra melhorar");
  });

  it("não mostra bloco de perguntas quando o pedido está completo", () => {
    const texto = formatarAvaliacao(
      avaliarPedido(
        "escreva um e-mail para investidor sobre o atraso do cliente, em até 100 palavras, sem jargão técnico",
        config,
      ),
    );
    expect(texto).toContain("Nota: 100/100");
    expect(texto).not.toContain("Perguntas pra melhorar");
  });
});

describe("formatarPadrao", () => {
  it("avisa quando ainda não há dados suficientes", () => {
    expect(formatarPadrao([], config)).toContain("Ainda não há avaliações");
  });

  it("lista o critério com a dica de lacuna correspondente", () => {
    const texto = formatarPadrao(
      [{ criterio: "formato", ocorrencias: 3 }],
      config,
    );
    expect(texto).toContain("formato (3x)");
    expect(texto).toContain(config.formato.lacuna);
  });
});
