export interface CriterioArquivoExiste {
  tipo: "arquivo_existe";
  caminho: string;
}

export interface CriterioContemTexto {
  tipo: "contem_texto";
  caminho: string;
  texto: string;
}

export interface CriterioJsonCampo {
  tipo: "json_campo";
  caminho: string;
  campo: string;
  valor_esperado: unknown;
}

export interface CriterioNumeroIgual {
  tipo: "numero_igual";
  comando: string;
  valor_esperado: number;
  tolerancia?: number;
}

export interface CriterioComando {
  tipo: "comando";
  comando: string;
  codigo_saida_esperado?: number;
  contem_texto?: string;
  timeout_segundos?: number;
}

export interface CriterioHttp {
  tipo: "http";
  url: string;
  status_esperado?: number;
  contem_texto?: string;
}

export interface CriterioManual {
  tipo: "manual";
  pergunta: string;
}

export type Verificador =
  | CriterioArquivoExiste
  | CriterioContemTexto
  | CriterioJsonCampo
  | CriterioNumeroIgual
  | CriterioComando
  | CriterioHttp
  | CriterioManual;

export interface Criterio {
  id: string;
  descricao: string;
  verificador: Verificador;
}

export interface Contrato {
  titulo: string;
  criterios: Criterio[];
}

export interface ResultadoCriterio {
  id: string;
  descricao: string;
  passou: boolean;
  evidencia: string;
  motivo?: string;
}

export interface RelatorioVerificacao {
  titulo: string;
  geradoEm: string;
  resultados: ResultadoCriterio[];
  tudoPassou: boolean;
}

/** Pergunta algo à pessoa e devolve a resposta (produção: readline; testes: função fake). */
export type FuncaoPerguntar = (pergunta: string) => Promise<string>;

/** Pede confirmação antes de rodar um comando perigoso. */
export type FuncaoConfirmar = (comando: string) => Promise<boolean>;

export interface OpcoesVerificacao {
  confirmar: FuncaoConfirmar;
  perguntar: FuncaoPerguntar;
  pular: boolean;
}
