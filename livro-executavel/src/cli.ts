import { pathToFileURL } from "node:url";
import { montarChecklistOffline } from "./avaliador.js";
import { carregarLicao } from "./licao.js";

function lerFlag(args: string[], nome: string): string | undefined {
  const indice = args.indexOf(nome);
  return indice >= 0 ? args[indice + 1] : undefined;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const comando = args[0];

  if (comando !== "avaliar") {
    console.log("Uso: avaliar --licao N resposta.md");
    return;
  }

  const licaoTexto = lerFlag(args, "--licao");
  const caminhoResposta = args
    .slice(1)
    .find((a, i, resto) => !a.startsWith("--") && resto[i - 1] !== "--licao");

  if (!licaoTexto) {
    console.error("Faltou --licao N");
    process.exitCode = 1;
    return;
  }

  const licao = carregarLicao(Number(licaoTexto));

  if (!process.env.ANTHROPIC_API_KEY) {
    console.log(`${licao.titulo}\n`);
    console.log(montarChecklistOffline(licao.desafio));
    if (caminhoResposta) {
      console.log(
        `\n(Modo offline — a resposta em "${caminhoResposta}" não é lida nem enviada a lugar nenhum.)`,
      );
    }
    return;
  }

  // Modo IA: pendente de ANTHROPIC_API_KEY disponível pra testar de verdade (ver CONTRATO.md).
  console.log(
    "Modo IA ainda não implementado nesta versão — use o modo offline (sem ANTHROPIC_API_KEY).",
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
