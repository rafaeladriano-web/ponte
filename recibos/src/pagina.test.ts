import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { lerPagina } from "./pagina.js";

describe("lerPagina", () => {
  let baseUrl: string;
  const servidor = createServer((req, res) => {
    if (req.url === "/quebrado") {
      res.writeHead(404).end("não achei");
      return;
    }
    res
      .writeHead(200, { "Content-Type": "text/html" })
      .end(
        "<html><head><style>body{color:red}</style></head><body><h1>Título</h1><p>O Brasil foi descoberto em 1500.</p><script>alert(1)</script></body></html>",
      );
  });

  beforeAll(() => {
    return new Promise<void>((resolve) => {
      servidor.listen(0, "127.0.0.1", () => {
        const { port } = servidor.address() as AddressInfo;
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  afterAll(() => {
    return new Promise<void>((resolve) => servidor.close(() => resolve()));
  });

  it("busca uma URL de verdade e devolve só o texto, sem tags", async () => {
    const texto = await lerPagina(baseUrl);
    expect(texto).toContain("O Brasil foi descoberto em 1500.");
    expect(texto).not.toContain("<");
    expect(texto).not.toContain("alert(1)");
  });

  it("lança erro claro quando a página não existe", async () => {
    await expect(lerPagina(`${baseUrl}/quebrado`)).rejects.toThrow("404");
  });
});
