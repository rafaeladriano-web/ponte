import type { Desafio } from "./tipos.js";

/**
 * Modo offline (sem ANTHROPIC_API_KEY): não dá nota sozinho — mostra a
 * rubrica como checklist de autoavaliação. Julgar se um texto cumpre um
 * critério é tarefa de compreensão de linguagem, não de regra offline.
 */
export function montarChecklistOffline(desafio: Desafio): string {
  const linhas = [
    `Objetivo: ${desafio.objetivo}`,
    "",
    "Sem chave de IA configurada — avalie sua resposta você mesmo com esta rubrica:",
    "",
  ];

  for (const c of desafio.rubrica) {
    linhas.push(`[ ] ${c.criterio} (${c.peso} pontos)`);
    linhas.push(`    ${c.descricao}`);
  }

  linhas.push("");
  linhas.push("Compare sua resposta com os exemplos abaixo:");
  linhas.push("");
  linhas.push("— Exemplo de resposta fraca —");
  linhas.push(desafio.exemplo_resposta_fraca);
  linhas.push("");
  linhas.push("— Exemplo de resposta forte —");
  linhas.push(desafio.exemplo_resposta_forte);

  return linhas.join("\n");
}
