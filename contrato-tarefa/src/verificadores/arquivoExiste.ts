import { existsSync } from "node:fs";
import type {
  Criterio,
  CriterioArquivoExiste,
  ResultadoCriterio,
} from "../tipos.js";

export async function verificarArquivoExiste(
  criterio: Criterio,
  verificador: CriterioArquivoExiste,
): Promise<ResultadoCriterio> {
  const existe = existsSync(verificador.caminho);
  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou: existe,
    evidencia: existe
      ? `Arquivo encontrado: ${verificador.caminho}`
      : `Arquivo não encontrado: ${verificador.caminho}`,
    ...(existe ? {} : { motivo: `"${verificador.caminho}" não existe.` }),
  };
}
