import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import type { ConfigCriterios } from "./tipos.js";

/** Lê e valida criterios.yaml. Lança erro claro se faltar um critério ou campo. */
export function carregarCriterios(caminho: string): ConfigCriterios {
  const texto = readFileSync(caminho, "utf8");
  const dados = load(texto) as Partial<ConfigCriterios> | undefined;

  if (!dados || typeof dados !== "object") {
    throw new Error(`"${caminho}" não parece um YAML de critérios válido.`);
  }

  const obrigatorios: (keyof ConfigCriterios)[] = [
    "objetivo",
    "contexto",
    "publico",
    "formato",
    "restricoes",
  ];
  for (const chave of obrigatorios) {
    if (!dados[chave]) {
      throw new Error(`"${caminho}" está sem o critério "${chave}".`);
    }
    if (
      typeof dados[chave]?.peso !== "number" ||
      typeof dados[chave]?.lacuna !== "string"
    ) {
      throw new Error(
        `Critério "${chave}" em "${caminho}" precisa de "peso" (número) e "lacuna" (texto).`,
      );
    }
  }

  return dados as ConfigCriterios;
}
