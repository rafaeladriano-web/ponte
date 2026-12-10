import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
import { auditarComLighthouse } from "./lighthouse.js";
import { type ServidorFixture, servirFixture } from "./servidor-fixtures.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixtures = join(__dirname, "..", "fixtures");

describe("auditarComLighthouse", () => {
  let servidor: ServidorFixture;

  afterAll(async () => {
    await servidor?.fechar();
  });

  it("roda nos modos desktop e mobile e devolve notas de 0 a 1 nas 4 categorias", async () => {
    servidor = await servirFixture(join(fixtures, "site-bom"));
    const resultado = await auditarComLighthouse(`${servidor.url}/index.html`);

    for (const modo of ["desktop", "mobile"] as const) {
      for (const categoria of [
        "performance",
        "acessibilidade",
        "boasPraticas",
        "seo",
      ] as const) {
        const nota = resultado[modo][categoria];
        expect(nota).toBeGreaterThanOrEqual(0);
        expect(nota).toBeLessThanOrEqual(1);
      }
    }

    expect(resultado.mobile.tempoCarregamentoSegundos).not.toBeNull();
    expect(resultado.mobile.tempoCarregamentoSegundos).toBeGreaterThan(0);
    expect(resultado.mobile.screenshot).toMatch(/^data:image\//);
  }, 60000);
});
