/** Corta um texto em no máximo `maxPalavras` palavras (direitos autorais: nunca citar demais). */
export function cortarTrecho(texto: string, maxPalavras: number): string {
  const palavras = texto.trim().split(/\s+/);
  if (palavras.length <= maxPalavras) return texto.trim();
  return `${palavras.slice(0, maxPalavras).join(" ")}…`;
}

/** Acha, dentro de um texto grande, a janela de `maxPalavras` com mais sobreposição com a afirmação. */
export function extrairTrechoRelevante(
  textoFonte: string,
  afirmacao: string,
  maxPalavras: number,
): string {
  const palavrasFonte = textoFonte.trim().split(/\s+/);
  if (palavrasFonte.length <= maxPalavras) return textoFonte.trim();

  const normalizar = (palavra: string) =>
    palavra.toLowerCase().replace(/[^a-z0-9à-ú]/gi, "");

  const palavrasAfirmacao = new Set(
    afirmacao
      .split(/\s+/)
      .map(normalizar)
      .filter((p) => p.length > 3),
  );

  let melhorIndice = 0;
  let melhorPontuacao = -1;
  for (let i = 0; i <= palavrasFonte.length - maxPalavras; i += 1) {
    const janela = palavrasFonte.slice(i, i + maxPalavras);
    const pontuacao = janela.filter((p) =>
      palavrasAfirmacao.has(normalizar(p)),
    ).length;
    if (pontuacao > melhorPontuacao) {
      melhorPontuacao = pontuacao;
      melhorIndice = i;
    }
  }

  return palavrasFonte
    .slice(melhorIndice, melhorIndice + maxPalavras)
    .join(" ");
}
