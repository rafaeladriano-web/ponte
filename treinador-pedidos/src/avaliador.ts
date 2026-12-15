import type {
  AvaliacaoPedido,
  ConfigCriterios,
  NomeCriterio,
  NotaPorCriterio,
} from "./tipos.js";

function contemAlgum(textoMin: string, termos: string[]): boolean {
  return termos.some((t) => textoMin.includes(t.toLowerCase()));
}

function avaliarObjetivo(
  textoMin: string,
  config: ConfigCriterios["objetivo"],
): boolean {
  return contemAlgum(textoMin, config.verbos_acao);
}

function avaliarContexto(
  texto: string,
  textoMin: string,
  config: ConfigCriterios["contexto"],
): boolean {
  return (
    contemAlgum(textoMin, config.marcadores) ||
    texto.length >= config.tamanho_minimo_caracteres
  );
}

function avaliarComMarcadores(
  textoMin: string,
  config: { marcadores: string[] },
): boolean {
  return contemAlgum(textoMin, config.marcadores);
}

/** Avalia um pedido com as heurísticas de criterios.yaml — sem IA, sem rede. */
export function avaliarPedido(
  texto: string,
  config: ConfigCriterios,
): AvaliacaoPedido {
  const textoMin = texto.toLowerCase();

  const resultadosPorCriterio: Record<NomeCriterio, boolean> = {
    objetivo: avaliarObjetivo(textoMin, config.objetivo),
    contexto: avaliarContexto(texto, textoMin, config.contexto),
    publico: avaliarComMarcadores(textoMin, config.publico),
    formato: avaliarComMarcadores(textoMin, config.formato),
    restricoes: avaliarComMarcadores(textoMin, config.restricoes),
  };

  const ordem: NomeCriterio[] = [
    "objetivo",
    "contexto",
    "publico",
    "formato",
    "restricoes",
  ];
  const porCriterio: NotaPorCriterio[] = ordem.map((criterio) => {
    const atendido = resultadosPorCriterio[criterio];
    const pontosMaximos = config[criterio].peso;
    return {
      criterio,
      atendido,
      pontos: atendido ? pontosMaximos : 0,
      pontosMaximos,
    };
  });

  const nota = porCriterio.reduce((soma, c) => soma + c.pontos, 0);
  const lacunas = ordem
    .filter((c) => !resultadosPorCriterio[c])
    .map((c) => config[c].lacuna);
  const perguntas = lacunas.slice(0, 2);

  return {
    nota,
    porCriterio,
    lacunas,
    perguntas,
    reescritaSugerida: sugerirReescrita(
      texto,
      ordem.filter((c) => !resultadosPorCriterio[c]),
    ),
  };
}

const DICA_POR_CRITERIO: Record<NomeCriterio, string> = {
  objetivo: '[diga o que você quer: ex. "escreva", "resuma", "compare"]',
  contexto: "[conte o contexto: por que precisa disso, para qual projeto]",
  publico: "[diga para quem é: iniciante, especialista, cliente...]",
  formato: "[diga o formato: lista, tabela, parágrafo, e-mail...]",
  restricoes: "[diga restrições: tamanho máximo, prazo, o que evitar]",
};

/** Monta uma versão reescrita sugerida — sempre uma sugestão, nunca substitui o pedido original sem a pessoa aceitar. */
function sugerirReescrita(
  texto: string,
  criteriosFaltando: NomeCriterio[],
): string {
  if (criteriosFaltando.length === 0) return texto;
  const dicas = criteriosFaltando.map((c) => DICA_POR_CRITERIO[c]).join(" ");
  return `${texto.trim()} ${dicas}`;
}
