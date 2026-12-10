import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
import { buscarCaminhosProibidos, caminhoProibido } from "./robots.js";
import { type ServidorFixture, servirFixture } from "./servidor-fixtures.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixtures = join(__dirname, "..", "fixtures");

describe("buscarCaminhosProibidos + caminhoProibido", () => {
  let servidor: ServidorFixture;

  afterAll(async () => {
    if (servidor) await servidor.fechar();
  });

  it("lê o robots.txt da fixture com-link-quebrado e bloqueia /privacidade.html", async () => {
    servidor = await servirFixture(join(fixtures, "site-link-quebrado"));
    const proibidos = await buscarCaminhosProibidos(servidor.url);
    expect(proibidos).toContain("/privacidade.html");
    expect(caminhoProibido(proibidos, `${servidor.url}/privacidade.html`)).toBe(
      true,
    );
    expect(caminhoProibido(proibidos, `${servidor.url}/index.html`)).toBe(
      false,
    );
  });

  it("devolve lista vazia quando não existe robots.txt (não bloqueia nada)", async () => {
    const semRobots = await servirFixture(join(fixtures, "site-bom"));
    try {
      const proibidos = await buscarCaminhosProibidos(semRobots.url);
      expect(proibidos).toEqual([]);
    } finally {
      await semRobots.fechar();
    }
  });
});
