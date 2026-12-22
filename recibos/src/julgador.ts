import type { Julgador } from "./tipos.js";

const PALAVRAS_IGNORADAS = new Set([
  "a",
  "o",
  "as",
  "os",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "e",
  "é",
  "em",
  "um",
  "uma",
  "que",
  "para",
  "com",
  "no",
  "na",
  "nos",
  "nas",
  "por",
  "se",
  "foi",
  "ser",
  "tem",
  "mais",
]);

function tokenizar(texto: string): string[] {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos pra comparar sem sensibilidade a acentuação
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((p) => p.length > 0 && !PALAVRAS_IGNORADAS.has(p));
}

/**
 * Julgador offline: mede a sobreposição de palavras-chave entre a afirmação
 * e o trecho da fonte. É deliberadamente mais fraco que um julgador com IA —
 * um ponto de partida honesto enquanto não há ANTHROPIC_API_KEY disponível.
 */
export class JulgadorPalavrasChave implements Julgador {
  nome = "palavras-chave";
  chamadas = 0;

  async julgar(afirmacao: string, trechoFonte: string): Promise<number> {
    this.chamadas++;
    const palavrasAfirmacao = new Set(tokenizar(afirmacao));
    const palavrasFonte = new Set(tokenizar(trechoFonte));
    if (palavrasAfirmacao.size === 0) return 0;

    let encontradas = 0;
    for (const palavra of palavrasAfirmacao) {
      if (palavrasFonte.has(palavra)) encontradas++;
    }
    return encontradas / palavrasAfirmacao.size;
  }
}
