import { existsSync, readFileSync } from "node:fs";
import type {
  Criterio,
  CriterioJsonCampo,
  ResultadoCriterio,
} from "../tipos.js";

/** Lê um campo de um objeto por caminho tipo "a.b.c". */
function lerCampo(objeto: unknown, caminho: string): unknown {
  return caminho.split(".").reduce<unknown>((atual, chave) => {
    if (atual && typeof atual === "object" && chave in atual) {
      return (atual as Record<string, unknown>)[chave];
    }
    return undefined;
  }, objeto);
}

export async function verificarJsonCampo(
  criterio: Criterio,
  verificador: CriterioJsonCampo,
): Promise<ResultadoCriterio> {
  if (!existsSync(verificador.caminho)) {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: `Arquivo não encontrado: ${verificador.caminho}`,
      motivo: `"${verificador.caminho}" não existe.`,
    };
  }

  let dados: unknown;
  try {
    dados = JSON.parse(readFileSync(verificador.caminho, "utf8"));
  } catch {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: `Não foi possível interpretar ${verificador.caminho} como JSON.`,
      motivo: `"${verificador.caminho}" não é um JSON válido.`,
    };
  }

  const valorObtido = lerCampo(dados, verificador.campo);
  const passou =
    JSON.stringify(valorObtido) === JSON.stringify(verificador.valor_esperado);

  return {
    id: criterio.id,
    descricao: criterio.descricao,
    passou,
    evidencia: `Campo "${verificador.campo}" = ${JSON.stringify(valorObtido)}`,
    ...(passou
      ? {}
      : {
          motivo: `Esperava "${verificador.campo}" = ${JSON.stringify(verificador.valor_esperado)}, obteve ${JSON.stringify(valorObtido)}.`,
        }),
  };
}
