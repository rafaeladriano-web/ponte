import type {
  Criterio,
  CriterioComando,
  OpcoesVerificacao,
  ResultadoCriterio,
} from "../tipos.js";
import { executarComandoComConfirmacao, limitarEvidencia } from "./util.js";

export async function verificarComando(
  criterio: Criterio,
  verificador: CriterioComando,
  opcoes: OpcoesVerificacao,
): Promise<ResultadoCriterio> {
  const resultado = await executarComandoComConfirmacao(
    verificador.comando,
    opcoes,
    verificador.timeout_segundos,
  );

  if (!resultado.ok) {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: resultado.evidencia,
      motivo: resultado.motivo,
    };
  }

  const codigoEsperado = verificador.codigo_saida_esperado ?? 0;
  const codigoBateu = resultado.codigoSaida === codigoEsperado;
  const textoBateu = verificador.contem_texto
    ? resultado.saida.includes(verificador.contem_texto)
    : true;
  const passou = codigoBateu && textoBateu;

  const motivos: string[] = [];
  if (!codigoBateu) {
    motivos.push(
      `código de saída ${resultado.codigoSaida}, esperava ${codigoEsperado}`,
    );
  }
  if (!textoBateu) {
    motivos.push(`saída não contém "${verificador.contem_texto}"`);
  }

  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou,
    evidencia: limitarEvidencia(resultado.saida || "(sem saída)"),
    ...(passou ? {} : { motivo: motivos.join("; ") }),
  };
}
