import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { carregarDesafio, contarPalavras } from "./schema.js";
import type { Licao } from "./tipos.js";

/** Pasta `licoes/` do projeto, independente de onde o comando é rodado. */
export function pastaLicoesPadrao(): string {
  return fileURLToPath(new URL("../licoes", import.meta.url));
}

function nomePastaDaLicao(pastaLicoes: string, numero: number): string {
  const prefixo = String(numero).padStart(2, "0");
  const encontrada = readdirSync(pastaLicoes).find((nome) =>
    nome.startsWith(`${prefixo}-`),
  );
  if (!encontrada) {
    throw new Error(`Lição ${numero} não encontrada em ${pastaLicoes}.`);
  }
  return encontrada;
}

/** Carrega `licao.md` + `desafio.yaml` de uma lição pelo número. */
export function carregarLicao(
  numero: number,
  pastaLicoes = pastaLicoesPadrao(),
): Licao {
  const nomePasta = nomePastaDaLicao(pastaLicoes, numero);
  const caminhoLicao = `${pastaLicoes}/${nomePasta}/licao.md`;
  const caminhoDesafio = `${pastaLicoes}/${nomePasta}/desafio.yaml`;

  if (!existsSync(caminhoLicao)) throw new Error(`${caminhoLicao} não existe.`);
  if (!existsSync(caminhoDesafio))
    throw new Error(`${caminhoDesafio} não existe.`);

  const corpo = readFileSync(caminhoLicao, "utf8");
  const tituloMatch = corpo.match(/^#\s+(.+)$/m);
  const titulo = tituloMatch?.[1] ?? `Lição ${numero}`;

  return {
    numero,
    titulo,
    corpo,
    desafio: carregarDesafio(caminhoDesafio),
  };
}

export { contarPalavras };
