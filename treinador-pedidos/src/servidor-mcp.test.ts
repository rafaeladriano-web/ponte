import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { criarServidor } from "./servidor-mcp.js";

const caminhoCriterios = join(import.meta.dirname, "..", "criterios.yaml");

describe("servidor MCP (treinador-pedidos)", () => {
  let pasta: string;
  let client: Client;
  let db: ReturnType<typeof criarServidor>["db"];

  beforeEach(async () => {
    pasta = mkdtempSync(join(tmpdir(), "treinador-mcp-teste-"));
    const { server, db: dbCriado } = criarServidor({
      caminhoCriterios,
      caminhoHistorico: join(pasta, "historico.sqlite"),
    });
    db = dbCriado;

    const [transporteCliente, transporteServidor] =
      InMemoryTransport.createLinkedPair();
    client = new Client({ name: "cliente-de-teste", version: "0.0.0" });
    await Promise.all([
      server.connect(transporteServidor),
      client.connect(transporteCliente),
    ]);
  });

  afterEach(() => {
    db.close();
    rmSync(pasta, { recursive: true, force: true });
  });

  it("C4 — responde à listagem de ferramentas com as 3 tools registradas", async () => {
    const { tools } = await client.listTools();
    const nomes = tools.map((t) => t.name).sort();
    expect(nomes).toEqual([
      "avaliar_pedido",
      "meu_padrao",
      "registrar_resultado",
    ]);
  });

  it("C5 — avaliar_pedido registra no histórico, e meu_padrao reflete as lacunas", async () => {
    const resposta = await client.callTool({
      name: "avaliar_pedido",
      arguments: { texto: "oi" },
    });
    const conteudo = resposta.content as { type: string; text: string }[];
    const avaliacao = JSON.parse(conteudo[0]?.text ?? "{}") as {
      id: number;
      nota: number;
    };
    expect(avaliacao.nota).toBe(0);
    expect(typeof avaliacao.id).toBe("number");

    // "oi" tem as 5 lacunas; repetir mais vezes um texto que já tem
    // "objetivo" (mas falta o resto) faz as outras 4 lacunas ficarem mais
    // frequentes que "objetivo" — evita empate entre as 5 na mesma contagem.
    await client.callTool({
      name: "avaliar_pedido",
      arguments: { texto: "escreva algo" },
    });
    await client.callTool({
      name: "avaliar_pedido",
      arguments: { texto: "escreva outra coisa" },
    });

    const respostaPadrao = await client.callTool({ name: "meu_padrao" });
    const conteudoPadrao = respostaPadrao.content as {
      type: string;
      text: string;
    }[];
    const padrao = JSON.parse(conteudoPadrao[0]?.text ?? "[]") as {
      criterio: string;
      ocorrencias: number;
    }[];
    expect(padrao.length).toBeGreaterThan(0);
    expect(padrao.map((p) => p.criterio)).not.toContain("objetivo");

    await client.callTool({
      name: "registrar_resultado",
      arguments: { id: avaliacao.id, ficouBom: true },
    });
    const linha = db
      .prepare("SELECT ficou_bom FROM resultados WHERE avaliacao_id = ?")
      .get(avaliacao.id) as { ficou_bom: number } | undefined;
    expect(linha?.ficou_bom).toBe(1);
    // Timeout maior que o padrão (5s): este teste faz 5 chamadas MCP
    // seguidas, cada uma lendo/escrevendo no SQLite via node:sqlite — em
    // runner de CI Windows compartilhado e sob carga (rodando junto com as
    // suítes dos outros 6 projetos no `pnpm verificar` da raiz), isso já
    // estourou o padrão uma vez de verdade (CI #13, windows-latest).
  }, 15_000);
});
