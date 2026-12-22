export type CorRecibo = "verde" | "amarelo" | "vermelho";

export interface ResultadoBusca {
  url: string;
  titulo: string;
  trecho: string;
}

/** Busca fontes para uma afirmação. Implementações reais chamam uma API externa (precisa de chave). */
export interface ProvedorBusca {
  nome: string;
  buscar(consulta: string): Promise<ResultadoBusca[]>;
}

/**
 * Avalia se um trecho de fonte sustenta uma afirmação.
 * Devolve uma confiança de 0 (não sustenta) a 1 (sustenta claramente).
 */
export interface Julgador {
  nome: string;
  julgar(afirmacao: string, trechoFonte: string): Promise<number>;
}

export interface ReciboAfirmacao {
  afirmacao: string;
  cor: CorRecibo;
  url?: string;
  trecho?: string;
  dominio?: string;
  motivoBusca?: string;
}

export interface ResultadoChecagem {
  recibos: ReciboAfirmacao[];
  chamadasBusca: number;
  chamadasJulgamento: number;
  chamadasEmCache: number;
}

export interface OpcoesChecagem {
  provedorBusca: ProvedorBusca;
  julgador: Julgador;
  lerPagina: (url: string) => Promise<string>;
  cache?: CachePaginas;
}

export interface CachePaginas {
  obterPagina(url: string): string | undefined;
  salvarPagina(url: string, conteudo: string): void;
  obterJulgamento(afirmacao: string, trecho: string): number | undefined;
  salvarJulgamento(afirmacao: string, trecho: string, confianca: number): void;
}
