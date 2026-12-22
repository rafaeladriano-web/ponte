import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { criarServidor } from "./servidor-mcp.js";

describe("servidor MCP (contrato-tarefa)", () => {
  let pasta: string;
  let dirAnterior: string;
  let client: Client;

  beforeEach(async () => {
    pasta = mkdtempSync(join(tmpdir(), "contrato-mcp-teste-"));
    dirAnterior = process.cwd();
    process.chdir(pasta);

    const server = criarServidor();
    const [transporteCliente, transporteServidor] =
      InMemoryTransport.createLinkedPair();
    client = new Client({ name: "cliente-de-teste", version: "0.0.0" });
    await Promise.all([
      server.connect(transporteServidor),
      client.connect(transporteCliente),
    ]);
  });

  afterEach(() => {
    process.chdir(dirAnterior);
    rmSync(pasta, { recursive: true, force: true });
  });

  it("C7 — responde à listagem de ferramentas com as 3 tools registradas", async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual([
      "contrato_criar",
      "contrato_status",
      "contrato_verificar",
    ]);
  });

  it("contrato_status antes de qualquer verificação avisa que nada rodou ainda", async () => {
    const resposta = await client.callTool({ name: "contrato_status" });
    const conteudo = resposta.content as { type: string; text: string }[];
    expect(conteudo[0]?.text).toContain("Nenhuma verificação rodada");
  });

  it("contrato_criar + contrato_verificar + contrato_status funcionam de ponta a ponta", async () => {
    writeFileSync(join(pasta, "arquivo-alvo.txt"), "conteudo de teste");

    await client.callTool({
      name: "contrato_criar",
      arguments: {
        caminho: ".contrato.yaml",
        titulo: "Contrato de teste",
        criterios: [
          {
            id: "C1",
            descricao: "arquivo-alvo.txt existe",
            verificador: {
              tipo: "arquivo_existe",
              caminho: "arquivo-alvo.txt",
            },
          },
        ],
      },
    });
    expect(existsSync(join(pasta, ".contrato.yaml"))).toBe(true);

    const respostaVerificar = await client.callTool({
      name: "contrato_verificar",
      arguments: { caminho: ".contrato.yaml", pular_confirmacao: true },
    });
    const conteudoVerificar = respostaVerificar.content as {
      type: string;
      text: string;
    }[];
    expect(conteudoVerificar[0]?.text).toContain("C1");
    expect(existsSync(join(pasta, "RELATORIO.md"))).toBe(true);

    const respostaStatus = await client.callTool({ name: "contrato_status" });
    const conteudoStatus = respostaStatus.content as {
      type: string;
      text: string;
    }[];
    expect(conteudoStatus[0]?.text).toBe(
      readFileSync(join(pasta, "RELATORIO.md"), "utf8"),
    );
  });
});
