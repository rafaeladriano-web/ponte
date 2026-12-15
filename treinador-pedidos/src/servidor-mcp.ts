import type { DatabaseSync } from "node:sqlite";
import { fileURLToPath, pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { avaliarPedido } from "./avaliador.js";
import { carregarCriterios } from "./criterios.js";
import {
  abrirHistorico,
  caminhoHistoricoPadrao,
  meuPadrao,
  registrarAvaliacao,
  registrarResultado,
} from "./historico.js";
import type { ConfigCriterios } from "./tipos.js";

export interface OpcoesServidor {
  caminhoCriterios: string;
  caminhoHistorico: string;
}

/** Monta o servidor MCP com os 3 tools, ligado a um histórico e critérios específicos (útil para testes). */
export function criarServidor(opcoes: OpcoesServidor): {
  server: McpServer;
  db: DatabaseSync;
} {
  const config: ConfigCriterios = carregarCriterios(opcoes.caminhoCriterios);
  const db = abrirHistorico(opcoes.caminhoHistorico);

  const server = new McpServer({
    name: "treinador-pedidos",
    version: "0.0.0",
  });

  server.registerTool(
    "avaliar_pedido",
    {
      title: "Avaliar pedido",
      description:
        "Avalia um pedido para IA (nota 0-100), aponta o que falta (até 2 perguntas) e sugere uma reescrita. 100% offline.",
      inputSchema: {
        texto: z.string().describe("O pedido que a pessoa quer fazer à IA"),
      },
    },
    ({ texto }) => {
      const avaliacao = avaliarPedido(texto, config);
      const id = registrarAvaliacao(db, texto, avaliacao);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ id, ...avaliacao }, null, 2),
          },
        ],
      };
    },
  );

  server.registerTool(
    "meu_padrao",
    {
      title: "Meu padrão",
      description:
        "Mostra as lacunas mais frequentes nos pedidos avaliados até agora (o que você mais esquece de incluir).",
      inputSchema: {},
    },
    () => {
      const padrao = meuPadrao(db);
      return {
        content: [{ type: "text", text: JSON.stringify(padrao, null, 2) }],
      };
    },
  );

  server.registerTool(
    "registrar_resultado",
    {
      title: "Registrar resultado",
      description:
        "Registra se a resposta da IA para um pedido avaliado (pelo id devolvido por avaliar_pedido) ficou boa ou não.",
      inputSchema: {
        id: z.number().int().describe("O id devolvido por avaliar_pedido"),
        ficouBom: z.boolean().describe("Se a resposta da IA ficou boa"),
      },
    },
    ({ id, ficouBom }) => {
      registrarResultado(db, id, ficouBom);
      return {
        content: [{ type: "text", text: "Resultado registrado." }],
      };
    },
  );

  return { server, db };
}

async function main(): Promise<void> {
  const caminhoCriterios = fileURLToPath(
    new URL("../criterios.yaml", import.meta.url),
  );
  const { server } = criarServidor({
    caminhoCriterios,
    caminhoHistorico: caminhoHistoricoPadrao(),
  });
  await server.connect(new StdioServerTransport());
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
