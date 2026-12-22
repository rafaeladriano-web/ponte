import { describe, expect, it } from "vitest";
import { gerarRelatorioMarkdown, gerarResumo } from "./relatorio.js";
import type { RelatorioVerificacao } from "./tipos.js";

const relatorioOk: RelatorioVerificacao = {
  titulo: "Teste",
  geradoEm: "2026-01-01T00:00:00.000Z",
  tudoPassou: true,
  resultados: [
    {
      id: "C1",
      descricao: "existe",
      passou: true,
      evidencia: "Arquivo encontrado",
    },
  ],
};

const relatorioComFalha: RelatorioVerificacao = {
  titulo: "Teste",
  geradoEm: "2026-01-01T00:00:00.000Z",
  tudoPassou: false,
  resultados: [
    {
      id: "C1",
      descricao: "existe",
      passou: true,
      evidencia: "Arquivo encontrado",
    },
    {
      id: "C2",
      descricao: "funciona",
      passou: false,
      evidencia: "saída vazia",
      motivo: "deu ruim",
    },
  ],
};

describe("gerarRelatorioMarkdown", () => {
  it("marca ✅ geral quando tudo passou", () => {
    const md = gerarRelatorioMarkdown(relatorioOk);
    expect(md).toContain("✅ tudo passou");
    expect(md).toContain("✅ C1");
  });

  it("marca ❌ geral e mostra o motivo de cada falha", () => {
    const md = gerarRelatorioMarkdown(relatorioComFalha);
    expect(md).toContain("❌ há critérios pendentes");
    expect(md).toContain("❌ C2");
    expect(md).toContain("deu ruim");
  });
});

describe("gerarResumo", () => {
  it("lista cada critério com seu ícone", () => {
    const resumo = gerarResumo(relatorioComFalha);
    expect(resumo).toContain("✅ C1");
    expect(resumo).toContain("❌ C2");
  });
});
