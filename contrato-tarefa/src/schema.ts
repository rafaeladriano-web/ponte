import { readFileSync } from "node:fs";
import { load, YAMLException } from "js-yaml";
import { z } from "zod";
import type { Contrato } from "./tipos.js";

const verificadorSchema = z.discriminatedUnion("tipo", [
  z.object({ tipo: z.literal("arquivo_existe"), caminho: z.string() }),
  z.object({
    tipo: z.literal("contem_texto"),
    caminho: z.string(),
    texto: z.string(),
  }),
  z.object({
    tipo: z.literal("json_campo"),
    caminho: z.string(),
    campo: z.string(),
    valor_esperado: z.unknown(),
  }),
  z.object({
    tipo: z.literal("numero_igual"),
    comando: z.string(),
    valor_esperado: z.number(),
    tolerancia: z.number().optional(),
  }),
  z.object({
    tipo: z.literal("comando"),
    comando: z.string(),
    codigo_saida_esperado: z.number().optional(),
    contem_texto: z.string().optional(),
    timeout_segundos: z.number().positive().optional(),
  }),
  z.object({
    tipo: z.literal("http"),
    url: z.string(),
    status_esperado: z.number().optional(),
    contem_texto: z.string().optional(),
  }),
  z.object({ tipo: z.literal("manual"), pergunta: z.string() }),
]);

const criterioSchema = z.object({
  id: z.string().min(1),
  descricao: z.string().min(1),
  verificador: verificadorSchema,
});

const contratoSchema = z.object({
  titulo: z.string().min(1),
  criterios: z.array(criterioSchema).min(1),
});

export class ErroContrato extends Error {}

/** Acha a primeira linha (1-based) do texto onde o nome do campo aparece. Heurística, não AST. */
function acharLinhaDoCampo(
  textoBruto: string,
  nomeCampo: string,
): number | undefined {
  const linhas = textoBruto.split("\n");
  for (let i = 0; i < linhas.length; i++) {
    if (new RegExp(`^\\s*${nomeCampo}\\s*:`).test(linhas[i] ?? "")) {
      return i + 1;
    }
  }
  return undefined;
}

/** Lê e valida um `.contrato.yaml`. Lança ErroContrato com mensagem em português e, quando possível, a linha. */
export function carregarContrato(caminho: string): Contrato {
  const textoBruto = readFileSync(caminho, "utf8");

  let bruto: unknown;
  try {
    bruto = load(textoBruto);
  } catch (erro) {
    if (erro instanceof YAMLException) {
      const linha = erro.mark ? erro.mark.line + 1 : undefined;
      const ondeTexto = linha ? ` (linha ${linha})` : "";
      throw new ErroContrato(
        `"${caminho}" tem um erro de sintaxe YAML${ondeTexto}: ${erro.reason}`,
      );
    }
    throw erro;
  }

  const resultado = contratoSchema.safeParse(bruto);
  if (!resultado.success) {
    const primeiro = resultado.error.issues[0];
    const caminhoCampo = primeiro?.path.join(".") || "(raiz)";
    const nomeCampo = String(primeiro?.path.at(-1) ?? "");
    const linha = nomeCampo
      ? acharLinhaDoCampo(textoBruto, nomeCampo)
      : undefined;
    const ondeTexto = linha ? ` (linha ${linha})` : "";
    throw new ErroContrato(
      `"${caminho}" está com o campo "${caminhoCampo}" inválido${ondeTexto}: ${primeiro?.message ?? "formato inesperado"}.`,
    );
  }

  return resultado.data as Contrato;
}
