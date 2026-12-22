import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { ProvedorBuscaFalso } from "./busca.js";
import { CacheSqlite, caminhoCacheDaPadrao } from "./cache.js";
import { JulgadorPalavrasChave } from "./julgador.js";
import { lerPagina } from "./pagina.js";
import { checarDocumento } from "./pipeline.js";
import { gerarRelatorioHTML } from "./relatorio.js";

async function comandoChecar(caminhoArquivo: string): Promise<void> {
  const texto = readFileSync(caminhoArquivo, "utf8");
  const cache = CacheSqlite.abrir(caminhoCacheDaPadrao());

  const temProvedorReal = Boolean(process.env.RECIBOS_PROVEDOR_BUSCA);
  if (!temProvedorReal) {
    console.log(
      "Sem provedor de busca real configurado — rodando em modo heurístico. " +
        "Toda afirmação vai sair 🔴 até um provedor de busca de verdade ser configurado " +
        "(ver README).",
    );
  }

  const resultado = await checarDocumento(texto, {
    provedorBusca: new ProvedorBuscaFalso(),
    julgador: new JulgadorPalavrasChave(),
    lerPagina,
    cache,
  });

  const html = gerarRelatorioHTML(resultado);
  const caminhoSaida = `${caminhoArquivo.replace(/\.[^.]+$/, "")}.recibos.html`;
  writeFileSync(caminhoSaida, html, "utf8");

  console.log(
    `${resultado.recibos.length} afirmações checadas. Relatório salvo em: ${caminhoSaida}`,
  );
  cache.fechar();
}

async function main(): Promise<void> {
  const [, , comando, caminhoArquivo] = process.argv;

  if (comando === "checar" && caminhoArquivo) {
    await comandoChecar(caminhoArquivo);
    return;
  }

  console.log("Uso:\n  recibos checar arquivo.md");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
