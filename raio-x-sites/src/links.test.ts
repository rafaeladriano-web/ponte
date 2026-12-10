import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { verificarLinks } from "./links.js";
import { type ServidorFixture, servirFixture } from "./servidor-fixtures.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixtures = join(__dirname, "..", "fixtures");

describe("verificarLinks", () => {
  let servidor: ServidorFixture | undefined;

  afterEach(async () => {
    await servidor?.fechar();
    servidor = undefined;
  });

  it("encontra o link quebrado e respeita o robots.txt (não reporta /privacidade.html como quebrado nem ok)", async () => {
    servidor = await servirFixture(join(fixtures, "site-link-quebrado"));
    const resultado = await verificarLinks(`${servidor.url}/index.html`);

    expect(
      resultado.quebrados.some((q) =>
        q.url.includes("pagina-que-nao-existe.html"),
      ),
    ).toBe(true);
    expect(
      resultado.bloqueadosPorRobots.some((u) => u.includes("privacidade.html")),
    ).toBe(true);
    expect(resultado.totalVerificados).toBeGreaterThan(0);
  }, 20000);

  it("não encontra links quebrados no site bom", async () => {
    servidor = await servirFixture(join(fixtures, "site-bom"));
    const resultado = await verificarLinks(`${servidor.url}/index.html`);
    expect(resultado.quebrados).toEqual([]);
  }, 20000);

  it("respeita o limite de requisições", async () => {
    servidor = await servirFixture(join(fixtures, "site-bom"));
    const resultado = await verificarLinks(`${servidor.url}/index.html`, {
      limiteRequisicoes: 1,
    });
    expect(resultado.totalVerificados).toBeLessThanOrEqual(1);
  }, 20000);
});
