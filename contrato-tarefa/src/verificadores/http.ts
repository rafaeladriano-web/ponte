import type { Criterio, CriterioHttp, ResultadoCriterio } from "../tipos.js";
import { limitarEvidencia } from "./util.js";

export async function verificarHttp(
  criterio: Criterio,
  verificador: CriterioHttp,
): Promise<ResultadoCriterio> {
  let resposta: Response;
  let corpo = "";
  try {
    resposta = await fetch(verificador.url);
    corpo = await resposta.text();
  } catch (erro) {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: `Falha ao acessar ${verificador.url}.`,
      motivo: `Erro de rede: ${erro instanceof Error ? erro.message : String(erro)}.`,
    };
  }

  const statusEsperado = verificador.status_esperado ?? 200;
  const statusBateu = resposta.status === statusEsperado;
  const textoBateu = verificador.contem_texto
    ? corpo.includes(verificador.contem_texto)
    : true;
  const passou = statusBateu && textoBateu;

  const motivos: string[] = [];
  if (!statusBateu)
    motivos.push(`status ${resposta.status}, esperava ${statusEsperado}`);
  if (!textoBateu)
    motivos.push(`corpo não contém "${verificador.contem_texto}"`);

  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou,
    evidencia: limitarEvidencia(`Status: ${resposta.status}\n${corpo}`),
    ...(passou ? {} : { motivo: motivos.join("; ") }),
  };
}
