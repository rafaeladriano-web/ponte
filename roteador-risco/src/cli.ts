import { pathToFileURL } from "node:url";
import { caminhoCategoriasPadrao } from "./caminho.js";
import { classificar } from "./classificador.js";
import { carregarCategorias } from "./schema.js";
import type { ResultadoClassificacao } from "./tipos.js";

export function formatarResultado(resultado: ResultadoClassificacao): string {
  if (!resultado.temRisco) {
    return "Nenhuma categoria de risco detectada.";
  }

  const linhas: string[] = [];
  for (const d of resultado.categorias) {
    linhas.push(`[${d.nivel.toUpperCase()}] ${d.categoria.nome}`);
    linhas.push(`  ${d.categoria.aviso}`);
    linhas.push(`  Consulte: ${d.categoria.quem_consultar}`);
    linhas.push(`  Sinais encontrados: ${d.sinaisEncontrados.join(", ")}`);
    linhas.push("");
  }
  return linhas.join("\n").trimEnd();
}

async function main(): Promise<void> {
  const pergunta = process.argv.slice(2).join(" ");
  if (!pergunta.trim()) {
    console.log('Uso: risco "sua pergunta aqui"');
    return;
  }

  const categorias = carregarCategorias(caminhoCategoriasPadrao());
  const resultado = classificar(pergunta, categorias);
  console.log(formatarResultado(resultado));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
