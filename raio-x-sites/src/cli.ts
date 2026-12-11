#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { analisarLote, analisarSite, lerListaDeSites } from "./analisar.js";

function formatarResumo(
  resultado: Awaited<ReturnType<typeof analisarSite>>,
): string {
  const linhas = [
    `Nota: ${resultado.relatorio.nota.toFixed(1)}/10`,
    `Relatório HTML: ${resultado.caminhoHtml}`,
  ];
  if (resultado.caminhoPdf)
    linhas.push(`Relatório PDF: ${resultado.caminhoPdf}`);
  return linhas.join("\n");
}

async function comandoAnalisar(args: string[]): Promise<void> {
  const url = args[0];
  const iNegocio = args.indexOf("--negocio");
  const negocio = iNegocio !== -1 ? args[iNegocio + 1] : undefined;

  if (!url) {
    console.error('Uso: raio-x analisar <url> --negocio "Nome do negócio"');
    process.exit(1);
  }

  console.log(`Analisando ${url}...`);
  const resultado = await analisarSite(url, negocio ?? url);
  console.log(formatarResumo(resultado));
}

async function comandoLote(args: string[]): Promise<void> {
  const caminhoLista = args[0];
  if (!caminhoLista) {
    console.error(
      'Uso: raio-x lote <arquivo.txt>\nCada linha: "url,Nome do negócio" (ou só a url). Linhas começando com # são ignoradas.',
    );
    process.exit(1);
  }

  const texto = await readFile(caminhoLista, "utf8");
  const sites = lerListaDeSites(texto);
  if (sites.length === 0) {
    console.error(`Nenhum site encontrado em "${caminhoLista}".`);
    process.exit(1);
  }

  console.log(`Analisando ${sites.length} site(s), um de cada vez...`);
  const resultados = await analisarLote(sites);

  for (const { site, resultado, erro } of resultados) {
    if (resultado) {
      console.log(
        `\n${site.negocio}: nota ${resultado.relatorio.nota.toFixed(1)}/10 → ${resultado.caminhoHtml}`,
      );
    } else {
      console.error(`\n${site.negocio}: erro — ${erro}`);
    }
  }
}

async function main(): Promise<void> {
  const [comando, ...resto] = process.argv.slice(2);

  if (comando === "analisar") {
    await comandoAnalisar(resto);
    return;
  }
  if (comando === "lote") {
    await comandoLote(resto);
    return;
  }

  console.error(
    'Uso:\n  raio-x analisar <url> --negocio "Nome do negócio"\n  raio-x lote <arquivo.txt>',
  );
  process.exit(1);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main().catch((e) => {
    console.error(`Erro: ${e instanceof Error ? e.message : String(e)}`);
    process.exit(1);
  });
}
