#!/usr/bin/env node
// Substitua por um script real e determinístico. Sem chamadas de rede.

export function processar(entrada) {
  return entrada;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const entrada = process.argv[2];
  if (!entrada) {
    console.error("Uso: node scripts/exemplo.mjs <entrada>");
    process.exit(1);
  }
  console.log(processar(entrada));
}
