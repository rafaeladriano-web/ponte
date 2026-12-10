import type { ChecagensHeuristicas } from "./tipos.js";

/**
 * Checagens heurísticas simples sobre o HTML de uma página — nenhuma delas
 * é um parecer jurídico ou uma afirmação definitiva, só indícios (Lei de
 * cuidado do projeto: itens de LGPD são indício para conversa, não acusação).
 */
export function rodarChecagensHeuristicas(
  url: string,
  html: string,
): ChecagensHeuristicas {
  return {
    mobileFriendly: /<meta[^>]+name=["']viewport["']/i.test(html),
    https: url.startsWith("https://"),
    temIndicioDePrivacidade:
      /pol[ií]tica de privacidade|privacy policy|cookies?/i.test(html),
    negocioLocal: {
      telefoneClicavel: /href=["']tel:/i.test(html),
      endereco: /endere[çc]o/i.test(html),
      horario: /hor[áa]rio de funcionamento|hor[áa]rio:/i.test(html),
      mapa: /google\.[a-z.]+\/maps|maps\.google|openstreetmap\.org/i.test(html),
    },
  };
}
