import type {
  Criterio,
  CriterioNumeroIgual,
  OpcoesVerificacao,
  ResultadoCriterio,
} from "../tipos.js";
import { executarComandoComConfirmacao } from "./util.js";

export async function verificarNumeroIgual(
  criterio: Criterio,
  verificador: CriterioNumeroIgual,
  opcoes: OpcoesVerificacao,
): Promise<ResultadoCriterio> {
  const resultado = await executarComandoComConfirmacao(
    verificador.comando,
    opcoes,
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

  const valorObtido = Number(resultado.saida.trim());
  if (Number.isNaN(valorObtido)) {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: `Saída do comando: "${resultado.saida.trim()}"`,
      motivo: `A saída de "${verificador.comando}" não é um número.`,
    };
  }

  const tolerancia = verificador.tolerancia ?? 0;
  const diferenca = Math.abs(valorObtido - verificador.valor_esperado);
  const passou = diferenca <= tolerancia;

  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou,
    evidencia: `Obtido: ${valorObtido} · Esperado: ${verificador.valor_esperado} (tolerância ${tolerancia})`,
    ...(passou
      ? {}
      : {
          motivo: `${valorObtido} difere de ${verificador.valor_esperado} em mais que a tolerância de ${tolerancia}.`,
        }),
  };
}
