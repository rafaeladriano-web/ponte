import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";
import { describe, expect, it } from "vitest";
import { avaliarPedido } from "./avaliador.js";
import { carregarCriterios } from "./criterios.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const caminhoCriterios = join(__dirname, "..", "criterios.yaml");
const config = carregarCriterios(caminhoCriterios);

describe("avaliarPedido — casos básicos", () => {
  it("nunca devolve mais de 2 perguntas", () => {
    const resultado = avaliarPedido("oi", config);
    expect(resultado.perguntas.length).toBeLessThanOrEqual(2);
  });

  it("funciona sem rede e sem chave (é só heurística local)", () => {
    // Não há nenhuma chamada de rede neste módulo — a prova é que o teste
    // roda normalmente no mesmo ambiente de CI isolado dos outros testes.
    const resultado = avaliarPedido(
      "escreva um e-mail para um cliente",
      config,
    );
    expect(resultado.nota).toBeGreaterThan(0);
  });

  it("pedido completo (todos os 5 elementos) não tem lacunas nem perguntas", () => {
    const resultado = avaliarPedido(
      "escreva um e-mail para investidor sobre o atraso do cliente, em até 100 palavras, sem jargão técnico",
      config,
    );
    expect(resultado.lacunas).toHaveLength(0);
    expect(resultado.perguntas).toHaveLength(0);
    expect(resultado.nota).toBe(100);
  });

  it("a reescrita sugerida nunca substitui o texto original — só acrescenta dicas", () => {
    const resultado = avaliarPedido("escreva algo", config);
    expect(resultado.reescritaSugerida.startsWith("escreva algo")).toBe(true);
  });
});

describe("avaliarPedido — 20 pedidos de exemplo (fixtures/pedidos.yaml)", () => {
  interface PedidoExemplo {
    texto: string;
    faixa: "baixa" | "media" | "alta";
  }

  const caminhoFixtures = join(__dirname, "..", "fixtures", "pedidos.yaml");
  const pedidos = load(
    readFileSync(caminhoFixtures, "utf8"),
  ) as PedidoExemplo[];

  function faixaDaNota(nota: number): "baixa" | "media" | "alta" {
    if (nota <= 30) return "baixa";
    if (nota <= 65) return "media";
    return "alta";
  }

  it("tem exatamente 20 pedidos de exemplo", () => {
    expect(pedidos).toHaveLength(20);
  });

  it("acerta a faixa esperada em pelo menos 16 dos 20 pedidos (critério do prompt original)", () => {
    const detalhes = pedidos.map((p) => {
      const nota = avaliarPedido(p.texto, config).nota;
      const faixaObtida = faixaDaNota(nota);
      return {
        texto: p.texto,
        esperado: p.faixa,
        obtido: faixaObtida,
        nota,
        acertou: faixaObtida === p.faixa,
      };
    });

    const acertos = detalhes.filter((d) => d.acertou).length;

    // Lei 3: relatar o resultado real, mesmo que fique abaixo do esperado.
    console.log(
      `\nAvaliador offline acertou a faixa em ${acertos}/${pedidos.length} pedidos de exemplo.`,
    );
    for (const d of detalhes.filter((d) => !d.acertou)) {
      console.log(
        `  ✗ "${d.texto}" → nota ${d.nota} (${d.obtido}), esperado ${d.esperado}`,
      );
    }

    expect(acertos).toBeGreaterThanOrEqual(16);
  });
});
