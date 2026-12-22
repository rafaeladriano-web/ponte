import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { dump } from "js-yaml";
import { z } from "zod";
import { confirmarPadrao, perguntarPadrao } from "./io.js";
import { gerarRelatorioMarkdown, gerarResumo } from "./relatorio.js";
import { carregarContrato, ErroContrato } from "./schema.js";
import { verificarContrato } from "./verificar.js";

const CAMINHO_RELATORIO = "RELATORIO.md";

const verificadorInputSchema = z.record(z.string(), z.unknown());

const criterioInputSchema = z.object({
  id: z.string(),
  descricao: z.string(),
  verificador: verificadorInputSchema,
});

export function criarServidor(): McpServer {
  const server = new McpServer({ name: "contrato-tarefa", version: "0.0.0" });

  server.registerTool(
    "contrato_criar",
    {
      title: "Criar contrato",
      description:
        "Cria um .contrato.yaml a partir de uma estrutura já pronta de título e critérios (o agente monta os critérios, não é um assistente interativo).",
      inputSchema: {
        caminho: z.string().describe("Onde salvar o .contrato.yaml"),
        titulo: z.string(),
        criterios: z.array(criterioInputSchema),
      },
    },
    ({ caminho, titulo, criterios }) => {
      writeFileSync(caminho, dump({ titulo, criterios }), "utf8");
      return {
        content: [{ type: "text", text: `Contrato salvo em: ${caminho}` }],
      };
    },
  );

  server.registerTool(
    "contrato_verificar",
    {
      title: "Verificar contrato",
      description:
        "Roda todos os critérios de um .contrato.yaml e devolve o relatório. Critérios do tipo 'comando'/'numero_igual' pedem confirmação, a menos que pular_confirmacao seja true.",
      inputSchema: {
        caminho: z.string().default(".contrato.yaml"),
        pular_confirmacao: z.boolean().default(false),
      },
    },
    async ({ caminho, pular_confirmacao }) => {
      let contrato: ReturnType<typeof carregarContrato>;
      try {
        contrato = carregarContrato(caminho);
      } catch (erro) {
        const mensagem =
          erro instanceof ErroContrato ? erro.message : String(erro);
        return { content: [{ type: "text", text: mensagem }], isError: true };
      }

      const relatorio = await verificarContrato(contrato, {
        confirmar: confirmarPadrao,
        perguntar: perguntarPadrao,
        pular: pular_confirmacao,
      });

      writeFileSync(
        CAMINHO_RELATORIO,
        gerarRelatorioMarkdown(relatorio),
        "utf8",
      );
      return { content: [{ type: "text", text: gerarResumo(relatorio) }] };
    },
  );

  server.registerTool(
    "contrato_status",
    {
      title: "Status do contrato",
      description:
        "Lê o último RELATORIO.md gerado, sem rodar nada de novo (não dispara verificadores de comando).",
      inputSchema: {},
    },
    () => {
      if (!existsSync(CAMINHO_RELATORIO)) {
        return {
          content: [
            {
              type: "text",
              text: 'Nenhuma verificação rodada ainda. Use "contrato_verificar" primeiro.',
            },
          ],
        };
      }
      return {
        content: [
          { type: "text", text: readFileSync(CAMINHO_RELATORIO, "utf8") },
        ],
      };
    },
  );

  return server;
}

async function main(): Promise<void> {
  const server = criarServidor();
  await server.connect(new StdioServerTransport());
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
