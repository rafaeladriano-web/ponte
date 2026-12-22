import { caminhoCategoriasPadrao } from "./caminho.js";
import { classificar } from "./classificador.js";
import { carregarCategorias } from "./schema.js";
import type { ResultadoClassificacao } from "./tipos.js";

interface EntradaHook {
  prompt?: string;
}

/** Monta o texto de aviso (uma linha por categoria detectada) pro hook mostrar/injetar. */
export function montarAvisoHook(resultado: ResultadoClassificacao): string {
  return resultado.categorias
    .map(
      (d) =>
        `⚠️ ${d.categoria.nome}: ${d.categoria.aviso} (consulte: ${d.categoria.quem_consultar})`,
    )
    .join("\n");
}

/** Monta a saída JSON que o hook UserPromptSubmit do Claude Code espera. */
export function montarSaidaHook(
  resultado: ResultadoClassificacao,
): string | null {
  if (!resultado.temRisco) return null;

  const aviso = montarAvisoHook(resultado);
  return JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext: aviso,
    },
    systemMessage: aviso,
  });
}

async function lerStdin(): Promise<string> {
  const pedacos: Buffer[] = [];
  for await (const pedaco of process.stdin) {
    pedacos.push(pedaco as Buffer);
  }
  return Buffer.concat(pedacos).toString("utf8");
}

async function main(): Promise<void> {
  const entradaBruta = await lerStdin();
  const entrada = JSON.parse(entradaBruta) as EntradaHook;
  const pergunta = entrada.prompt ?? "";

  const categorias = carregarCategorias(caminhoCategoriasPadrao());
  const resultado = classificar(pergunta, categorias);

  const saida = montarSaidaHook(resultado);
  if (saida) console.log(saida);
  process.exit(0);
}

main().catch((erro: unknown) => {
  // Em caso de erro, não bloqueia o prompt (exit != 0 e != 2 só mostra um aviso não-bloqueante).
  console.error(erro);
  process.exit(1);
});
