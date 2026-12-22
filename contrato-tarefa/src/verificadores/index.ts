import type {
  Criterio,
  OpcoesVerificacao,
  ResultadoCriterio,
} from "../tipos.js";
import { verificarArquivoExiste } from "./arquivoExiste.js";
import { verificarComando } from "./comando.js";
import { verificarContemTexto } from "./contemTexto.js";
import { verificarHttp } from "./http.js";
import { verificarJsonCampo } from "./jsonCampo.js";
import { verificarManual } from "./manual.js";
import { verificarNumeroIgual } from "./numeroIgual.js";

/** Roda o verificador certo para um critério. Nunca deixa um erro interno virar ✅ (C6). */
export async function rodarVerificador(
  criterio: Criterio,
  opcoes: OpcoesVerificacao,
): Promise<ResultadoCriterio> {
  try {
    const v = criterio.verificador;
    switch (v.tipo) {
      case "arquivo_existe":
        return await verificarArquivoExiste(criterio, v);
      case "contem_texto":
        return await verificarContemTexto(criterio, v);
      case "json_campo":
        return await verificarJsonCampo(criterio, v);
      case "numero_igual":
        return await verificarNumeroIgual(criterio, v, opcoes);
      case "comando":
        return await verificarComando(criterio, v, opcoes);
      case "http":
        return await verificarHttp(criterio, v);
      case "manual":
        return await verificarManual(criterio, v, opcoes);
    }
  } catch (erro) {
    return {
      id: criterio.id,
      descricao: criterio.descricao,
      passou: false,
      evidencia: "O verificador deu erro interno antes de terminar.",
      motivo: erro instanceof Error ? erro.message : String(erro),
    };
  }
}
