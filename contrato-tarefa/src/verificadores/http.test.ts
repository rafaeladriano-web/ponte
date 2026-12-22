import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Criterio } from "../tipos.js";
import { verificarHttp } from "./http.js";

const criterio: Criterio = {
  id: "C1",
  descricao: "teste",
  verificador: { tipo: "http", url: "" },
};

describe("verificarHttp", () => {
  let baseUrl: string;
  const servidor = createServer((req, res) => {
    if (req.url === "/quebrado") {
      res.writeHead(500).end("erro");
      return;
    }
    res
      .writeHead(200, { "Content-Type": "text/plain" })
      .end("tudo bem por aqui");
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

  it("passa com status e texto esperados", async () => {
    const r = await verificarHttp(criterio, {
      tipo: "http",
      url: baseUrl,
      status_esperado: 200,
      contem_texto: "tudo bem",
    });
    expect(r.passou).toBe(true);
  });

  it("falha com motivo quando o status é diferente do esperado", async () => {
    const r = await verificarHttp(criterio, {
      tipo: "http",
      url: `${baseUrl}/quebrado`,
      status_esperado: 200,
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("status 500");
  });

  it("falha quando o endereço não existe (erro de rede não vira ✅)", async () => {
    const r = await verificarHttp(criterio, {
      tipo: "http",
      url: "http://127.0.0.1:1",
    });
    expect(r.passou).toBe(false);
    expect(r.motivo).toContain("Erro de rede");
  });
});
