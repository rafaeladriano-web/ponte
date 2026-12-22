import { fileURLToPath } from "node:url";

/** Caminho absoluto de `dados/categorias.json`, independente de onde o comando é rodado. */
export function caminhoCategoriasPadrao(): string {
  return fileURLToPath(new URL("../dados/categorias.json", import.meta.url));
}
