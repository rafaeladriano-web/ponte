import type {
  Criterio,
  CriterioManual,
  OpcoesVerificacao,
  ResultadoCriterio,
} from "../tipos.js";

const RESPOSTAS_SIM = new Set(["s", "sim", "y", "yes"]);

export async function verificarManual(
  criterio: Criterio,
  verificador: CriterioManual,
  opcoes: OpcoesVerificacao,
): Promise<ResultadoCriterio> {
  const resposta = await opcoes.perguntar(`${verificador.pergunta} (s/n) `);
  const passou = RESPOSTAS_SIM.has(resposta.trim().toLowerCase());

  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou,
    evidencia: `Pergunta: "${verificador.pergunta}" — resposta da pessoa: "${resposta}"`,
    ...(passou ? {} : { motivo: "A pessoa respondeu que não." }),
  };
}
