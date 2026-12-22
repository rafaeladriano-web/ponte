import { extrairAfirmacoes } from "./extrator.js";
import type {
  OpcoesChecagem,
  ReciboAfirmacao,
  ResultadoBusca,
  ResultadoChecagem,
} from "./tipos.js";
import { cortarTrecho, extrairTrechoRelevante } from "./trecho.js";

const MAX_PALAVRAS_TRECHO = 25;
const LIMIAR_VERDE = 0.7;
const LIMIAR_AMARELO = 0.4;

function corPorConfianca(confianca: number): "verde" | "amarelo" | "vermelho" {
  if (confianca >= LIMIAR_VERDE) return "verde";
  if (confianca >= LIMIAR_AMARELO) return "amarelo";
  return "vermelho";
}

interface Contadores {
  chamadasBusca: number;
  chamadasJulgamento: number;
  chamadasEmCache: number;
}

async function obterTextoDaFonte(
  resultado: ResultadoBusca,
  opcoes: OpcoesChecagem,
  contadores: Contadores,
): Promise<string | undefined> {
  if (resultado.trecho) return resultado.trecho;

  const emCache = opcoes.cache?.obterPagina(resultado.url);
  if (emCache !== undefined) {
    contadores.chamadasEmCache++;
    return emCache;
  }

  try {
    const conteudo = await opcoes.lerPagina(resultado.url);
    opcoes.cache?.salvarPagina(resultado.url, conteudo);
    return conteudo;
  } catch {
    return undefined;
  }
}

async function julgarComCache(
  afirmacao: string,
  trecho: string,
  opcoes: OpcoesChecagem,
  contadores: Contadores,
): Promise<number> {
  const emCache = opcoes.cache?.obterJulgamento(afirmacao, trecho);
  if (emCache !== undefined) {
    contadores.chamadasEmCache++;
    return emCache;
  }
  const confianca = await opcoes.julgador.julgar(afirmacao, trecho);
  contadores.chamadasJulgamento++;
  opcoes.cache?.salvarJulgamento(afirmacao, trecho, confianca);
  return confianca;
}

async function checarUmaAfirmacao(
  afirmacao: string,
  opcoes: OpcoesChecagem,
  contadores: Contadores,
): Promise<ReciboAfirmacao> {
  const resultadosBusca = await opcoes.provedorBusca.buscar(afirmacao);
  contadores.chamadasBusca++;

  if (resultadosBusca.length === 0) {
    return {
      afirmacao,
      cor: "vermelho",
      motivoBusca: `Buscado: "${afirmacao}" — nenhuma fonte encontrada.`,
    };
  }

  let melhor:
    | { resultado: ResultadoBusca; trecho: string; confianca: number }
    | undefined;

  for (const resultado of resultadosBusca) {
    const textoFonte = await obterTextoDaFonte(resultado, opcoes, contadores);
    if (!textoFonte) continue;

    const trechoRelevante = extrairTrechoRelevante(
      textoFonte,
      afirmacao,
      MAX_PALAVRAS_TRECHO,
    );
    const confianca = await julgarComCache(
      afirmacao,
      trechoRelevante,
      opcoes,
      contadores,
    );

    if (!melhor || confianca > melhor.confianca) {
      melhor = { resultado, trecho: trechoRelevante, confianca };
    }
  }

  if (!melhor) {
    return {
      afirmacao,
      cor: "vermelho",
      motivoBusca: `Buscado: "${afirmacao}" — as fontes encontradas não puderam ser lidas.`,
    };
  }

  const cor = corPorConfianca(melhor.confianca);
  if (cor === "vermelho") {
    return {
      afirmacao,
      cor,
      motivoBusca: `Buscado: "${afirmacao}" — as fontes encontradas não sustentam a afirmação (confiança ${melhor.confianca.toFixed(2)}).`,
    };
  }

  return {
    afirmacao,
    cor,
    url: melhor.resultado.url,
    trecho: cortarTrecho(melhor.trecho, MAX_PALAVRAS_TRECHO),
    dominio: new URL(melhor.resultado.url).hostname,
  };
}

/** Roda a pipeline completa (busca → leitura → julgamento → classificação) para uma lista de afirmações. */
export async function checarAfirmacoes(
  afirmacoes: string[],
  opcoes: OpcoesChecagem,
): Promise<ResultadoChecagem> {
  const contadores: Contadores = {
    chamadasBusca: 0,
    chamadasJulgamento: 0,
    chamadasEmCache: 0,
  };
  const recibos: ReciboAfirmacao[] = [];

  for (const afirmacao of afirmacoes) {
    recibos.push(await checarUmaAfirmacao(afirmacao, opcoes, contadores));
  }

  return { recibos, ...contadores };
}

/** Extrai as afirmações de um documento e roda a pipeline nelas. */
export async function checarDocumento(
  texto: string,
  opcoes: OpcoesChecagem,
): Promise<ResultadoChecagem> {
  return checarAfirmacoes(extrairAfirmacoes(texto), opcoes);
}
