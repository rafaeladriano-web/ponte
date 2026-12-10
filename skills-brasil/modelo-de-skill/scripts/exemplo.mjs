#!/usr/bin/env node
// Substitua por um script real e determinístico. Sem chamadas de rede.
import { pathToFileURL } from "node:url";

export function processar(entrada) {
  return entrada;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const entrada = process.argv[2];
  if (!entrada) {
    console.error("Uso: node scripts/exemplo.mjs <entrada>");
    process.exit(1);
  }
  console.log(processar(entrada));
}
