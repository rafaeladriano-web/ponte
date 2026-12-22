import type { RelatorioVerificacao } from "./tipos.js";

/** Monta o RELATORIO.md a partir do resultado da verificação. */
export function gerarRelatorioMarkdown(
  relatorio: RelatorioVerificacao,
): string {
  const linhas: string[] = [];
  linhas.push(`# Relatório — ${relatorio.titulo}`);
  linhas.push("");
  linhas.push(`Gerado em: ${relatorio.geradoEm}`);
  linhas.push("");
  linhas.push(
    relatorio.tudoPassou
      ? "**Resultado geral: ✅ tudo passou.**"
      : "**Resultado geral: ❌ há critérios pendentes.**",
  );
  linhas.push("");

  for (const r of relatorio.resultados) {
    linhas.push(`## ${r.passou ? "✅" : "❌"} ${r.id} — ${r.descricao}`);
    if (!r.passou && r.motivo) {
      linhas.push("");
      linhas.push(`**Motivo:** ${r.motivo}`);
    }
    linhas.push("");
    linhas.push("Evidência:");
    linhas.push("```");
    linhas.push(r.evidencia);
    linhas.push("```");
    linhas.push("");
  }

  return linhas.join("\n");
}

/** Resumo curto (pra `contrato status` e pro MCP), sem reler nada do disco. */
export function gerarResumo(relatorio: RelatorioVerificacao): string {
  const linhas = [
    `${relatorio.titulo} — gerado em ${relatorio.geradoEm}`,
    relatorio.tudoPassou
      ? "Resultado geral: ✅ tudo passou."
      : "Resultado geral: ❌ há pendências.",
    "",
  ];
  for (const r of relatorio.resultados) {
    linhas.push(`${r.passou ? "✅" : "❌"} ${r.id} — ${r.descricao}`);
  }
  return linhas.join("\n");
}
