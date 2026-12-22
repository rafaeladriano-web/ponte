import { existsSync, readFileSync } from "node:fs";
import type {
  Criterio,
  CriterioContemTexto,
  ResultadoCriterio,
} from "../tipos.js";
import { limitarEvidencia } from "./util.js";

export async function verificarContemTexto(
  criterio: Criterio,
  verificador: CriterioContemTexto,
): Promise<ResultadoCriterio> {
  if (!existsSync(verificador.caminho)) {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: `Arquivo não encontrado: ${verificador.caminho}`,
      motivo: `"${verificador.caminho}" não existe — não dá pra procurar o texto.`,
    };
  }

  const conteudo = readFileSync(verificador.caminho, "utf8");
  const contem = conteudo.includes(verificador.texto);
  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou: contem,
    evidencia: limitarEvidencia(conteudo),
    ...(contem
      ? {}
      : {
          motivo: `"${verificador.texto}" não foi encontrado em ${verificador.caminho}.`,
        }),
  };
}
