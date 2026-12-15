export type NomeCriterio =
  | "objetivo"
  | "contexto"
  | "publico"
  | "formato"
  | "restricoes";

export interface ConfigCriterioBase {
  peso: number;
  lacuna: string;
}

export interface ConfigCriterioPalavras extends ConfigCriterioBase {
  marcadores: string[];
}

export interface ConfigCriterioObjetivo extends ConfigCriterioBase {
  verbos_acao: string[];
}

export interface ConfigCriterioContexto extends ConfigCriterioBase {
  marcadores: string[];
  tamanho_minimo_caracteres: number;
}

export interface ConfigCriterios {
  objetivo: ConfigCriterioObjetivo;
  contexto: ConfigCriterioContexto;
  publico: ConfigCriterioPalavras;
  formato: ConfigCriterioPalavras;
  restricoes: ConfigCriterioPalavras;
}

export interface NotaPorCriterio {
  criterio: NomeCriterio;
  pontos: number;
  pontosMaximos: number;
  atendido: boolean;
}

export interface AvaliacaoPedido {
  nota: number;
  porCriterio: NotaPorCriterio[];
  lacunas: string[];
  perguntas: string[];
  reescritaSugerida: string;
}
