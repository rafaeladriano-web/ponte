export interface ResultadoLighthouse {
  performance: number;
  acessibilidade: number;
  boasPraticas: number;
  seo: number;
  /** Tempo estimado de carregamento (Speed Index), em segundos. */
  tempoCarregamentoSegundos: number | null;
  /** Screenshot final da página, como data URI (jpeg), se o Lighthouse gerou uma. */
  screenshot: string | null;
}

export interface ChecagensHeuristicas {
  mobileFriendly: boolean;
  https: boolean;
  temIndicioDePrivacidade: boolean;
  negocioLocal: {
    telefoneClicavel: boolean;
    endereco: boolean;
    horario: boolean;
    mapa: boolean;
  };
}

export interface LinkQuebrado {
  url: string;
  status: number;
  encontradoEm: string;
}

export interface ResultadoLinks {
  totalVerificados: number;
  quebrados: LinkQuebrado[];
  bloqueadosPorRobots: string[];
}

export interface Problema {
  titulo: string;
  explicacao: string;
  gravidade: "alta" | "media" | "baixa";
}

export interface RelatorioSite {
  url: string;
  negocio: string;
  geradoEm: string;
  nota: number;
  desktop: ResultadoLighthouse;
  mobile: ResultadoLighthouse;
  heuristicas: ChecagensHeuristicas;
  links: ResultadoLinks;
  problemas: Problema[];
}
