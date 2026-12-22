import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import { z } from "zod";
import type { Desafio } from "./tipos.js";

const LIMITE_PALAVRAS_LICAO = 1200;

const criterioRubricaSchema = z.object({
  criterio: z.string().min(1),
  descricao: z.string().min(1),
  peso: z.number().positive(),
});

const desafioSchema = z
  .object({
    objetivo: z.string().min(1),
    instrucoes: z.string().min(1),
    rubrica: z.array(criterioRubricaSchema).min(3).max(5),
    exemplo_resposta_fraca: z.string().min(1),
    exemplo_resposta_forte: z.string().min(1),
  })
  .superRefine((d, ctx) => {
    const soma = d.rubrica.reduce((total, c) => total + c.peso, 0);
    if (Math.abs(soma - 100) > 0.001) {
      ctx.addIssue(`os pesos da rubrica somam ${soma}, deveriam somar 100`);
    }
  });

export class ErroDesafio extends Error {}

/** Valida um objeto de desafio já parseado. */
export function validarDesafio(dados: unknown): Desafio {
  const resultado = desafioSchema.safeParse(dados);
  if (!resultado.success) {
    const primeiro = resultado.error.issues[0];
    throw new ErroDesafio(primeiro?.message ?? "desafio.yaml inválido");
  }
  return resultado.data;
}

/** Lê e valida um `desafio.yaml`. */
export function carregarDesafio(caminho: string): Desafio {
  const bruto = load(readFileSync(caminho, "utf8"));
  return validarDesafio(bruto);
}

/** Conta as palavras do corpo de uma lição (sem o título em `# `). */
export function contarPalavras(corpoMarkdown: string): number {
  const semTitulo = corpoMarkdown.replace(/^#\s.*$/m, "");
  const palavras = semTitulo.trim().split(/\s+/).filter(Boolean);
  return palavras.length;
}

export { LIMITE_PALAVRAS_LICAO };
