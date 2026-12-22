import { readFileSync } from "node:fs";
import { z } from "zod";
import type { Categoria } from "./tipos.js";

const categoriaSchema = z.object({
  id: z.string().min(1),
  nome: z.string().min(1),
  por_que_e_arriscado: z.string().min(1),
  sinais: z.array(z.string()).min(1),
  exemplos: z.array(z.string()).min(1),
  aviso: z.string().min(1, "toda categoria precisa de um aviso"),
  quem_consultar: z
    .string()
    .min(1, "toda categoria precisa dizer quem consultar"),
});

const datasetSchema = z.array(categoriaSchema);

export class ErroDataset extends Error {}

/** Valida o dataset de categorias (array de objetos). Lança ErroDataset com a causa em português. */
export function validarDataset(dados: unknown): Categoria[] {
  const resultado = datasetSchema.safeParse(dados);
  if (!resultado.success) {
    const primeiro = resultado.error.issues[0];
    const caminho = primeiro?.path.join(".") || "(raiz)";
    throw new ErroDataset(
      `Categoria inválida em "${caminho}": ${primeiro?.message ?? "formato inesperado"}.`,
    );
  }

  const ids = resultado.data.map((c) => c.id);
  const idsDuplicados = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (idsDuplicados.length > 0) {
    throw new ErroDataset(
      `IDs de categoria duplicados: ${[...new Set(idsDuplicados)].join(", ")}.`,
    );
  }

  return resultado.data;
}

/** Lê e valida `dados/categorias.json`. */
export function carregarCategorias(caminho: string): Categoria[] {
  const dados = JSON.parse(readFileSync(caminho, "utf8"));
  return validarDataset(dados);
}
