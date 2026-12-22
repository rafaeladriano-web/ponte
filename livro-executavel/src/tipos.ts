export interface CriterioRubrica {
  criterio: string;
  descricao: string;
  peso: number;
}

export interface Desafio {
  objetivo: string;
  instrucoes: string;
  rubrica: CriterioRubrica[];
  exemplo_resposta_fraca: string;
  exemplo_resposta_forte: string;
}

export interface Licao {
  numero: number;
  titulo: string;
  corpo: string;
  desafio: Desafio;
}
