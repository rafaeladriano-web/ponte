import { execSync } from "node:child_process";
import type { OpcoesVerificacao } from "../tipos.js";

const LIMITE_LINHAS_EVIDENCIA = 40;
const TIMEOUT_PADRAO_SEGUNDOS = 60;

/** Corta a evidência em no máximo 40 linhas, como o contrato exige. */
export function limitarEvidencia(texto: string): string {
  const linhas = texto.split("\n");
  if (linhas.length <= LIMITE_LINHAS_EVIDENCIA) return texto;
  const cortado = linhas.slice(0, LIMITE_LINHAS_EVIDENCIA).join("\n");
  const resto = linhas.length - LIMITE_LINHAS_EVIDENCIA;
  return `${cortado}\n… (+${resto} linhas cortadas)`;
}

export type ResultadoExecucao =
  | { ok: true; saida: string; codigoSaida: number }
  | { ok: false; motivo: string; evidencia: string };

/**
 * Roda um comando de shell com confirmação (a menos que `opcoes.pular`) e
 * timeout. Compartilhado entre os verificadores `comando` e `numero_igual`,
 * já que os dois executam processos — os "Cuidados" do contrato valem para
 * qualquer execução, não só para o verificador `comando`.
 */
export async function executarComandoComConfirmacao(
  comando: string,
  opcoes: OpcoesVerificacao,
  timeoutSegundos = TIMEOUT_PADRAO_SEGUNDOS,
): Promise<ResultadoExecucao> {
  if (!opcoes.pular) {
    const autorizado = await opcoes.confirmar(comando);
    if (!autorizado) {
      return {
        ok: false,
        evidencia: "Execução cancelada pela pessoa.",
        motivo:
          "O comando não foi autorizado a rodar (sem --sim e a pessoa recusou).",
      };
    }
  }

  try {
    const saida = execSync(comando, {
      timeout: timeoutSegundos * 1000,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { ok: true, saida, codigoSaida: 0 };
  } catch (erro) {
    const erroExec = erro as {
      status?: number | null;
      stdout?: string;
      stderr?: string;
      signal?: string | null;
      killed?: boolean;
    };
    if (erroExec.killed || erroExec.signal === "SIGTERM") {
      return {
        ok: false,
        evidencia: `Comando não terminou em ${timeoutSegundos}s.`,
        motivo: `Timeout: "${comando}" foi encerrado por demorar demais.`,
      };
    }
    return {
      ok: true,
      saida: (erroExec.stdout ?? "") + (erroExec.stderr ?? ""),
      codigoSaida: erroExec.status ?? 1,
    };
  }
}
