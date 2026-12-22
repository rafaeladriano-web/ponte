import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { dump } from "js-yaml";
import { conduzirCriacaoDeContrato } from "./assistente.js";
import {
  confirmarPadrao,
  fecharInterfacePadrao,
  perguntarPadrao,
} from "./io.js";
import { gerarRelatorioMarkdown, gerarResumo } from "./relatorio.js";
import { carregarContrato, ErroContrato } from "./schema.js";
import type { RelatorioVerificacao } from "./tipos.js";
import { verificarContrato } from "./verificar.js";

const CAMINHO_PADRAO = ".contrato.yaml";
const CAMINHO_RELATORIO = "RELATORIO.md";

async function comandoCriar(caminhoSaida: string): Promise<void> {
  const contrato = await conduzirCriacaoDeContrato(perguntarPadrao);
  writeFileSync(caminhoSaida, dump(contrato), "utf8");
  console.log(`Contrato salvo em: ${caminhoSaida}`);
}

async function comandoVerificar(
  caminho: string,
  pularConfirmacao: boolean,
): Promise<void> {
  let contrato: ReturnType<typeof carregarContrato>;
  try {
    contrato = carregarContrato(caminho);
  } catch (erro) {
    if (erro instanceof ErroContrato) {
      console.error(erro.message);
      process.exitCode = 1;
      return;
    }
    throw erro;
  }

  const relatorio: RelatorioVerificacao = await verificarContrato(contrato, {
    confirmar: confirmarPadrao,
    perguntar: perguntarPadrao,
    pular: pularConfirmacao,
  });

  writeFileSync(CAMINHO_RELATORIO, gerarRelatorioMarkdown(relatorio), "utf8");
  console.log(gerarResumo(relatorio));
  console.log(`\nRelatório completo em: ${CAMINHO_RELATORIO}`);
  process.exitCode = relatorio.tudoPassou ? 0 : 1;
}

function comandoStatus(): void {
  if (!existsSync(CAMINHO_RELATORIO)) {
    console.log(
      `Nenhuma verificação rodada ainda. Rode "contrato verificar" primeiro.`,
    );
    return;
  }
  console.log(readFileSync(CAMINHO_RELATORIO, "utf8"));
}

async function main(): Promise<void> {
  const [, , comando, ...resto] = process.argv;
  const pularConfirmacao = resto.includes("--sim");
  const caminho = resto.find((a) => !a.startsWith("--")) ?? CAMINHO_PADRAO;

  try {
    if (comando === "criar") {
      await comandoCriar(caminho);
      return;
    }
    if (comando === "verificar") {
      await comandoVerificar(caminho, pularConfirmacao);
      return;
    }
    if (comando === "status") {
      comandoStatus();
      return;
    }

    console.log(
      "Uso:\n  contrato criar [caminho.yaml]\n  contrato verificar [caminho.yaml] [--sim]\n  contrato status",
    );
  } finally {
    fecharInterfacePadrao();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
