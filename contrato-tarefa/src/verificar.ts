import type {
  Contrato,
  OpcoesVerificacao,
  RelatorioVerificacao,
} from "./tipos.js";
import { rodarVerificador } from "./verificadores/index.js";

/** Roda todos os critérios do contrato, em ordem, e monta o relatório. */
export async function verificarContrato(
  contrato: Contrato,
  opcoes: OpcoesVerificacao,
): Promise<RelatorioVerificacao> {
  const resultados = [];
  for (const criterio of contrato.criterios) {
    resultados.push(await rodarVerificador(criterio, opcoes));
  }

  return {
    titulo: contrato.titulo,
    geradoEm: new Date().toISOString(),
    resultados,
    tudoPassou: resultados.every((r) => r.passou),
  };
}
