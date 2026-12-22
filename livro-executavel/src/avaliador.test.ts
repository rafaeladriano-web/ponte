import { describe, expect, it } from "vitest";
import { montarChecklistOffline } from "./avaliador.js";
import { carregarLicao } from "./licao.js";

describe("montarChecklistOffline (C4)", () => {
  it("lista todos os critérios da rubrica como checklist", () => {
    const licao = carregarLicao(1);
    const checklist = montarChecklistOffline(licao.desafio);

    for (const c of licao.desafio.rubrica) {
      expect(checklist).toContain(c.criterio);
      expect(checklist).toContain(String(c.peso));
    }
  });

  it("inclui os exemplos de resposta fraca e forte", () => {
    const licao = carregarLicao(1);
    const checklist = montarChecklistOffline(licao.desafio);
    expect(checklist).toContain(licao.desafio.exemplo_resposta_fraca);
    expect(checklist).toContain(licao.desafio.exemplo_resposta_forte);
  });
});
