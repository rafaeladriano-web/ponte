import type { ProvedorBusca, ResultadoBusca } from "./tipos.js";

/**
 * Provedor de busca falso, para testes e para rodar a pipeline sem chave
 * de API nenhuma. Devolve resultados fixos registrados por consulta.
 */
export class ProvedorBuscaFalso implements ProvedorBusca {
  nome = "falso";
  private resultados = new Map<string, ResultadoBusca[]>();
  chamadas = 0;

  registrar(consulta: string, resultados: ResultadoBusca[]): void {
    this.resultados.set(consulta, resultados);
  }

  async buscar(consulta: string): Promise<ResultadoBusca[]> {
    this.chamadas++;
    return this.resultados.get(consulta) ?? [];
  }
}
